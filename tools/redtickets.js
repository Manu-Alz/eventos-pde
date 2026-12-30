/* redtickets.js · lee la página de un evento de RedTickets (lo usan buscar-eventos.js y precios.js)
   La página trae un bloque de datos (vPURCHASEOPTIONSRESPONSE) con fechas, horas y tipos de entrada. */
const enPDE = (lat, lng) => lat < -34.6 && lat > -35.05 && lng > -55.13 && lng < -54.45;   // de Punta Ballena a Garzón (deja afuera Piriápolis y Punta Colorada)

/* Saca un objeto JSON completo que empieza en `i` (cuenta llaves, sin confundirse con las que están entre comillas) */
function objeto(h, i) {
  let n = 0, str = false;
  for (let j = i; j < h.length; j++) {
    const c = h[j];
    if (str) { if (c === "\\") j++; else if (c === '"') str = false; continue; }
    if (c === '"') str = true;
    else if (c === "{") n++;
    else if (c === "}" && --n === 0) return h.slice(i, j + 1);
  }
  return "";
}

/* h: el HTML de la página → { titulo, fechas: [{ date, time, agotado, precio }], precio, agotado, lugar, geo, edad, img } o null */
function leer(h) {
  const k = h.indexOf('vPURCHASEOPTIONSRESPONSE":{');
  if (k < 0) return null;
  let e; try { e = JSON.parse(objeto(h, h.indexOf("{", k))).Evt; } catch (_) { return null; }
  if (!e) return null;
  /* Precio final con el cargo de servicio. No cuentan las que piden código (2x1, clubes), los canjes a 0,
     las agotadas, las promos de varias (4x3) las mesas o livings que se pagan enteros ni el estacionamiento */
  const grupo = x => +x.minQty > 1 || /parking|estacionamiento/i.test(x.caption || "") || /(mesas?|living)[^"]*?\b(para |- ?)?([2-9]|1\d)\b|\b([2-9]|1\d) ?pers/i.test(x.caption || "") || /\d ?x ?\d/i.test(x.caption || "");
  const libres = t => (t.Tickets || []).filter(x => !x.requiresCode && !grupo(x) && !x.IsHidden && !x.IsHiddenOnWeb && +x.unitPrice > 0 && +x.availableQty !== 0 && x.availableStr !== "Agotado");
  const min = l => (l.length ? l.reduce((a, b) => (+b.price < +a.price ? b : a)) : null);
  const plata = x => x && { valor: +x.price, moneda: /U/i.test(x.currencySymbol || "") ? "USD" : "UYU" };
  const fechas = (e.Dates || []).flatMap(d => (d.Times || []).map(t => ({ date: d.date, time: t.caption, agotado: Boolean(d.soldOut || t.soldOut), precio: d.soldOut || t.soldOut ? null : plata(min(libres(t))) })));
  const con = fechas.map(f => f.precio).filter(Boolean);
  const texto = h.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<label[\s\S]*?<\/label>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
  const g = h.match(/maps\/embed[^"]*?q=(-?[\d.]+)\s*,\s*(-?[\d.]+)/);
  const geo = g ? [+g[1], +g[2]] : null;
  return {
    id: e.id, titulo: e.name, fechas, geo, enPDE: Boolean(geo && enPDE(...geo)),
    precio: con.length ? con.reduce((a, b) => (b.valor < a.valor ? b : a)) : null,
    agotado: fechas.length > 0 && !con.length,
    edad: (texto.match(/Edad mínima \+?(\d+)/) || [])[1] || "",
    img: e.imageUrl || "", texto
  };
}
module.exports = { leer };
