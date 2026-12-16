// ============================================================================
// ORDER FLOW: CVD + FOOTPRINT, BIG TRADES Y CLUSTER STATISTIC
// Se carga después de app.js (ver index.html) y usa sus funciones globales.
// Al modificar este archivo, subir el ?v= de TODOS los scripts en index.html.
// ============================================================================

// ============================================================================
// MÓDULO EN TIEMPO REAL: CVD + FOOTPRINT (CRYPTO BINANCE & ACCIONES ALPACA)
// ============================================================================
(function initCvdAndFootprintModule() {
  const DEFAULT_CVD_CFG = {
    mode: "continuous",
    sessionPeriod: "D",
    style: "candles",
    upColor: "#26a69a",
    downColor: "#ef5350",
    lineColor: "#2962ff",
    showZeroLine: true,
    showDeltaHist: true,
    // Divergencias precio vs CVD (pivotes confirmados: no se repintan)
    showDivergences: true,
    divPivot: 5,           // velas a cada lado para confirmar un máximo / mínimo
    divMaxBars: 60,        // distancia máxima entre los dos pivotes comparados
    divHidden: false,      // también divergencias ocultas (de continuación)
    divBullColor: "#00e676",
    divBearColor: "#ff5252"
  };

  const DEFAULT_FP_CFG = {
    rowsPerCandle: 12,
    imbalanceRatio: 3.0,
    stackedMin: 3,
    showNumbers: true,
    showSummaryBar: true,
    showStackedZones: true,
    buyImbColor: "#00e676",
    sellImbColor: "#ff5252",
    pocColor: "#ff9800"
  };

  let lastDivSig = "";
  state.cvdDivergences = [];
  state.cvdSeries = [];
  state.cvdPaneHeight = parseInt(localStorage.getItem("tv_cvd_height") || "165", 10);
  state.footprintCache = new Map();
  state.footprintPending = new Set();
  state.liveFootprintMap = new Map();
  state.liveQuote = { bid: 0, ask: 0 };
  state.lastTradePrice = null;
  state.flowWs = null;

  function estimateTakerBuy(open, high, low, close, volume) {
    if (!volume || volume <= 0) return 0;
    const rng = high - low;
    if (rng <= 0) return close >= open ? volume * 0.6 : volume * 0.4;
    const pos = Math.max(0, Math.min(1, (close - low) / rng));
    const bias = close >= open ? 0.12 : -0.12;
    return volume * Math.max(0.05, Math.min(0.95, pos * 0.76 + 0.12 + bias));
  }

  function formatDelta(val) {
    if (!Number.isFinite(val)) return "--";
    const sign = val > 0 ? "+" : "";
    const abs = Math.abs(val);
    if (abs >= 1e9) return `${sign}${(val / 1e9).toFixed(2)}B`;
    if (abs >= 1e6) return `${sign}${(val / 1e6).toFixed(2)}M`;
    if (abs >= 1e3) return `${sign}${(val / 1e3).toFixed(1)}K`;
    if (abs >= 10) return `${sign}${val.toFixed(0)}`;
    if (abs > 0) return `${sign}${val.toFixed(1)}`;
    return "0";
  }

  function formatCellVol(val) {
    if (!Number.isFinite(val) || val <= 0) return "0";
    if (val >= 1e6) return `${(val / 1e6).toFixed(1)}M`;
    if (val >= 1e3) return `${(val / 1e3).toFixed(1)}K`;
    if (val >= 10) return `${Math.round(val)}`;
    return val.toFixed(1);
  }

  function getActiveCvd() {
    return getCurrentProfile().indicators.find(
      i => i.type === "CVD" && i.visible !== false && isVisibleInTimeframe(i)
    );
  }

  function getActiveFootprint() {
    return getCurrentProfile().indicators.find(
      i => i.type === "FOOTPRINT" && i.visible !== false && isVisibleInTimeframe(i)
    );
  }

  function recordLiveTick(barTime, price, qty, isBuyAggressor) {
    if (!barTime || !price || !qty || qty <= 0) return;
    let barMap = state.liveFootprintMap.get(barTime);
    if (!barMap) {
      barMap = new Map();
      state.liveFootprintMap.set(barTime, barMap);
    }
    const key = price.toFixed(6);
    const entry = barMap.get(key) || { price, bid: 0, ask: 0 };
    if (isBuyAggressor) entry.ask += qty;
    else entry.bid += qty;
    barMap.set(key, entry);

    const last = state.candles[state.candles.length - 1];
    if (last && last.time === barTime) {
      if (!Number.isFinite(last.takerBuyVol)) {
        last.takerBuyVol = estimateTakerBuy(last.open, last.high, last.low, last.close, Math.max(0, (last.volume || 0) - qty));
      }
      if (isBuyAggressor) last.takerBuyVol += qty;
    }
  }

  const origFetchCrypto = window.fetchCryptoBars;
  window.fetchCryptoBars = async function (symbol, tf) {
    const bars = await origFetchCrypto(symbol, tf);
    // El descargador base ya trae el volumen comprador (kline[9]): no hace falta otra petición.
    if (!bars.length || bars.every(b => Number.isFinite(b.takerBuyVol))) return bars;
    try {
      const interval = mapTimeframeBinance(tf);
      const res = await fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=1000`);
      if (res.ok) {
        const raw = await res.json();
        const buyMap = new Map();
        raw.forEach(k => buyMap.set(Math.floor(k[0] / 1000), parseFloat(k[9])));
        bars.forEach(b => {
          if (buyMap.has(b.time)) b.takerBuyVol = buyMap.get(b.time);
        });
      }
    } catch {}
    return bars;
  };

  // El CVD recorre todas las velas: con cada operación sería demasiado. Se agrupan
  // los ticks y se recalcula como mucho 5 veces por segundo.
  let cvdRecomputeTimer = null;
  function scheduleCvdRecompute() {
    if (cvdRecomputeTimer) return;
    cvdRecomputeTimer = setTimeout(() => {
      cvdRecomputeTimer = null;
      recomputeCvdSeries();
      requestRedraw();
    }, 200);
  }

  function connectOrderFlowStream(route) {
    if (state.flowWs) {
      try { state.flowWs.close(); } catch {}
      state.flowWs = null;
    }
    state.liveQuote = { bid: 0, ask: 0 };
    state.lastTradePrice = null;
    if (state.timeframe === "1Y") return;

    if (route.type === "crypto") {
      const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${route.query.toLowerCase()}@aggTrade`);
      ws.onmessage = (ev) => {
        const d = JSON.parse(ev.data);
        if (!d || !d.p || !state.candles.length) return;
        const price = parseFloat(d.p);
        const qty = parseFloat(d.q);
        const isBuyAggressor = !d.m;
        const last = state.candles[state.candles.length - 1];
        recordLiveTick(last.time, price, qty, isBuyAggressor);
        recordIntrabarTick("crypto", route.query, (d.T || Date.now()) / 1000, price, qty);
        scheduleCvdRecompute();
      };
      state.flowWs = ws;
    } else if (route.type === "stock" && state.apis.alpacaKey) {
      const ws = new WebSocket("wss://stream.data.alpaca.markets/v2/iex");
      ws.onopen = () => {
        ws.send(JSON.stringify({
          action: "auth",
          key: state.apis.alpacaKey,
          secret: state.apis.alpacaSecret
        }));
      };
      ws.onmessage = (ev) => {
        const msgs = JSON.parse(ev.data);
        msgs.forEach(m => {
          if (m.T === "success" && m.msg === "authenticated") {
            ws.send(JSON.stringify({
              action: "subscribe",
              trades: [route.query],
              quotes: [route.query]
            }));
          } else if (m.T === "q" && m.S === route.query) {
            if (m.bp > 0) state.liveQuote.bid = m.bp;
            if (m.ap > 0) state.liveQuote.ask = m.ap;
          } else if (m.T === "t" && m.S === route.query && state.candles.length) {
            const last = state.candles[state.candles.length - 1];
            const sz = m.s || 1;
            let isBuy = true;
            if (state.liveQuote.ask > 0 && m.p >= state.liveQuote.ask) isBuy = true;
            else if (state.liveQuote.bid > 0 && m.p <= state.liveQuote.bid) isBuy = false;
            else if (state.lastTradePrice !== null) isBuy = m.p >= state.lastTradePrice;
            else isBuy = m.p >= last.close;
            state.lastTradePrice = m.p;

            recordLiveTick(last.time, m.p, sz, isBuy);
            recordIntrabarTick("stock", route.query, new Date(m.t).getTime() / 1000, m.p, sz);
            scheduleCvdRecompute();
          }
        });
      };
      state.flowWs = ws;
    }
  }

  const origConnectLive = window.connectLiveStream;
  window.connectLiveStream = function (route) {
    origConnectLive(route);
    connectOrderFlowStream(route);
  };

  function getCvdSessionKey(barSec, period) {
    const d = new Date(barSec * 1000);
    if (period === "M") return `${d.getUTCFullYear()}-${d.getUTCMonth()}`;
    if (period === "W") {
      const tmp = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
      const day = tmp.getUTCDay() || 7;
      tmp.setUTCDate(tmp.getUTCDate() + 4 - day);
      const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
      const weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
      return `${tmp.getUTCFullYear()}-W${weekNo}`;
    }
    return getSessionKey(barSec, "D");
  }

  function recomputeCvdSeries() {
    const cvd = getActiveCvd();
    const mode = cvd?.mode || "continuous";
    const period = cvd?.sessionPeriod || "D";
    let cum = 0;
    let prevSess = null;

    state.cvdSeries = state.candles.map(c => {
      if (mode === "session") {
        const sk = getCvdSessionKey(c.time, period);
        if (sk !== prevSess) {
          cum = 0;
          prevSess = sk;
        }
      }
      const vol = c.volume || 0;
      const buyVol = Number.isFinite(c.takerBuyVol)
        ? c.takerBuyVol
        : estimateTakerBuy(c.open, c.high, c.low, c.close, vol);
      const sellVol = Math.max(0, vol - buyVol);
      const delta = buyVol - sellVol;
      const open = cum;
      const close = cum + delta;
      const wick = Math.abs(delta) * 0.22;
      cum = close;
      return {
        time: c.time,
        open,
        high: Math.max(open, close) + wick,
        low: Math.min(open, close) - wick,
        close,
        delta,
        buyVol,
        sellVol
      };
    });
    state.cvdDivergences = cvd && cvd.showDivergences !== false ? findCvdDivergences(cvd) : [];
    // Si apareció una divergencia nueva, se actualiza la etiqueta "última div." del HUD.
    const last = state.cvdDivergences[state.cvdDivergences.length - 1];
    const sig = last ? `${state.symbol}|${last.kind}|${last.hidden}|${last.t2}` : "";
    if (sig !== lastDivSig) {
      lastDivSig = sig;
      setTimeout(() => syncIndicatorSeries(), 0);
    }
  }

  // Divergencias entre precio y CVD sobre pivotes confirmados (L velas a cada lado):
  //   Bear (regular): precio hace máximo más alto y el CVD un máximo más bajo → compradores agotados.
  //   Bull (regular): precio hace mínimo más bajo y el CVD un mínimo más alto → vendedores agotados.
  //   Ocultas: lo inverso (señal de continuación de tendencia).
  // En modo "sesión" solo se comparan pivotes de la misma sesión (el CVD se reinicia).
  function findCvdDivergences(cvd) {
    const cfg = { ...DEFAULT_CVD_CFG, ...cvd };
    const c = state.candles, s = state.cvdSeries;
    const n = c.length, L = Math.max(2, cfg.divPivot | 0), maxBars = Math.max(10, cfg.divMaxBars | 0);
    if (n < L * 2 + 3 || s.length !== n) return [];
    const sessionMode = cfg.mode === "session";
    const sessOf = i => (sessionMode ? getCvdSessionKey(c[i].time, cfg.sessionPeriod || "D") : "");
    const out = [];
    let lastHi = -1, lastLo = -1;
    for (let i = L; i < n - L; i++) {
      let isHi = true, isLo = true;
      for (let k = 1; k <= L && (isHi || isLo); k++) {
        if (c[i - k].high >= c[i].high || c[i + k].high > c[i].high) isHi = false;
        if (c[i - k].low <= c[i].low || c[i + k].low < c[i].low) isLo = false;
      }
      if (isHi) {
        const p = lastHi;
        if (p >= 0 && i - p <= maxBars && sessOf(p) === sessOf(i)) {
          const priceUp = c[i].high > c[p].high, cvdUp = s[i].close > s[p].close;
          if (priceUp && !cvdUp) out.push({ kind: "bear", hidden: false, i1: p, i2: i });
          else if (cfg.divHidden && !priceUp && cvdUp) out.push({ kind: "bear", hidden: true, i1: p, i2: i });
        }
        lastHi = i;
      }
      if (isLo) {
        const p = lastLo;
        if (p >= 0 && i - p <= maxBars && sessOf(p) === sessOf(i)) {
          const priceDown = c[i].low < c[p].low, cvdDown = s[i].close < s[p].close;
          if (priceDown && !cvdDown) out.push({ kind: "bull", hidden: false, i1: p, i2: i });
          else if (cfg.divHidden && !priceDown && cvdDown) out.push({ kind: "bull", hidden: true, i1: p, i2: i });
        }
        lastLo = i;
      }
    }
    // Se guardan los tiempos (no los índices) para dibujar aunque cambie el arreglo.
    return out.map(d => ({ ...d, t1: c[d.i1].time, t2: c[d.i2].time,
      p1: d.kind === "bear" ? c[d.i1].high : c[d.i1].low, p2: d.kind === "bear" ? c[d.i2].high : c[d.i2].low,
      v1: s[d.i1].close, v2: s[d.i2].close }));
  }

  function divLabel(d) { return `${d.kind === "bear" ? "Bear" : "Bull"}${d.hidden ? " oculta" : ""}`; }

  // Divergencias sobre el gráfico de precio: línea entre los dos pivotes + etiqueta.
  function renderCvdDivergencesMain(plotRightX) {
    const cvd = getActiveCvd();
    const divs = state.cvdDivergences;
    if (!cvd || cvd.showDivergences === false || !divs || !divs.length) return;
    const series = getActiveMainSeries();
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, plotRightX, overlayCanvas.getBoundingClientRect().height); ctx.clip();
    ctx.font = "bold 10px sans-serif";
    divs.forEach(d => {
      const x1 = chartPointToX({ time: d.t1, futureBars: 0 }), x2 = chartPointToX({ time: d.t2, futureBars: 0 });
      if (x1 === null || x2 === null || x2 < 0 || x1 > plotRightX) return;
      const y1 = series.priceToCoordinate(d.p1), y2 = series.priceToCoordinate(d.p2);
      if (y1 === null || y2 === null) return;
      const bear = d.kind === "bear";
      const col = bear ? (cvd.divBearColor || DEFAULT_CVD_CFG.divBearColor) : (cvd.divBullColor || DEFAULT_CVD_CFG.divBullColor);
      const off = bear ? -6 : 6;
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.6;
      ctx.setLineDash(d.hidden ? [4, 3] : []);
      ctx.beginPath(); ctx.moveTo(x1, y1 + off); ctx.lineTo(x2, y2 + off); ctx.stroke();
      ctx.setLineDash([]);
      const txt = divLabel(d);
      const w = ctx.measureText(txt).width + 8;
      const ly = bear ? y2 + off - 16 : y2 + off + 3;
      ctx.fillStyle = hexToRgba(col, 0.9);
      ctx.fillRect(x2 - w / 2, ly, w, 13);
      ctx.fillStyle = "#0b0e14";
      ctx.fillText(txt, x2 - w / 2 + 4, ly + 10);
    });
    ctx.restore();
  }

  function syncCvdPane() {
    const wrapper = document.getElementById("cvdPaneWrapper");
    if (!wrapper) return;
    const cvd = getActiveCvd();
    if (cvd) {
      wrapper.classList.remove("hidden");
      wrapper.style.height = `${Math.max(100, Math.min(420, state.cvdPaneHeight))}px`;
      const titleEl = document.getElementById("cvdHudTitle");
      if (titleEl) {
        titleEl.textContent = cvd.mode === "session"
          ? `CVD (Sesión ${cvd.sessionPeriod || "D"})`
          : "CVD (Continuo)";
      }
      recomputeCvdSeries();
    } else {
      wrapper.classList.add("hidden");
    }
    const cRect = chartContainer.getBoundingClientRect();
    if (cRect.width > 0 && cRect.height > 0) chart.resize(cRect.width, cRect.height);
    resizeCanvas();
  }

  function renderCvdPane() {
    const wrapper = document.getElementById("cvdPaneWrapper");
    const canvas = document.getElementById("cvdCanvas");
    const cvd = getActiveCvd();
    if (!wrapper || !canvas || wrapper.classList.contains("hidden") || !cvd || !state.cvdSeries.length) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    const cctx = canvas.getContext("2d");
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cctx.clearRect(0, 0, rect.width, rect.height);

    const th = { ...DEFAULT_THEME, ...(getCurrentProfile().theme || {}) };
    const plotRightX = typeof chart.paneSize === "function"
      ? chart.paneSize().width
      : (rect.width - (chart.priceScale("right").width() || 62));

    const range = chart.timeScale().getVisibleLogicalRange();
    if (!range) return;
    const fromIdx = Math.max(0, Math.floor(range.from) - 1);
    const toIdx = Math.min(state.cvdSeries.length - 1, Math.ceil(range.to) + 1);
    if (toIdx < fromIdx) return;

    let minV = Infinity, maxV = -Infinity;
    for (let i = fromIdx; i <= toIdx; i++) {
      const pt = state.cvdSeries[i];
      if (pt.low < minV) minV = pt.low;
      if (pt.high > maxV) maxV = pt.high;
      if (cvd.style === "line" && cvd.showDeltaHist !== false) {
        if (pt.delta < minV) minV = pt.delta;
        if (pt.delta > maxV) maxV = pt.delta;
      }
    }
    if (cvd.showZeroLine !== false) {
      minV = Math.min(minV, 0);
      maxV = Math.max(maxV, 0);
    }
    if (minV === maxV) { minV -= 1; maxV += 1; }
    const pad = (maxV - minV) * 0.14;
    minV -= pad;
    maxV += pad;

    const topPad = 24, botPad = 8;
    const plotH = Math.max(20, rect.height - topPad - botPad);
    const valToY = v => topPad + ((maxV - v) / (maxV - minV)) * plotH;

    cctx.strokeStyle = th.gridColor || "rgba(42, 46, 57, 0.7)";
    cctx.beginPath();
    cctx.moveTo(plotRightX, 0);
    cctx.lineTo(plotRightX, rect.height);
    cctx.stroke();

    cctx.font = "10px monospace";
    cctx.fillStyle = th.textColor || "#787b86";
    [0.2, 0.5, 0.8].forEach(f => {
      const v = maxV - f * (maxV - minV);
      const y = valToY(v);
      cctx.strokeStyle = "rgba(120, 123, 134, 0.12)";
      cctx.beginPath();
      cctx.moveTo(0, y);
      cctx.lineTo(plotRightX, y);
      cctx.stroke();
      cctx.fillText(formatDelta(v), plotRightX + 6, y + 3);
    });

    if (cvd.showZeroLine !== false && minV <= 0 && maxV >= 0) {
      const y0 = valToY(0);
      cctx.strokeStyle = "rgba(150, 160, 180, 0.35)";
      cctx.setLineDash([4, 4]);
      cctx.beginPath();
      cctx.moveTo(0, y0);
      cctx.lineTo(plotRightX, y0);
      cctx.stroke();
      cctx.setLineDash([]);
    }

    cctx.save();
    cctx.beginPath();
    cctx.rect(0, 0, plotRightX, rect.height);
    cctx.clip();

    const spacing = Math.max(2, plotRightX / Math.max(10, range.to - range.from));
    const candleW = Math.max(1.5, Math.min(24, spacing * 0.68));
    const upCol = cvd.upColor || "#26a69a";
    const downCol = cvd.downColor || "#ef5350";

    if (cvd.style === "line") {
      if (cvd.showDeltaHist !== false && minV <= 0 && maxV >= 0) {
        const y0 = valToY(0);
        for (let i = fromIdx; i <= toIdx; i++) {
          const pt = state.cvdSeries[i];
          const x = chartPointToX({ time: pt.time, futureBars: 0 });
          if (x === null) continue;
          const yd = valToY(pt.delta);
          cctx.fillStyle = pt.delta >= 0 ? hexToRgba(upCol, 0.35) : hexToRgba(downCol, 0.35);
          cctx.fillRect(x - candleW * 0.4, Math.min(y0, yd), candleW * 0.8, Math.max(1, Math.abs(yd - y0)));
        }
      }
      cctx.strokeStyle = cvd.lineColor || "#2962ff";
      cctx.lineWidth = 1.8;
      cctx.beginPath();
      let started = false;
      for (let i = fromIdx; i <= toIdx; i++) {
        const pt = state.cvdSeries[i];
        const x = chartPointToX({ time: pt.time, futureBars: 0 });
        if (x === null) continue;
        const y = valToY(pt.close);
        if (!started) { cctx.moveTo(x, y); started = true; }
        else cctx.lineTo(x, y);
      }
      cctx.stroke();
    } else {
      for (let i = fromIdx; i <= toIdx; i++) {
        const pt = state.cvdSeries[i];
        const x = chartPointToX({ time: pt.time, futureBars: 0 });
        if (x === null) continue;
        const col = pt.delta >= 0 ? upCol : downCol;
        const yO = valToY(pt.open), yC = valToY(pt.close);
        const yH = valToY(pt.high), yL = valToY(pt.low);
        cctx.strokeStyle = col;
        cctx.beginPath();
        cctx.moveTo(x, yH);
        cctx.lineTo(x, yL);
        cctx.stroke();
        cctx.fillStyle = col;
        cctx.fillRect(x - candleW / 2, Math.min(yO, yC), candleW, Math.max(1.5, Math.abs(yC - yO)));
      }
    }

    // Las mismas divergencias, unidas sobre los valores del CVD.
    if (cvd.showDivergences !== false && state.cvdDivergences && state.cvdDivergences.length) {
      cctx.font = "bold 9px sans-serif";
      state.cvdDivergences.forEach(d => {
        const x1 = chartPointToX({ time: d.t1, futureBars: 0 }), x2 = chartPointToX({ time: d.t2, futureBars: 0 });
        if (x1 === null || x2 === null || x2 < 0 || x1 > plotRightX) return;
        const col = d.kind === "bear" ? (cvd.divBearColor || DEFAULT_CVD_CFG.divBearColor) : (cvd.divBullColor || DEFAULT_CVD_CFG.divBullColor);
        const y1 = valToY(d.v1), y2 = valToY(d.v2);
        cctx.strokeStyle = col;
        cctx.lineWidth = 1.6;
        cctx.setLineDash(d.hidden ? [4, 3] : []);
        cctx.beginPath(); cctx.moveTo(x1, y1); cctx.lineTo(x2, y2); cctx.stroke();
        cctx.setLineDash([]);
        cctx.fillStyle = col;
        [[x1, y1], [x2, y2]].forEach(([x, y]) => { cctx.beginPath(); cctx.arc(x, y, 2.5, 0, Math.PI * 2); cctx.fill(); });
        cctx.fillText(d.kind === "bear" ? "Bear" : "Bull", x2 + 4, d.kind === "bear" ? y2 - 4 : y2 + 10);
      });
    }
    cctx.restore();

    const lastPt = state.cvdSeries[state.cvdSeries.length - 1];
    if (lastPt) {
      const yCur = Math.max(10, Math.min(rect.height - 10, valToY(lastPt.close)));
      cctx.fillStyle = lastPt.delta >= 0 ? upCol : downCol;
      cctx.fillRect(plotRightX + 1, yCur - 9, rect.width - plotRightX - 2, 18);
      cctx.fillStyle = "#ffffff";
      cctx.font = "bold 10px monospace";
      cctx.fillText(formatDelta(lastPt.close), plotRightX + 5, yCur + 3);

      const hudValEl = document.getElementById("cvdHudValues");
      if (hudValEl) {
        const dCol = lastPt.delta >= 0 ? "#26a69a" : "#ef5350";
        hudValEl.innerHTML = `CVD: <b>${formatDelta(lastPt.close)}</b> | Delta: <b style="color:${dCol}">${formatDelta(lastPt.delta)}</b> | Buy: ${formatDelta(lastPt.buyVol)} · Sell: ${formatDelta(lastPt.sellVol)}`;
      }
    }
  }

  // Descarga sub-velas de 1m específicamente para las velas visibles del símbolo actual
  async function ensureVisibleFootprintSubBars() {
    const range = chart.timeScale().getVisibleLogicalRange();
    if (!range || !state.candles.length) return;
    const toIdx = Math.min(state.candles.length - 1, Math.ceil(range.to));
    const fromIdx = Math.max(Math.max(0, Math.floor(range.from)), toIdx - 45);
    const c1 = state.candles[fromIdx], c2 = state.candles[toIdx];
    if (!c1 || !c2) return;

    const startSec = c1.time;
    const endSec = c2.time + getTimeframeSeconds(state.timeframe);
    const key = `${state.symbol}_${state.timeframe}_${startSec}_${endSec}`;
    if (state.footprintCache.has(key) || state.footprintPending.has(key)) return;

    state.footprintPending.add(key);
    try {
      await ensureSessionSubBars(startSec, endSec);
      state.footprintCache.set(key, true);
      requestRedraw();
    } finally {
      state.footprintPending.delete(key);
    }
  }

  function collectSubBarsForCandle(cStart, cEnd) {
    const symPrefix = `${state.symbol}_`;
    const matched = new Map();
    for (const [k, subBars] of state.sessionSubBarsCache.entries()) {
      if (!String(k).startsWith(symPrefix)) continue;
      if (!Array.isArray(subBars) || !subBars.length) continue;
      if (subBars[0].time >= cEnd || subBars[subBars.length - 1].time < cStart) continue;
      for (let j = 0; j < subBars.length; j++) {
        const sb = subBars[j];
        if (sb.time >= cStart && sb.time < cEnd) {
          matched.set(sb.time, sb);
        }
      }
    }
    return Array.from(matched.values());
  }

  function buildCandleFootprint(candle, fp, effectiveRows) {
    const rows = effectiveRows;
    const rng = Math.max(candle.high - candle.low, candle.close * 0.0001);
    const step = rng / rows;
    const levels = Array.from({ length: rows }, (_, i) => ({
      priceLow: candle.low + i * step,
      priceHigh: candle.low + (i + 1) * step,
      priceMid: candle.low + (i + 0.5) * step,
      bid: 0,
      ask: 0
    }));

    const cStart = candle.time;
    const cEnd = candle.time + getTimeframeSeconds(state.timeframe);
    const subBars = collectSubBarsForCandle(cStart, cEnd);

    if (subBars.length > 0) {
      // Distribuir el volumen de cada sub-vela 1m a lo largo de todos los niveles que toca su rango [low, high]
      for (let j = 0; j < subBars.length; j++) {
        const sb = subBars[j];
        const sbVol = sb.volume || 0;
        if (sbVol <= 0) continue;
        const buyShare = sb.close >= sb.open ? 0.66 : 0.34;
        const buyVol = sbVol * buyShare;
        const sellVol = sbVol - buyVol;

        const loIdx = Math.max(0, Math.min(rows - 1, Math.floor((sb.low - candle.low) / step)));
        const hiIdx = Math.max(loIdx, Math.min(rows - 1, Math.floor((sb.high - candle.low) / step)));
        const span = hiIdx - loIdx + 1;

        for (let b = loIdx; b <= hiIdx; b++) {
          // Ligero sesgo alcista hacia arriba del rango y bajista hacia abajo
          const frac = span === 1 ? 0.5 : (b - loIdx) / (span - 1);
          const askW = (1 / span) * (0.75 + 0.5 * frac);
          const bidW = (1 / span) * (1.25 - 0.5 * frac);
          levels[b].ask += buyVol * askW;
          levels[b].bid += sellVol * bidW;
        }
      }
    } else {
      // Fallback proporcional por perfil intrabar cuando aún no cargan sub-velas
      const vol = candle.volume || 0;
      const buyVol = Number.isFinite(candle.takerBuyVol)
        ? candle.takerBuyVol
        : estimateTakerBuy(candle.open, candle.high, candle.low, candle.close, vol);
      const sellVol = Math.max(0, vol - buyVol);

      const bodyLo = Math.min(candle.open, candle.close);
      const bodyHi = Math.max(candle.open, candle.close);
      const weights = levels.map(l => (l.priceHigh >= bodyLo && l.priceLow <= bodyHi) ? 2.4 : 0.85);
      const wSum = weights.reduce((a, b) => a + b, 0) || 1;

      levels.forEach((l, idx) => {
        const frac = rows === 1 ? 0.5 : idx / (rows - 1);
        l.ask = buyVol * (weights[idx] / wSum) * (0.65 + 0.7 * frac);
        l.bid = sellVol * (weights[idx] / wSum) * (1.35 - 0.7 * frac);
      });
    }

    // Sumar ticks en tiempo real de la vela activa
    const liveMap = state.liveFootprintMap.get(candle.time);
    if (liveMap) {
      liveMap.forEach(entry => {
        const idx = Math.max(0, Math.min(rows - 1, Math.floor((entry.price - candle.low) / step)));
        levels[idx].ask += entry.ask;
        levels[idx].bid += entry.bid;
      });
    }

    const ratio = fp.imbalanceRatio || 3.0;
    let pocIdx = 0, maxTot = -1, totalDelta = 0;
    for (let i = 0; i < rows; i++) {
      const tot = levels[i].bid + levels[i].ask;
      totalDelta += (levels[i].ask - levels[i].bid);
      if (tot > maxTot) { maxTot = tot; pocIdx = i; }
      levels[i].buyImb = i > 0 && levels[i].ask > 0 && levels[i].ask >= Math.max(1, levels[i - 1].bid) * ratio;
      levels[i].sellImb = i < rows - 1 && levels[i].bid > 0 && levels[i].bid >= Math.max(1, levels[i + 1].ask) * ratio;
    }
    return { levels, pocIdx, maxTot, totalDelta };
  }

  function renderFootprintCanvas(plotRightX, canvasHeight) {
    const fp = getActiveFootprint();
    if (!fp || !state.candles.length) return;
    ensureVisibleFootprintSubBars();

    const range = chart.timeScale().getVisibleLogicalRange();
    if (!range) return;
    const fromIdx = Math.max(0, Math.floor(range.from));
    const toIdx = Math.min(state.candles.length - 1, Math.ceil(range.to));
    if (toIdx < fromIdx) return;

    const mainSeries = getActiveMainSeries();
    const spacing = plotRightX / Math.max(1, range.to - range.from);
    const maxRowsCfg = Math.max(4, Math.min(36, fp.rowsPerCandle || 12));
    const buyCol = fp.buyImbColor || "#00e676";
    const sellCol = fp.sellImbColor || "#ff5252";
    const pocCol = fp.pocColor || "#ff9800";
    const stackedMin = fp.stackedMin || 3;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, plotRightX, canvasHeight);
    ctx.clip();

    for (let i = fromIdx; i <= toIdx; i++) {
      const c = state.candles[i];
      const xCenter = chartPointToX({ time: c.time, futureBars: 0 });
      if (xCenter === null) continue;

      const yHigh = mainSeries.priceToCoordinate(c.high);
      const yLow = mainSeries.priceToCoordinate(c.low);
      if (yHigh === null || yLow === null) continue;

      const candlePxH = Math.max(4, Math.abs(yLow - yHigh));
      // Ajustar filas para que cada celda tenga al menos ~12px cuando hay espacio
      const autoRows = Math.max(1, Math.min(maxRowsCfg, Math.floor(candlePxH / 12)));
      const data = buildCandleFootprint(c, fp, autoRows);

      const boxW = Math.max(8, spacing * 0.86);
      const halfW = boxW / 2;
      const showNums = fp.showNumbers !== false && spacing >= 38;
      let buyStreak = 0, sellStreak = 0;

      for (let r = 0; r < data.levels.length; r++) {
        const lvl = data.levels[r];
        const yTop = mainSeries.priceToCoordinate(lvl.priceHigh);
        const yBot = mainSeries.priceToCoordinate(lvl.priceLow);
        if (yTop === null || yBot === null) continue;
        const cellH = Math.max(2, Math.abs(yBot - yTop));
        const yCell = Math.min(yTop, yBot);
        const frac = data.maxTot > 0 ? (lvl.bid + lvl.ask) / data.maxTot : 0;

        ctx.fillStyle = lvl.ask >= lvl.bid
          ? hexToRgba("#26a69a", 0.14 + frac * 0.28)
          : hexToRgba("#ef5350", 0.14 + frac * 0.28);
        ctx.fillRect(xCenter - halfW, yCell, boxW, cellH);

        if (r === data.pocIdx) {
          ctx.strokeStyle = pocCol;
          ctx.lineWidth = 1.2;
          ctx.strokeRect(xCenter - halfW, yCell, boxW, cellH);
        }

        if (lvl.buyImb) {
          ctx.fillStyle = hexToRgba(buyCol, 0.34);
          ctx.fillRect(xCenter, yCell, halfW, cellH);
          buyStreak++;
        } else {
          if (buyStreak >= stackedMin && fp.showStackedZones !== false) {
            const zTop = mainSeries.priceToCoordinate(data.levels[r - 1].priceHigh);
            const zBot = mainSeries.priceToCoordinate(data.levels[r - buyStreak].priceLow);
            if (zTop !== null && zBot !== null) {
              ctx.fillStyle = hexToRgba(buyCol, 0.10);
              ctx.fillRect(xCenter + halfW, Math.min(zTop, zBot), Math.min(180, plotRightX - (xCenter + halfW)), Math.abs(zBot - zTop));
            }
          }
          buyStreak = 0;
        }

        if (lvl.sellImb) {
          ctx.fillStyle = hexToRgba(sellCol, 0.34);
          ctx.fillRect(xCenter - halfW, yCell, halfW, cellH);
          sellStreak++;
        } else {
          if (sellStreak >= stackedMin && fp.showStackedZones !== false) {
            const zTop = mainSeries.priceToCoordinate(data.levels[r - 1].priceHigh);
            const zBot = mainSeries.priceToCoordinate(data.levels[r - sellStreak].priceLow);
            if (zTop !== null && zBot !== null) {
              ctx.fillStyle = hexToRgba(sellCol, 0.10);
              ctx.fillRect(xCenter + halfW, Math.min(zTop, zBot), Math.min(180, plotRightX - (xCenter + halfW)), Math.abs(zBot - zTop));
            }
          }
          sellStreak = 0;
        }

        if (showNums && cellH >= 9.5) {
          const yMid = yCell + cellH * 0.5 + 3;
          ctx.font = lvl.sellImb ? "bold 9px monospace" : "9px monospace";
          ctx.fillStyle = lvl.sellImb ? sellCol : "#d1d4dc";
          ctx.textAlign = "right";
          ctx.fillText(formatCellVol(lvl.bid), xCenter - 3, yMid);

          ctx.font = lvl.buyImb ? "bold 9px monospace" : "9px monospace";
          ctx.fillStyle = lvl.buyImb ? buyCol : "#d1d4dc";
          ctx.textAlign = "left";
          ctx.fillText(formatCellVol(lvl.ask), xCenter + 3, yMid);
        }
      }

      if (fp.showSummaryBar !== false && spacing >= 26) {
        if (yLow + 18 < canvasHeight) {
          ctx.fillStyle = data.totalDelta >= 0 ? "rgba(38, 166, 154, 0.85)" : "rgba(239, 83, 80, 0.85)";
          ctx.fillRect(xCenter - halfW, yLow + 4, boxW, 13);
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 9px monospace";
          ctx.textAlign = "center";
          ctx.fillText(formatDelta(data.totalDelta), xCenter, yLow + 13.5);
        }
      }
    }
    ctx.textAlign = "left";
    ctx.restore();
  }

  function openCvdModal(ind) {
    const cfg = { ...DEFAULT_CVD_CFG, ...ind };
    const body = document.getElementById("objModalBody");
    document.getElementById("objModalTitle").textContent = "Configurar CVD (Cumulative Volume Delta)";
    body.innerHTML = `
      <label>Modo de cálculo
        <select id="cvdMode">
          <option value="continuous" ${cfg.mode === "continuous" ? "selected" : ""}>Continuo (Acumulado)</option>
          <option value="session" ${cfg.mode === "session" ? "selected" : ""}>Reinicio por Sesión (D / W / M)</option>
        </select>
      </label>
      <label>Período de sesión
        <select id="cvdSessPeriod">
          <option value="D" ${cfg.sessionPeriod === "D" ? "selected" : ""}>Diario (D)</option>
          <option value="W" ${cfg.sessionPeriod === "W" ? "selected" : ""}>Semanal (W)</option>
          <option value="M" ${cfg.sessionPeriod === "M" ? "selected" : ""}>Mensual (M)</option>
        </select>
      </label>
      <label>Estilo visual
        <select id="cvdStyle">
          <option value="candles" ${cfg.style === "candles" ? "selected" : ""}>Velas Delta (OHLC CVD)</option>
          <option value="line" ${cfg.style === "line" ? "selected" : ""}>Línea CVD + Histograma Delta</option>
        </select>
      </label>
      <label>Color Delta Positivo ${renderDualColorInput("cvdUpCol", cfg.upColor)}</label>
      <label>Color Delta Negativo ${renderDualColorInput("cvdDownCol", cfg.downColor)}</label>
      <label>Color Línea CVD ${renderDualColorInput("cvdLineCol", cfg.lineColor)}</label>
      <label style="flex-direction:row;align-items:center;gap:8px;">
        <input type="checkbox" id="cvdZeroLine" ${cfg.showZeroLine !== false ? "checked" : ""} /> Mostrar línea Cero (0)
      </label>
      <label style="flex-direction:row;align-items:center;gap:8px;">
        <input type="checkbox" id="cvdDeltaHist" ${cfg.showDeltaHist !== false ? "checked" : ""} /> Mostrar histograma Delta (modo línea)
      </label>
      <hr />
      <div class="menu-title">Divergencias precio vs CVD</div>
      <p class="modal-note">Bear: el precio marca un máximo más alto pero el CVD uno más bajo (compradores agotados). Bull: el precio marca un mínimo más bajo pero el CVD uno más alto (vendedores agotados). Se confirman cuando cierran las velas del pivote, así que no se repintan.</p>
      <label class="checkbox-row"><input type="checkbox" id="cvdDiv" ${cfg.showDivergences !== false ? "checked" : ""} /> Marcar divergencias en el gráfico y en el CVD</label>
      <label class="checkbox-row"><input type="checkbox" id="cvdDivHidden" ${cfg.divHidden ? "checked" : ""} /> Incluir divergencias ocultas (de continuación, línea punteada)</label>
      <label>Velas a cada lado para confirmar un pivote <input type="number" id="cvdDivPivot" min="2" max="20" value="${cfg.divPivot}" /></label>
      <label>Distancia máxima entre pivotes (velas) <input type="number" id="cvdDivMax" min="10" max="300" value="${cfg.divMaxBars}" /></label>
      <label>Color divergencia Bull ${renderDualColorInput("cvdDivBull", cfg.divBullColor)}</label>
      <label>Color divergencia Bear ${renderDualColorInput("cvdDivBear", cfg.divBearColor)}</label>
    `;
    wireDualColorInputs(body);
    document.getElementById("objSettingsModal").classList.remove("hidden");
    document.getElementById("btnSaveObjModal").onclick = () => {
      ind.mode = document.getElementById("cvdMode").value;
      ind.sessionPeriod = document.getElementById("cvdSessPeriod").value;
      ind.style = document.getElementById("cvdStyle").value;
      ind.upColor = readDualColorValue("cvdUpCol", "#26a69a");
      ind.downColor = readDualColorValue("cvdDownCol", "#ef5350");
      ind.lineColor = readDualColorValue("cvdLineCol", "#2962ff");
      ind.showZeroLine = document.getElementById("cvdZeroLine").checked;
      ind.showDeltaHist = document.getElementById("cvdDeltaHist").checked;
      ind.showDivergences = document.getElementById("cvdDiv").checked;
      ind.divHidden = document.getElementById("cvdDivHidden").checked;
      ind.divPivot = Math.max(2, Math.min(20, parseInt(document.getElementById("cvdDivPivot").value, 10) || 5));
      ind.divMaxBars = Math.max(10, Math.min(300, parseInt(document.getElementById("cvdDivMax").value, 10) || 60));
      ind.divBullColor = readDualColorValue("cvdDivBull", DEFAULT_CVD_CFG.divBullColor);
      ind.divBearColor = readDualColorValue("cvdDivBear", DEFAULT_CVD_CFG.divBearColor);
      syncIndicatorSeries();
      scheduleCloudSave();
      document.getElementById("objSettingsModal").classList.add("hidden");
    };
  }

  function openFootprintModal(ind) {
    const cfg = { ...DEFAULT_FP_CFG, ...ind };
    const body = document.getElementById("objModalBody");
    document.getElementById("objModalTitle").textContent = "Configurar Footprint (Bid × Ask + Imbalances)";
    body.innerHTML = `
      <label>Niveles máximos por vela (4 - 36)
        <input type="number" id="fpRows" min="4" max="36" value="${cfg.rowsPerCandle}" />
      </label>
      <label>Ratio Imbalance Diagonal (ej. 3.0 = 300%)
        <input type="number" id="fpRatio" step="0.5" min="1.5" max="10" value="${cfg.imbalanceRatio}" />
      </label>
      <label>Niveles consecutivos Stacked Imbalance
        <input type="number" id="fpStacked" min="2" max="8" value="${cfg.stackedMin}" />
      </label>
      <label>Color Buy Imbalance ${renderDualColorInput("fpBuyCol", cfg.buyImbColor)}</label>
      <label>Color Sell Imbalance ${renderDualColorInput("fpSellCol", cfg.sellImbColor)}</label>
      <label>Color POC Vela ${renderDualColorInput("fpPocCol", cfg.pocColor)}</label>
      <label style="flex-direction:row;align-items:center;gap:8px;">
        <input type="checkbox" id="fpShowNums" ${cfg.showNumbers !== false ? "checked" : ""} /> Mostrar números Bid × Ask (al hacer zoom)
      </label>
      <label style="flex-direction:row;align-items:center;gap:8px;">
        <input type="checkbox" id="fpShowSummary" ${cfg.showSummaryBar !== false ? "checked" : ""} /> Mostrar barra inferior de Delta
      </label>
      <label style="flex-direction:row;align-items:center;gap:8px;">
        <input type="checkbox" id="fpShowZones" ${cfg.showStackedZones !== false ? "checked" : ""} /> Proyectar zonas Stacked Imbalance
      </label>
    `;
    wireDualColorInputs(body);
    document.getElementById("objSettingsModal").classList.remove("hidden");
    document.getElementById("btnSaveObjModal").onclick = () => {
      ind.rowsPerCandle = Math.max(4, Math.min(36, parseInt(document.getElementById("fpRows").value, 10) || 12));
      ind.imbalanceRatio = Math.max(1.5, parseFloat(document.getElementById("fpRatio").value) || 3.0);
      ind.stackedMin = Math.max(2, parseInt(document.getElementById("fpStacked").value, 10) || 3);
      ind.buyImbColor = readDualColorValue("fpBuyCol", "#00e676");
      ind.sellImbColor = readDualColorValue("fpSellCol", "#ff5252");
      ind.pocColor = readDualColorValue("fpPocCol", "#ff9800");
      ind.showNumbers = document.getElementById("fpShowNums").checked;
      ind.showSummaryBar = document.getElementById("fpShowSummary").checked;
      ind.showStackedZones = document.getElementById("fpShowZones").checked;
      syncIndicatorSeries();
      scheduleCloudSave();
      document.getElementById("objSettingsModal").classList.add("hidden");
    };
  }

  const origSyncInd = window.syncIndicatorSeries;
  window.syncIndicatorSeries = function () {
    origSyncInd();
    const container = document.getElementById("activeIndicatorsHud");
    const prof = getCurrentProfile();

    prof.indicators.forEach(ind => {
      if (ind.type === "CVD") {
        // Última divergencia detectada (se refresca al recalcular el CVD).
        const divs = ind.showDivergences !== false ? (state.cvdDivergences || []) : [];
        const lastDiv = divs[divs.length - 1];
        const divHtml = lastDiv
          ? ` · última div.: <b style="color:${lastDiv.kind === "bear" ? (ind.divBearColor || DEFAULT_CVD_CFG.divBearColor) : (ind.divBullColor || DEFAULT_CVD_CFG.divBullColor)}">${divLabel(lastDiv)}</b>`
          : "";
        const badge = document.createElement("div");
        badge.className = "ind-badge";
        badge.innerHTML = `
          <span class="ind-color-dot" style="background:${ind.upColor || "#26a69a"}"></span>
          <span style="opacity:${ind.visible === false ? 0.45 : 1}">CVD (${ind.mode === "session" ? `Sesión ${ind.sessionPeriod || "D"}` : "Continuo"})${divHtml}</span>
          <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
          <button class="edit-ind" title="Configurar CVD">⚙</button>
          <button class="del" title="Eliminar CVD">✕</button>
        `;
        badge.querySelector(".toggle-vis").onclick = () => { ind.visible = ind.visible === false; syncIndicatorSeries(); scheduleCloudSave(); };
        badge.querySelector(".edit-ind").onclick = () => openCvdModal(ind);
        badge.querySelector(".del").onclick = () => { prof.indicators = prof.indicators.filter(i => i.id !== ind.id); syncIndicatorSeries(); scheduleCloudSave(); };
        container.appendChild(badge);
      } else if (ind.type === "FOOTPRINT") {
        const badge = document.createElement("div");
        badge.className = "ind-badge";
        badge.innerHTML = `
          <span class="ind-color-dot" style="background:${ind.buyImbColor || "#00e676"}"></span>
          <span style="opacity:${ind.visible === false ? 0.45 : 1}">Footprint (Imb ${ind.imbalanceRatio || 3}x)</span>
          <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
          <button class="edit-ind" title="Configurar Footprint">⚙</button>
          <button class="del" title="Eliminar Footprint">✕</button>
        `;
        badge.querySelector(".toggle-vis").onclick = () => { ind.visible = ind.visible === false; syncIndicatorSeries(); scheduleCloudSave(); };
        badge.querySelector(".edit-ind").onclick = () => openFootprintModal(ind);
        badge.querySelector(".del").onclick = () => { prof.indicators = prof.indicators.filter(i => i.id !== ind.id); syncIndicatorSeries(); scheduleCloudSave(); };
        container.appendChild(badge);
      }
    });
    syncCvdPane();
  };

  const origRenderOverlay = window.renderOverlay;
  window.renderOverlay = function () {
    origRenderOverlay();
    const rect = overlayCanvas.getBoundingClientRect();
    const plotRightX = typeof chart.paneSize === "function"
      ? chart.paneSize().width
      : (rect.width - (chart.priceScale("right").width() || 62));
    renderFootprintCanvas(plotRightX, rect.height);
    renderCvdDivergencesMain(plotRightX);
    renderCvdPane();
  };

  const origLoadChartData = window.loadChartData;
  window.loadChartData = async function (resetZoom = true) {
    state.liveFootprintMap.clear();
    state.footprintCache.clear();
    state.footprintPending.clear();
    state.sessionSubBarsCache.clear();
    state.sessionSubBarsPending.clear();
    state.candles = [];
    state.cvdSeries = [];
    await origLoadChartData(resetZoom);
    recomputeCvdSeries();
    syncCvdPane();
    requestRedraw();
  };

  document.getElementById("btnAddCvdInd")?.addEventListener("click", () => {
    const prof = getCurrentProfile();
    let cvd = prof.indicators.find(i => i.type === "CVD");
    if (!cvd) {
      cvd = { id: "ind_cvd", type: "CVD", visible: true, ...DEFAULT_CVD_CFG };
      prof.indicators.push(cvd);
    } else {
      cvd.visible = true;
    }
    syncIndicatorSeries();
    scheduleCloudSave();
    document.getElementById("indicatorsMenu")?.classList.add("hidden");
  });

  document.getElementById("btnAddFootprintInd")?.addEventListener("click", () => {
    const prof = getCurrentProfile();
    let fp = prof.indicators.find(i => i.type === "FOOTPRINT");
    if (!fp) {
      fp = { id: "ind_fp", type: "FOOTPRINT", visible: true, ...DEFAULT_FP_CFG };
      prof.indicators.push(fp);
    } else {
      fp.visible = true;
    }
    syncIndicatorSeries();
    scheduleCloudSave();
    document.getElementById("indicatorsMenu")?.classList.add("hidden");
  });

  document.querySelectorAll("#btnConfigCvdPane").forEach(btn => {
    btn.addEventListener("click", () => {
      const cvd = getCurrentProfile().indicators.find(i => i.type === "CVD");
      if (cvd) openCvdModal(cvd);
    });
  });

  document.querySelectorAll("#btnCloseCvdPane").forEach(btn => {
    btn.addEventListener("click", () => {
      const cvd = getCurrentProfile().indicators.find(i => i.type === "CVD");
      if (cvd) cvd.visible = false;
      syncIndicatorSeries();
      scheduleCloudSave();
    });
  });

  const resizer = document.getElementById("cvdResizer");
  if (resizer) {
    let dragging = false, startY = 0, startH = 165;
    resizer.addEventListener("mousedown", e => {
      dragging = true;
      startY = e.clientY;
      startH = state.cvdPaneHeight;
      resizer.classList.add("dragging");
      e.preventDefault();
    });
    window.addEventListener("mousemove", e => {
      if (!dragging) return;
      state.cvdPaneHeight = Math.max(100, Math.min(420, startH + (startY - e.clientY)));
      localStorage.setItem("tv_cvd_height", String(state.cvdPaneHeight));
      syncCvdPane();
    });
    window.addEventListener("mouseup", () => {
      if (dragging) {
        dragging = false;
        resizer.classList.remove("dragging");
      }
    });
  }

  document.getElementById("btnSyncNow")?.addEventListener("click", async () => {
    // Guardado manual: fuerza la subida del perfil activo además de los pendientes.
    state.dirtyProfiles.add(state.activeProfile);
    await saveToGist();
  });

  recomputeCvdSeries();
  syncIndicatorSeries();
})();

