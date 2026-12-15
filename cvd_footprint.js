// ============================================================================
// MÓDULO EN TIEMPO REAL: CVD + FOOTPRINT (CRYPTO BINANCE & ACCIONES ALPACA)
// ============================================================================
(function initCvdAndFootprintModule() {
  const DEFAULT_CVD_CFG = {
    mode: "continuous",      // "continuous" | "session"
    sessionPeriod: "D",      // "D" | "W" | "M"
    style: "candles",        // "candles" | "line"
    upColor: "#26a69a",
    downColor: "#ef5350",
    lineColor: "#2962ff",
    showZeroLine: true,
    showDeltaHist: true
  };

  const DEFAULT_FP_CFG = {
    rowsPerCandle: 16,
    imbalanceRatio: 3.0,
    stackedMin: 3,
    showNumbers: true,
    showSummaryBar: true,
    showStackedZones: true,
    buyImbColor: "#00e676",
    sellImbColor: "#ff5252",
    pocColor: "#ff9800"
  };

  // Extensión del estado global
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
    return `${sign}${val.toFixed(0)}`;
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

  // Enriquecimiento histórico de takerBuyVol para Crypto (Binance k[9])
  const origFetchCrypto = window.fetchCryptoBars;
  window.fetchCryptoBars = async function (symbol, tf) {
    const bars = await origFetchCrypto(symbol, tf);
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

  // Stream secundario de Order Flow en vivo (aggTrade en Binance / Trades+Quotes en Alpaca)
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
        const isBuyAggressor = !d.m; // m=true -> comprador maker -> venta agresiva al Bid
        const last = state.candles[state.candles.length - 1];
        recordLiveTick(last.time, price, qty, isBuyAggressor);
        recomputeCvdSeries();
        requestRedraw();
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
            recomputeCvdSeries();
            requestRedraw();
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

  // Cálculo de la serie CVD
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

    // Separador eje derecho + niveles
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

  // Motor Footprint (Bid x Ask + Imbalances)
  async function ensureVisibleFootprintSubBars() {
    const range = chart.timeScale().getVisibleLogicalRange();
    if (!range || !state.candles.length) return;
    const toIdx = Math.min(state.candles.length - 1, Math.ceil(range.to));
    const fromIdx = Math.max(Math.max(0, Math.floor(range.from)), toIdx - 50);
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

  function buildCandleFootprint(candle, fp) {
    const rows = Math.max(6, Math.min(36, fp.rowsPerCandle || 16));
    const rng = Math.max(candle.high - candle.low, candle.close * 0.0002);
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
    let usedSub = false;

    for (const [, subBars] of state.sessionSubBarsCache.entries()) {
      if (!Array.isArray(subBars) || !subBars.length) continue;
      if (subBars[0].time > cEnd || subBars[subBars.length - 1].time < cStart) continue;
      for (let j = 0; j < subBars.length; j++) {
        const sb = subBars[j];
        if (sb.time < cStart || sb.time >= cEnd) continue;
        usedSub = true;
        const buyShare = sb.close >= sb.open ? 0.68 : 0.32;
        const idx = Math.max(0, Math.min(rows - 1, Math.floor((sb.close - candle.low) / step)));
        levels[idx].ask += (sb.volume || 0) * buyShare;
        levels[idx].bid += (sb.volume || 0) * (1 - buyShare);
      }
      if (usedSub) break;
    }

    if (!usedSub) {
      const vol = candle.volume || 0;
      const buyVol = Number.isFinite(candle.takerBuyVol)
        ? candle.takerBuyVol
        : estimateTakerBuy(candle.open, candle.high, candle.low, candle.close, vol);
      const sellVol = Math.max(0, vol - buyVol);
      const weights = levels.map(l =>
        (l.priceMid >= Math.min(candle.open, candle.close) && l.priceMid <= Math.max(candle.open, candle.close)) ? 2.2 : 0.8
      );
      const wSum = weights.reduce((a, b) => a + b, 0) || 1;
      levels.forEach((l, idx) => {
        const frac = (idx + 0.5) / rows;
        l.ask = buyVol * (weights[idx] / wSum) * (0.65 + 0.7 * frac);
        l.bid = sellVol * (weights[idx] / wSum) * (1.35 - 0.7 * frac);
      });
    }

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
    const showNums = fp.showNumbers !== false && spacing >= 44;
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

      const data = buildCandleFootprint(c, fp);
      const boxW = Math.max(8, spacing * 0.86);
      const halfW = boxW / 2;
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
          ? hexToRgba("#26a69a", 0.12 + frac * 0.25)
          : hexToRgba("#ef5350", 0.12 + frac * 0.25);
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

        if (showNums && cellH >= 11) {
          const yMid = yCell + cellH * 0.5 + 3.5;
          ctx.font = lvl.sellImb ? "bold 9.5px monospace" : "9.5px monospace";
          ctx.fillStyle = lvl.sellImb ? sellCol : "#d1d4dc";
          ctx.textAlign = "right";
          ctx.fillText(formatDelta(lvl.bid).replace("+", ""), xCenter - 3, yMid);

          ctx.font = lvl.buyImb ? "bold 9.5px monospace" : "9.5px monospace";
          ctx.fillStyle = lvl.buyImb ? buyCol : "#d1d4dc";
          ctx.textAlign = "left";
          ctx.fillText(formatDelta(lvl.ask).replace("+", ""), xCenter + 3, yMid);
        }
      }

      if (fp.showSummaryBar !== false && spacing >= 26) {
        const yLow = mainSeries.priceToCoordinate(c.low);
        if (yLow !== null && yLow + 18 < canvasHeight) {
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

  // Modales de configuración
  function openCvdModal(ind) {
    const cfg = { ...DEFAULT_CVD_CFG, ...ind };
    const body = document.getElementById("indModalBody");
    document.getElementById("indModalTitle").textContent = "Configurar CVD (Cumulative Volume Delta)";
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
    `;
    wireDualColorInputs(body);
    document.getElementById("indModal").classList.remove("hidden");
    document.getElementById("btnSaveInd").onclick = () => {
      ind.mode = document.getElementById("cvdMode").value;
      ind.sessionPeriod = document.getElementById("cvdSessPeriod").value;
      ind.style = document.getElementById("cvdStyle").value;
      ind.upColor = readDualColorValue("cvdUpCol", "#26a69a");
      ind.downColor = readDualColorValue("cvdDownCol", "#ef5350");
      ind.lineColor = readDualColorValue("cvdLineCol", "#2962ff");
      ind.showZeroLine = document.getElementById("cvdZeroLine").checked;
      ind.showDeltaHist = document.getElementById("cvdDeltaHist").checked;
      syncIndicatorSeries();
      scheduleCloudSave();
      document.getElementById("indModal").classList.add("hidden");
    };
  }

  function openFootprintModal(ind) {
    const cfg = { ...DEFAULT_FP_CFG, ...ind };
    const body = document.getElementById("indModalBody");
    document.getElementById("indModalTitle").textContent = "Configurar Footprint (Bid × Ask + Imbalances)";
    body.innerHTML = `
      <label>Niveles por vela (6 - 36)
        <input type="number" id="fpRows" min="6" max="36" value="${cfg.rowsPerCandle}" />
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
    document.getElementById("indModal").classList.remove("hidden");
    document.getElementById("btnSaveInd").onclick = () => {
      ind.rowsPerCandle = Math.max(6, Math.min(36, parseInt(document.getElementById("fpRows").value, 10) || 16));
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
      document.getElementById("indModal").classList.add("hidden");
    };
  }

  // Hook en renderIndicatorsHud, syncIndicatorSeries, renderOverlay y loadChartData
  const origSyncInd = window.syncIndicatorSeries;
  window.syncIndicatorSeries = function () {
    origSyncInd();
    const container = document.getElementById("activeIndicatorsHud");
    const prof = getCurrentProfile();

    prof.indicators.forEach(ind => {
      if (ind.type === "CVD") {
        const badge = document.createElement("div");
        badge.className = "ind-badge";
        badge.innerHTML = `
          <span class="ind-color-dot" style="background:${ind.upColor || "#26a69a"}"></span>
          <span style="opacity:${ind.visible === false ? 0.45 : 1}">CVD (${ind.mode === "session" ? `Sesión ${ind.sessionPeriod || "D"}` : "Continuo"})</span>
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
    renderCvdPane();
  };

  const origLoadChartData = window.loadChartData;
  window.loadChartData = async function (resetZoom = true) {
    state.liveFootprintMap.clear();
    await origLoadChartData(resetZoom);
    recomputeCvdSeries();
    syncCvdPane();
    requestRedraw();
  };

  // Eventos de botones UI y redimensionador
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
    if (typeof saveToGist === "function") await saveToGist();
  });

  // Inicialización si ya había datos cargados
  recomputeCvdSeries();
  syncIndicatorSeries();
})();