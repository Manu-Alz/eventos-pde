/* precios.js · pone al día el precio de las entradas que se venden en Venti, CobraTicket, Entraste y RedTickets
   Uso: node tools/precios.js            muestra qué precio cambió (no toca nada)
        node tools/precios.js --write    además lo cambia en js/data.js
   Toma el lote más barato que está a la venta (no los agotados, los "próximamente" ni los canjes a 0).
   Si una ticketera no responde o no hay entradas a la venta, no toca ese evento: nunca borra un precio.
   Lo corre todos los días el robot de GitHub (.github/workflows/eventos.yml), antes de armar las páginas. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const redtickets = require("./redtickets.js");
const R = path.join(__dirname, ".."), DATA = path.join(R, "js/data.js");
const ctx = {}; vm.createContext(ctx);
for (const f of ["js/config.js", "js/data.js", "js/utils.js"]) vm.runInContext(fs.readFileSync(path.join(R, f), "utf8"), ctx);
vm.runInContext("this.EV=EV;this.TODAY=TODAY", ctx);
const UA = { headers: { "User-Agent": "Mozilla/5.0" } };
const getJson = async u => { try { const r = await fetch(u, UA); return r.ok ? await r.json() : null; } catch (_) { return null; } };
const getText = async u => { try { const r = await fetch(u, UA); return r.ok ? await r.text() : ""; } catch (_) { return ""; } };

/* "Desde USD 30" o "Desde $ 1.380" (pesos con punto de miles) */
const fmt = (n, cur) => cur === "USD" ? `Desde USD ${Math.round(n)}` : `Desde $ ${Math.round(n).toLocaleString("de-DE")}`;

async function venti(url) {
  const slug = decodeURIComponent(url.split("/evento/")[1] || "").replace(/&/g, "%26");
  if (!slug) return null;
  const [av, det] = await Promise.all([
    getJson(`https://api.venti.live/api/event/urlName/${slug}/ticketType/availability`),
    getText(`https://api.venti.live/api/event/detail/urlName/${slug}`)]);
  const cur = (det.match(/"currency":"([A-Z]{3})"/) || [])[1];
  if (!av || !av.hasTicketsAvailableForSale || !av.minTicketPrice || !["USD", "UYU"].includes(cur)) return null;   // en pesos argentinos no sirve
  return fmt(av.minTicketPrice / 100, cur);
}

async function cobra(url) {
  const h = await getText(url);
  const id = (h.match(/id:"([0-9a-f-]{36})"/) || [])[1];
  if (!id) return null;
  const j = await getJson(`https://checkout-2z7xjfwtna-uc.a.run.app/purchasableItems?eventId=${id}&producerId=null`);
  const items = (j && j.purchasableItems || []).flatMap(g => g.items || [])
    .filter(i => i.type === "TICKET" && i.isPublic !== false && !i.hidden && !i.soldOut && !i.commingSoon && i.canBuy !== false && i.price > 0);
  if (!items.length) return null;
  const min = items.reduce((a, b) => (b.price < a.price ? b : a));
  return fmt(min.price, /U\$S|US\$|USD/.test(min.currencySymbol || "") ? "USD" : "UYU");
}

/* Entraste: los lotes vienen dentro de la página. Vale el más barato activo, no agotado, sin precio 0 (canjes)
   y sin membresía requerida (los lotes "Key Members" y parecidos no son para el público) */
async function entraste(url) {
  const slug = (url.match(/\/(?:events|evento)\/([^/?#]+)/) || [])[1];
  if (!slug) return null;
  const h = (await getText(`https://app.entraste.com/events/${slug}`)).replace(/\\"/g, '"');
  const cur = (h.match(/"currency":"([A-Z]{3})"/) || [])[1];
  if (!["USD", "UYU"].includes(cur)) return null;
  const lots = [];
  const re = /\{"id":\d+,"name":"[^"]*","description":"[^"]*","price":([\d.]+),"currency":"[^"]*","available_quantity":-?\d+,"is_sold_out":(true|false)/g;
  let m;
  while ((m = re.exec(h))) {
    const rest = h.slice(m.index, m.index + 1500), end = rest.indexOf('{"id":', 10);
    const chunk = end > 0 ? rest.slice(0, end) : rest;
    if (m[2] === "false" && +m[1] > 0 && /"status":"ACTIVE"/.test(chunk) && /"required_subscription_plans":\[\]/.test(chunk)) lots.push(+m[1]);
  }
  return lots.length ? fmt(Math.min(...lots), cur) : null;
}

/* RedTickets: precio final con cargo de servicio, sin las entradas con código ni las agotadas */
async function redt(url) {
  const e = redtickets.leer(await getText(url));
  return e && e.precio ? fmt(e.precio.valor, e.precio.moneda) : null;
}

(async () => {
  const write = process.argv.includes("--write");
  let src = fs.readFileSync(DATA, "utf8"), changes = 0;
  const live = ctx.EV.filter(e => e.tickets && (e.endDate || e.date) >= ctx.TODAY);
  /* Un link puede servir para varias fechas (un ciclo): se consulta una sola vez y vale para todas. De a 6 a la vez. */
  const links = [...new Set(live.map(e => e.tickets))];
  const nuevo = {};
  const cola = [...links];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (cola.length) {
      const t = cola.shift();
      nuevo[t] = /venti\.live/.test(t) ? await venti(t) : /cobraticket\.uy/.test(t) ? await cobra(t) : /entraste\.com/.test(t) ? await entraste(t) : /redtickets\.uy/.test(t) ? await redt(t) : null;
    }
  }));
  for (const t of links) {
    const now = nuevo[t], evs = live.filter(e => e.tickets === t && e.price !== now);
    /* Los precios que no empiezan con "Desde" (ej. "Mesa para 2") están puestos a mano: no se tocan, salvo "Agotado" */
    if (!now || !evs.length || evs.some(e => e.price && !/^(Desde|Agotado)/.test(e.price))) continue;
    evs.forEach(e => console.log(`${e.date} ${e.title}: ${e.price || "(sin precio)"} → ${now}`));
    const q = JSON.stringify(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    /* El precio puede ir en la misma línea que tickets o en la siguiente */
    const withPrice = new RegExp(`(tickets: ${q},\\s*price: )"[^"]*"`, "g");
    const noPrice = new RegExp(`(tickets: ${q})(,?)(\\s*\\n)(?!\\s*price:)`, "g");
    const antes = src;
    src = src.replace(withPrice, `$1${JSON.stringify(now).replace(/\$/g, "$$$$")}`).replace(noPrice, `$1, price: ${JSON.stringify(now).replace(/\$/g, "$$$$")}$2$3`);
    if (src === antes) { console.log("   (no encontré la línea en data.js: cambialo a mano)"); continue; }
    changes += evs.length;
  }
  if (write && changes) fs.writeFileSync(DATA, src);
  console.log(changes ? `${changes} precio(s) ${write ? "actualizados" : "para actualizar (corré con --write)"}.` : "Precios al día.");
})();
