// ============================================================================
// EARNINGS Y ANALISTAS — se descarga solo si hay clave de Finnhub o FMP.
//  · "E" en el gráfico (acciones) en cada fecha de resultados, con tarjeta de detalle.
//  · Ficha del símbolo: próximos resultados, precio objetivo y recomendaciones.
//  · Calendario semanal de resultados (botón 📅 Earnings, junto a Research).
// Fuentes: Finnhub (calendario, estimaciones, recomendaciones) y FMP (precio
// objetivo de consenso e historial de resultados). Todo se guarda en caché
// para no gastar el límite diario de los planes gratis.
// Al modificar este archivo, subir su versión en LAZY_MODULES (app.js).
// ============================================================================
(function () {
  "use strict";
  if (window.Earnings) return;

  const SYMBOL_TTL_MS = 6 * 3600 * 1000;   // datos por símbolo: 6 h
  const WEEK_TTL_MS = 60 * 60 * 1000;      // calendario semanal: 1 h
  const MAX_PER_DAY = 14;                  // empresas "importantes" por día
  const MARKER_R = 9;

  const symData = new Map();   // sym -> { events, rec, target, savedAt }
  const pending = new Map();   // sym -> Promise
  const weekCache = new Map(); // monday -> { rows, savedAt }
  let markers = [];            // posiciones dibujadas (para hover / clic)

  const keys = () => ({ fh: state.apis.finnhubKey, fmp: state.apis.fmpKey });
  const num = v => (v === null || v === undefined || v === "" || !isFinite(Number(v)) ? null : Number(v));
  const esc = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const isoDay = d => d.toISOString().slice(0, 10);
  const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return isoDay(d); };

  function fmtDateEs(iso, withYear = true) {
    const d = new Date(iso + "T12:00:00Z");
    const s = d.toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
    return withYear ? `${s} '${String(d.getUTCFullYear()).slice(2)}` : s;
  }
  function fmtBig(v) {
    if (v === null) return "--";
    const a = Math.abs(v);
    if (a >= 1e12) return `${(v / 1e12).toFixed(2)} T`;
    if (a >= 1e9) return `${(v / 1e9).toFixed(2)} B`;
    if (a >= 1e6) return `${(v / 1e6).toFixed(1)} M`;
    if (a >= 1e3) return `${(v / 1e3).toFixed(1)} K`;
    return v.toFixed(2);
  }
  const fmtEps = v => (v === null ? "--" : v.toFixed(2));
  const hourInfo = h => h === "bmo" ? { icon: "☀", txt: "antes de la apertura" }
    : h === "amc" ? { icon: "☾", txt: "después del cierre" }
    : h === "dmh" ? { icon: "◐", txt: "durante la sesión" }
    : { icon: "", txt: "horario sin confirmar" };
  function surprise(act, est) {
    if (act === null || est === null || est === 0) return null;
    return ((act - est) / Math.abs(est)) * 100;
  }

  async function getJson(url) {
    const res = await fetch(url);
    if (res.status === 401 || res.status === 403) throw new Error("clave inválida o sin permiso para este dato");
    if (res.status === 429) throw new Error("límite de pedidos alcanzado, probá en un rato");
    if (!res.ok) throw new Error(`error ${res.status}`);
    return res.json();
  }

  // ---------------------------------------------------------------- caché
  function loadCached(sym) {
    if (symData.has(sym)) return symData.get(sym);
    try {
      const raw = JSON.parse(localStorage.getItem(`tv_earn_${sym}`) || "null");
      if (raw) { symData.set(sym, raw); return raw; }
    } catch {}
    return null;
  }
  function saveCached(sym, data) {
    symData.set(sym, data);
    try { localStorage.setItem(`tv_earn_${sym}`, JSON.stringify(data)); } catch {}
  }

  // ---------------------------------------------------------------- datos por símbolo
  async function fetchSymbol(sym) {
    const { fh, fmp } = keys();
    const today = isoDay(new Date());
    const tasks = {
      fhCal: fh ? getJson(`https://finnhub.io/api/v1/calendar/earnings?from=${addDays(today, -730)}&to=${addDays(today, 180)}&symbol=${encodeURIComponent(sym)}&token=${fh}`).catch(e => ({ _err: e.message })) : null,
      fhRec: fh ? getJson(`https://finnhub.io/api/v1/stock/recommendation?symbol=${encodeURIComponent(sym)}&token=${fh}`).catch(e => ({ _err: e.message })) : null,
      fmpEarn: fmp ? getJson(`https://financialmodelingprep.com/stable/earnings?symbol=${encodeURIComponent(sym)}&limit=16&apikey=${fmp}`).catch(e => ({ _err: e.message })) : null,
      fmpTgt: fmp ? getJson(`https://financialmodelingprep.com/stable/price-target-consensus?symbol=${encodeURIComponent(sym)}&apikey=${fmp}`).catch(e => ({ _err: e.message })) : null
    };
    const names = Object.keys(tasks);
    const results = await Promise.all(names.map(n => tasks[n]));
    const r = Object.fromEntries(names.map((n, i) => [n, results[i]]));

    // Fechas de resultados: se combinan las dos fuentes por fecha.
    const byDate = new Map();
    const fhRows = r.fhCal && Array.isArray(r.fhCal.earningsCalendar) ? r.fhCal.earningsCalendar : [];
    fhRows.forEach(e => {
      byDate.set(e.date, {
        date: e.date, hour: e.hour || "", quarter: e.quarter || null, year: e.year || null,
        epsEst: num(e.epsEstimate), epsAct: num(e.epsActual),
        revEst: num(e.revenueEstimate), revAct: num(e.revenueActual)
      });
    });
    (Array.isArray(r.fmpEarn) ? r.fmpEarn : []).forEach(e => {
      if (!e || !e.date) return;
      const cur = byDate.get(e.date) || { date: e.date, hour: "", quarter: null, year: null, epsEst: null, epsAct: null, revEst: null, revAct: null };
      if (cur.epsEst === null) cur.epsEst = num(e.epsEstimated);
      if (cur.epsAct === null) cur.epsAct = num(e.epsActual);
      if (cur.revEst === null) cur.revEst = num(e.revenueEstimated);
      if (cur.revAct === null) cur.revAct = num(e.revenueActual);
      byDate.set(e.date, cur);
    });
    const events = [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));

    const recArr = Array.isArray(r.fhRec) ? r.fhRec : [];
    const rec = recArr.length ? [...recArr].sort((a, b) => b.period.localeCompare(a.period))[0] : null;
    const tgtRow = Array.isArray(r.fmpTgt) ? r.fmpTgt[0] : null;
    const target = tgtRow && num(tgtRow.targetConsensus) ? {
      consensus: num(tgtRow.targetConsensus), median: num(tgtRow.targetMedian),
      high: num(tgtRow.targetHigh), low: num(tgtRow.targetLow)
    } : null;

    const errors = [];
    if (r.fhCal && r.fhCal._err) errors.push(`Finnhub: ${r.fhCal._err}`);
    if (r.fmpTgt && r.fmpTgt._err) errors.push(`FMP: ${r.fmpTgt._err}`);
    return { events, rec, target, errors, savedAt: Date.now() };
  }

  function ensure(sym) {
    if (!sym || (!keys().fh && !keys().fmp)) return null;
    const cached = loadCached(sym);
    const fresh = cached && Date.now() - cached.savedAt < SYMBOL_TTL_MS;
    if (!fresh && !pending.has(sym)) {
      const p = fetchSymbol(sym)
        .then(data => {
          saveCached(sym, data);
          if (typeof requestRedraw === "function") requestRedraw();
          if (typeof renderSymbolDetail === "function") renderSymbolDetail();
        })
        .catch(err => console.warn("Earnings:", err))
        .finally(() => pending.delete(sym));
      pending.set(sym, p);
    }
    return cached;
  }

  function stockSymbolOnChart() {
    const route = resolveSymbolRouting(state.symbol);
    return route.type === "stock" ? route.query : null;
  }

  // ---------------------------------------------------------------- "E" en el gráfico
  function eventTime(ev) {
    // Hora aproximada del anuncio en UTC (para ubicar la vela correcta).
    const h = ev.hour === "bmo" ? "12:00" : ev.hour === "amc" ? "21:00" : "16:00";
    return Math.floor(new Date(`${ev.date}T${h}:00Z`).getTime() / 1000);
  }
  function weekdaysBetween(fromSec, toSec) {
    let n = 0;
    const d = new Date(fromSec * 1000);
    d.setUTCHours(12, 0, 0, 0);
    const end = new Date(toSec * 1000);
    end.setUTCHours(12, 0, 0, 0);
    while (d < end) {
      d.setUTCDate(d.getUTCDate() + 1);
      const wd = d.getUTCDay();
      if (wd !== 0 && wd !== 6) n++;
    }
    return n;
  }
  function eventX(ev, candles) {
    const t = eventTime(ev);
    const first = candles[0], last = candles[candles.length - 1];
    if (t < first.time) return null;
    const ts = chart.timeScale();
    if (t <= last.time + getTimeframeSeconds(state.timeframe)) {
      // Última vela que empieza antes del anuncio (búsqueda binaria).
      let lo = 0, hi = candles.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (candles[mid].time <= t) lo = mid; else hi = mid - 1;
      }
      return ts.logicalToCoordinate(lo);
    }
    // Futuro: se estima cuántas velas faltan (días hábiles × velas por día).
    const tf = state.timeframe;
    const days = weekdaysBetween(last.time, t);
    let bars;
    if (tf === "1D") bars = days;
    else if (tf === "1W") bars = Math.ceil(days / 5);
    else if (tf === "1M" || tf === "1Y") bars = Math.ceil(days / 21);
    else bars = Math.max(1, Math.round(days * (16 * 3600) / getTimeframeSeconds(tf)));
    return ts.logicalToCoordinate(candles.length - 1 + Math.max(1, bars));
  }

  function render(plotRightX) {
    markers = [];
    const sym = stockSymbolOnChart();
    if (!sym || !state.candles.length) return;
    const data = ensure(sym);
    if (!data || !data.events.length) return;
    const paneH = typeof chart.paneSize === "function" ? chart.paneSize().height : overlayCanvas.getBoundingClientRect().height - 28;
    const y = paneH - MARKER_R - 6;
    const today = isoDay(new Date());
    const nextEv = data.events.find(e => e.date >= today);

    data.events.forEach(ev => {
      const x = eventX(ev, state.candles);
      if (x === null || x < -MARKER_R || x > plotRightX + MARKER_R) return;
      const upcoming = ev.date >= today && ev.epsAct === null;
      const sp = surprise(ev.epsAct, ev.epsEst);
      const ring = upcoming ? "#e040fb" : sp === null ? "#787b86" : sp >= 0 ? "#26a69a" : "#ef5350";

      if (ev === nextEv && upcoming) {
        ctx.save();
        ctx.strokeStyle = "rgba(224, 64, 251, 0.75)";
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y - MARKER_R); ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(x, y, MARKER_R, 0, Math.PI * 2);
      ctx.fillStyle = upcoming ? "#e040fb" : "rgba(16, 20, 29, 0.95)";
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = ring;
      ctx.stroke();
      ctx.fillStyle = upcoming ? "#ffffff" : ring;
      ctx.font = "700 11px -apple-system, BlinkMacSystemFont, Roboto, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("E", x, y + 0.5);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      markers.push({ x, y, ev });
    });
  }

  // ---------------------------------------------------------------- tarjeta de la "E"
  let card = null;
  function ensureCard() {
    if (card) return card;
    card = document.createElement("div");
    card.className = "earn-card hidden";
    document.getElementById("mainChartWrapper").appendChild(card);
    return card;
  }
  function cardHtml(ev) {
    const hi = hourInfo(ev.hour);
    const epsSp = surprise(ev.epsAct, ev.epsEst);
    const revSp = surprise(ev.revAct, ev.revEst);
    const spHtml = sp => sp === null ? "" : `<span class="${sp >= 0 ? "pos" : "neg"}">${sp >= 0 ? "+" : ""}${sp.toFixed(1)}%</span>`;
    const reported = ev.epsAct !== null || ev.revAct !== null;
    const period = ev.quarter && ev.year ? `T${ev.quarter} ${ev.year} (fiscal)` : "--";
    return `
      <div class="earn-card-title"><span class="earn-badge">E</span> Resultados ${reported ? "publicados" : "próximos"}</div>
      <div class="earn-row"><span>Fecha</span><b>${fmtDateEs(ev.date)} ${hi.icon}</b></div>
      <div class="earn-row"><span>Horario</span><b>${hi.txt}</b></div>
      <div class="earn-row"><span>Período</span><b>${period}</b></div>
      <div class="earn-sec">BENEFICIO POR ACCIÓN (BPA)</div>
      <div class="earn-row"><span>Estimación</span><b>${fmtEps(ev.epsEst)}</b></div>
      ${reported ? `<div class="earn-row"><span>Real</span><b>${fmtEps(ev.epsAct)} ${spHtml(epsSp)}</b></div>` : ""}
      <div class="earn-sec">INGRESOS</div>
      <div class="earn-row"><span>Estimación</span><b>${fmtBig(ev.revEst)}</b></div>
      ${reported ? `<div class="earn-row"><span>Real</span><b>${fmtBig(ev.revAct)} ${spHtml(revSp)}</b></div>` : ""}`;
  }
  function showCardFor(m) {
    const el = ensureCard();
    el.innerHTML = cardHtml(m.ev);
    el.classList.remove("hidden");
    const wrap = document.getElementById("mainChartWrapper").getBoundingClientRect();
    const w = el.offsetWidth, h = el.offsetHeight;
    const left = Math.max(6, Math.min(wrap.width - w - 70, m.x - w / 2));
    el.style.left = `${left}px`;
    el.style.top = `${Math.max(6, m.y - h - 16)}px`;
  }
  function hideCard() { if (card) card.classList.add("hidden"); }
  function markerAt(px, py) {
    return markers.find(m => Math.hypot(m.x - px, m.y - py) <= MARKER_R + 6) || null;
  }

  chartContainer.addEventListener("mousemove", e => {
    if (!markers.length) return;
    const r = chartContainer.getBoundingClientRect();
    const m = markerAt(e.clientX - r.left, e.clientY - r.top);
    if (m) showCardFor(m); else hideCard();
  });
  chartContainer.addEventListener("mouseleave", hideCard);
  chart.subscribeClick(param => {
    if (!param.point) return;
    const m = markerAt(param.point.x, param.point.y);
    if (m) showCardFor(m); else hideCard();
  });

  // ---------------------------------------------------------------- ficha del símbolo
  function detailHtml(sym, price) {
    if (!keys().fh && !keys().fmp) return "";
    const data = ensure(sym);
    if (!data) return `<div class="sd-an"><div class="sd-an-title">Analistas</div><div class="sd-msg">Cargando…</div></div>`;
    const today = isoDay(new Date());
    const next = data.events.find(e => e.date >= today && e.epsAct === null);
    let html = "";

    if (next) {
      const hi = hourInfo(next.hour);
      const daysLeft = Math.round((new Date(next.date + "T12:00:00Z") - new Date(today + "T12:00:00Z")) / 86400000);
      const when = daysLeft === 0 ? "hoy" : daysLeft === 1 ? "mañana" : `en ${daysLeft} días`;
      html += `
        <div class="sd-earn">
          <span class="earn-badge">E</span>
          <div><b>Próximos resultados: ${fmtDateEs(next.date, false)}</b> ${hi.icon}<br>
          <span class="sd-muted">${hi.txt} · ${when}${next.epsEst !== null ? ` · BPA est. ${fmtEps(next.epsEst)}` : ""}${next.revEst !== null ? ` · Ingresos est. ${fmtBig(next.revEst)}` : ""}</span></div>
        </div>`;
    }

    const t = data.target;
    const rec = data.rec;
    if (t || rec) {
      html += `<div class="sd-an"><div class="sd-an-title">Analistas</div>`;
      if (t) {
        const up = price ? ((t.consensus - price) / price) * 100 : null;
        const lo = Math.min(t.low ?? t.consensus, price || Infinity);
        const hiP = Math.max(t.high ?? t.consensus, price || -Infinity);
        const span = Math.max(1e-9, hiP - lo);
        const pos = v => `${(((v - lo) / span) * 100).toFixed(1)}%`;
        html += `
          <div class="sd-tgt-row">
            <span>Precio objetivo (consenso)</span>
            <b>${fmtPriceDetail(t.consensus)} ${up !== null ? `<span class="${up >= 0 ? "pos" : "neg"}">${up >= 0 ? "+" : ""}${up.toFixed(1)}%</span>` : ""}</b>
          </div>
          <div class="sd-tgt-bar">
            <span class="sd-tgt-range" style="left:${pos(t.low ?? t.consensus)}; right:${(100 - parseFloat(pos(t.high ?? t.consensus))).toFixed(1)}%"></span>
            <span class="sd-tgt-mark cons" style="left:${pos(t.consensus)}" title="Consenso"></span>
            ${price ? `<span class="sd-tgt-mark now" style="left:${pos(price)}" title="Precio actual"></span>` : ""}
          </div>
          <div class="sd-range"><span>Mín. ${fmtPriceDetail(t.low)}</span><span>◆ actual · ▮ consenso</span><span>Máx. ${fmtPriceDetail(t.high)}</span></div>`;
      }
      if (rec) {
        const parts = [
          ["Compra fuerte", rec.strongBuy || 0, "#00897b"],
          ["Compra", rec.buy || 0, "#26a69a"],
          ["Mantener", rec.hold || 0, "#787b86"],
          ["Venta", rec.sell || 0, "#ef5350"],
          ["Venta fuerte", rec.strongSell || 0, "#b71c1c"]
        ];
        const total = parts.reduce((s, p) => s + p[1], 0);
        if (total > 0) {
          const score = ((rec.strongBuy || 0) * 2 + (rec.buy || 0) - (rec.sell || 0) - (rec.strongSell || 0) * 2) / total;
          const verdict = score >= 1.2 ? ["Compra fuerte", "pos"] : score >= 0.4 ? ["Compra", "pos"] : score > -0.4 ? ["Mantener", "flat"] : score > -1.2 ? ["Venta", "neg"] : ["Venta fuerte", "neg"];
          html += `
            <div class="sd-tgt-row"><span>Recomendación (${total} analistas)</span><b class="sd-verdict ${verdict[1]}">${verdict[0]}</b></div>
            <div class="sd-rec-bar">${parts.filter(p => p[1] > 0).map(p => `<span style="flex:${p[1]};background:${p[2]}" title="${p[0]}: ${p[1]}"></span>`).join("")}</div>
            <div class="sd-rec-legend">${parts.filter(p => p[1] > 0).map(p => `<span><i style="background:${p[2]}"></i>${p[0]} ${p[1]}</span>`).join("")}</div>`;
        }
      }
      html += `</div>`;
    } else if (data.errors && data.errors.length) {
      html += `<div class="sd-an"><div class="sd-an-title">Analistas</div><div class="sd-msg">${esc(data.errors.join(" · "))}</div></div>`;
    }
    return html;
  }

  // ---------------------------------------------------------------- calendario semanal
  function mondayOf(iso) {
    const d = new Date(iso + "T12:00:00Z");
    const wd = d.getUTCDay();
    d.setUTCDate(d.getUTCDate() + (wd === 0 ? 1 : wd === 6 ? 2 : 1 - wd));
    return isoDay(d);
  }
  let calWeek = mondayOf(isoDay(new Date()));
  let calOnlyMine = false;

  function myWatchSymbols() {
    const set = new Set();
    const prof = getCurrentProfile();
    Object.values(prof.watchlists || {}).forEach(list => (list || []).forEach(s => {
      set.add(s);
      const r = resolveSymbolRouting(s);
      if (r.type === "stock") set.add(r.query);
    }));
    return set;
  }

  async function fetchWeek(monday) {
    const c = weekCache.get(monday);
    if (c && Date.now() - c.savedAt < WEEK_TTL_MS) return c.rows;
    const { fh, fmp } = keys();
    const friday = addDays(monday, 4);
    let rows = [];
    if (fh) {
      const j = await getJson(`https://finnhub.io/api/v1/calendar/earnings?from=${monday}&to=${friday}&token=${fh}`);
      rows = (j.earningsCalendar || []).map(e => ({
        symbol: e.symbol, date: e.date, hour: e.hour || "",
        epsEst: num(e.epsEstimate), epsAct: num(e.epsActual),
        revEst: num(e.revenueEstimate), revAct: num(e.revenueActual)
      }));
    } else if (fmp) {
      const j = await getJson(`https://financialmodelingprep.com/stable/earnings-calendar?from=${monday}&to=${friday}&apikey=${fmp}`);
      rows = (Array.isArray(j) ? j : []).map(e => ({
        symbol: e.symbol, date: e.date, hour: "",
        epsEst: num(e.epsEstimated), epsAct: num(e.epsActual),
        revEst: num(e.revenueEstimated), revAct: num(e.revenueActual)
      }));
    } else {
      throw new Error("Falta la clave de Finnhub o FMP en 🔑 APIs");
    }
    // Solo acciones de EE. UU. (sin puntos ni sufijos de otras bolsas).
    rows = rows.filter(r => r.symbol && /^[A-Z]{1,5}$/.test(r.symbol));
    weekCache.set(monday, { rows, savedAt: Date.now() });
    return rows;
  }

  function ensureCalendarModal() {
    let modal = document.getElementById("earningsModal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "earningsModal";
    modal.className = "modal hidden";
    modal.innerHTML = `
      <div class="modal-card earn-modal-card">
        <div class="modal-header">
          <h3>📅 Calendario de resultados</h3>
          <button class="close-modal" id="btnCloseEarnings">✕</button>
        </div>
        <div class="earn-toolbar">
          <button class="btn-secondary" id="btnEarnPrev" title="Semana anterior">‹</button>
          <span id="earnWeekLabel" class="earn-week-label"></span>
          <button class="btn-secondary" id="btnEarnNext" title="Semana siguiente">›</button>
          <button class="btn-secondary" id="btnEarnToday">Esta semana</button>
          <label class="checkbox-row earn-only-mine"><input type="checkbox" id="chkEarnMine" /> Solo mis listas</label>
        </div>
        <div class="earn-legend">☀ antes de la apertura · ☾ después del cierre · ★ está en tus listas · ordenadas por ingresos estimados (tamaño de la empresa)</div>
        <div id="earnWeekBody" class="earn-week"></div>
      </div>`;
    document.body.appendChild(modal);
    const close = () => modal.classList.add("hidden");
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    modal.querySelector("#btnCloseEarnings").onclick = close;
    modal.querySelector("#btnEarnPrev").onclick = () => { calWeek = addDays(calWeek, -7); renderCalendar(); };
    modal.querySelector("#btnEarnNext").onclick = () => { calWeek = addDays(calWeek, 7); renderCalendar(); };
    modal.querySelector("#btnEarnToday").onclick = () => { calWeek = mondayOf(isoDay(new Date())); renderCalendar(); };
    modal.querySelector("#chkEarnMine").onchange = e => { calOnlyMine = e.target.checked; renderCalendar(); };
    modal.querySelector("#earnWeekBody").addEventListener("click", e => {
      const row = e.target.closest("[data-sym]");
      if (row) {
        state.symbol = row.dataset.sym;
        if (typeof renderWatchlist === "function") renderWatchlist();
        loadChartData(true);
        close();
        return;
      }
      const more = e.target.closest("[data-more]");
      if (more) { more.closest(".earn-day").classList.add("show-all"); more.remove(); }
    });
    return modal;
  }

  async function renderCalendar() {
    const modal = ensureCalendarModal();
    const body = modal.querySelector("#earnWeekBody");
    const friday = addDays(calWeek, 4);
    modal.querySelector("#earnWeekLabel").textContent = `Semana del ${fmtDateEs(calWeek, false)} al ${fmtDateEs(friday, false)}`;
    body.innerHTML = `<div class="sd-msg">Cargando…</div>`;
    const weekAsked = calWeek;
    let rows;
    try {
      rows = await fetchWeek(weekAsked);
    } catch (err) {
      body.innerHTML = `<div class="sd-msg">No se pudo cargar el calendario: ${esc(err.message)}</div>`;
      return;
    }
    if (weekAsked !== calWeek) return;
    const mine = myWatchSymbols();
    const today = isoDay(new Date());
    const days = [0, 1, 2, 3, 4].map(i => addDays(weekAsked, i));

    body.innerHTML = days.map(day => {
      let list = rows.filter(r => r.date === day);
      if (calOnlyMine) list = list.filter(r => mine.has(r.symbol));
      // Importancia: primero las de tus listas, luego por ingresos estimados.
      list.sort((a, b) => (mine.has(b.symbol) - mine.has(a.symbol)) || ((b.revEst || 0) - (a.revEst || 0)));
      if (!calOnlyMine) list = list.filter(r => mine.has(r.symbol) || (r.revEst || 0) > 0);
      const items = list.map((r, i) => {
        const hi = hourInfo(r.hour);
        const reported = r.epsAct !== null;
        const sp = surprise(r.epsAct, r.epsEst);
        const cat = SYMBOL_CATALOG.find(s => s.symbol === r.symbol);
        return `
          <div class="earn-item${i >= MAX_PER_DAY ? " extra" : ""}${mine.has(r.symbol) ? " mine" : ""}" data-sym="${esc(r.symbol)}" title="${esc(cat ? cat.name : r.symbol)} — abrir en el gráfico">
            <div class="earn-item-top">
              <b>${mine.has(r.symbol) ? "★ " : ""}${esc(r.symbol)}</b>
              <span class="earn-hour" title="${hi.txt}">${hi.icon}</span>
            </div>
            <div class="earn-item-sub">
              ${reported
                ? `BPA ${fmtEps(r.epsAct)} <span class="${sp === null ? "" : sp >= 0 ? "pos" : "neg"}">${sp === null ? "" : `(${sp >= 0 ? "+" : ""}${sp.toFixed(0)}%)`}</span>`
                : `BPA est. ${fmtEps(r.epsEst)}`}
              · ${fmtBig(reported && r.revAct !== null ? r.revAct : r.revEst)}
            </div>
          </div>`;
      }).join("");
      const extra = list.length > MAX_PER_DAY ? `<button class="earn-more" data-more="1">+ ${list.length - MAX_PER_DAY} más</button>` : "";
      return `
        <div class="earn-day${day === today ? " today" : ""}">
          <div class="earn-day-head">${fmtDateEs(day, false)}<span>${list.length}</span></div>
          <div class="earn-day-list">${items || `<div class="earn-empty">Sin resultados</div>`}${extra}</div>
        </div>`;
    }).join("");
  }

  function openCalendar() {
    if (!keys().fh && !keys().fmp) {
      setStatus("Cargá tu clave de Finnhub (o FMP) en 🔑 APIs para ver el calendario de resultados", "warn");
      document.getElementById("btnApiSettings").click();
      return;
    }
    ensureCalendarModal().classList.remove("hidden");
    renderCalendar();
  }

  // ---------------------------------------------------------------- integración
  const origRender = window.renderOverlay;
  window.renderOverlay = function () {
    origRender.apply(this, arguments);
    const rect = overlayCanvas.getBoundingClientRect();
    const plotRightX = typeof chart.paneSize === "function" ? chart.paneSize().width : rect.width - 62;
    try { render(plotRightX); } catch (err) { console.warn("Earnings:", err); }
  };

  function reset() {
    symData.clear();
    weekCache.clear();
    Object.keys(localStorage).filter(k => k.startsWith("tv_earn_")).forEach(k => localStorage.removeItem(k));
    if (typeof requestRedraw === "function") requestRedraw();
    if (typeof renderSymbolDetail === "function") renderSymbolDetail();
  }

  window.Earnings = { openCalendar, detailHtml, reset, ensure, _test: { symData, weekCache, fetchWeek, render, markers: () => markers } };
  if (typeof requestRedraw === "function") requestRedraw();
  if (typeof renderSymbolDetail === "function") renderSymbolDetail();
})();
