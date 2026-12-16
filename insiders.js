// ============================================================================
// INSIDERS Y FONDOS — módulo bajo demanda (LAZY_MODULES.insiders en app.js).
//  · Panel (botón 🏛 Insiders/Fondos): pestañas Insiders, Fondos y Ticker.
//  · Marcas «I» en el gráfico: compras (▲ verde) y ventas (▼ roja) de insiders.
// Los datos los arma cada noche scripts/sec-data.ps1 (GitHub Actions) a partir
// de la SEC y quedan en data/. Acá solo se leen esos archivos (mismo sitio):
// no se usan claves ni cupo de Alpaca, salvo un pedido para el precio de hoy.
// Al modificar este archivo, subir su versión en LAZY_MODULES (app.js).
// ============================================================================
(function () {
  "use strict";
  if (window.Insiders) return;

  const DATA_TTL_MS = 30 * 60 * 1000;
  const MARK_R = 6;
  const SHOW_ROWS = 40;

  const files = new Map();      // url -> { at, data | null, promise }
  const prices = new Map();     // ticker -> { at, p }
  let markers = [];
  const ui = {
    tab: localStorage.getItem("tv_ins_tab") || "insiders",
    days: 30, mode: "buys", plan: false, onlyMine: false,
    onlyCedear: localStorage.getItem("tv_ins_cedear") !== "off",
    flowMode: "buys", fundId: localStorage.getItem("tv_ins_fund") || "", ticker: "", more: {}
  };
  const markersOn = () => localStorage.getItem("tv_ins_markers") !== "off";
  const planMarkersOn = () => localStorage.getItem("tv_ins_markers_plan") === "on";

  // ---------------------------------------------------------------- utilidades
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  function money(v) {
    if (v === null || v === undefined || !isFinite(v)) return "—";
    const a = Math.abs(v);
    if (a >= 1e9) return `US$${(v / 1e9).toFixed(1)} B`;
    if (a >= 1e6) return `US$${(v / 1e6).toFixed(a >= 1e7 ? 0 : 1)} M`;
    if (a >= 1e3) return `US$${Math.round(v / 1e3)} mil`;
    return `US$${Math.round(v)}`;
  }
  const num = v => Number(v).toLocaleString("es-AR", { maximumFractionDigits: 0 });
  const px = v => `US$${Number(v).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const pct = (v, d = 1) => `${v >= 0 ? "+" : ""}${v.toFixed(d)}%`;
  function shortDate(iso) { const [y, m, d] = iso.split("-"); return `${d}/${m}/${y.slice(2)}`; }
  function quarterLabel(p) {
    if (!p) return "—";
    const before = p.endsWith("*");
    const [y, m] = p.replace("*", "").split("-").map(Number);
    return `${Math.ceil(m / 3)}T ${y}${before ? " o antes" : ""}`;
  }
  const isoDaysAgo = n => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
  function titleCase(name) {
    // "NEWSTEAD JENNIFER" -> "Newstead Jennifer"
    return String(name || "").toLowerCase().replace(/(^|[\s\-'.])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
  }

  async function getJson(url) {
    const c = files.get(url);
    if (c && c.data !== undefined && Date.now() - c.at < DATA_TTL_MS) return c.data;
    if (c && c.promise) return c.promise;
    const promise = fetch(url, { cache: "no-cache" })
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null)
      .then(data => { files.set(url, { at: Date.now(), data }); return data; });
    files.set(url, { at: Date.now(), data: undefined, promise });
    return promise;
  }
  const tickerUrl = sym => `data/insiders/t/${encodeURIComponent(sym)}.json`;

  function myWatchSymbols() {
    const set = new Set();
    const prof = getCurrentProfile();
    Object.values(prof.watchlists || {}).forEach(list => (list || []).forEach(s => {
      const r = resolveSymbolRouting(s);
      set.add(r.type === "stock" ? r.query : s);
    }));
    return set;
  }

  // Precio actual (para "compró a → hoy"): un solo pedido a Alpaca, en segundo plano.
  async function loadPrices(tickers) {
    if (!state.apis.alpacaKey || typeof alpacaFetch !== "function") return;
    const need = [...new Set(tickers)].filter(t => t && !(prices.has(t) && Date.now() - prices.get(t).at < 5 * 60000)).slice(0, 150);
    if (!need.length) return;
    const headers = { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
    try {
      const res = await alpacaFetch(`https://data.alpaca.markets/v2/stocks/snapshots?symbols=${need.map(encodeURIComponent).join(",")}&feed=iex`, { headers }, 1);
      if (!res.ok) return;
      const json = await res.json();
      Object.entries(json || {}).forEach(([t, s]) => {
        const p = s && ((s.latestTrade && s.latestTrade.p) || (s.dailyBar && s.dailyBar.c));
        if (p) prices.set(t, { at: Date.now(), p });
      });
    } catch {}
  }
  const priceOf = t => (prices.has(t) ? prices.get(t).p : null);

  function tickerChip(t, mine) {
    const byma = cedearCode(t);
    const extra = byma && byma !== t ? ` · CEDEAR ${byma}` : "";
    return `<button class="ins-tk${mine && mine.has(t) ? " mine" : ""}" data-sym="${esc(t)}" title="Abrir ${esc(t)} en el gráfico${esc(extra)}">${esc(t)}</button>`;
  }

  // CEDEARs vigentes en BYMA (data/cedears.json, lo actualiza el proceso nocturno).
  // Sin el archivo no se filtra nada.
  let cedears = null;
  async function loadCedears() {
    const d = await getJson("data/cedears.json");
    if (d && d.map) cedears = new Map(Object.entries(d.map));
    return cedears;
  }
  const cedearCode = t => (cedears && t ? cedears.get(t) || null : null);
  const passCedear = t => !ui.onlyCedear || !cedears || (!!t && cedears.has(t));
  function card(title, sub, body, right = "") {
    return `<section class="ins-card"><div class="ins-card-head"><div><div class="ins-card-title">${title}</div>${sub ? `<div class="ins-card-sub">${sub}</div>` : ""}</div>${right}</div>${body}</section>`;
  }
  function moreBtn(id, total) {
    return total > SHOW_ROWS && !ui.more[id] ? `<button class="ins-more" data-more="${id}">+${total - SHOW_ROWS} más ↓</button>` : "";
  }
  const limit = (id, rows) => (ui.more[id] ? rows : rows.slice(0, SHOW_ROWS));
  const emptyMsg = msg => `<div class="ins-empty">${msg}</div>`;
  const NO_DATA = "Todavía no hay datos. Se generan cada noche en GitHub (proceso «Datos SEC»): revisá que esté configurado y que haya corrido al menos una vez.";

  // ---------------------------------------------------------------- pestaña Insiders
  async function renderInsiders(body) {
    const data = await getJson("data/insiders/recent.json");
    if (!data) { body.innerHTML = emptyMsg(NO_DATA); return; }
    const from = isoDaysAgo(ui.days);
    const mine = myWatchSymbols();
    const keep = r => r.d >= from && (!ui.onlyMine || mine.has(r.s)) && passCedear(r.s);
    const buys = data.buys.filter(keep).sort((a, b) => b.v - a.v);
    const sells = data.sells.filter(r => keep(r) && (ui.plan || !r.pl)).sort((a, b) => b.v - a.v);
    const list = ui.mode === "buys" ? buys : sells;

    // Compras en grupo: 2 o más insiders distintos compraron la misma acción.
    const groups = new Map();
    buys.forEach(r => {
      if (!groups.has(r.s)) groups.set(r.s, { s: r.s, people: new Map(), v: 0, sh: 0 });
      const g = groups.get(r.s);
      g.v += r.v; g.sh += r.sh;
      if (!g.people.has(r.n)) g.people.set(r.n, r.t);
    });
    const group = [...groups.values()].filter(g => g.people.size >= 2).sort((a, b) => b.people.size - a.people.size || b.v - a.v);

    await loadPrices([...limit("list", list).map(r => r.s), ...group.map(g => g.s)]);

    const rowsHtml = limit("list", list).map(r => {
      const now = priceOf(r.s);
      const ch = now ? (now - r.p) / r.p * 100 : null;
      return `<tr>
        <td>${tickerChip(r.s, mine)}</td>
        <td class="ins-who"><b>${esc(titleCase(r.n))}</b><span>${esc(r.t || "")}${r.o > 1 ? ` · +${r.o - 1}` : ""}</span></td>
        <td class="num"><b>${money(r.v)}</b></td>
        <td class="num">${shortDate(r.d)}</td>
        <td class="num">${px(r.p)}${ch !== null ? `<br><span class="${ch >= 0 ? "pos" : "neg"}">${pct(ch)} hoy</span>` : ""}</td>
        ${ui.mode === "sells" ? `<td>${r.pl ? `<span class="ins-tag plan">Plan 10b5-1</span>` : `<span class="ins-tag sell">Venta</span>`}</td>` : ""}
      </tr>`;
    }).join("");
    const listTable = list.length ? `
      <div class="ins-table-wrap"><table class="ins-table">
        <thead><tr><th>Ticker</th><th>Quién</th><th class="num">Monto</th><th class="num">Fecha</th><th class="num">${ui.mode === "buys" ? "Compró a → hoy" : "Vendió a → hoy"}</th>${ui.mode === "sells" ? "<th>Tipo</th>" : ""}</tr></thead>
        <tbody>${rowsHtml}</tbody></table>${moreBtn("list", list.length)}</div>` : emptyMsg(ui.mode === "buys" ? "Sin compras de insiders en el período." : "Sin ventas grandes en el período.");

    const groupHtml = group.length ? `
      <div class="ins-table-wrap"><table class="ins-table">
        <thead><tr><th>Ticker</th><th class="num">Insiders</th><th class="num">Monto total</th><th>Quiénes</th><th class="num">Desde la compra</th></tr></thead>
        <tbody>${group.map(g => {
          const avg = g.v / g.sh;
          const now = priceOf(g.s);
          const ch = now ? (now - avg) / avg * 100 : null;
          return `<tr>
            <td>${tickerChip(g.s, mine)}</td>
            <td class="num"><b>${g.people.size}</b></td>
            <td class="num"><b>${money(g.v)}</b></td>
            <td class="ins-people">${[...g.people].map(([n, t]) => `<b>${esc(titleCase(n))}</b>${t ? ` <span>(${esc(t)})</span>` : ""}`).join(" · ")}</td>
            <td class="num">${ch !== null ? `<span class="${ch >= 0 ? "pos" : "neg"}">${pct(ch)}</span>` : "—"}</td>
          </tr>`;
        }).join("")}</tbody></table></div>` : emptyMsg("Ningún caso de 2 o más insiders comprando la misma acción en el período.");

    const modeToggle = `<div class="ins-seg">
      <button class="${ui.mode === "buys" ? "on" : ""}" data-set="mode:buys">Compras</button>
      <button class="${ui.mode === "sells" ? "on" : ""}" data-set="mode:sells">Ventas</button></div>`;
    body.innerHTML = `
      <div class="ins-grid two">
        ${card(ui.mode === "buys" ? "Compras de insiders" : "Ventas de insiders",
          ui.mode === "buys" ? `Directivos que compraron acciones de su empresa en el mercado · últimos ${ui.days} días · US$20.000 o más`
            : `Ventas de US$1 M o más · últimos ${ui.days} días${ui.plan ? "" : " · sin las ventas programadas (plan 10b5-1)"}`,
          listTable, modeToggle + (ui.mode === "sells" ? `<label class="ins-check"><input type="checkbox" data-set="plan" ${ui.plan ? "checked" : ""}> incluir plan 10b5-1</label>` : ""))}
        ${card("Compras en grupo", `Acciones donde 2 o más insiders compraron en los últimos ${ui.days} días: la señal más fuerte`, groupHtml)}
      </div>
      <div class="ins-foot">Fuente: formularios 4 de la SEC (directivos, directores y accionistas de más del 10% los presentan dentro de los 2 días hábiles). Solo compras y ventas en el mercado: no se incluyen acciones recibidas como sueldo ni ejercicios de opciones. Datos al ${esc(shortDate(data.newestDay || data.updated.slice(0, 10)))}.</div>`;
  }

  // ---------------------------------------------------------------- pestaña Fondos
  function aggregate(funds) {
    const map = new Map();
    const get = (tk, name) => {
      const key = tk || name;
      if (!map.has(key)) map.set(key, { tk, name, holders: [], sold: [] });
      return map.get(key);
    };
    // Dos clases de la misma empresa (GOOG y GOOGL) cuentan como una sola.
    const same = tk => (tk === "GOOG" ? "GOOGL" : tk);
    funds.forEach(f => {
      f.positions.forEach(([tk, name, w, rank, since, ch, flags]) => {
        const e = get(same(tk), name);
        const prev = e.holders.find(h => h.f === f);
        if (prev) { prev.w += w; prev.rank = Math.min(prev.rank, rank); if (since < prev.since) prev.since = since; }
        else e.holders.push({ f, w, rank, since, ch, flags });
      });
      f.sold.forEach(([tk, name, w]) => {
        const e = get(same(tk), name);
        if (!e.holders.some(h => h.f === f) && !e.sold.some(s => s.f === f)) e.sold.push({ f, w });
      });
    });
    map.forEach(e => {
      e.n = e.holders.length;
      e.buyers = e.holders.filter(h => h.ch === "new" || h.ch === "add");
      e.sellers = [...e.holders.filter(h => h.ch === "red"), ...e.sold];
      e.prevN = e.holders.filter(h => h.ch !== "new").length + e.sold.length;
      e.net = e.buyers.length - e.sellers.length;
      e.avgW = e.n ? e.holders.reduce((s, h) => s + h.w, 0) / e.n : 0;
    });
    return map;
  }
  const chTag = ch => ({
    new: `<span class="ins-tag buy">▲ Nueva</span>`, add: `<span class="ins-tag buy">▲ Aumentó</span>`,
    red: `<span class="ins-tag warn">▼ Redujo</span>`, same: `<span class="ins-tag same">= Mantuvo</span>`,
    sold: `<span class="ins-tag sell">✕ Vendió</span>`
  })[ch] || "";
  const optTags = flags => (flags || "").split("").map(f => `<span class="ins-tag opt">${f === "P" ? "PUTS" : "CALLS"}</span>`).join("");
  const tkCell = (e, mine) => (e.tk ? tickerChip(e.tk, mine) : `<span class="ins-noticker" title="Sin ticker conocido">${esc(e.name)}</span>`);

  async function renderFunds(body) {
    const data = await getJson("data/funds/funds.json");
    if (!data || !data.funds || !data.funds.length) { body.innerHTML = emptyMsg(NO_DATA); return; }
    const funds = data.funds;
    const agg = aggregate(funds);
    const mine = myWatchSymbols();
    const latest = funds.map(f => f.period).sort().pop();
    const all = [...agg.values()].filter(e => (!ui.onlyMine || mine.has(e.tk)) && passCedear(e.tk));

    const fav = all.filter(e => e.n > 0).sort((a, b) => b.n - a.n || b.avgW - a.avgW);
    const favHtml = `<div class="ins-table-wrap"><table class="ins-table">
      <thead><tr><th>#</th><th>Ticker</th><th class="num">Fondos</th><th class="num">Δ trim.</th><th class="num">Peso medio</th><th class="num">Compran / venden</th></tr></thead>
      <tbody>${limit("fav", fav).map((e, i) => {
        const d = e.n - e.prevN;
        return `<tr title="${esc(e.holders.map(h => h.f.name).join(", "))}">
          <td class="dim">${i + 1}</td><td>${tkCell(e, mine)}</td>
          <td class="num"><b>${e.n}</b></td>
          <td class="num ${d > 0 ? "pos" : d < 0 ? "neg" : "dim"}">${d > 0 ? `▲${d}` : d < 0 ? `▼${-d}` : "="}</td>
          <td class="num">${e.avgW.toFixed(1)}%</td>
          <td class="num"><span class="pos">${e.buyers.length} ▲</span> / <span class="neg">${e.sellers.length} ▼</span></td>
        </tr>`;
      }).join("")}</tbody></table>${moreBtn("fav", fav.length)}</div>`;

    const fresh = all.filter(e => e.n > 0 && e.prevN === 0).sort((a, b) => b.n - a.n || b.avgW - a.avgW);
    const freshHtml = fresh.length ? `<div class="ins-table-wrap"><table class="ins-table">
      <thead><tr><th>Ticker</th><th>Entraron (peso en su cartera)</th></tr></thead>
      <tbody>${limit("fresh", fresh).map(e => `<tr><td>${tkCell(e, mine)}</td>
        <td class="ins-people">${e.holders.sort((a, b) => b.w - a.w).map(h => `<b>${esc(h.f.name)}</b> <span>${h.w.toFixed(2)}%</span>`).join(" · ")}</td></tr>`).join("")}
      </tbody></table>${moreBtn("fresh", fresh.length)}</div>` : emptyMsg("Ninguna acción nueva este trimestre.");

    const flow = all.filter(e => (ui.flowMode === "buys" ? e.net > 0 : e.net < 0))
      .sort((a, b) => (ui.flowMode === "buys" ? b.net - a.net : a.net - b.net) || b.n - a.n);
    const names = arr => arr.map(h => esc(h.f.name)).join(", ");
    const flowHtml = flow.length ? `<div class="ins-table-wrap"><table class="ins-table">
      <thead><tr><th>Ticker</th><th class="num">Neto</th><th>Detalle</th></tr></thead>
      <tbody>${limit("flow", flow).map(e => {
        const lines = [];
        const nw = e.holders.filter(h => h.ch === "new"), ad = e.holders.filter(h => h.ch === "add"), rd = e.holders.filter(h => h.ch === "red");
        if (nw.length) lines.push(`<span class="pos">Nueva:</span> ${names(nw)}`);
        if (ad.length) lines.push(`<span class="pos">Aumentaron:</span> ${names(ad)}`);
        if (rd.length) lines.push(`<span class="warn">Redujeron:</span> ${names(rd)}`);
        if (e.sold.length) lines.push(`<span class="neg">Vendieron:</span> ${names(e.sold)}`);
        return `<tr><td>${tkCell(e, mine)}</td><td class="num"><b class="${e.net > 0 ? "pos" : "neg"}">${e.net > 0 ? "+" : ""}${e.net}</b></td><td class="ins-detail">${lines.join("<br>")}</td></tr>`;
      }).join("")}</tbody></table>${moreBtn("flow", flow.length)}</div>` : emptyMsg("Sin movimientos.");
    const flowToggle = `<div class="ins-seg">
      <button class="${ui.flowMode === "buys" ? "on" : ""}" data-set="flowMode:buys">Compras</button>
      <button class="${ui.flowMode === "sells" ? "on" : ""}" data-set="flowMode:sells">Ventas</button></div>`;

    if (!funds.some(f => f.id === ui.fundId)) ui.fundId = funds[0].id;
    const f = funds.find(x => x.id === ui.fundId);
    const select = `<select class="ins-select" data-set="fundId">${funds.map(x => `<option value="${esc(x.id)}" ${x.id === f.id ? "selected" : ""}>${esc(x.name)} — ${esc(x.manager)}</option>`).join("")}</select>`;
    const portHtml = `<div class="ins-table-wrap"><table class="ins-table">
      <thead><tr><th>Ticker</th><th class="num">Peso</th><th class="num">Desde</th><th>Último trim.</th></tr></thead>
      <tbody>${f.positions.filter(p => passCedear(p[0])).map(([tk, name, w, rank, since, ch, flags]) => `<tr>
          <td>${tk ? tickerChip(tk, mine) : `<span class="ins-noticker">${esc(name)}</span>`}</td>
          <td class="num"><b>${w.toFixed(2)}%</b></td><td class="num">${quarterLabel(since)}</td>
          <td>${chTag(ch)} ${optTags(flags)}</td></tr>`).join("")}
        ${f.sold.filter(s => passCedear(s[0])).map(([tk, name]) => `<tr class="dimrow"><td>${tk ? tickerChip(tk, mine) : `<span class="ins-noticker">${esc(name)}</span>`}</td><td class="num">0%</td><td class="num">—</td><td>${chTag("sold")}</td></tr>`).join("")}
      </tbody></table></div>`;

    body.innerHTML = `
      <div class="ins-grid two">
        ${card("Las preferidas de los fondos", `Acciones que más fondos tienen · pasá el mouse para ver cuáles`, favHtml)}
        ${card("Nuevas incorporaciones", `Las compró algún fondo y ninguno la tenía el trimestre anterior (${quarterLabel(latest)})`, freshHtml)}
        ${card("Mayores compras y ventas del trimestre", "Neto = fondos que compraron o aumentaron (más de 10%) menos los que redujeron o vendieron", flowHtml, flowToggle)}
        ${card("Cartera de un fondo", `Al ${quarterLabel(f.period)} · ${f.holdings} posiciones${f.holdings > f.top ? ` · se muestran las ${f.top} mayores` : ""}${ui.onlyCedear && cedears ? " · solo CEDEARs" : ""}`, portHtml, select)}
      </div>
      <div class="ins-foot">Posiciones al cierre de cada trimestre según los formularios 13F de la SEC (se publican hasta 45 días después). «Peso»: qué parte de la cartera del fondo representa la acción. De los fondos grandes (Citadel, Millennium, AQR, D. E. Shaw) solo se consideran sus 50 mayores posiciones. ${funds.length} fondos · actualizado ${esc(shortDate(data.updated.slice(0, 10)))}.</div>`;
  }

  // ---------------------------------------------------------------- pestaña Ticker
  async function renderTicker(body) {
    const route = resolveSymbolRouting(state.symbol || "");
    if (!ui.ticker) ui.ticker = route.type === "stock" ? route.query : "AAPL";
    const sym = ui.ticker;
    const [fundsData, tData] = await Promise.all([getJson("data/funds/funds.json"), getJson(tickerUrl(sym))]);
    const mine = myWatchSymbols();
    const search = `<form class="ins-search" data-form="ticker"><input value="${esc(sym)}" maxlength="10" spellcheck="false" aria-label="Ticker"><button>Ver</button></form>`;

    // Fondos
    let fundsHtml;
    if (!fundsData) fundsHtml = emptyMsg(NO_DATA);
    else {
      const e = aggregate(fundsData.funds).get(sym);
      const total = fundsData.funds.length;
      if (!e) fundsHtml = emptyMsg(`Ninguno de los ${total} fondos seguidos tiene ${esc(sym)} entre sus posiciones principales.`);
      else {
        const nw = e.holders.filter(h => h.ch === "new").length, ad = e.holders.filter(h => h.ch === "add").length;
        const rd = e.holders.filter(h => h.ch === "red").length;
        const rows = [...e.holders].sort((a, b) => b.w - a.w);
        const maxW = Math.max(...rows.map(h => h.w), 1);
        fundsHtml = `
          <div class="ins-boxes">
            <div class="ins-box"><span>La tienen</span><b>${e.n}</b><em>de ${total} fondos</em></div>
            <div class="ins-box"><span>Compraron</span><b class="pos">${nw + ad}</b><em>${nw} nuevas · ${ad} aumentaron</em></div>
            <div class="ins-box"><span>Vendieron</span><b class="neg">${rd + e.sold.length}</b><em>${rd} redujeron · ${e.sold.length} salieron</em></div>
          </div>
          <div class="ins-table-wrap"><table class="ins-table">
            <thead><tr><th>Fondo</th><th class="num">% de su cartera</th><th class="num">Desde</th><th>Último trimestre</th></tr></thead>
            <tbody>${rows.map(h => `<tr>
              <td class="ins-who"><b>${esc(h.f.name)}</b><span>${esc(h.f.manager)}</span></td>
              <td class="num"><b>${h.w.toFixed(2)}%</b><br><span class="dim">#${h.rank} de su cartera</span><div class="ins-wbar"><i style="width:${(h.w / maxW * 100).toFixed(0)}%"></i></div></td>
              <td class="num">${quarterLabel(h.since)}</td><td>${chTag(h.ch)} ${optTags(h.flags)}</td></tr>`).join("")}
              ${e.sold.map(s => `<tr class="dimrow"><td class="ins-who"><b>${esc(s.f.name)}</b><span>${esc(s.f.manager)}</span></td><td class="num">0%</td><td class="num">—</td><td>${chTag("sold")}</td></tr>`).join("")}
            </tbody></table></div>`;
      }
    }

    // Insiders (90 días)
    const from = isoDaysAgo(90);
    const rows = tData ? tData.rows.filter(r => r.d >= from) : [];
    const sumBy = f => rows.filter(f).reduce((s, r) => s + r.v, 0);
    const who = f => new Set(rows.filter(f).map(r => r.n)).size;
    const isBuy = r => r.c === "P", isOwn = r => r.c === "S" && !r.pl, isPlan = r => r.c === "S" && r.pl;
    const insHtml = `
      <div class="ins-boxes">
        <div class="ins-box"><span>Compras</span><b class="pos">${sumBy(isBuy) ? money(sumBy(isBuy)) : "—"}</b><em>${who(isBuy) || "ningún"} insider${who(isBuy) === 1 ? "" : "s"}</em></div>
        <div class="ins-box"><span>Ventas propias</span><b class="neg">${sumBy(isOwn) ? money(sumBy(isOwn)) : "—"}</b><em>${who(isOwn)} insider${who(isOwn) === 1 ? "" : "s"}</em></div>
        <div class="ins-box"><span>Ventas por plan</span><b>${sumBy(isPlan) ? money(sumBy(isPlan)) : "—"}</b><em>${who(isPlan)} insider${who(isPlan) === 1 ? "" : "s"}</em></div>
      </div>
      ${rows.length ? `<div class="ins-table-wrap"><table class="ins-table">
        <thead><tr><th>Quién</th><th class="num">Fecha</th><th>Operación</th><th class="num">Acciones</th><th class="num">Precio</th><th class="num">Monto</th></tr></thead>
        <tbody>${limit("tk", rows).map(r => `<tr>
          <td class="ins-who"><b>${esc(titleCase(r.n))}</b><span>${esc(r.t || "")}</span></td>
          <td class="num">${shortDate(r.d)}</td>
          <td>${r.c === "P" ? `<span class="ins-tag buy">▲ Compra</span>` : r.pl ? `<span class="ins-tag plan">Plan 10b5-1</span>` : `<span class="ins-tag sell">▼ Venta</span>`}</td>
          <td class="num">${num(r.sh)}</td><td class="num">${px(r.p)}</td><td class="num"><b>${money(r.v)}</b></td></tr>`).join("")}
        </tbody></table>${moreBtn("tk", rows.length)}</div>` : emptyMsg(tData ? "Sin compras ni ventas de insiders en los últimos 90 días." : `Sin operaciones de insiders registradas para ${esc(sym)} en el último año.`)}`;

    body.innerHTML = `
      <div class="ins-ticker-bar">${search}<span>Mostrando <b>${esc(sym)}</b>${cedears ? (cedearCode(sym) ? ` · <span class="ins-tag buy">CEDEAR ${esc(cedearCode(sym))}</span>` : ` · <span class="ins-tag same">No es CEDEAR en BYMA</span>`) : ""}${route.type === "stock" && route.query !== sym ? ` · <button class="ins-link" data-set="ticker:${esc(route.query)}">usar ${esc(route.query)} del gráfico</button>` : ""}</span></div>
      <div class="ins-grid two">
        ${card("🏛 Fondos", fundsData ? `13F al ${quarterLabel(fundsData.funds.map(f => f.period).sort().pop())}` : "", fundsHtml)}
        ${card("👤 Insiders", "Últimos 90 días · formularios 4", insHtml)}
      </div>`;
  }

  // ---------------------------------------------------------------- modal
  function ensureModal() {
    let modal = document.getElementById("insidersModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "insidersModal";
    modal.className = "modal hidden";
    modal.innerHTML = `
      <div class="modal-card ins-modal-card">
        <div class="modal-header">
          <h3>🏛 Insiders y fondos</h3>
          <button class="close-modal" id="btnCloseInsiders">✕</button>
        </div>
        <div class="ins-toolbar">
          <div class="ins-seg big" id="insTabs">
            <button data-tab="insiders">👤 Insiders</button>
            <button data-tab="funds">🏛 Fondos</button>
            <button data-tab="ticker">🔎 Ticker</button>
          </div>
          <div class="ins-seg" id="insDays"><button data-set="days:30">30 días</button><button data-set="days:90">90 días</button></div>
          <label class="ins-check" id="insCedearWrap" title="Mostrar solo acciones y ETF que se operan como CEDEAR en BYMA"><input type="checkbox" data-set="onlyCedear"> Solo CEDEARs</label>
          <label class="ins-check" id="insMineWrap"><input type="checkbox" data-set="onlyMine"> Solo mis listas</label>
          <label class="ins-check right" title="Marcas en el gráfico de las compras (▲) y ventas (▼) de insiders"><input type="checkbox" id="chkInsMarkers"> Marcas «I» en el gráfico</label>
          <label class="ins-check" title="Mostrar también las ventas programadas (plan 10b5-1) en el gráfico"><input type="checkbox" id="chkInsMarkersPlan"> con ventas por plan</label>
        </div>
        <div id="insBody" class="ins-body"></div>
      </div>`;
    document.body.appendChild(modal);
    const close = () => modal.classList.add("hidden");
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    modal.querySelector("#btnCloseInsiders").onclick = close;

    const mk = modal.querySelector("#chkInsMarkers"), mkp = modal.querySelector("#chkInsMarkersPlan");
    mk.checked = markersOn(); mkp.checked = planMarkersOn();
    mk.onchange = () => { localStorage.setItem("tv_ins_markers", mk.checked ? "on" : "off"); requestRedraw(); };
    mkp.onchange = () => { localStorage.setItem("tv_ins_markers_plan", mkp.checked ? "on" : "off"); requestRedraw(); };

    modal.addEventListener("click", e => {
      const tab = e.target.closest("[data-tab]");
      if (tab) { ui.tab = tab.dataset.tab; localStorage.setItem("tv_ins_tab", ui.tab); ui.more = {}; render(); return; }
      const sym = e.target.closest("[data-sym]");
      if (sym) {
        state.symbol = sym.dataset.sym;
        if (typeof renderWatchlist === "function") renderWatchlist();
        loadChartData(true);
        close();
        return;
      }
      const more = e.target.closest("[data-more]");
      if (more) { ui.more[more.dataset.more] = true; render(); return; }
      const set = e.target.closest("button[data-set]");
      if (set) {
        const [k, v] = set.dataset.set.split(":");
        ui[k] = k === "days" ? Number(v) : v;
        ui.more = {};
        render();
      }
    });
    modal.addEventListener("change", e => {
      const el = e.target.closest("[data-set]");
      if (!el) return;
      const k = el.dataset.set;
      if (el.type === "checkbox") {
        ui[k] = el.checked;
        if (k === "onlyCedear") localStorage.setItem("tv_ins_cedear", el.checked ? "on" : "off");
      }
      else { ui[k] = el.value; if (k === "fundId") localStorage.setItem("tv_ins_fund", el.value); }
      ui.more = {};
      render();
    });
    modal.addEventListener("submit", e => {
      const form = e.target.closest("[data-form='ticker']");
      if (!form) return;
      e.preventDefault();
      const v = form.querySelector("input").value.trim().toUpperCase();
      if (v) { ui.ticker = v; ui.more = {}; render(); }
    });
    return modal;
  }

  let renderSeq = 0;
  async function render() {
    const modal = ensureModal();
    modal.querySelectorAll("#insTabs [data-tab]").forEach(b => b.classList.toggle("on", b.dataset.tab === ui.tab));
    modal.querySelectorAll("#insDays [data-set]").forEach(b => b.classList.toggle("on", b.dataset.set === `days:${ui.days}`));
    modal.querySelector("#insDays").style.display = ui.tab === "insiders" ? "" : "none";
    modal.querySelector("#insMineWrap").style.display = ui.tab === "ticker" ? "none" : "";
    modal.querySelector("#insMineWrap input").checked = ui.onlyMine;
    modal.querySelector("#insCedearWrap").style.display = ui.tab === "ticker" ? "none" : "";
    modal.querySelector("#insCedearWrap input").checked = ui.onlyCedear;
    const body = modal.querySelector("#insBody");
    if (!cedears) await loadCedears();
    const seq = ++renderSeq;
    const target = document.createElement("div");
    if (!body.children.length) body.innerHTML = `<div class="ins-empty">Cargando…</div>`;
    try {
      if (ui.tab === "funds") await renderFunds(target);
      else if (ui.tab === "ticker") await renderTicker(target);
      else await renderInsiders(target);
    } catch (err) {
      console.warn("Insiders:", err);
      target.innerHTML = emptyMsg(`No se pudieron mostrar los datos: ${esc(err.message)}`);
    }
    if (seq !== renderSeq) return;
    const scroll = body.scrollTop;
    body.innerHTML = target.innerHTML;
    body.scrollTop = scroll;
  }

  function open() {
    const route = resolveSymbolRouting(state.symbol || "");
    if (route.type === "stock") ui.ticker = route.query;
    ensureModal().classList.remove("hidden");
    render();
  }

  // ---------------------------------------------------------------- marcas «I»
  let chartRows = { sym: "", rows: null };
  function ensureChartRows(sym) {
    if (chartRows.sym === sym) return chartRows.rows;
    chartRows = { sym, rows: null };
    getJson(tickerUrl(sym)).then(d => {
      if (chartRows.sym !== sym) return;
      chartRows.rows = d ? d.rows : [];
      requestRedraw();
    });
    return null;
  }

  function candleIndexAt(t) {
    const c = state.candles;
    if (!c.length || t < c[0].time) return -1;
    let lo = 0, hi = c.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (c[mid].time <= t) lo = mid; else hi = mid - 1; }
    if (t - c[lo].time > 3 * 86400 + getTimeframeSeconds(state.timeframe)) return -1;
    return lo;
  }

  function renderMarkers(plotRightX) {
    markers = [];
    if (!markersOn() || !state.candles.length) return;
    const route = resolveSymbolRouting(state.symbol || "");
    if (route.type !== "stock") return;
    const rows = ensureChartRows(route.query);
    if (!rows || !rows.length) return;
    const showPlan = planMarkersOn();
    const ts = chart.timeScale();
    const groups = new Map(); // índice de vela + tipo -> filas
    rows.forEach(r => {
      if (r.c === "S" && r.pl && !showPlan) return;
      const idx = candleIndexAt(Math.floor(Date.parse(`${r.d}T14:30:00Z`) / 1000));
      if (idx < 0) return;
      const key = `${idx}|${r.c}`;
      if (!groups.has(key)) groups.set(key, { idx, c: r.c, rows: [] });
      groups.get(key).rows.push(r);
    });
    if (!groups.size) return;
    const paneH = typeof chart.paneSize === "function" ? chart.paneSize().height : overlayCanvas.getBoundingClientRect().height - 28;
    // Encima de la fila de la «E» de resultados.
    const yBuy = paneH - 34, ySell = paneH - 34;
    ctx.save();
    groups.forEach(g => {
      const x = ts.logicalToCoordinate(g.idx);
      if (x === null || x < -MARK_R || x > plotRightX + MARK_R) return;
      const buy = g.c === "P";
      const allPlan = !buy && g.rows.every(r => r.pl);
      const color = buy ? "#26a69a" : allPlan ? "#787b86" : "#ef5350";
      const y = buy ? yBuy : ySell;
      const big = g.rows.reduce((s, r) => s + r.v, 0) >= 1e6;
      const r = big ? MARK_R + 1.5 : MARK_R;
      ctx.beginPath();
      if (buy) { ctx.moveTo(x, y - r); ctx.lineTo(x + r, y + r * 0.8); ctx.lineTo(x - r, y + r * 0.8); }
      else { ctx.moveTo(x, y + r); ctx.lineTo(x + r, y - r * 0.8); ctx.lineTo(x - r, y - r * 0.8); }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.92;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(11, 14, 20, 0.9)";
      ctx.stroke();
      markers.push({ x, y, g });
    });
    ctx.restore();
  }

  let tip = null;
  function ensureTip() {
    if (tip) return tip;
    tip = document.createElement("div");
    tip.className = "ins-tip hidden";
    document.getElementById("mainChartWrapper").appendChild(tip);
    return tip;
  }
  function showTip(m) {
    const el = ensureTip();
    const rows = m.g.rows.slice().sort((a, b) => b.v - a.v);
    const buy = m.g.c === "P";
    el.innerHTML = `
      <div class="ins-tip-title"><span class="ins-tip-badge ${buy ? "buy" : "sell"}">I</span>${buy ? "Compra" : "Venta"} de insiders · ${shortDate(rows[0].d)}</div>
      ${rows.slice(0, 6).map(r => `
        <div class="ins-tip-row">
          <div><b>${esc(titleCase(r.n))}</b><span>${esc(r.t || "")}${r.pl ? " · plan 10b5-1" : ""}</span></div>
          <div class="num"><b>${money(r.v)}</b><span>${num(r.sh)} a ${px(r.p)}</span></div>
        </div>`).join("")}
      ${rows.length > 6 ? `<div class="ins-tip-more">y ${rows.length - 6} más</div>` : ""}`;
    el.classList.remove("hidden");
    const wrap = document.getElementById("mainChartWrapper").getBoundingClientRect();
    const w = el.offsetWidth, h = el.offsetHeight;
    el.style.left = `${Math.max(6, Math.min(wrap.width - w - 70, m.x - w / 2))}px`;
    el.style.top = `${Math.max(6, m.y - h - 14)}px`;
  }
  function hideTip() { if (tip) tip.classList.add("hidden"); }
  const markerAt = (x, y) => markers.find(m => Math.abs(m.x - x) <= MARK_R + 5 && Math.abs(m.y - y) <= MARK_R + 6) || null;

  chartContainer.addEventListener("mousemove", e => {
    if (!markers.length) return hideTip();
    const r = chartContainer.getBoundingClientRect();
    const m = markerAt(e.clientX - r.left, e.clientY - r.top);
    if (m) showTip(m); else hideTip();
  });
  chartContainer.addEventListener("mouseleave", hideTip);
  chart.subscribeClick(param => {
    if (!param.point) return;
    const m = markerAt(param.point.x, param.point.y);
    if (m) showTip(m); else hideTip();
  });

  const origRender = window.renderOverlay;
  window.renderOverlay = function () {
    origRender.apply(this, arguments);
    const rect = overlayCanvas.getBoundingClientRect();
    const plotRightX = typeof chart.paneSize === "function" ? chart.paneSize().width : rect.width - 62;
    try { renderMarkers(plotRightX); } catch (err) { console.warn("Insiders:", err); }
  };

  window.Insiders = { open, _test: { files, ui, markers: () => markers, aggregate } };
  requestRedraw();
})();
