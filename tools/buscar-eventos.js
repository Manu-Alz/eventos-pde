/* buscar-eventos.js · lista los eventos de Punta del Este que están a la venta y marca los que todavía no están en data.js
   Uso: node tools/buscar-eventos.js        (Node 18 o más nuevo; no instala nada)
   Revisa Venti, Entraste, CobraTicket y RedTickets. No carga nada: muestra qué hay para revisar a mano.
   "NUEVO" = el link no está en data.js. "ya" = ya está cargado (se muestra el precio en venta para compararlo).
   Passline pide verificación anti-robots: esa se revisa en el navegador. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const R = path.join(__dirname, "..");
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(R, "js/data.js"), "utf8") + ";this.EV=EV", ctx);
const HOY = new Date().toISOString().slice(0, 10);
const cargados = ctx.EV.map(e => decodeURIComponent(e.tickets || "") + " " + (e.link || "")).join("\n");
const UA = { headers: { "User-Agent": "Mozilla/5.0" } };
const get = async u => { try { const r = await fetch(u, UA); return r.ok ? await r.text() : ""; } catch (_) { return ""; } };
const PDE = /punta|maldonado|barra|manantiales|ignacio|ballena|solanas|juanita|garz|piri|pan de az|laguna del sauce/i;   // zona permitida (CLAUDE.md, punto 1)
/* Corre `fn` sobre la lista de a `n` por vez, para que no tarde sin cargar los sitios */
const tandas = async (lista, fn, n) => { const cola = [...lista]; await Promise.all(Array.from({ length: n }, async () => { while (cola.length) await fn(cola.shift()); })); };
const redtickets = require("./redtickets.js");
const linea = (ya, fecha, titulo, lugar, extra, link) => console.log(`${ya ? "ya    " : "NUEVO "} ${fecha} | ${titulo} | ${lugar || "SIN LUGAR"} | ${extra || ""} | ${link}`);