// ============================================================================
// MÓDULO: BIG TRADES (BURBUJAS DE ÓRDENES GRANDES / ABSORCIÓN)
// ============================================================================
(function initBigTradesModule() {
  const DEFAULT_BT_CFG = {
    minUsdCrypto: 100000,
    minUsdStock: 250000,
    maxBubbles: 180,
    scaleMultiplier: 1.0,
    showLabels: true,
    buyColor: "#00e676",
    sellColor: "#ff5252",
    opacity: 0.42
  };

  state.bigTradesList = [];
  state.bigTradesHistLoaded = "";

  function isCryptoSymbol(sym) {
    const s = String(sym || state.symbol || "").toUpperCase();
    return s.endsWith("USDT") || s.endsWith("USDC") || s.endsWith("BUSD") || s.endsWith("BTC") || s.endsWith("ETH");
  }

  function getActiveBigTrades() {
    const prof = typeof getCurrentProfile === "function" ? getCurrentProfile() : null;
    if (!prof || !Array.isArray(prof.indicators)) return null;
    return prof.indicators.find(
      i => i.type === "BIG_TRADES" && i.visible !== false &&
        (typeof isVisibleInTimeframe !== "function" || isVisibleInTimeframe(i))
    );
  }

  function formatUsdCompact(usd) {
    if (!Number.isFinite(usd)) return "";
    if (usd >= 1e6) return `$${(usd / 1e6).toFixed(2)}M`;
    if (usd >= 1e3) return `$${Math.round(usd / 1e3)}K`;
    return `$${Math.round(usd)}`;
  }

  function getMinUsdThreshold(cfg) {
    return isCryptoSymbol(state.symbol)
      ? (cfg.minUsdCrypto || 100000)
      : (cfg.minUsdStock || 250000);
  }

  async function fetchRecentBinanceBigTrades(symbol, minUsd) {
    const cleanSym = String(symbol || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
    if (!cleanSym) return;
    const key = `${cleanSym}_${state.timeframe}_${minUsd}`;
    if (state.bigTradesHistLoaded === key) return;
    state.bigTradesHistLoaded = key;

    try {
      const res = await fetch(`https://api.binance.com/api/v3/aggTrades?symbol=${cleanSym}&limit=1000`);
      if (!res.ok) return;
      const trades = await res.json();
      const tfSec = typeof getTimeframeSeconds === "function" ? getTimeframeSeconds(state.timeframe) : 3600;

      trades.forEach(t => {
        const price = parseFloat(t.p);
        const qty = parseFloat(t.q);
        const usd = price * qty;
        if (usd >= minUsd * 0.5) {
          const tsSec = Math.floor(t.T / 1000);
          const barTime = Math.floor(tsSec / tfSec) * tfSec;
          state.bigTradesList.push({
            id: `b_${t.a}`,
            time: barTime,
            price,
            usd,
            isBuy: !t.m,
            isRealTick: true
          });
        }
      });
      if (typeof requestRedraw === "function") requestRedraw();
    } catch {}
  }

  function extractHistoricalInstitutionalClusters(fromIdx, toIdx, minUsd) {
    const clusters = [];
    const tfSec = typeof getTimeframeSeconds === "function" ? getTimeframeSeconds(state.timeframe) : 3600;
    const subCache = state.sessionSubBarsCache instanceof Map ? state.sessionSubBarsCache : new Map();
    const symPrefix = `${state.symbol}_`;
    const subMap = new Map();

    for (const [k, subBars] of subCache.entries()) {
      if (!String(k).startsWith(symPrefix) || !Array.isArray(subBars)) continue;
      for (let j = 0; j < subBars.length; j++) {
        subMap.set(subBars[j].time, subBars[j]);
      }
    }

    for (let i = fromIdx; i <= toIdx; i++) {
      const c = state.candles[i];
      if (!c) continue;
      const cStart = c.time;
      const cEnd = cStart + tfSec;
      let foundSub = false;

      if (subMap.size > 0 && state.timeframe !== "1m") {
        subMap.forEach(sb => {
          if (sb.time >= cStart && sb.time < cEnd) {
            foundSub = true;
            const usd = (sb.volume || 0) * sb.close;
            if (usd >= minUsd) {
              clusters.push({
                time: c.time,
                price: sb.close,
                usd,
                isBuy: sb.close >= sb.open,
                isCluster: true
              });
            }
          }
        });
      }

      if (!foundSub) {
        const usd = (c.volume || 0) * c.close;
        if (usd >= minUsd * 1.5) {
          clusters.push({
            time: c.time,
            price: c.close >= c.open ? (c.high + c.close) / 2 : (c.low + c.close) / 2,
            usd,
            isBuy: c.close >= c.open,
            isCluster: true
          });
        }
      }
    }
    return clusters;
  }

  function renderBigTrades(plotRightX, canvasHeight) {
    const bt = getActiveBigTrades();
    if (!bt || !Array.isArray(state.candles) || !state.candles.length) return;

    const minUsd = getMinUsdThreshold(bt);
    if (isCryptoSymbol(state.symbol)) {
      fetchRecentBinanceBigTrades(state.symbol, minUsd);
    }

    const range = chart.timeScale().getVisibleLogicalRange();
    if (!range) return;
    const fromIdx = Math.max(0, Math.floor(range.from));
    const toIdx = Math.min(state.candles.length - 1, Math.ceil(range.to));
    if (toIdx < fromIdx) return;

    const tfSec = typeof getTimeframeSeconds === "function" ? getTimeframeSeconds(state.timeframe) : 3600;
    const minTime = state.candles[fromIdx].time;
    const maxTime = state.candles[toIdx].time + tfSec;

    const realVisible = state.bigTradesList.filter(
      t => t.usd >= minUsd && t.time >= minTime && t.time <= maxTime
    );
    const histClusters = extractHistoricalInstitutionalClusters(fromIdx, toIdx, minUsd);
    const realTimes = new Set(realVisible.map(t => t.time));
    const combined = [...realVisible, ...histClusters.filter(h => !realTimes.has(h.time))];

    if (!combined.length) return;

    combined.sort((a, b) => b.usd - a.usd);
    const visibleBubbles = combined.slice(0, bt.maxBubbles || 180);

    const mainSeries = typeof getActiveMainSeries === "function" ? getActiveMainSeries() : null;
    if (!mainSeries || typeof mainSeries.priceToCoordinate !== "function") return;

    const buyCol = bt.buyColor || "#00e676";
    const sellCol = bt.sellColor || "#ff5252";
    const op = bt.opacity ?? 0.42;
    const scaleMult = bt.scaleMultiplier || 1.0;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, plotRightX, canvasHeight);
    ctx.clip();

    for (let i = visibleBubbles.length - 1; i >= 0; i--) {
      const b = visibleBubbles[i];
      const x = typeof chartPointToX === "function" ? chartPointToX({ time: b.time, futureBars: 0 }) : null;
      const y = mainSeries.priceToCoordinate(b.price);
      if (x === null || x === undefined || y === null || y === undefined) continue;

      const ratio = Math.max(1, b.usd / minUsd);
      const radius = Math.min(46, Math.max(7, (7 + Math.log2(ratio) * 6.5) * scaleMult));
      const baseCol = b.isBuy ? buyCol : sellCol;

      const grad = ctx.createRadialGradient(x - radius * 0.25, y - radius * 0.25, radius * 0.1, x, y, radius);
      grad.addColorStop(0, hexToRgba(baseCol, Math.min(0.85, op + 0.25)));
      grad.addColorStop(1, hexToRgba(baseCol, op * 0.55));

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.lineWidth = b.isRealTick ? 1.6 : 1.1;
      ctx.strokeStyle = hexToRgba(baseCol, 0.92);
      ctx.stroke();

      if (bt.showLabels !== false && radius >= 12) {
        ctx.fillStyle = "#ffffff";
        ctx.font = radius >= 18 ? "bold 10px monospace" : "bold 8.5px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(formatUsdCompact(b.usd), x, y);
      }
    }

    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.restore();
  }

  function openBigTradesModal(ind) {
    const cfg = { ...DEFAULT_BT_CFG, ...ind };
    const body = document.getElementById("objModalBody");
    const modal = document.getElementById("objSettingsModal");
    if (!body || !modal) return;

    document.getElementById("objModalTitle").textContent = "Configurar Big Trades (Burbujas)";
    body.innerHTML = `
      <label>Filtro mínimo Crypto (USD)
        <input type="number" id="btMinCrypto" step="10000" min="5000" value="${cfg.minUsdCrypto}" />
      </label>
      <label>Filtro mínimo Acciones / ETFs (USD)
        <input type="number" id="btMinStock" step="25000" min="10000" value="${cfg.minUsdStock}" />
      </label>
      <label>Tamaño visual de burbujas (0.5x - 2.5x)
        <input type="number" id="btScale" step="0.1" min="0.5" max="2.5" value="${cfg.scaleMultiplier}" />
      </label>
      <label>Opacidad de relleno (0.10 - 0.90)
        <input type="number" id="btOpacity" step="0.05" min="0.1" max="0.9" value="${cfg.opacity}" />
      </label>
      <label>Color Compra Agresiva (Ask) ${renderDualColorInput("btBuyCol", cfg.buyColor)}</label>
      <label>Color Venta Agresiva (Bid) ${renderDualColorInput("btSellCol", cfg.sellColor)}</label>
      <label style="flex-direction:row;align-items:center;gap:8px;">
        <input type="checkbox" id="btShowLabels" ${cfg.showLabels !== false ? "checked" : ""} /> Mostrar etiqueta de volumen ($K / $M)
      </label>
    `;
    if (typeof wireDualColorInputs === "function") wireDualColorInputs(body);
    modal.classList.remove("hidden");

    document.getElementById("btnSaveObjModal").onclick = () => {
      ind.minUsdCrypto = Math.max(5000, parseFloat(document.getElementById("btMinCrypto").value) || 100000);
      ind.minUsdStock = Math.max(10000, parseFloat(document.getElementById("btMinStock").value) || 250000);
      ind.scaleMultiplier = Math.max(0.5, Math.min(2.5, parseFloat(document.getElementById("btScale").value) || 1.0));
      ind.opacity = Math.max(0.1, Math.min(0.9, parseFloat(document.getElementById("btOpacity").value) || 0.42));
      ind.buyColor = readDualColorValue("btBuyCol", "#00e676");
      ind.sellColor = readDualColorValue("btSellCol", "#ff5252");
      ind.showLabels = document.getElementById("btShowLabels").checked;
      state.bigTradesHistLoaded = "";
      if (typeof syncIndicatorSeries === "function") syncIndicatorSeries();
      if (typeof scheduleCloudSave === "function") scheduleCloudSave();
      modal.classList.add("hidden");
    };
  }

  if (typeof window.syncIndicatorSeries === "function") {
    const origSyncIndBt = window.syncIndicatorSeries;
    window.syncIndicatorSeries = function () {
      origSyncIndBt();
      const container = document.getElementById("activeIndicatorsHud");
      const prof = typeof getCurrentProfile === "function" ? getCurrentProfile() : null;
      if (!container || !prof || !Array.isArray(prof.indicators)) return;

      prof.indicators.forEach(ind => {
        if (ind.type === "BIG_TRADES") {
          const minUsd = getMinUsdThreshold(ind);
          const badge = document.createElement("div");
          badge.className = "ind-badge";
          badge.innerHTML = `
            <span class="ind-color-dot" style="background:${ind.buyColor || "#00e676"}"></span>
            <span style="opacity:${ind.visible === false ? 0.45 : 1}">Big Trades (≥ ${formatUsdCompact(minUsd)})</span>
            <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
            <button class="edit-ind" title="Configurar Big Trades">⚙</button>
            <button class="del" title="Eliminar Big Trades">✕</button>
          `;
          badge.querySelector(".toggle-vis").onclick = () => {
            ind.visible = ind.visible === false;
            syncIndicatorSeries();
            if (typeof scheduleCloudSave === "function") scheduleCloudSave();
          };
          badge.querySelector(".edit-ind").onclick = () => openBigTradesModal(ind);
          badge.querySelector(".del").onclick = () => {
            prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
            syncIndicatorSeries();
            if (typeof scheduleCloudSave === "function") scheduleCloudSave();
          };
          container.appendChild(badge);
        }
      });
    };
  }

  if (typeof window.renderOverlay === "function") {
    const origRenderOverlayBt = window.renderOverlay;
    window.renderOverlay = function () {
      origRenderOverlayBt();
      const rect = overlayCanvas.getBoundingClientRect();
      const plotRightX = typeof chart.paneSize === "function"
        ? chart.paneSize().width
        : (rect.width - (chart.priceScale("right").width() || 62));
      renderBigTrades(plotRightX, rect.height);
    };
  }

  if (typeof window.loadChartData === "function") {
    const origLoadChartDataBt = window.loadChartData;
    window.loadChartData = async function (resetZoom = true) {
      state.bigTradesList = [];
      state.bigTradesHistLoaded = "";
      await origLoadChartDataBt(resetZoom);
      if (typeof requestRedraw === "function") requestRedraw();
    };
  }

  // Delegación de eventos para asegurar respuesta inmediata aunque el menú se re-renderice
  document.addEventListener("click", (ev) => {
    const btn = ev.target && ev.target.closest ? ev.target.closest("#btnAddBigTradesInd") : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopPropagation();

    const prof = typeof getCurrentProfile === "function" ? getCurrentProfile() : null;
    if (!prof) return;
    if (!Array.isArray(prof.indicators)) prof.indicators = [];

    let bt = prof.indicators.find(i => i.type === "BIG_TRADES");
    if (!bt) {
      bt = { id: "ind_big_trades", type: "BIG_TRADES", visible: true, ...DEFAULT_BT_CFG };
      prof.indicators.push(bt);
    } else {
      bt.visible = true;
    }

    if (typeof syncIndicatorSeries === "function") syncIndicatorSeries();
    if (typeof scheduleCloudSave === "function") scheduleCloudSave();
    if (typeof requestRedraw === "function") requestRedraw();
    document.getElementById("indicatorsMenu")?.classList.add("hidden");
  });

  if (typeof syncIndicatorSeries === "function") syncIndicatorSeries();
})();

