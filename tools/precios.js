/* precios.js · pone al día el precio de las entradas que se venden en Venti, CobraTicket y Entraste
   Uso: node tools/precios.js            muestra qué precio cambió (no toca nada)
        node tools/precios.js --write    además lo cambia en js/data.js
   Toma el lote más barato que está a la venta (no los agotados, los "próximamente" ni los canjes a 0).
   Si una ticketera no responde o no hay entradas a la venta, no toca ese evento: nunca borra un precio.
   Lo corre todos los días el robot de GitHub (.github/workflows/eventos.yml), antes de armar las páginas. */
const fs = require("fs"), path = require("path"), vm = require("vm");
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

(async () => {
  const write = process.argv.includes("--write");
  let src = fs.readFileSync(DATA, "utf8"), changes = 0;
  const live = ctx.EV.filter(e => e.tickets && (e.endDate || e.date) >= ctx.TODAY);
  for (const e of live) {
    const t = e.tickets;
    const now = /venti\.live/.test(t) ? await venti(t) : /cobraticket\.uy/.test(t) ? await cobra(t) : /entraste\.com/.test(t) ? await entraste(t) : null;
    if (!now || now === e.price) continue;
    console.log(`${e.date} ${e.title}: ${e.price || "(sin precio)"} → ${now}`);
    const q = JSON.stringify(t);
    /* El precio puede ir en la misma línea que tickets o en la siguiente */
    const withPrice = new RegExp(`(tickets: ${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")},\\s*price: )"[^"]*"`);
    const noPrice = new RegExp(`(tickets: ${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(,?)(\\s*\\n)`);
    if (withPrice.test(src)) src = src.replace(withPrice, `$1${JSON.stringify(now)}`);
    else if (noPrice.test(src)) src = src.replace(noPrice, `$1, price: ${JSON.stringify(now)}$2$3`);
    else { console.log("   (no encontré la línea en data.js: cambialo a mano)"); continue; }
    changes++;
  }
  if (write && changes) fs.writeFileSync(DATA, src);
  console.log(changes ? `${changes} precio(s) ${write ? "actualizados" : "para actualizar (corré con --write)"}.` : "Precios al día.");
})();