(async () => {
  console.log("=== Venti");
  const venti = [];
  for (let p = 1; p <= 40; p++) {
    const t = await get(`https://api.venti.live/api/home/events?limit=50&page=${p}`);
    let ev = []; try { ev = JSON.parse(t).events || []; } catch (_) {}
    if (!ev.length) break; venti.push(...ev);
  }
  const vistos = new Set();
  for (const e of venti) {
    const v = e.venue || {}, c = v.city || {};
    if (c.country !== "UY" || vistos.has(e.urlName)) continue; vistos.add(e.urlName);
    if (!PDE.test(`${c.name} ${v.readableAddress} ${v.placeName}`)) continue;
    const loc = new Date(new Date(e.startDate).getTime() - 3 * 3600e3).toISOString().slice(0, 16).replace("T", " ");   // hora de Uruguay
    if (loc.slice(0, 10) < HOY) continue;                                         // ya pasó
    linea(cargados.includes(e.urlName), loc, e.name, `${v.placeName}, ${v.readableAddress}`, v.latitude ? `geo ${v.latitude},${v.longitude}` : "", `https://venti.live/evento/${e.urlName}`);
  }

  console.log("\n=== Entraste");
  const h = (await get("https://app.entraste.com/")).replace(/\\\\\\"/g, '"').replace(/\\"/g, '"');
  const re = /"name":"([^"]+)","(?:producer_name":"([^"]*)","hide_producer_byline|hide_producer_byline)":[^,]*,"name_seo":"([^"]+)"/g;
  const ent = new Map(); let m;
  while ((m = re.exec(h))) {
    const a = h.slice(m.index, m.index + 14000);
    const d = (a.match(/"start_date":"([^"]+)"/) || [])[1] || "";
    const v = a.match(/"venue":\{[^{}]*?"name":"([^"]*)"[^{}]*?"address":"([^"]*)"/), city = (a.match(/"city":"([^"]*)"/) || [])[1] || "";
    const lugar = v ? `${v[1]} ${v[2]} ${city}`.trim() : city;
    if (lugar && !PDE.test(lugar)) continue;   // sin lugar se muestra igual: el póster suele decir dónde es
    const loc = d ? new Date(new Date(d).getTime() - 3 * 3600e3).toISOString().slice(0, 16).replace("T", " ") : "?";
    if (!ent.has(m[3])) ent.set(m[3], [cargados.includes(m[3]), loc, m[1], lugar, `por ${m[2] || "?"}`, `https://app.entraste.com/events/${m[3]}`]);
  }
  [...ent.values()].sort((a, b) => a[1].localeCompare(b[1])).forEach(x => linea(...x));

  console.log("\n=== CobraTicket");
  const cobra = [...new Set(((await get("https://www.cobraticket.uy/eventos")).match(/\/e\/[a-z0-9-]+/g) || []))];
  const filasCobra = [];
  await tandas(cobra, async s => {
    const t = await get("https://www.cobraticket.uy" + s);
    const d = (t.match(/startAt:"([^"]+)"/) || [])[1] || "?";
    const v = t.match(/name:"([^"]{0,60})",address:"([^"]*)",region:"([^"]*)"/);
    if (!v || !PDE.test(v.join(" ")) || /congreso|jornada|simposio/i.test(s)) return;
    if (d !== "?" && d.slice(0, 10) < HOY) return;                              // ya pasó
    const titulo = ((t.match(/<title>([^<|]+)/) || [])[1] || s).trim();
    const num = (s.match(/-(\d{5,})$/) || [])[1];                                  // CobraTicket cambia el nombre del link, no el número
    const ya = cargados.includes(s.slice(3)) || Boolean(num && new RegExp(`cobraticket\\.uy/e/[a-z0-9-]*-${num}\\b`).test(cargados));
    /* Datos para cargarlo: precio en venta (API de la ticketera), edad, coordenadas y póster */
    const id = (t.match(/id:"([0-9a-f-]{36})"/) || [])[1];
    let precio = "";
    if (id && !ya) {
      try {
        const j = JSON.parse(await get(`https://checkout-2z7xjfwtna-uc.a.run.app/purchasableItems?eventId=${id}&producerId=null`));
        const it = (j.purchasableItems || []).flatMap(g => g.items || []).filter(i => i.type === "TICKET" && !i.hidden && !i.soldOut && !i.commingSoon && i.price > 0);
        if (it.length) { const m = it.reduce((a, b) => (b.price < a.price ? b : a)); precio = `${m.currencySymbol} ${m.price}`; }
      } catch (_) {}
    }
    const edad = (t.match(/minAge:(\d+)/) || [])[1], geo = (t.match(/destination=(-?[\d.]+,-?[\d.]+)/) || [])[1], img = (t.match(/og:image" content="([^"]+)"/) || [])[1];
    const extra = ya ? "" : [precio && `desde ${precio}`, edad && `+${edad}`, geo && `geo ${geo}`, img && `póster ${img}`].filter(Boolean).join(" · ");
    filasCobra.push([ya, d.slice(0, 16), titulo, `${v[1]}, ${v[2]}, ${v[3]}`, extra, "https://www.cobraticket.uy" + s]);
  }, 8);
  filasCobra.sort((x, y) => (x[1] < y[1] ? -1 : 1)).forEach(f => linea(...f));

  console.log("\n=== RedTickets");
  /* La sección la define el número (el nombre del link no cuenta): 2 Música, 3 Teatro, 4 Fiestas, 6 Especiales, 7 Turismo, 8 Deportes.
     Viene de a 24 por página y la primera es la 0. */
  const rt = new Set();
  await tandas([2, 3, 4, 6, 7, 8], async n => {
    const propios = new Set();
    for (let p = 0; p <= 15; p++) {
      const l = (await get(`https://redtickets.uy/seccion/UY-${n}/x/${p}`)).match(/\/evento\/[^"]+\/\d+\//g) || [];
      const antes = propios.size; l.forEach(x => { propios.add(x); rt.add(x); });
      if (propios.size === antes) break;                                           // no hay más páginas
    }
  }, 6);
  /* Medio y Medio publica su grilla completa en su web, con los links de RedTickets */
  ((await get("https://www.medioymedio.com/shows")).match(/redtickets\.uy\/evento\/[^"\\ ]+\/\d+\//g) || []).forEach(x => rt.add(x.replace("redtickets.uy", "")));
  const filas = [];
  await tandas([...rt], async s => {
    const h = await get("https://redtickets.uy" + s);
    const e = redtickets.leer(h);
    if (!e || (e.geo ? !e.enPDE : !PDE.test(e.titulo + " " + e.texto.slice(e.texto.indexOf(e.titulo), e.texto.indexOf(e.titulo) + 300)))) return;   // la zona va por coordenadas; por el texto solo si no tiene
    const fut = e.fechas.filter(f => f.date >= HOY);
    if (!fut.length) return;
    const lugar = ((e.texto.match(/ hs (?:&amp; \d+ más )?([^-]{3,60} - .{0,60})/) || [])[1] || "").trim();
    const extra = [e.precio ? `desde ${e.precio.moneda} ${e.precio.valor}` : "AGOTADO", e.edad && `+${e.edad}`, e.geo ? `geo ${e.geo}` : "SIN GEO", e.img && `póster ${e.img}`].filter(Boolean).join(" · ");
    filas.push([cargados.includes(`/${e.id}`), fut.map(f => `${f.date} ${f.time}`).join(", "), e.titulo, lugar, extra, "https://redtickets.uy" + s]);
  }, 8);
  filas.sort((x, y) => (x[1] < y[1] ? -1 : 1)).forEach(f => linea(...f));
  console.log(`\nHoy: ${HOY}. Antes de cargar: confirmá lugar, hora y precio EN VENTA (no los lotes agotados) en la página de cada evento.`);
})();
