// ============================================================================
// DERIVADOS CRIPTO — Open Interest, Funding y Liquidaciones (Binance Futures,
// datos públicos, sin claves). Se descarga solo si el perfil tiene el indicador.
//   · OI: historial de /futures/data/openInterestHist (últimos 30 días) + valor actual.
//   · Funding: historial de /fapi/v1/fundingRate + tasa en curso de /premiumIndex.
//   · Liquidaciones: stream en vivo !forceOrder@arr. Binance no da historial
//     público: se acumulan desde que la terminal está abierta (se guardan 24 h).
// Al modificar este archivo, subir su versión en LAZY_MODULES (app.js).
// ============================================================================
(function () {
  "use strict";
  if (window.Derivs) return;

  const DEFAULT_DERIVS_CFG = {
    showOI: true,
    showFunding: true,
    showLiqPane: true,
    showLiqOnChart: true,
    liqMinUsd: 25000,        // liquidaciones menores no se dibujan en el gráfico
    oiColor: "#f0b90b",
    longLiqColor: "#ff5252",  // posiciones LONG liquidadas (órdenes de venta forzada)
    shortLiqColor: "#00e676", // posiciones SHORT liquidadas (órdenes de compra forzada)
    visibleTimeframes: [...ALL_TIMEFRAMES]
  };
  const FAPI = "https://fapi.binance.com";
  const LIQ_STORE_KEY = "tv_derivs_liqs";
  const LIQ_KEEP_MS = 24 * 3600 * 1000;

  const data = new Map();   // símbolo spot → { fut, oi:[], oiNow, funding:[], fundNow, nextFunding, fetchedAt, error }
  const liqs = new Map();   // símbolo de futuros → [{ t, price, usd, long }]
  let loading = null;
  let ws = null, wsRetry = 0;
  state.derivsPaneHeight = parseInt(localStorage.getItem("tv_derivs_height") || "150", 10);

  // ---------------------------------------------------------------- utilidades
  function getInd() {
    const prof = getCurrentProfile();
    return prof && Array.isArray(prof.indicators) ? prof.indicators.find(i => i.type === "DERIVS") : null;
  }
  function cfgOf(ind) { return { ...DEFAULT_DERIVS_CFG, ...(ind || {}) }; }
  function isActive(ind) { return ind && ind.visible !== false && isVisibleInTimeframe(ind); }
  function isCrypto() { return resolveSymbolRouting(state.symbol || "").type === "crypto"; }
  function spotSym() { return resolveSymbolRouting(state.symbol || "").query; }
  function fUsd(v) {
    const a = Math.abs(v), s = v < 0 ? "−" : "";
    if (a >= 1e9) return `${s}$${(a / 1e9).toFixed(2)}B`;
    if (a >= 1e6) return `${s}$${(a / 1e6).toFixed(1)}M`;
    if (a >= 1e3) return `${s}$${(a / 1e3).toFixed(0)}K`;
    return `${s}$${a.toFixed(0)}`;
  }
  function fQty(v) {
    const a = Math.abs(v);
    if (a >= 1e9) return `${(v / 1e9).toFixed(2)}B`;
    if (a >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
    if (a >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
    return v.toFixed(a >= 10 ? 0 : 2);
  }
  const fPct = (v, d = 4) => `${v >= 0 ? "+" : ""}${(v * 100).toFixed(d)}%`;
  function oiPeriod(tf) {
    return { "1m": "5m", "5m": "5m", "15m": "15m", "30m": "30m", "1h": "1h", "4h": "4h" }[tf] || "1d";
  }
  async function getJson(url) {
    const res = await fetch(url);
    if (!res.ok) { const e = new Error(`Binance Futures respondió ${res.status}`); e.status = res.status; throw e; }
    return res.json();
  }

  // ------------------------------------------------------------- descarga
  // El símbolo de futuros puede ser distinto (p. ej. PEPEUSDT → 1000PEPEUSDT).
  async function resolveFutures(sym) {
    for (const cand of [sym, `1000${sym}`]) {
      try {
        const p = await getJson(`${FAPI}/fapi/v1/premiumIndex?symbol=${cand}`);
        if (p && p.symbol) return { fut: cand, premium: p, mult: cand.startsWith("1000") && cand !== sym ? 1000 : 1 };
      } catch (err) {
        if (err.status !== 400) throw err;
      }
    }
    return null;
  }

  async function refresh(force = false) {
    const ind = getInd();
    if (!isActive(ind) || !isCrypto() || document.visibilityState === "hidden") return;
    const sym = spotSym();
    const tf = state.timeframe;
    const d = data.get(sym);
    const fresh = d && d.tf === tf && Date.now() - d.fetchedAt < 60 * 1000;
    if ((fresh && !force) || loading) return;
    loading = (async () => {
      try {
        const r = await resolveFutures(sym);
        if (!r) {
          data.set(sym, { error: `Binance no tiene futuros perpetuos de ${sym}`, fetchedAt: Date.now(), tf });
          return;
        }
        const prev = data.get(sym);
        // El historial de OI y funding se renueva cada 5 min; el valor actual, cada minuto.
        const needHist = !prev || !prev.oi || prev.tf !== tf || Date.now() - (prev.histAt || 0) > 5 * 60 * 1000;
        const [oiHist, fundHist, oiNow] = await Promise.all([
          needHist ? getJson(`${FAPI}/futures/data/openInterestHist?symbol=${r.fut}&period=${oiPeriod(tf)}&limit=500`) : null,
          needHist ? getJson(`${FAPI}/fapi/v1/fundingRate?symbol=${r.fut}&limit=300`) : null,
          getJson(`${FAPI}/fapi/v1/openInterest?symbol=${r.fut}`)
        ]);
        const markPrice = Number(r.premium.markPrice) || 0;
        const entry = {
          fut: r.fut, tf,
          // La línea usa contratos (monedas): en USD el OI se movería solo por el precio.
          oi: needHist ? oiHist.map(o => ({ t: Math.floor(o.timestamp / 1000), usd: Number(o.sumOpenInterestValue), qty: Number(o.sumOpenInterest) })) : prev.oi,
          oiNowQty: Number(oiNow.openInterest),
          funding: needHist ? fundHist.map(f => ({ t: Math.floor(f.fundingTime / 1000), rate: Number(f.fundingRate) })) : prev.funding,
          histAt: needHist ? Date.now() : prev.histAt,
          oiNowUsd: Number(oiNow.openInterest) * markPrice,
          fundNow: Number(r.premium.lastFundingRate),
          nextFunding: Number(r.premium.nextFundingTime),
          fetchedAt: Date.now(), error: ""
        };
        data.set(sym, entry);
        connectLiquidations();
      } catch (err) {
        console.warn("Derivados:", err);
        data.set(sym, { ...(data.get(sym) || {}), error: err.message || String(err), fetchedAt: Date.now(), tf });
      } finally {
        loading = null;
        updateHud();
        requestRedraw();
      }
    })();
  }

  // ------------------------------------------------------- liquidaciones
  function loadStoredLiqs() {
    try {
      const raw = JSON.parse(localStorage.getItem(LIQ_STORE_KEY) || "{}");
      const cutoff = Date.now() / 1000 - LIQ_KEEP_MS / 1000;
      Object.entries(raw).forEach(([s, arr]) => {
        const keep = (arr || []).filter(l => l.t >= cutoff);
        if (keep.length) liqs.set(s, keep);
      });
    } catch (_) {}
  }
  let saveTimer = null;
  function scheduleSaveLiqs() {
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
      saveTimer = null;
      const cutoff = Date.now() / 1000 - LIQ_KEEP_MS / 1000;
      const out = {};
      // Solo los 20 símbolos con más actividad y hasta 800 eventos por símbolo.
      [...liqs.entries()]
        .map(([s, arr]) => [s, arr.filter(l => l.t >= cutoff).slice(-800)])
        .filter(([, arr]) => arr.length)
        .sort((a, b) => b[1].length - a[1].length)
        .slice(0, 20)
        .forEach(([s, arr]) => { out[s] = arr; });
      try { localStorage.setItem(LIQ_STORE_KEY, JSON.stringify(out)); } catch (_) {}
    }, 30000);
  }

  // Un solo stream con las liquidaciones de todo el mercado: al cambiar de símbolo
  // ya hay datos de los que se estuvieron mirando.
  function connectLiquidations() {
    if (ws || !getInd()) return;
    try {
      // Binance movió los streams de mercado de futuros a /market/ws (el viejo /ws ya no emite).
      ws = new WebSocket("wss://fstream.binance.com/market/ws/!forceOrder@arr");
    } catch (_) { ws = null; return; }
    ws.onopen = () => { wsRetry = 0; };
    ws.onmessage = ev => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch (_) { return; }
      const o = msg && msg.o;
      if (!o || !o.s) return;
      const price = Number(o.ap) || Number(o.p);
      const qty = Number(o.z) || Number(o.q);
      const usd = price * qty;
      if (!(usd > 0)) return;
      let arr = liqs.get(o.s);
      if (!arr) { arr = []; liqs.set(o.s, arr); }
      // side SELL = se cerró un LONG a la fuerza; BUY = se cerró un SHORT.
      arr.push({ t: Math.floor((o.T || Date.now()) / 1000), price, usd, long: o.S === "SELL" });
      if (arr.length > 1500) arr.splice(0, arr.length - 1500);
      scheduleSaveLiqs();
      const d = data.get(spotSym());
      if (d && d.fut === o.s) { updateHud(); requestRedraw(); }
    };
    ws.onclose = () => {
      ws = null;
      if (!getInd()) return;
      wsRetry = Math.min(wsRetry + 1, 6);
      setTimeout(connectLiquidations, 1000 * 2 ** wsRetry);
    };
    ws.onerror = () => { try { ws && ws.close(); } catch (_) {} };
  }
  function disconnectLiquidations() {
    if (ws) { const w = ws; ws = null; w.onclose = null; try { w.close(); } catch (_) {} }
  }

  // ------------------------------------------------- datos alineados a velas
  let alignMemo = { sig: "", oi: null, liq: null };
  function aligned(d) {
    const c = state.candles;
    if (!c.length || !d || !d.oi) return null;
    const arr = liqs.get(d.fut) || [];
    const last = c[c.length - 1];
    const sig = `${c.length}|${c[0].time}|${last.time}|${d.histAt}|${d.oiNowQty}|${arr.length}`;
    if (alignMemo.sig === sig) return alignMemo;
    const tfSec = getTimeframeSeconds(state.timeframe);
    // OI: último valor conocido al cierre de cada vela (null antes del historial).
    const oi = new Array(c.length).fill(null);
    let j = 0;
    for (let i = 0; i < c.length; i++) {
      const end = c[i].time + tfSec;
      while (j + 1 < d.oi.length && d.oi[j + 1].t < end) j++;
      if (d.oi.length && d.oi[j].t < end && d.oi[j].t >= c[i].time - 3 * tfSec) oi[i] = d.oi[j].qty;
    }
    if (d.oiNowQty > 0) oi[c.length - 1] = d.oiNowQty;
    // Liquidaciones sumadas por vela.
    const liq = new Array(c.length).fill(null);
    arr.forEach(l => {
      let lo = 0, hi = c.length - 1;
      if (l.t < c[0].time) return;
      while (lo < hi) { const m = (lo + hi + 1) >> 1; if (c[m].time <= l.t) lo = m; else hi = m - 1; }
      const e = liq[lo] || (liq[lo] = { long: 0, short: 0 });
      if (l.long) e.long += l.usd; else e.short += l.usd;
    });
    alignMemo = { sig, oi, liq };
    return alignMemo;
  }

  // ---------------------------------------------------------------- panel
  function syncPane() {
    const wrapper = document.getElementById("derivsPaneWrapper");
    if (!wrapper) return;
    const ind = getInd();
    const show = isActive(ind) && isCrypto();
    const wasHidden = wrapper.classList.contains("hidden");
    wrapper.classList.toggle("hidden", !show);
    if (show) wrapper.style.height = `${Math.max(100, Math.min(360, state.derivsPaneHeight))}px`;
    if (wasHidden === show || show) {
      const cRect = chartContainer.getBoundingClientRect();
      if (cRect.width > 0 && cRect.height > 0) chart.resize(cRect.width, cRect.height);
      resizeCanvas();
    }
    updateHud();
  }

  function updateHud() {
    const el = document.getElementById("derivsHudValues");
    const title = document.getElementById("derivsHudTitle");
    if (!el) return;
    const d = data.get(spotSym());
    if (title) title.textContent = `Derivados ${d && d.fut ? d.fut : ""}`.trim();
    if (!d) { el.textContent = "Cargando…"; return; }
    if (d.error && !d.oi) { el.innerHTML = `<span style="color:#f23645">${d.error}</span>`; return; }
    const cfg = cfgOf(getInd());
    const parts = [];
    if (cfg.showOI && d.oi && d.oi.length) {
      const now = d.oiNowUsd || d.oi[d.oi.length - 1].usd;
      const dayAgo = d.oi.find(o => o.t >= Date.now() / 1000 - 86400);
      const ch = dayAgo ? (now / dayAgo.usd - 1) * 100 : null;
      parts.push(`OI: <b>${fUsd(now)}</b>${ch !== null ? ` <span style="color:${ch >= 0 ? "#26a69a" : "#ef5350"}">${ch >= 0 ? "+" : ""}${ch.toFixed(1)}% 24h</span>` : ""}`);
    }
    if (cfg.showFunding && Number.isFinite(d.fundNow)) {
      const mins = Math.max(0, Math.round((d.nextFunding - Date.now()) / 60000));
      const col = d.fundNow >= 0 ? "#26a69a" : "#ef5350";
      parts.push(`Funding: <b style="color:${col}">${fPct(d.fundNow)}</b> (${Math.floor(mins / 60)}h ${mins % 60}m)`);
    }
    if (cfg.showLiqPane || cfg.showLiqOnChart) {
      const cutoff = Date.now() / 1000 - 3600;
      let lg = 0, sh = 0;
      (liqs.get(d.fut) || []).forEach(l => { if (l.t >= cutoff) { if (l.long) lg += l.usd; else sh += l.usd; } });
      parts.push(`Liq. 1h: <span style="color:${cfg.longLiqColor}">Longs ${fUsd(lg)}</span> · <span style="color:${cfg.shortLiqColor}">Shorts ${fUsd(sh)}</span>`);
    }
    el.innerHTML = parts.join(" | ");
  }

  function renderPane() {
    const ind = getInd();
    const wrapper = document.getElementById("derivsPaneWrapper");
    const canvas = document.getElementById("derivsCanvas");
    if (!isActive(ind) || !wrapper || !canvas || wrapper.classList.contains("hidden")) return;
    const cfg = cfgOf(ind);
    const d = data.get(spotSym());
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    const g = canvas.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, rect.width, rect.height);
    const al = aligned(d);
    if (!al) return;
    const plotRightX = typeof chart.paneSize === "function" ? chart.paneSize().width : rect.width - 62;
    const range = chart.timeScale().getVisibleLogicalRange();
    if (!range) return;
    const from = Math.max(0, Math.floor(range.from) - 1);
    const to = Math.min(state.candles.length - 1, Math.ceil(range.to) + 1);
    if (to < from) return;

    const top = 24, bottom = rect.height - 4;
    const fundH = cfg.showFunding ? 7 : 0;
    const liqH = cfg.showLiqPane ? Math.max(24, (bottom - top - fundH) * 0.42) : 0;
    const oiTop = top, oiBot = bottom - fundH - liqH - (liqH ? 6 : 0);
    const spacing = Math.max(2, plotRightX / Math.max(10, range.to - range.from));
    const barW = Math.max(1, Math.min(16, spacing * 0.7));
    const xs = [];
    for (let i = from; i <= to; i++) xs[i] = chartPointToX({ time: state.candles[i].time, futureBars: 0 });

    g.save();
    g.beginPath(); g.rect(0, 0, plotRightX, rect.height); g.clip();

    // Open Interest: línea con área.
    if (cfg.showOI && oiBot - oiTop > 12) {
      let mn = Infinity, mx = -Infinity;
      for (let i = from; i <= to; i++) { const v = al.oi[i]; if (v !== null) { if (v < mn) mn = v; if (v > mx) mx = v; } }
      if (mx > mn) {
        const pad = (mx - mn) * 0.1;
        mn -= pad; mx += pad;
        const yOf = v => oiTop + (mx - v) / (mx - mn) * (oiBot - oiTop);
        g.beginPath();
        let started = false, firstX = 0, lastX = 0;
        for (let i = from; i <= to; i++) {
          const v = al.oi[i], x = xs[i];
          if (v === null || x === null) continue;
          if (!started) { g.moveTo(x, yOf(v)); started = true; firstX = x; } else g.lineTo(x, yOf(v));
          lastX = x;
        }
        g.strokeStyle = cfg.oiColor; g.lineWidth = 1.5; g.stroke();
        if (started) {
          g.lineTo(lastX, oiBot); g.lineTo(firstX, oiBot); g.closePath();
          g.fillStyle = hexToRgba(cfg.oiColor, 0.08); g.fill();
        }
        g.restore(); g.save();
        g.font = "10px monospace"; g.fillStyle = "#787b86";
        g.fillText(fQty(mx - pad), plotRightX + 6, oiTop + 8);
        g.fillText(fQty(mn + pad), plotRightX + 6, oiBot);
        g.fillStyle = cfg.oiColor;
        g.fillText(`OI (${d.fut.replace(/USDT$/, "")})`, 6, oiTop + 10);
        g.beginPath(); g.rect(0, 0, plotRightX, rect.height); g.clip();
      }
    }

    // Liquidaciones por vela: shorts hacia arriba, longs hacia abajo.
    if (cfg.showLiqPane && liqH) {
      const lTop = bottom - fundH - liqH, mid = lTop + liqH / 2;
      let mx = 0;
      for (let i = from; i <= to; i++) { const e = al.liq[i]; if (e) mx = Math.max(mx, e.long, e.short); }
      g.strokeStyle = "rgba(120,123,134,0.25)"; g.lineWidth = 1;
      g.beginPath(); g.moveTo(0, mid); g.lineTo(plotRightX, mid); g.stroke();
      if (mx > 0) {
        for (let i = from; i <= to; i++) {
          const e = al.liq[i], x = xs[i];
          if (!e || x === null) continue;
          const hS = e.short / mx * (liqH / 2 - 1), hL = e.long / mx * (liqH / 2 - 1);
          if (hS > 0) { g.fillStyle = cfg.shortLiqColor; g.fillRect(x - barW / 2, mid - hS, barW, hS); }
          if (hL > 0) { g.fillStyle = cfg.longLiqColor; g.fillRect(x - barW / 2, mid, barW, hL); }
        }
      }
      g.font = "10px sans-serif"; g.fillStyle = "#787b86";
      g.fillText(mx > 0 ? `Liquidaciones (máx. ${fUsd(mx)}/vela)` : "Liquidaciones: se registran desde que la terminal está abierta", 6, lTop + 10);
    }

    // Funding: franja de color por período (verde = longs pagan, rojo = shorts pagan).
    if (cfg.showFunding && d.funding && d.funding.length) {
      const fy = bottom - fundH;
      const maxAbs = Math.max(0.0001, ...d.funding.map(f => Math.abs(f.rate)));
      for (let i = from; i <= to; i++) {
        const x = xs[i];
        if (x === null) continue;
        const t = state.candles[i].time;
        let f = null;
        for (let k = d.funding.length - 1; k >= 0; k--) { if (d.funding[k].t <= t) { f = d.funding[k]; break; } }
        if (!f) continue;
        const a = 0.25 + 0.75 * Math.min(1, Math.abs(f.rate) / maxAbs);
        g.fillStyle = hexToRgba(f.rate >= 0 ? "#26a69a" : "#ef5350", a);
        g.fillRect(x - spacing / 2, fy, spacing + 0.5, fundH);
      }
    }
    g.restore();
  }

  // Burbujas de liquidación sobre el gráfico de precio.
  function renderOnChart(plotRightX, height) {
    const ind = getInd();
    if (!isActive(ind) || !isCrypto()) return;
    const cfg = cfgOf(ind);
    if (!cfg.showLiqOnChart) return;
    const d = data.get(spotSym());
    if (!d || !d.fut) return;
    const arr = liqs.get(d.fut);
    if (!arr || !arr.length || !state.candles.length) return;
    const series = getActiveMainSeries();
    const first = state.candles[0].time;
    const mult = d.fut !== spotSym() && d.fut.startsWith("1000") ? 1000 : 1;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, plotRightX, height); ctx.clip();
    arr.forEach(l => {
      if (l.usd < cfg.liqMinUsd || l.t < first) return;
      const x = chartPointToX({ time: l.t, futureBars: 0 });
      const y = series.priceToCoordinate(l.price / mult);
      if (x === null || y === null || x < -10 || x > plotRightX + 10) return;
      const r = Math.max(3, Math.min(18, 3 * Math.sqrt(l.usd / cfg.liqMinUsd)));
      const col = l.long ? cfg.longLiqColor : cfg.shortLiqColor;
      ctx.fillStyle = hexToRgba(col, 0.35);
      ctx.strokeStyle = hexToRgba(col, 0.9);
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (r >= 9) {
        ctx.font = "9px sans-serif";
        ctx.fillStyle = "#ffffff";
        const t = fUsd(l.usd);
        ctx.fillText(t, x - ctx.measureText(t).width / 2, y + 3);
      }
    });
    ctx.restore();
  }

  // ---------------------------------------------------------------- HUD
  function hudBadge(container, prof) {
    const ind = prof.indicators.find(i => i.type === "DERIVS");
    if (!ind) return;
    const cfg = cfgOf(ind);
    const parts = [cfg.showOI && "OI", cfg.showFunding && "Funding", (cfg.showLiqPane || cfg.showLiqOnChart) && "Liq."].filter(Boolean);
    const note = isCrypto() ? "" : " · solo cripto";
    const badge = document.createElement("div");
    badge.className = "ind-badge";
    badge.innerHTML = `
      <span class="ind-color-dot" style="background:${cfg.oiColor}"></span>
      <span style="opacity:${ind.visible === false || !isCrypto() ? 0.45 : 1}">Derivados (${parts.join(" · ")})${note}</span>
      <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
      <button class="edit-ind" title="Configurar Derivados">⚙</button>
      <button class="del" title="Eliminar Derivados">✕</button>
    `;
    badge.querySelector(".toggle-vis").onclick = () => { ind.visible = ind.visible === false; scheduleCloudSave(); syncIndicatorSeries(); refresh(true); };
    badge.querySelector(".edit-ind").onclick = () => openModal(ind);
    badge.querySelector(".del").onclick = () => remove(prof, ind);
    container.appendChild(badge);
  }

  function remove(prof, ind) {
    prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
    disconnectLiquidations();
    scheduleCloudSave();
    syncIndicatorSeries();
  }

  function openModal(ind) {
    const cfg = cfgOf(ind);
    const body = document.getElementById("objModalBody");
    const modal = document.getElementById("objSettingsModal");
    document.getElementById("objModalTitle").textContent = "Configurar Derivados Cripto";
    const chk = (id, key, text) => `<label class="checkbox-row"><input type="checkbox" id="${id}" ${cfg[key] ? "checked" : ""} /> ${text}</label>`;
    body.innerHTML = `
      <p class="modal-note">Datos públicos de Binance Futures (perpetuos USDT). Open Interest de los últimos 30 días; funding cada 8 h (verde: los longs pagan a los shorts; rojo: al revés). Binance no publica historial de liquidaciones: se registran en vivo desde que la terminal está abierta y se guardan 24 h en este navegador.</p>
      ${chk("dvOi", "showOI", "Open Interest (línea, en USD)")}
      ${chk("dvFund", "showFunding", "Funding rate (franja de color y tasa en curso)")}
      ${chk("dvLiqPane", "showLiqPane", "Liquidaciones por vela en el panel")}
      ${chk("dvLiqChart", "showLiqOnChart", "Burbujas de liquidación sobre el precio")}
      <label>Liquidación mínima para dibujar en el gráfico (USD) <input type="number" id="dvLiqMin" min="1000" step="1000" value="${cfg.liqMinUsd}" /></label>
      <hr />
      <label>Color Open Interest ${renderDualColorInput("dvColOi", cfg.oiColor)}</label>
      <label>Color longs liquidados ${renderDualColorInput("dvColLong", cfg.longLiqColor)}</label>
      <label>Color shorts liquidados ${renderDualColorInput("dvColShort", cfg.shortLiqColor)}</label>
      ${renderTimeframeVisibilityHtml(cfg.visibleTimeframes, "dvTfVis")}
    `;
    wireDualColorInputs(body);
    wireTimeframeVisibilityControls(body, "dvTfVis");
    modal.classList.remove("hidden");
    document.getElementById("btnSaveObjModal").onclick = () => {
      const val = id => document.getElementById(id).checked;
      ind.showOI = val("dvOi");
      ind.showFunding = val("dvFund");
      ind.showLiqPane = val("dvLiqPane");
      ind.showLiqOnChart = val("dvLiqChart");
      ind.liqMinUsd = Math.max(1000, Number(document.getElementById("dvLiqMin").value) || DEFAULT_DERIVS_CFG.liqMinUsd);
      ind.oiColor = readDualColorValue("dvColOi", DEFAULT_DERIVS_CFG.oiColor);
      ind.longLiqColor = readDualColorValue("dvColLong", DEFAULT_DERIVS_CFG.longLiqColor);
      ind.shortLiqColor = readDualColorValue("dvColShort", DEFAULT_DERIVS_CFG.shortLiqColor);
      ind.visibleTimeframes = readTimeframeVisibility(body, "dvTfVis");
      modal.classList.add("hidden");
      scheduleCloudSave();
      syncIndicatorSeries();
    };
  }

  // ------------------------------------------------------------ instalación
  const origSync = window.syncIndicatorSeries;
  window.syncIndicatorSeries = function () {
    origSync.apply(this, arguments);
    const container = document.getElementById("activeIndicatorsHud");
    const prof = getCurrentProfile();
    if (container && prof && Array.isArray(prof.indicators)) hudBadge(container, prof);
    syncPane();
  };

  const origRender = window.renderOverlay;
  window.renderOverlay = function () {
    origRender.apply(this, arguments);
    if (!getInd()) return;
    const rect = overlayCanvas.getBoundingClientRect();
    const plotRightX = typeof chart.paneSize === "function" ? chart.paneSize().width : rect.width - 62;
    try { renderOnChart(plotRightX, rect.height); renderPane(); } catch (err) { console.warn("Derivados:", err); }
  };

  const origLoad = window.loadChartData;
  window.loadChartData = async function () {
    const r = await origLoad.apply(this, arguments);
    if (getInd()) { syncPane(); refresh(true); }
    return r;
  };

  setInterval(() => { if (getInd()) { refresh(); updateHud(); } }, 30000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && getInd()) refresh();
  });

  document.getElementById("btnConfigDerivsPane")?.addEventListener("click", () => { const ind = getInd(); if (ind) openModal(ind); });
  document.getElementById("btnCloseDerivsPane")?.addEventListener("click", () => { const ind = getInd(); if (ind) remove(getCurrentProfile(), ind); });

  const resizer = document.getElementById("derivsResizer");
  if (resizer) {
    let dragging = false, startY = 0, startH = 150;
    resizer.addEventListener("mousedown", e => {
      dragging = true; startY = e.clientY; startH = state.derivsPaneHeight;
      resizer.classList.add("dragging"); e.preventDefault();
    });
    window.addEventListener("mousemove", e => {
      if (!dragging) return;
      state.derivsPaneHeight = Math.max(100, Math.min(360, startH + (startY - e.clientY)));
      localStorage.setItem("tv_derivs_height", String(state.derivsPaneHeight));
      syncPane();
    });
    window.addEventListener("mouseup", () => { if (dragging) { dragging = false; resizer.classList.remove("dragging"); } });
  }

  function add() {
    const prof = getCurrentProfile();
    let ind = prof.indicators.find(i => i.type === "DERIVS");
    if (!ind) {
      ind = { id: "ind_derivs", type: "DERIVS", visible: true, ...JSON.parse(JSON.stringify(DEFAULT_DERIVS_CFG)) };
      prof.indicators.push(ind);
    } else ind.visible = true;
    scheduleCloudSave();
    syncIndicatorSeries();
    refresh(true);
    if (!isCrypto()) setStatus("Derivados: disponible solo en cripto (Binance Futures).", "info");
  }

  loadStoredLiqs();
  window.Derivs = { add, refresh, _test: { data, liqs, aligned } };
  syncIndicatorSeries();
  refresh(true);
  connectLiquidations();
})();