// ============================================================================
// MÓDULO: CLUSTER STATISTIC (ESTILO ATAS — TABLA DE ORDER FLOW POR VELA)
// ============================================================================
(function initClusterStatisticModule() {
  const DEFAULT_CS_CFG = {
    showAsk: true,
    showBid: true,
    showDelta: true,
    showDeltaPct: true,
    showVolume: true,
    showCumDelta: true,
    sessionReset: false,
    sessionPeriod: "D",
    buyColor: "#089981",
    sellColor: "#f23645",
    volColor: "#2962ff",
    showGrid: true,
    visibleTimeframes: [...ALL_TIMEFRAMES]
  };

  state.csPaneHeight = parseInt(localStorage.getItem("tv_cs_height") || "155", 10);
  state.csHoverIdx = -1;

  function getActiveClusterStat() {
    const prof = typeof getCurrentProfile === "function" ? getCurrentProfile() : null;
    if (!prof || !Array.isArray(prof.indicators)) return null;
    return prof.indicators.find(
      i => i.type === "CLUSTER_STAT" && i.visible !== false &&
        (typeof isVisibleInTimeframe !== "function" || isVisibleInTimeframe(i))
    );
  }

  function estimateBuyVol(c) {
    if (Number.isFinite(c.takerBuyVol)) return c.takerBuyVol;
    const vol = c.volume || 0;
    if (vol <= 0) return 0;
    const rng = c.high - c.low;
    if (rng <= 0) return c.close >= c.open ? vol * 0.6 : vol * 0.4;
    const pos = Math.max(0, Math.min(1, (c.close - c.low) / rng));
    const bias = c.close >= c.open ? 0.12 : -0.12;
    return vol * Math.max(0.05, Math.min(0.95, pos * 0.76 + 0.12 + bias));
  }

  function fmtCompact(val, signed = false) {
    if (!Number.isFinite(val)) return "-";
    const sign = signed && val > 0 ? "+" : (val < 0 ? "-" : "");
    const abs = Math.abs(val);
    if (abs >= 1e9) return `${sign}${(abs / 1e9).toFixed(2)}B`;
    if (abs >= 1e6) return `${sign}${(abs / 1e6).toFixed(2)}M`;
    if (abs >= 1e3) return `${sign}${(abs / 1e3).toFixed(1)}K`;
    if (abs >= 100) return `${sign}${Math.round(abs)}`;
    if (abs >= 10) return `${sign}${abs.toFixed(1)}`;
    if (abs > 0) return `${sign}${abs.toFixed(2)}`;
    return "0";
  }

  function computeClusterStatsData(cfg) {
    if (!Array.isArray(state.candles) || !state.candles.length) return [];
    const route = typeof resolveSymbolRouting === "function"
      ? resolveSymbolRouting(state.symbol)
      : { type: "stock" };

    let cumDelta = 0;
    let prevSessKey = null;

    return state.candles.map(c => {
      if (cfg.sessionReset && typeof getPeriodSessionInfo === "function") {
        const info = getPeriodSessionInfo(c.time, route.type, "ETH", cfg.sessionPeriod || "D");
        if (info.key !== prevSessKey) {
          cumDelta = 0;
          prevSessKey = info.key;
        }
      }

      let ask = 0;
      let bid = 0;
      const liveMap = state.liveFootprintMap instanceof Map ? state.liveFootprintMap.get(c.time) : null;

      if (liveMap && liveMap.size > 0) {
        liveMap.forEach(entry => {
          ask += entry.ask || 0;
          bid += entry.bid || 0;
        });
        const totalLive = ask + bid;
        if ((c.volume || 0) > totalLive * 1.15) {
          const rem = c.volume - totalLive;
          const estRatio = c.volume > 0 ? estimateBuyVol(c) / c.volume : 0.5;
          ask += rem * estRatio;
          bid += rem * (1 - estRatio);
        }
      } else {
        const vol = c.volume || 0;
        ask = estimateBuyVol(c);
        bid = Math.max(0, vol - ask);
      }

      const vol = ask + bid;
      const delta = ask - bid;
      const deltaPct = vol > 0 ? (delta / vol) * 100 : 0;
      cumDelta += delta;

      return { time: c.time, ask, bid, delta, deltaPct, vol, cumDelta };
    });
  }

  function syncClusterStatPane() {
    const wrapper = document.getElementById("clusterStatPaneWrapper");
    if (!wrapper) return;
    const cs = getActiveClusterStat();
    if (cs) {
      wrapper.classList.remove("hidden");
      wrapper.style.height = `${Math.max(105, Math.min(360, state.csPaneHeight))}px`;
    } else {
      wrapper.classList.add("hidden");
    }
    const cRect = chartContainer.getBoundingClientRect();
    if (cRect.width > 0 && cRect.height > 0) chart.resize(cRect.width, cRect.height);
    if (typeof resizeCanvas === "function") resizeCanvas();
  }

  function renderClusterStatPane() {
    const wrapper = document.getElementById("clusterStatPaneWrapper");
    const canvas = document.getElementById("clusterStatCanvas");
    const cs = getActiveClusterStat();
    if (!wrapper || !canvas || wrapper.classList.contains("hidden") || !cs || !state.candles.length) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }

    const cctx = canvas.getContext("2d");
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cctx.clearRect(0, 0, rect.width, rect.height);

    const cfg = { ...DEFAULT_CS_CFG, ...cs };
    const rowsDef = [];
    if (cfg.showAsk !== false) rowsDef.push({ key: "ask", label: "Ask" });
    if (cfg.showBid !== false) rowsDef.push({ key: "bid", label: "Bid" });
    if (cfg.showDelta !== false) rowsDef.push({ key: "delta", label: "Delta" });
    if (cfg.showDeltaPct !== false) rowsDef.push({ key: "deltaPct", label: "Delta %" });
    if (cfg.showVolume !== false) rowsDef.push({ key: "vol", label: "Volume" });
    if (cfg.showCumDelta !== false) rowsDef.push({ key: "cumDelta", label: "Cum. Δ" });
    if (!rowsDef.length) return;

    const range = chart.timeScale().getVisibleLogicalRange();
    if (!range) return;

    const stats = computeClusterStatsData(cfg);
    const fromIdx = Math.max(0, Math.floor(range.from) - 1);
    const toIdx = Math.min(stats.length - 1, Math.ceil(range.to) + 1);
    if (toIdx < fromIdx) return;

    const plotRightX = typeof chart.paneSize === "function"
      ? chart.paneSize().width
      : (rect.width - (chart.priceScale("right").width() || 62));

    const labelColW = 64;
    const topOffset = 22; // espacio para el HUD superior
    const tableH = Math.max(40, rect.height - topOffset);
    const rowH = tableH / rowsDef.length;

    // Máximos visibles para normalizar intensidad del heatmap
    let maxAskBid = 1, maxAbsDelta = 1, maxVol = 1, maxAbsCum = 1;
    for (let i = fromIdx; i <= toIdx; i++) {
      const s = stats[i];
      if (s.ask > maxAskBid) maxAskBid = s.ask;
      if (s.bid > maxAskBid) maxAskBid = s.bid;
      if (Math.abs(s.delta) > maxAbsDelta) maxAbsDelta = Math.abs(s.delta);
      if (s.vol > maxVol) maxVol = s.vol;
      if (Math.abs(s.cumDelta) > maxAbsCum) maxAbsCum = Math.abs(s.cumDelta);
    }

    const spacing = plotRightX / Math.max(1, range.to - range.from);
    const colW = Math.max(2, spacing * 0.92);
    const showText = spacing >= 34 && rowH >= 13;
    const buyCol = cfg.buyColor || "#089981";
    const sellCol = cfg.sellColor || "#f23645";
    const volCol = cfg.volColor || "#2962ff";

    // Clip al área de celdas (excluyendo columna izquierda de etiquetas y escala derecha)
    cctx.save();
    cctx.beginPath();
    cctx.rect(labelColW, topOffset, Math.max(0, plotRightX - labelColW), tableH);
    cctx.clip();

    for (let i = fromIdx; i <= toIdx; i++) {
      const s = stats[i];
      const xCenter = chartPointToX({ time: s.time, futureBars: 0 });
      if (xCenter === null) continue;
      const xLeft = xCenter - colW / 2;
      const isHovered = i === state.csHoverIdx;

      rowsDef.forEach((rDef, rIdx) => {
        const yTop = topOffset + rIdx * rowH;
        let bg = "transparent";
        let txt = "";
        let txtCol = "#e2e8f0";

        if (rDef.key === "ask") {
          const ratio = Math.min(1, s.ask / maxAskBid);
          bg = hexToRgba(buyCol, 0.08 + ratio * 0.42);
          txt = fmtCompact(s.ask, false);
        } else if (rDef.key === "bid") {
          const ratio = Math.min(1, s.bid / maxAskBid);
          bg = hexToRgba(sellCol, 0.08 + ratio * 0.42);
          txt = fmtCompact(s.bid, false);
        } else if (rDef.key === "delta") {
          const ratio = Math.min(1, Math.abs(s.delta) / maxAbsDelta);
          const col = s.delta >= 0 ? buyCol : sellCol;
          bg = hexToRgba(col, 0.14 + ratio * 0.56);
          txt = fmtCompact(s.delta, true);
          txtCol = "#ffffff";
        } else if (rDef.key === "deltaPct") {
          const ratio = Math.min(1, Math.abs(s.deltaPct) / 65);
          const col = s.deltaPct >= 0 ? buyCol : sellCol;
          bg = hexToRgba(col, 0.10 + ratio * 0.42);
          txt = `${s.deltaPct >= 0 ? "+" : ""}${s.deltaPct.toFixed(1)}%`;
        } else if (rDef.key === "vol") {
          const ratio = Math.min(1, s.vol / maxVol);
          bg = hexToRgba(volCol, 0.10 + ratio * 0.45);
          txt = fmtCompact(s.vol, false);
        } else if (rDef.key === "cumDelta") {
          const ratio = Math.min(1, Math.abs(s.cumDelta) / maxAbsCum);
          const col = s.cumDelta >= 0 ? buyCol : sellCol;
          bg = hexToRgba(col, 0.12 + ratio * 0.38);
          txt = fmtCompact(s.cumDelta, true);
        }

        cctx.fillStyle = bg;
        cctx.fillRect(xLeft, yTop, colW, rowH);

        if (cfg.showGrid !== false) {
          cctx.strokeStyle = "rgba(34, 41, 56, 0.75)";
          cctx.lineWidth = 0.8;
          cctx.strokeRect(xLeft, yTop, colW, rowH);
        }

        if (isHovered) {
          cctx.strokeStyle = "#ffffff";
          cctx.lineWidth = 1;
          cctx.strokeRect(xLeft + 0.5, yTop + 0.5, colW - 1, rowH - 1);
        }

        if (showText) {
          cctx.fillStyle = txtCol;
          cctx.font = rDef.key === "delta" ? "bold 10px monospace" : "10px monospace";
          cctx.textAlign = "center";
          cctx.textBaseline = "middle";
          cctx.fillText(txt, xCenter, yTop + rowH / 2, colW - 4);
        }
      });
    }
    cctx.restore();

    // Columna fija izquierda con nombres de filas (Ask, Bid, Delta...)
    cctx.fillStyle = "#10141d";
    cctx.fillRect(0, topOffset, labelColW, tableH);
    cctx.strokeStyle = "#222938";
    cctx.lineWidth = 1;
    cctx.beginPath();
    cctx.moveTo(labelColW, topOffset);
    cctx.lineTo(labelColW, rect.height);
    cctx.stroke();

    rowsDef.forEach((rDef, rIdx) => {
      const yTop = topOffset + rIdx * rowH;
      cctx.strokeStyle = "rgba(34, 41, 56, 0.85)";
      cctx.beginPath();
      cctx.moveTo(0, yTop);
      cctx.lineTo(plotRightX, yTop);
      cctx.stroke();

      cctx.fillStyle = "#cbd5e0";
      cctx.font = "bold 10px monospace";
      cctx.textAlign = "left";
      cctx.textBaseline = "middle";
      cctx.fillText(rDef.label, 8, yTop + rowH / 2);
    });

    // Columna derecha (alineada con escala de precios) con valores de la vela activa/hover
    const activeStat = (state.csHoverIdx >= 0 && stats[state.csHoverIdx])
      ? stats[state.csHoverIdx]
      : stats[stats.length - 1];

    if (activeStat) {
      cctx.fillStyle = "#10141d";
      cctx.fillRect(plotRightX, topOffset, rect.width - plotRightX, tableH);
      cctx.strokeStyle = "#222938";
      cctx.beginPath();
      cctx.moveTo(plotRightX, topOffset);
      cctx.lineTo(plotRightX, rect.height);
      cctx.stroke();

      rowsDef.forEach((rDef, rIdx) => {
        const yTop = topOffset + rIdx * rowH;
        let valTxt = "";
        let col = "#d1d4dc";
        if (rDef.key === "ask") { valTxt = fmtCompact(activeStat.ask); col = buyCol; }
        else if (rDef.key === "bid") { valTxt = fmtCompact(activeStat.bid); col = sellCol; }
        else if (rDef.key === "delta") { valTxt = fmtCompact(activeStat.delta, true); col = activeStat.delta >= 0 ? buyCol : sellCol; }
        else if (rDef.key === "deltaPct") { valTxt = `${activeStat.deltaPct.toFixed(1)}%`; col = activeStat.deltaPct >= 0 ? buyCol : sellCol; }
        else if (rDef.key === "vol") { valTxt = fmtCompact(activeStat.vol); }
        else if (rDef.key === "cumDelta") { valTxt = fmtCompact(activeStat.cumDelta, true); col = activeStat.cumDelta >= 0 ? buyCol : sellCol; }

        cctx.fillStyle = col;
        cctx.font = "bold 9.5px monospace";
        cctx.textAlign = "left";
        cctx.textBaseline = "middle";
        cctx.fillText(valTxt, plotRightX + 5, yTop + rowH / 2);
      });

      const hudEl = document.getElementById("csHudValues");
      if (hudEl) {
        const dCol = activeStat.delta >= 0 ? "#26a69a" : "#ef5350";
        hudEl.innerHTML = `Ask: <b style="color:#26a69a">${fmtCompact(activeStat.ask)}</b> | Bid: <b style="color:#ef5350">${fmtCompact(activeStat.bid)}</b> | Delta: <b style="color:${dCol}">${fmtCompact(activeStat.delta, true)} (${activeStat.deltaPct.toFixed(1)}%)</b> | Vol: <b>${fmtCompact(activeStat.vol)}</b>`;
      }
    }
    cctx.textBaseline = "alphabetic";
  }

  function openClusterStatModal(ind) {
    const cfg = { ...DEFAULT_CS_CFG, ...ind };
    const body = document.getElementById("objModalBody");
    const modal = document.getElementById("objSettingsModal");
    if (!body || !modal) return;

    document.getElementById("objModalTitle").textContent = "Configurar Cluster Statistic (ATAS)";
    body.innerHTML = `
      <div class="menu-title">Filas visibles en la tabla</div>
      <label class="checkbox-row"><input type="checkbox" id="csRowAsk" ${cfg.showAsk !== false ? "checked" : ""} /> Ask (Volumen Comprador Agresivo)</label>
      <label class="checkbox-row"><input type="checkbox" id="csRowBid" ${cfg.showBid !== false ? "checked" : ""} /> Bid (Volumen Vendedor Agresivo)</label>
      <label class="checkbox-row"><input type="checkbox" id="csRowDelta" ${cfg.showDelta !== false ? "checked" : ""} /> Delta (Ask - Bid)</label>
      <label class="checkbox-row"><input type="checkbox" id="csRowDeltaPct" ${cfg.showDeltaPct !== false ? "checked" : ""} /> Delta % (Delta / Volumen)</label>
      <label class="checkbox-row"><input type="checkbox" id="csRowVol" ${cfg.showVolume !== false ? "checked" : ""} /> Volume (Volumen Total)</label>
      <label class="checkbox-row"><input type="checkbox" id="csRowCum" ${cfg.showCumDelta !== false ? "checked" : ""} /> Cum. Δ (Delta Acumulado)</label>
      <hr />
      <label class="checkbox-row"><input type="checkbox" id="csSessReset" ${cfg.sessionReset ? "checked" : ""} /> Reiniciar Cum. Δ por sesión</label>
      <label>Período de reinicio
        <select id="csSessPeriod">
          <option value="D" ${cfg.sessionPeriod === "D" ? "selected" : ""}>Diario (D)</option>
          <option value="W" ${cfg.sessionPeriod === "W" ? "selected" : ""}>Semanal (W)</option>
          <option value="M" ${cfg.sessionPeriod === "M" ? "selected" : ""}>Mensual (M)</option>
        </select>
      </label>
      <label>Color Compras / Delta + ${renderDualColorInput("csBuyCol", cfg.buyColor)}</label>
      <label>Color Ventas / Delta - ${renderDualColorInput("csSellCol", cfg.sellColor)}</label>
      <label>Color Heatmap Volumen ${renderDualColorInput("csVolCol", cfg.volColor)}</label>
      <label class="checkbox-row"><input type="checkbox" id="csGrid" ${cfg.showGrid !== false ? "checked" : ""} /> Mostrar bordes de celdas</label>
      ${renderTimeframeVisibilityHtml(cfg.visibleTimeframes, "csTfVis")}
    `;
    wireDualColorInputs(body);
    wireTimeframeVisibilityControls(body, "csTfVis");
    modal.classList.remove("hidden");

    document.getElementById("btnSaveObjModal").onclick = () => {
      ind.showAsk = document.getElementById("csRowAsk").checked;
      ind.showBid = document.getElementById("csRowBid").checked;
      ind.showDelta = document.getElementById("csRowDelta").checked;
      ind.showDeltaPct = document.getElementById("csRowDeltaPct").checked;
      ind.showVolume = document.getElementById("csRowVol").checked;
      ind.showCumDelta = document.getElementById("csRowCum").checked;
      ind.sessionReset = document.getElementById("csSessReset").checked;
      ind.sessionPeriod = document.getElementById("csSessPeriod").value;
      ind.buyColor = readDualColorValue("csBuyCol", "#089981");
      ind.sellColor = readDualColorValue("csSellCol", "#f23645");
      ind.volColor = readDualColorValue("csVolCol", "#2962ff");
      ind.showGrid = document.getElementById("csGrid").checked;
      ind.visibleTimeframes = readTimeframeVisibility(body, "csTfVis");
      syncIndicatorSeries();
      scheduleCloudSave();
      modal.classList.add("hidden");
    };
  }

  // Sincronización con el HUD de indicadores activos
  if (typeof window.syncIndicatorSeries === "function") {
    const origSyncIndCs = window.syncIndicatorSeries;
    window.syncIndicatorSeries = function () {
      origSyncIndCs();
      const container = document.getElementById("activeIndicatorsHud");
      const prof = typeof getCurrentProfile === "function" ? getCurrentProfile() : null;
      if (!container || !prof || !Array.isArray(prof.indicators)) return;

      prof.indicators.forEach(ind => {
        if (ind.type === "CLUSTER_STAT") {
          const badge = document.createElement("div");
          badge.className = "ind-badge";
          badge.innerHTML = `
            <span class="ind-color-dot" style="background:${ind.buyColor || "#089981"}"></span>
            <span style="opacity:${ind.visible === false ? 0.45 : 1}">Cluster Statistic</span>
            <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
            <button class="edit-ind" title="Configurar Cluster Statistic">⚙</button>
            <button class="del" title="Eliminar Cluster Statistic">✕</button>
          `;
          badge.querySelector(".toggle-vis").onclick = () => {
            ind.visible = ind.visible === false;
            syncIndicatorSeries();
            scheduleCloudSave();
          };
          badge.querySelector(".edit-ind").onclick = () => openClusterStatModal(ind);
          badge.querySelector(".del").onclick = () => {
            prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
            syncIndicatorSeries();
            scheduleCloudSave();
          };
          container.appendChild(badge);
        }
      });
      syncClusterStatPane();
    };
  }

  // Enganchar renderizado al loop de overlay
  if (typeof window.renderOverlay === "function") {
    const origRenderOverlayCs = window.renderOverlay;
    window.renderOverlay = function () {
      origRenderOverlayCs();
      renderClusterStatPane();
    };
  }

  // Sincronizar hover del crosshair con la columna correspondiente
  chart.subscribeCrosshairMove(param => {
    if (!param || !param.point || !state.candles.length) {
      if (state.csHoverIdx !== -1) {
        state.csHoverIdx = -1;
        renderClusterStatPane();
      }
      return;
    }
    const logical = chart.timeScale().coordinateToLogical(param.point.x);
    if (logical !== null) {
      const idx = Math.max(0, Math.min(state.candles.length - 1, Math.round(logical)));
      if (idx !== state.csHoverIdx) {
        state.csHoverIdx = idx;
        renderClusterStatPane();
      }
    }
  });

  // Botón en menú de indicadores
  document.addEventListener("click", ev => {
    const btn = ev.target && ev.target.closest ? ev.target.closest("#btnAddClusterStatInd") : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopPropagation();

    const prof = getCurrentProfile();
    let cs = prof.indicators.find(i => i.type === "CLUSTER_STAT");
    if (!cs) {
      cs = { id: "ind_cluster_stat", type: "CLUSTER_STAT", visible: true, ...JSON.parse(JSON.stringify(DEFAULT_CS_CFG)) };
      prof.indicators.push(cs);
    } else {
      cs.visible = true;
    }
    syncIndicatorSeries();
    scheduleCloudSave();
    document.getElementById("indicatorsMenu")?.classList.add("hidden");
  });

  // Botones del HUD del panel inferior
  document.getElementById("btnConfigCsPane")?.addEventListener("click", () => {
    const cs = getCurrentProfile().indicators.find(i => i.type === "CLUSTER_STAT");
    if (cs) openClusterStatModal(cs);
  });

  document.getElementById("btnCloseCsPane")?.addEventListener("click", () => {
    const cs = getCurrentProfile().indicators.find(i => i.type === "CLUSTER_STAT");
    if (cs) cs.visible = false;
    syncIndicatorSeries();
    scheduleCloudSave();
  });

  // Redimensionador vertical arrastrable
  const resizer = document.getElementById("csResizer");
  if (resizer) {
    let dragging = false, startY = 0, startH = 155;
    resizer.addEventListener("mousedown", e => {
      dragging = true;
      startY = e.clientY;
      startH = state.csPaneHeight;
      resizer.classList.add("dragging");
      e.preventDefault();
    });
    window.addEventListener("mousemove", e => {
      if (!dragging) return;
      state.csPaneHeight = Math.max(105, Math.min(360, startH + (startY - e.clientY)));
      localStorage.setItem("tv_cs_height", String(state.csPaneHeight));
      syncClusterStatPane();
    });
    window.addEventListener("mouseup", () => {
      if (dragging) {
        dragging = false;
        resizer.classList.remove("dragging");
      }
    });
  }

  syncIndicatorSeries();
})();
