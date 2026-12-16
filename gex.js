// ============================================================================
// INDICADOR GEX (Gamma Exposure) — se descarga solo si el perfil lo usa.
// Fuentes: Deribit (cripto, público) y Alpaca (acciones/ETF, con tus claves).
// Calcula, a partir del Open Interest, la gamma que cargan los dealers por strike
// (convención estándar: calls +, puts −), y marca Nodo King, Call Wall, Put Wall,
// Gamma Flip y el régimen de gamma (positiva / negativa).
// ============================================================================
(function () {
  "use strict";
  if (window.Gex) return;

  const DEFAULT_GEX_CFG = {
    expiries: "30",          // "0" = solo el próximo vencimiento, o días hasta el vencimiento
    strikeRange: 15,         // ± % alrededor del precio
    maxBars: 40,
    showProfile: true,
    showKing: true,
    showWalls: true,
    showFlip: true,
    showPanel: true,
    refreshMin: 5,
    colorPos: "#26a69a",
    colorNeg: "#ab47bc",
    colorKing: "#ffd600",
    visibleTimeframes: [...ALL_TIMEFRAMES]
  };

  const DERIBIT_USDC = new Set(["SOL", "XRP", "AVAX", "TRX", "HYPE"]);
  const MONTHS = { JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5, JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11 };
  const YEAR_SEC = 365 * 24 * 3600;

  const cache = new Map();       // clave → datos descargados (opciones normalizadas)
  const contractsCache = new Map(); // OI de Alpaca: cambia una vez por día
  let tradingBase = null;        // paper-api o api, según las claves
  const run = { key: "", loading: false, error: "", data: null, calc: null, lastCalcSpot: 0, lastCalcAt: 0 };
  const lines = { series: null, list: [], sig: "" };

  // ---------------------------------------------------------------- utilidades
  const fNum = (v, d = 2) => Number(v).toLocaleString("es-AR", { minimumFractionDigits: d, maximumFractionDigits: d });
  function fMoney(v) {
    const a = Math.abs(v), s = v < 0 ? "−" : "+";
    if (a >= 1e9) return `${s}$${fNum(a / 1e9, 2)} B`;
    if (a >= 1e6) return `${s}$${fNum(a / 1e6, 1)} M`;
    if (a >= 1e3) return `${s}$${fNum(a / 1e3, 0)} K`;
    return `${s}$${fNum(a, 0)}`;
  }
  function fPrice(p) { return p >= 1000 ? fNum(p, 0) : p >= 10 ? fNum(p, 2) : fNum(p, 4); }
  function isoDay(ms) { return new Date(ms).toISOString().slice(0, 10); }
  function shortDate(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    return `${d}-${["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"][m - 1]}`;
  }

  function getInd() {
    const prof = getCurrentProfile();
    return prof && Array.isArray(prof.indicators) ? prof.indicators.find(i => i.type === "GEX") : null;
  }
  function cfgOf(ind) { return { ...DEFAULT_GEX_CFG, ...(ind || {}) }; }
  function isActive(ind) { return ind && ind.visible !== false && isVisibleInTimeframe(ind); }
  function spotNow() {
    const c = state.candles;
    return c && c.length ? c[c.length - 1].close : 0;
  }

  // ------------------------------------------------------------ Black-Scholes
  const SQRT2PI = Math.sqrt(2 * Math.PI);
  function normCdf(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = Math.exp(-x * x / 2) / SQRT2PI;
    const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }
  function bsGamma(S, K, T, iv, r) {
    const sT = iv * Math.sqrt(T);
    const d1 = (Math.log(S / K) + (r + iv * iv / 2) * T) / sT;
    return Math.exp(-d1 * d1 / 2) / SQRT2PI / (S * sT);
  }
  function bsPrice(S, K, T, iv, r, isCall) {
    const sT = iv * Math.sqrt(T);
    const d1 = (Math.log(S / K) + (r + iv * iv / 2) * T) / sT;
    const d2 = d1 - sT;
    const df = Math.exp(-r * T);
    return isCall ? S * normCdf(d1) - K * df * normCdf(d2) : K * df * normCdf(-d2) - S * normCdf(-d1);
  }
  function solveIv(price, S, K, T, r, isCall) {
    let lo = 0.01, hi = 5;
    if (!(price > 0) || bsPrice(S, K, T, hi, r, isCall) < price) return null;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (bsPrice(S, K, T, mid, r, isCall) > price) hi = mid; else lo = mid;
    }
    const iv = (lo + hi) / 2;
    return iv > 0.011 && iv < 4.9 ? iv : null;
  }

  // ------------------------------------------------------------------ fuentes
  function resolveSource() {
    const route = resolveSymbolRouting(state.symbol || "");
    if (route.type === "ratio") return { kind: "none", underlying: route.query, reason: "GEX no aplica a cocientes" };
    if (route.type === "crypto") {
      const base = route.query.replace(/USDT$/, "");
      if (base === "BTC" || base === "ETH") return { kind: "deribit", currency: base, prefix: `${base}-`, label: `Deribit ${base}`, underlying: base };
      if (DERIBIT_USDC.has(base)) return { kind: "deribit", currency: "USDC", prefix: `${base}_USDC-`, label: `Deribit ${base}`, underlying: base };
      return { kind: "none", underlying: base, reason: `Deribit no lista opciones de ${base}` };
    }
    return { kind: "alpaca", underlying: route.query, label: `Alpaca ${route.query}` };
  }

  function expiryLimitMs(cfg) {
    const days = cfg.expiries === "0" ? 60 : Math.max(1, Number(cfg.expiries) || 30);
    return Date.now() + days * 86400000;
  }
  // "0" = solo el vencimiento más cercano: se filtra después de descargar.
  function keepNearestExpiry(opts, cfg) {
    if (cfg.expiries !== "0" || !opts.length) return opts;
    const first = Math.min(...opts.map(o => o.exp));
    return opts.filter(o => o.exp === first);
  }

  async function fetchDeribit(src, cfg, spot) {
    const url = `https://www.deribit.com/api/v2/public/get_book_summary_by_currency?currency=${src.currency}&kind=option`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Deribit respondió ${res.status}`);
    const json = await res.json();
    const limit = expiryLimitMs(cfg);
    const lo = spot * (1 - cfg.strikeRange / 100), hi = spot * (1 + cfg.strikeRange / 100);
    const out = [];
    (json.result || []).forEach(r => {
      if (!r.instrument_name.startsWith(src.prefix)) return;
      const parts = r.instrument_name.split("-");
      if (parts.length < 4) return;
      const m = /^(\d{1,2})([A-Z]{3})(\d{2})$/.exec(parts[1]);
      if (!m || MONTHS[m[2]] === undefined) return;
      const exp = Date.UTC(2000 + Number(m[3]), MONTHS[m[2]], Number(m[1]), 8, 0, 0);
      const k = Number(parts[2].replace("d", "."));
      const oi = Number(r.open_interest) || 0;
      const iv = Number(r.mark_iv) / 100;
      if (exp <= Date.now() || exp > limit || !(k >= lo && k <= hi) || oi <= 0 || !(iv > 0)) return;
      out.push({ k, exp, iv, oi, isCall: parts[3] === "C", mult: 1 });
    });
    return { options: keepNearestExpiry(out, cfg), oiDate: isoDay(Date.now()), r: 0, delayed: false };
  }

  function alpacaHeaders() {
    if (!state.apis || !state.apis.alpacaKey) throw new Error("Faltan las API Keys de Alpaca (🔑 APIs)");
    return { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
  }

  async function alpacaGet(url, headers, isStale) {
    // Prioridad automática: 0 si es el ticker abierto, 2 si ya se dejó (app.js).
    let res;
    try {
      res = typeof alpacaFetch === "function" ? await alpacaFetch(url, { headers, isStale }, null) : await fetch(url, { headers });
    } catch (err) {
      if (typeof ALPACA_STALE !== "undefined" && err.message === ALPACA_STALE) throw new Error(CANCELLED);
      throw err;
    }
    if (res.status === 429) { noteAlpacaRateLimit(res); throw new Error("Alpaca pidió una pausa (límite de pedidos); reintenta solo"); }
    return res;
  }

  // Descarga cancelada porque el usuario cambió de ticker: se corta entre páginas.
  const CANCELLED = "__gex_cancelled__";
  const checkStale = isStale => { if (isStale && isStale()) throw new Error(CANCELLED); };

  async function fetchAlpacaContracts(u, cfg, spot, headers, isStale) {
    const lo = (spot * (1 - cfg.strikeRange / 100)).toFixed(2);
    const hi = (spot * (1 + cfg.strikeRange / 100)).toFixed(2);
    const today = isoDay(Date.now() - 5 * 3600000);
    const until = isoDay(expiryLimitMs(cfg));
    const ck = `${u}|${lo}|${hi}|${until}`;
    const cached = contractsCache.get(ck);
    if (cached && Date.now() - cached.at < 3 * 3600000) return cached.list;

    const bases = tradingBase ? [tradingBase] : ["https://paper-api.alpaca.markets", "https://api.alpaca.markets"];
    let lastErr = null;
    for (const base of bases) {
      const list = [];
      let token = null, ok = true;
      for (let page = 0; page < 10; page++) {
        const q = new URLSearchParams({
          underlying_symbols: u, status: "active", expiration_date_gte: today, expiration_date_lte: until,
          strike_price_gte: lo, strike_price_lte: hi, limit: "10000"
        });
        if (token) q.set("page_token", token);
        checkStale(isStale);
        const res = await alpacaGet(`${base}/v2/options/contracts?${q}`, headers, isStale);
        if (res.status === 401 || res.status === 403) { ok = false; lastErr = new Error("Alpaca rechazó las claves para opciones"); break; }
        if (!res.ok) throw new Error(`Alpaca (contratos) respondió ${res.status}`);
        const json = await res.json();
        (json.option_contracts || []).forEach(c => list.push(c));
        token = json.next_page_token;
        if (!token) break;
      }
      if (ok) {
        tradingBase = base;
        contractsCache.set(ck, { at: Date.now(), list });
        return list;
      }
    }
    throw lastErr || new Error("No se pudieron leer los contratos de Alpaca");
  }

  // GEX y Movimiento esperado usan las mismas opciones: se descargan una sola vez,
  // con el rango que cubre a los dos, y cada uno se queda con su parte.
  const EM_FETCH_CFG = { expiries: "45", strikeRange: 4 };
  const shared = new Map(); // subyacente → { at, spot, cfg, promise }

  function cfgDays(cfg) { return cfg.expiries === "0" ? 60 : Math.max(1, Number(cfg.expiries) || 30); }
  function unionCfg() {
    const parts = [];
    const g = getInd();
    if (isActive(g)) parts.push(cfgOf(g));
    const e = getEmInd();
    if (e && e.visible !== false) parts.push(EM_FETCH_CFG);
    if (!parts.length) parts.push(EM_FETCH_CFG);
    return {
      expiries: String(Math.max(...parts.map(cfgDays))),
      strikeRange: Math.max(...parts.map(p => Number(p.strikeRange) || 0))
    };
  }
  function covers(big, need) { return cfgDays(big) >= cfgDays(need) && Number(big.strikeRange) >= Number(need.strikeRange); }

  async function fetchAlpacaFor(src, cfg, spot, isStale) {
    const u = src.underlying;
    let entry = shared.get(u);
    const usable = entry && covers(entry.cfg, cfg) && Math.abs(spot / entry.spot - 1) < 0.02 && Date.now() - entry.at < 60000;
    if (!usable) {
      const big = unionCfg();
      if (!covers(big, cfg)) { big.expiries = String(Math.max(cfgDays(big), cfgDays(cfg))); big.strikeRange = Math.max(big.strikeRange, cfg.strikeRange); }
      entry = { at: Date.now(), spot, cfg: big, promise: null };
      // Se cancela solo si se cambia de ticker (no si cambia la configuración de uno de los dos).
      const symAt = String(state.symbol || "");
      entry.promise = fetchAlpaca(src, big, spot, () => String(state.symbol || "") !== symAt).catch(err => { if (shared.get(u) === entry) shared.delete(u); throw err; });
      shared.set(u, entry);
    }
    const got = await entry.promise;
    const lim = expiryLimitMs(cfg);
    const lo = entry.spot * (1 - cfg.strikeRange / 100), hi = entry.spot * (1 + cfg.strikeRange / 100);
    const opts = got.options.filter(o => o.exp <= lim && o.k >= lo && o.k <= hi);
    return { ...got, options: keepNearestExpiry(opts, cfg) };
  }

  async function fetchAlpaca(src, cfg, spot, isStale) {
    const headers = alpacaHeaders();
    const u = src.underlying;
    // Contratos (Open Interest) y cotizaciones (IV) se piden en paralelo.
    const [contracts, snaps] = await Promise.all([
      fetchAlpacaContracts(u, cfg, spot, headers, isStale),
      fetchAlpacaSnapshots(u, cfg, spot, headers, isStale)
    ]);
    if (!contracts.length) return { options: [], oiDate: null, r: 0.04, delayed: true };
    return buildAlpacaOptions(contracts, snaps, cfg, spot);
  }

  async function fetchAlpacaSnapshots(u, cfg, spot, headers, isStale) {
    const lo = (spot * (1 - cfg.strikeRange / 100)).toFixed(2);
    const hi = (spot * (1 + cfg.strikeRange / 100)).toFixed(2);
    const snaps = {};
    let token = null;
    for (let page = 0; page < 15; page++) {
      const q = new URLSearchParams({
        feed: "indicative", limit: "1000", expiration_date_lte: isoDay(expiryLimitMs(cfg)),
        strike_price_gte: lo, strike_price_lte: hi
      });
      if (token) q.set("page_token", token);
      checkStale(isStale);
      const res = await alpacaGet(`https://data.alpaca.markets/v1beta1/options/snapshots/${encodeURIComponent(u)}?${q}`, headers, isStale);
      if (!res.ok) throw new Error(`Alpaca (opciones) respondió ${res.status}`);
      const json = await res.json();
      Object.assign(snaps, json.snapshots || {});
      token = json.next_page_token;
      if (!token) break;
    }
    return snaps;
  }

  function buildAlpacaOptions(contracts, snaps, cfg, spot) {
    const r = 0.04;
    let oiDate = null;
    const out = [];
    contracts.forEach(c => {
      const oi = Number(c.open_interest) || 0;
      if (oi <= 0) return;
      const [y, m, d] = String(c.expiration_date).split("-").map(Number);
      const exp = Date.UTC(y, m - 1, d, 20, 30); // 16:00 NY aprox.
      if (exp <= Date.now()) return;
      const k = Number(c.strike_price);
      const isCall = c.type === "call";
      const snap = snaps[c.symbol];
      let iv = snap && Number(snap.impliedVolatility);
      if (!(iv > 0) && snap) {
        const qte = snap.latestQuote || {};
        const mid = qte.ap > 0 && qte.bp > 0 ? (qte.ap + qte.bp) / 2 : (snap.latestTrade && snap.latestTrade.p) || 0;
        iv = solveIv(mid, spot, k, Math.max((exp - Date.now()) / 1000 / YEAR_SEC, 1 / 8760), r, isCall);
      }
      if (!(iv > 0)) return;
      if (c.open_interest_date && (!oiDate || c.open_interest_date > oiDate)) oiDate = c.open_interest_date;
      out.push({ k, exp, iv, oi, isCall, mult: Number(c.size) || 100 });
    });
    return { options: keepNearestExpiry(out, cfg), oiDate, r, delayed: true };
  }

  // ----------------------------------------------------------------- cálculo
  // GEX en dólares por cada 1% de movimiento: Γ × OI × tamaño × S² × 1%.
  function gexAt(opts, S, r, nowMs) {
    let total = 0;
    const byStrike = new Map();
    for (const o of opts) {
      const T = Math.max((o.exp - nowMs) / 1000 / YEAR_SEC, 1 / 8760);
      const g = bsGamma(S, o.k, T, o.iv, r) * o.oi * o.mult * S * S * 0.01;
      const v = o.isCall ? g : -g;
      total += v;
      if (byStrike) {
        let e = byStrike.get(o.k);
        if (!e) { e = { k: o.k, call: 0, put: 0, net: 0 }; byStrike.set(o.k, e); }
        if (o.isCall) e.call += g; else e.put -= g;
        e.net += v;
      }
    }
    return { total, strikes: [...byStrike.values()].sort((a, b) => a.k - b.k) };
  }

  function totalAt(opts, S, r, nowMs) {
    let total = 0;
    for (const o of opts) {
      const T = Math.max((o.exp - nowMs) / 1000 / YEAR_SEC, 1 / 8760);
      const g = bsGamma(S, o.k, T, o.iv, r) * o.oi * o.mult * S * S * 0.01;
      total += o.isCall ? g : -g;
    }
    return total;
  }

  // Gamma Flip: precio donde la gamma total cambia de signo (el más cercano al precio).
  function findFlip(opts, spot, r, rangePct) {
    const nowMs = Date.now();
    const steps = 160;
    const lo = spot * (1 - rangePct / 100), hi = spot * (1 + rangePct / 100);
    let prevS = lo, prevV = totalAt(opts, lo, r, nowMs);
    let best = null;
    for (let i = 1; i <= steps; i++) {
      const S = lo + (hi - lo) * i / steps;
      const v = totalAt(opts, S, r, nowMs);
      if ((prevV <= 0 && v > 0) || (prevV >= 0 && v < 0)) {
        const x = prevS + (S - prevS) * (Math.abs(prevV) / (Math.abs(prevV) + Math.abs(v)));
        if (best === null || Math.abs(x - spot) < Math.abs(best - spot)) best = x;
      }
      prevS = S; prevV = v;
    }
    return best;
  }

  function computeLevels(data, spot) {
    const { total, strikes } = gexAt(data.options, spot, data.r, Date.now());
    let king = null, callWall = null, putWall = null;
    strikes.forEach(s => {
      if (!king || Math.abs(s.net) > Math.abs(king.net)) king = s;
      if (s.call > 0 && (!callWall || s.call > callWall.call)) callWall = s;
      if (s.put < 0 && (!putWall || s.put < putWall.put)) putWall = s;
    });
    const maxAbs = strikes.reduce((m, s) => Math.max(m, Math.abs(s.net)), 0);
    return { spot, total, strikes, king, callWall, putWall, maxAbs, regime: total >= 0 ? "POSITIVA" : "NEGATIVA" };
  }

  // ------------------------------------------------------------- refresco
  function currentKey(cfg) {
    return `${String(state.symbol || "").toUpperCase()}|${cfg.expiries}|${cfg.strikeRange}`;
  }

  function nyMarketOpen() {
    const p = getNyLocalParts(Date.now() / 1000);
    const dow = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
    const mins = (p.hour || 0) * 60 + (p.minute || 0);
    return dow >= 1 && dow <= 5 && mins >= 570 && mins <= 975;
  }

  async function refresh(force = false) {
    const ind = getInd();
    if (!isActive(ind) || document.visibilityState === "hidden") return;
    const cfg = cfgOf(ind);
    const key = currentKey(cfg);
    const spot = spotNow();
    if (!(spot > 0)) return;
    const src = resolveSource();
    const cached = cache.get(key);
    const every = src.kind === "alpaca" && !nyMarketOpen() ? 30 : Math.max(1, Number(cfg.refreshMin) || 5);
    const fresh = cached && Date.now() - cached.fetchedAt < every * 60000;

    if (key !== run.key) {
      run.key = key; run.error = ""; run.data = cached || null; run.calc = null;
      if (run.data) recalc(true);
      syncAll();
    }
    // Solo espera si ya se está descargando ESTE ticker; la descarga de otro
    // ticker queda cancelada y esta arranca enseguida.
    if ((fresh && !force) || run.loadingKey === key) { requestRedraw(); return; }
    if (src.kind === "none") { run.error = src.reason; run.data = null; run.calc = null; syncAll(); return; }

    run.loadingKey = key;
    run.loading = true;
    syncAll();
    const isStale = () => run.key !== key;
    try {
      const got = src.kind === "deribit" ? await fetchDeribit(src, cfg, spot) : await fetchAlpacaFor(src, cfg, spot, isStale);
      const data = { ...got, source: src.label, fetchedAt: Date.now(), spot0: spot, flip: null };
      data.flip = data.options.length ? findFlip(data.options, spot, data.r, cfg.strikeRange) : null;
      // Qué lado del flip tiene gamma positiva (normalmente arriba, pero se verifica).
      data.flipUpPositive = data.flip ? totalAt(data.options, data.flip * 1.01, data.r, Date.now()) >= 0 : true;
      cache.set(key, data);
      if (run.key === key) {
        run.data = data;
        run.error = data.options.length ? "" : `Sin Open Interest para ${src.underlying} en el rango elegido`;
        recalc(true);
      }
    } catch (err) {
      if (err.message !== CANCELLED) {
        console.warn("GEX:", err);
        if (run.key === key) run.error = err.message || String(err);
      }
    } finally {
      if (run.loadingKey === key) {
        run.loadingKey = null;
        run.loading = false;
        syncAll();
      }
    }
  }

  function recalc(force) {
    if (!run.data || !run.data.options.length) { run.calc = null; return; }
    const spot = spotNow();
    if (!(spot > 0)) return;
    const now = Date.now();
    if (!force && run.calc && (Math.abs(spot / run.lastCalcSpot - 1) < 0.002 || now - run.lastCalcAt < 2000)) return;
    const prevRegime = run.calc && run.calc.regime;
    run.calc = computeLevels(run.data, spot);
    run.lastCalcSpot = spot;
    run.lastCalcAt = now;
    syncLines();
    // El régimen cambió con el precio: actualizar la etiqueta de la lista de indicadores.
    if (!force && prevRegime && prevRegime !== run.calc.regime) syncIndicatorSeries();
  }

  // ---------------------------------------------------------- líneas nativas
  function syncLines() {
    const ind = getInd();
    const cfg = cfgOf(ind);
    const series = getActiveMainSeries();
    const c = isActive(ind) ? run.calc : null;
    const want = [];
    if (c) {
      if (cfg.showKing && c.king) want.push({ price: c.king.k, title: "👑 King GEX", color: cfg.colorKing, width: 2, style: 0 });
      if (cfg.showWalls && c.callWall) want.push({ price: c.callWall.k, title: "Call Wall GEX", color: cfg.colorPos, width: 1, style: 2 });
      if (cfg.showWalls && c.putWall) want.push({ price: c.putWall.k, title: "Put Wall GEX", color: cfg.colorNeg, width: 1, style: 2 });
      if (cfg.showFlip && run.data && run.data.flip) want.push({ price: run.data.flip, title: "Gamma Flip", color: "#ff9800", width: 1, style: 1 });
    }
    const sig = `${series === lineSeries ? "L" : "C"}|${JSON.stringify(want)}`;
    if (sig === lines.sig && lines.series === series) return;
    if (lines.series) lines.list.forEach(l => { try { lines.series.removePriceLine(l); } catch (_) {} });
    lines.list = want.map(l => series.createPriceLine({
      price: l.price, color: l.color, lineWidth: l.width, lineStyle: l.style, axisLabelVisible: true, title: l.title
    }));
    lines.series = series;
    lines.sig = sig;
  }

  function syncAll() {
    syncLines();
    if (typeof syncIndicatorSeries === "function") syncIndicatorSeries();
    requestRedraw();
  }

  // ------------------------------------------------------------- overlay
  function hexA(hex, a) { return typeof hexToRgba === "function" ? hexToRgba(hex, a) : hex; }

  function render(plotRightX, height) {
    const ind = getInd();
    if (!isActive(ind)) return;
    const cfg = cfgOf(ind);
    recalc(false);
    const series = getActiveMainSeries();
    const c = run.calc;

    ctx.save();
    if (c && cfg.showFlip && run.data.flip) {
      const f = run.data.flip;
      const y1 = series.priceToCoordinate(f * 1.0015), y2 = series.priceToCoordinate(f * 0.9985);
      if (y1 !== null && y2 !== null) {
        const top = Math.min(y1, y2), h = Math.max(4, Math.abs(y2 - y1));
        ctx.fillStyle = "rgba(255,152,0,0.13)";
        ctx.fillRect(0, top - (h < 4 ? 2 : 0), plotRightX, h);
        ctx.font = "10px sans-serif";
        ctx.fillStyle = "rgba(255,152,0,0.85)";
        ctx.fillText(run.data.flipUpPositive
          ? "Zona flip · arriba gamma +  /  abajo gamma −"
          : "Zona flip · arriba gamma −  /  abajo gamma +", 8, top - 3);
      }
    }

    if (c && cfg.showProfile && c.maxAbs > 0) {
      const maxW = Math.min(140, plotRightX * 0.16);
      const vis = c.strikes
        .map(s => ({ s, y: series.priceToCoordinate(s.k) }))
        .filter(o => o.y !== null && o.y > -10 && o.y < height + 10);
      vis.sort((a, b) => Math.abs(b.s.net) - Math.abs(a.s.net));
      const shown = vis.slice(0, Math.max(5, cfg.maxBars || 40)).sort((a, b) => a.y - b.y);
      let gap = 14;
      for (let i = 1; i < shown.length; i++) gap = Math.min(gap, Math.abs(shown[i].y - shown[i - 1].y));
      const bh = Math.max(2, Math.min(12, gap * 0.75));
      ctx.font = "10px sans-serif";
      ctx.textBaseline = "middle";
      shown.forEach(({ s, y }) => {
        const w = Math.max(1, Math.abs(s.net) / c.maxAbs * maxW);
        const isKing = c.king && s.k === c.king.k;
        const col = isKing ? cfg.colorKing : s.net >= 0 ? cfg.colorPos : cfg.colorNeg;
        ctx.fillStyle = hexA(col, isKing ? 0.9 : 0.55);
        ctx.fillRect(plotRightX - w, y - bh / 2, w, bh);
        const tagged = isKing || (c.callWall && s.k === c.callWall.k) || (c.putWall && s.k === c.putWall.k);
        if (tagged && bh >= 3) {
          const t = fMoney(s.net);
          ctx.fillStyle = hexA(col, 0.95);
          ctx.fillText(t, plotRightX - w - ctx.measureText(t).width - 4, y);
        }
      });
      ctx.textBaseline = "alphabetic";
    }

    if (cfg.showPanel) drawPanel(plotRightX, cfg);
    ctx.restore();
  }

  function drawPanel(plotRightX, cfg) {
    const c = run.calc, d = run.data;
    const rows = [];
    const sym = String(state.symbol || "").toUpperCase();
    let headColor = "#8a93a6", head = "", sub = "";
    if (c) {
      const neg = c.regime === "NEGATIVA";
      headColor = neg ? cfg.colorNeg : cfg.colorPos;
      head = `GAMMA ${c.regime}`;
      sub = neg ? "Dealers amplifican: movimientos rápidos y direccionales" : "Dealers amortiguan: rango y reversión a la media";
      rows.push(`Net GEX ${fMoney(c.total)} por 1% de movimiento`);
      if (d.flip) {
        const pct = (c.spot / d.flip - 1) * 100;
        rows.push(`Flip ${fPrice(d.flip)} · precio ${pct >= 0 ? "+" : ""}${fNum(pct, 1)}% ${pct >= 0 ? "sobre" : "bajo"} el flip`);
      } else rows.push("Sin flip en el rango: la gamma no cambia de signo");
      const parts = [];
      if (c.king) parts.push(`King ${fPrice(c.king.k)}`);
      if (c.callWall) parts.push(`Call W. ${fPrice(c.callWall.k)}`);
      if (c.putWall) parts.push(`Put W. ${fPrice(c.putWall.k)}`);
      rows.push(parts.join(" · "));
      const mins = Math.max(0, Math.round((Date.now() - d.fetchedAt) / 60000));
      const exp = cfg.expiries === "0" ? "próx. venc." : `≤${cfg.expiries} d`;
      rows.push(`${d.source} · OI ${shortDate(d.oiDate)} · ${exp} · hace ${mins} min${d.delayed ? " · demora 15'" : ""}`);
    } else if (run.loading) {
      const wait = typeof alpacaWaitSeconds === "function" && resolveSource().kind === "alpaca" ? alpacaWaitSeconds() : 0;
      head = wait > 0 ? `GEX · esperando cupo de Alpaca (${wait} s)…` : "GEX · cargando opciones…";
    } else if (run.error) {
      head = "GEX no disponible";
      headColor = "#f23645";
      rows.push(run.error);
    } else return;

    ctx.font = "bold 12px sans-serif";
    let w = ctx.measureText(`${head}  ·  ${sym}`).width;
    ctx.font = "11px sans-serif";
    [sub, ...rows].forEach(t => { if (t) w = Math.max(w, ctx.measureText(t).width); });
    w += 20;
    const h = 22 + (sub ? 15 : 0) + rows.length * 15 + 6;
    const x = Math.max(8, plotRightX - w - 10);
    // Si el panel choca con la lista de indicadores (pantallas angostas), va debajo de ella.
    let y = 8;
    const hud = document.getElementById("activeIndicatorsHud");
    if (hud) {
      const hr = hud.getBoundingClientRect(), cr = overlayCanvas.getBoundingClientRect();
      const hudRight = hr.right - cr.left, hudBottom = hr.bottom - cr.top;
      if (hr.height > 0 && x < hudRight + 8) y = Math.max(8, hudBottom + 8);
    }
    ctx.fillStyle = "rgba(16,20,29,0.92)";
    ctx.strokeStyle = hexA(headColor, 0.7);
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, 6); else ctx.rect(x, y, w, h);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = headColor;
    ctx.fillRect(x, y + 6, 3, h - 12);

    ctx.font = "bold 12px sans-serif";
    ctx.fillStyle = headColor;
    ctx.fillText(head, x + 10, y + 17);
    const headW = ctx.measureText(head).width;
    ctx.font = "11px sans-serif";
    ctx.fillStyle = "#8a93a6";
    ctx.fillText(`·  ${sym}`, x + 16 + headW, y + 17);
    let ty = y + 17;
    if (sub) { ty += 15; ctx.fillStyle = "#c9d1e0"; ctx.fillText(sub, x + 10, ty); }
    rows.forEach((t, i) => {
      ty += 15;
      ctx.fillStyle = i === rows.length - 1 && c ? "#6b7385" : "#d6dbe6";
      ctx.fillText(t, x + 10, ty);
    });
  }

  // ---------------------------------------------------------------- HUD
  function hudBadge(container, prof) {
    const ind = prof.indicators.find(i => i.type === "GEX");
    if (!ind) return;
    const cfg = cfgOf(ind);
    const c = run.calc;
    const regime = c ? c.regime : run.loading ? "…" : "—";
    const col = c ? (c.regime === "NEGATIVA" ? cfg.colorNeg : cfg.colorPos) : "#8a93a6";
    const badge = document.createElement("div");
    badge.className = "ind-badge";
    badge.innerHTML = `
      <span class="ind-color-dot" style="background:${cfg.colorKing}"></span>
      <span style="opacity:${ind.visible === false ? 0.45 : 1}">GEX (${cfg.expiries === "0" ? "próx. venc." : "≤" + cfg.expiries + " d"}) ·
        <b style="color:${col}">Gamma ${regime === "POSITIVA" ? "+ Positiva" : regime === "NEGATIVA" ? "− Negativa" : regime}</b></span>
      <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
      <button class="edit-ind" title="Configurar GEX">⚙</button>
      <button class="del" title="Eliminar GEX">✕</button>
    `;
    badge.querySelector(".toggle-vis").onclick = () => {
      ind.visible = ind.visible === false;
      scheduleCloudSave();
      syncAll();
      refresh();
    };
    badge.querySelector(".edit-ind").onclick = () => openModal(ind);
    badge.querySelector(".del").onclick = () => {
      prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
      scheduleCloudSave();
      syncAll();
    };
    container.appendChild(badge);
  }

  // --------------------------------------------------------------- modal
  function openModal(ind) {
    const cfg = cfgOf(ind);
    const body = document.getElementById("objModalBody");
    const modal = document.getElementById("objSettingsModal");
    if (!body || !modal) return;
    document.getElementById("objModalTitle").textContent = "Configurar GEX (Gamma Exposure)";
    const opt = (v, t) => `<option value="${v}" ${String(cfg.expiries) === v ? "selected" : ""}>${t}</option>`;
    body.innerHTML = `
      <p class="modal-note">Gamma de los dealers calculada con el Open Interest (calls +, puts −). Cripto: Deribit (BTC, ETH, SOL, XRP, AVAX, TRX, HYPE). Acciones y ETF: Alpaca con tus claves (15 min de demora). El OI se actualiza una vez por día; la gamma se recalcula con el precio en vivo.</p>
      <label>Vencimientos incluidos
        <select id="gexExp">${opt("0", "Solo el próximo vencimiento")}${opt("7", "Hasta 7 días")}${opt("30", "Hasta 30 días")}${opt("90", "Hasta 90 días")}</select>
      </label>
      <label>Rango de strikes (± % del precio) <input type="number" id="gexRange" min="3" max="40" value="${cfg.strikeRange}" /></label>
      <label>Barras máximas en el perfil <input type="number" id="gexBars" min="5" max="120" value="${cfg.maxBars}" /></label>
      <label>Actualizar cada (minutos) <input type="number" id="gexRefresh" min="1" max="60" value="${cfg.refreshMin}" /></label>
      <hr />
      <label class="checkbox-row"><input type="checkbox" id="gexPanel" ${cfg.showPanel ? "checked" : ""} /> Panel de régimen de gamma (positiva / negativa)</label>
      <label class="checkbox-row"><input type="checkbox" id="gexProfile" ${cfg.showProfile ? "checked" : ""} /> Perfil GEX por strike (borde derecho)</label>
      <label class="checkbox-row"><input type="checkbox" id="gexKing" ${cfg.showKing ? "checked" : ""} /> Línea del Nodo King</label>
      <label class="checkbox-row"><input type="checkbox" id="gexWalls" ${cfg.showWalls ? "checked" : ""} /> Líneas de Call Wall y Put Wall</label>
      <label class="checkbox-row"><input type="checkbox" id="gexFlip" ${cfg.showFlip ? "checked" : ""} /> Gamma Flip y zona de flip</label>
      <hr />
      <label>Color gamma positiva / Call Wall ${renderDualColorInput("gexColPos", cfg.colorPos)}</label>
      <label>Color gamma negativa / Put Wall ${renderDualColorInput("gexColNeg", cfg.colorNeg)}</label>
      <label>Color Nodo King ${renderDualColorInput("gexColKing", cfg.colorKing)}</label>
      ${renderTimeframeVisibilityHtml(cfg.visibleTimeframes, "gexTfVis")}
    `;
    if (typeof wireDualColorInputs === "function") wireDualColorInputs(body);
    if (typeof wireTimeframeVisibilityControls === "function") wireTimeframeVisibilityControls(body, "gexTfVis");
    modal.classList.remove("hidden");
    document.getElementById("btnSaveObjModal").onclick = () => {
      const clamp = (v, a, b, d) => Math.max(a, Math.min(b, Number(v) || d));
      ind.expiries = document.getElementById("gexExp").value;
      ind.strikeRange = clamp(document.getElementById("gexRange").value, 3, 40, 15);
      ind.maxBars = clamp(document.getElementById("gexBars").value, 5, 120, 40);
      ind.refreshMin = clamp(document.getElementById("gexRefresh").value, 1, 60, 5);
      ind.showPanel = document.getElementById("gexPanel").checked;
      ind.showProfile = document.getElementById("gexProfile").checked;
      ind.showKing = document.getElementById("gexKing").checked;
      ind.showWalls = document.getElementById("gexWalls").checked;
      ind.showFlip = document.getElementById("gexFlip").checked;
      ind.colorPos = readDualColorValue("gexColPos", DEFAULT_GEX_CFG.colorPos);
      ind.colorNeg = readDualColorValue("gexColNeg", DEFAULT_GEX_CFG.colorNeg);
      ind.colorKing = readDualColorValue("gexColKing", DEFAULT_GEX_CFG.colorKing);
      ind.visibleTimeframes = readTimeframeVisibility(body, "gexTfVis");
      modal.classList.add("hidden");
      scheduleCloudSave();
      lines.sig = "";
      syncAll();
      refresh();
    };
  }

  // ------------------------------------------------------------ instalación
  const origSync = window.syncIndicatorSeries;
  window.syncIndicatorSeries = function () {
    origSync.apply(this, arguments);
    const container = document.getElementById("activeIndicatorsHud");
    const prof = getCurrentProfile();
    if (container && prof && Array.isArray(prof.indicators)) hudBadge(container, prof);
    syncLines();
  };

  const origRender = window.renderOverlay;
  window.renderOverlay = function () {
    origRender.apply(this, arguments);
    if (!getInd()) return;
    const rect = overlayCanvas.getBoundingClientRect();
    const plotRightX = typeof chart.paneSize === "function" ? chart.paneSize().width : rect.width - 62;
    try { render(plotRightX, rect.height); } catch (err) { console.warn("GEX render:", err); }
  };

  const origLoad = window.loadChartData;
  window.loadChartData = async function () {
    const r = await origLoad.apply(this, arguments);
    if (getInd()) refresh();
    return r;
  };

  setInterval(() => { if (getInd()) refresh(); }, 30000);
  // Mientras carga, se redibuja cada segundo para que el aviso de espera avance.
  setInterval(() => { if (run.loading && getInd()) requestRedraw(); }, 1000);

  // Arranca apenas se muestran las velas del ticker nuevo (de la caché o recién
  // descargadas), sin esperar a que termine toda la carga del gráfico.
  const origApply = window.applyBarsToChart;
  window.applyBarsToChart = function () {
    const r = origApply.apply(this, arguments);
    if (getInd()) setTimeout(() => refresh(), 0);
    if (getEmInd()) setTimeout(() => refreshEm(), 0);
    return r;
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && getInd()) refresh();
  });

  function add() {
    const prof = getCurrentProfile();
    let ind = prof.indicators.find(i => i.type === "GEX");
    if (!ind) {
      ind = { id: "ind_gex", type: "GEX", visible: true, ...JSON.parse(JSON.stringify(DEFAULT_GEX_CFG)) };
      prof.indicators.push(ind);
    } else ind.visible = true;
    scheduleCloudSave();
    syncAll();
    refresh(true);
  }

  // ===========================================================================
  // MOVIMIENTO ESPERADO (indicador aparte, tipo "EXPECTED_MOVE")
  // Rango de ±1 desviación (≈68 %) que el mercado de opciones descuenta hasta cada
  // vencimiento: EM = precio de referencia × IV ATM × √T.
  //   · Próximo vencimiento → desde el cierre del día anterior.
  //   · ≈1 semana           → desde el cierre de la semana anterior.
  //   · ≈1 mes              → desde el cierre del mes anterior.
  // T se mide desde el inicio del período, así las bandas quedan fijas como niveles.
  // ===========================================================================
  const DEFAULT_EM_CFG = {
    showNext: true,
    showWeek: true,
    showMonth: false,
    show2Sigma: false,
    fill: true,
    colorNext: "#29b6f6",
    colorWeek: "#e040fb",
    colorMonth: "#00e676",
    visibleTimeframes: [...ALL_TIMEFRAMES]
  };
  const EM_REFRESH_MIN = 15;
  const emCache = new Map();
  const em = { key: "", loading: false, error: "", data: null };

  function getEmInd() {
    const prof = getCurrentProfile();
    return prof && Array.isArray(prof.indicators) ? prof.indicators.find(i => i.type === "EXPECTED_MOVE") : null;
  }
  function emCfgOf(ind) { return { ...DEFAULT_EM_CFG, ...(ind || {}) }; }

  // IV ATM de un vencimiento: promedio de calls y puts de los 2 strikes más cercanos al precio.
  function atmIv(opts, spot) {
    const strikes = [...new Set(opts.map(o => o.k))].sort((a, b) => Math.abs(a - spot) - Math.abs(b - spot)).slice(0, 2);
    const near = opts.filter(o => strikes.includes(o.k) && o.iv > 0);
    if (!near.length) return null;
    return near.reduce((s, o) => s + o.iv, 0) / near.length;
  }

  // Elige los vencimientos: el próximo, el más cercano al fin de esta semana (viernes)
  // y el más cercano al fin de este mes, porque las bandas parten del inicio de la semana / mes.
  function pickExpiries(opts) {
    const now = Date.now();
    const exps = [...new Set(opts.map(o => o.exp))].filter(e => e - now > 3 * 3600000).sort((a, b) => a - b);
    if (!exps.length) return {};
    const d = new Date(now);
    const dow = d.getUTCDay();   // 0 = domingo; sábado y domingo apuntan al viernes siguiente
    const weekTarget = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + ((5 - dow + 7) % 7), 20);
    const monthEnd = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0, 20);
    // Si el mes ya casi terminó (sin vencimientos antes del cierre), se usa el fin del mes siguiente.
    const monthTarget = exps.some(e => e <= monthEnd + 3 * 86400000) ? monthEnd : Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 2, 0, 20);
    const closest = target => exps.reduce((b, e) => (Math.abs(e - target) < Math.abs(b - target) ? e : b));
    return { next: exps[0], week: closest(weekTarget), month: closest(monthTarget) };
  }

  async function refreshEm(force = false) {
    const ind = getEmInd();
    if (!ind || ind.visible === false || document.visibilityState === "hidden") return;
    const spot = spotNow();
    if (!(spot > 0)) return;
    const key = String(state.symbol || "").toUpperCase();
    const cached = emCache.get(key);
    if (key !== em.key) {
      em.key = key; em.error = ""; em.data = cached || null;
      syncIndicatorSeries();
    }
    const fresh = cached && Date.now() - cached.fetchedAt < EM_REFRESH_MIN * 60000;
    if ((fresh && !force) || em.loadingKey === key) { requestRedraw(); return; }
    const src = resolveSource();
    if (src.kind === "none") { em.error = src.reason; em.data = null; syncIndicatorSeries(); return; }

    em.loadingKey = key;
    em.loading = true;
    syncIndicatorSeries();
    const isStale = () => em.key !== key;
    try {
      const cfg = { expiries: "45", strikeRange: 4 };
      const got = src.kind === "deribit" ? await fetchDeribit(src, cfg, spot) : await fetchAlpacaFor(src, cfg, spot, isStale);
      const picks = pickExpiries(got.options);
      const byExp = {};
      Object.entries(picks).forEach(([name, exp]) => {
        if (!exp) return;
        const iv = atmIv(got.options.filter(o => o.exp === exp), spot);
        if (iv) byExp[name] = { exp, iv };
      });
      const data = { byExp, source: src.label, fetchedAt: Date.now(), delayed: got.delayed };
      emCache.set(key, data);
      if (em.key === key) {
        em.data = data;
        em.error = Object.keys(byExp).length ? "" : `Sin opciones cerca del precio para ${src.underlying}`;
      }
    } catch (err) {
      if (err.message !== CANCELLED) {
        console.warn("Movimiento esperado:", err);
        if (em.key === key) em.error = err.message || String(err);
      }
    } finally {
      if (em.loadingKey === key) {
        em.loadingKey = null;
        em.loading = false;
        syncIndicatorSeries();
        requestRedraw();
      }
    }
  }

  // Bandas con su referencia (cierre del período anterior) y su inicio en el gráfico.
  function emBands(cfg) {
    if (!em.data) return [];
    const st = typeof getSessionStats === "function" ? getSessionStats() : null;
    const spot = spotNow();
    const prevWeek = st && st.weeks.length >= 2 ? st.weeks[st.weeks.length - 2] : null;
    const prevMonth = st && st.months.length >= 2 ? st.months[st.months.length - 2] : null;
    const curStart = st && st.current ? (st.current.startSec || st.current.preStart) : null;
    const defs = [
      { name: "next", on: cfg.showNext, label: "EM próx.", color: cfg.colorNext,
        ref: st && st.prevDay ? st.prevDay.close : spot, start: curStart },
      { name: "week", on: cfg.showWeek, label: "EM sem.", color: cfg.colorWeek,
        ref: prevWeek ? prevWeek.close : spot, start: st && st.week ? st.week.startSec : curStart },
      { name: "month", on: cfg.showMonth, label: "EM mes", color: cfg.colorMonth,
        ref: prevMonth ? prevMonth.close : spot, start: st && st.month ? st.month.startSec : curStart }
    ];
    const out = [];
    defs.forEach(d => {
      const e = em.data.byExp[d.name];
      if (!d.on || !e || !(d.ref > 0)) return;
      const fromMs = d.start ? d.start * 1000 : Date.now();
      const T = Math.max((e.exp - fromMs) / 1000 / YEAR_SEC, 1 / 8760);
      const move = d.ref * e.iv * Math.sqrt(T);
      out.push({ ...d, exp: e.exp, iv: e.iv, move, pct: move / d.ref * 100 });
    });
    return out;
  }

  function renderEm(plotRightX, height) {
    const ind = getEmInd();
    if (!ind || ind.visible === false || !isVisibleInTimeframe(ind)) return;
    const cfg = emCfgOf(ind);
    const series = getActiveMainSeries();
    const bands = emBands(cfg);
    if (!bands.length) return;
    ctx.save();
    ctx.font = "10px sans-serif";
    ctx.textBaseline = "middle";
    bands.forEach(b => {
      let x0 = b.start ? chartPointToX({ time: b.start, futureBars: 0 }) : 0;
      if (x0 === null || x0 < 0) x0 = 0;
      if (x0 >= plotRightX) return;
      const sigmas = cfg.show2Sigma ? [1, 2] : [1];
      const yUp1 = series.priceToCoordinate(b.ref + b.move);
      const yDn1 = series.priceToCoordinate(b.ref - b.move);
      if (cfg.fill && yUp1 !== null && yDn1 !== null) {
        ctx.fillStyle = hexA(b.color, 0.05);
        ctx.fillRect(x0, Math.min(yUp1, yDn1), plotRightX - x0, Math.abs(yDn1 - yUp1));
      }
      sigmas.forEach(s => {
        [1, -1].forEach(dir => {
          const price = b.ref + dir * b.move * s;
          const y = series.priceToCoordinate(price);
          if (y === null || y < -10 || y > height + 10) return;
          ctx.strokeStyle = hexA(b.color, s === 1 ? 0.9 : 0.6);
          ctx.lineWidth = s === 1 ? 1.4 : 1;
          ctx.setLineDash(s === 1 ? [] : [5, 4]);
          ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(plotRightX, y); ctx.stroke();
          ctx.setLineDash([]);
          const txt = `${b.label} ${dir > 0 ? "+" : "−"}${s}σ ${fPrice(price)} (${dir > 0 ? "+" : "−"}${fNum(b.pct * s, 1)}%)`;
          const w = ctx.measureText(txt).width + 8;
          ctx.fillStyle = "rgba(16,20,29,0.85)";
          ctx.fillRect(x0 + 4, y - 7, w, 14);
          ctx.fillStyle = b.color;
          ctx.fillText(txt, x0 + 8, y + 0.5);
        });
      });
    });
    ctx.textBaseline = "alphabetic";
    ctx.restore();
  }

  function emHudBadge(container, prof) {
    const ind = prof.indicators.find(i => i.type === "EXPECTED_MOVE");
    if (!ind) return;
    const cfg = emCfgOf(ind);
    const bands = emBands(cfg);
    let info;
    if (bands.length) info = bands.map(b => `${b.label.replace("EM ", "")} ±${fNum(b.pct, 1)}%`).join(" · ");
    else if (em.loading) info = "cargando…";
    else if (em.error) info = `<span style="color:#f23645">${em.error}</span>`;
    else info = "—";
    const badge = document.createElement("div");
    badge.className = "ind-badge";
    badge.innerHTML = `
      <span class="ind-color-dot" style="background:${cfg.colorWeek}"></span>
      <span style="opacity:${ind.visible === false ? 0.45 : 1}">Mov. esperado (${info})</span>
      <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
      <button class="edit-ind" title="Configurar movimiento esperado">⚙</button>
      <button class="del" title="Eliminar movimiento esperado">✕</button>
    `;
    badge.querySelector(".toggle-vis").onclick = () => {
      ind.visible = ind.visible === false;
      scheduleCloudSave();
      syncIndicatorSeries();
      refreshEm();
    };
    badge.querySelector(".edit-ind").onclick = () => openEmModal(ind);
    badge.querySelector(".del").onclick = () => {
      prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
      scheduleCloudSave();
      syncIndicatorSeries();
    };
    container.appendChild(badge);
  }

  function openEmModal(ind) {
    const cfg = emCfgOf(ind);
    const body = document.getElementById("objModalBody");
    const modal = document.getElementById("objSettingsModal");
    document.getElementById("objModalTitle").textContent = "Configurar Movimiento esperado";
    const chk = (id, key, text) => `<label class="checkbox-row"><input type="checkbox" id="${id}" ${cfg[key] ? "checked" : ""} /> ${text}</label>`;
    body.innerHTML = `
      <p class="modal-note">Rango que el mercado de opciones descuenta hasta cada vencimiento (±1σ ≈ 68 % de probabilidad): precio de referencia × volatilidad implícita ATM × √tiempo. Cada banda parte del cierre del período anterior y queda fija como nivel. Fuente: Deribit (cripto) o Alpaca (acciones, 15 min de demora). Se actualiza cada ${EM_REFRESH_MIN} min.</p>
      ${chk("emNext", "showNext", "Próximo vencimiento (desde el cierre de ayer)")}
      ${chk("emWeek", "showWeek", "Vencimiento ≈1 semana (desde el cierre de la semana anterior)")}
      ${chk("emMonth", "showMonth", "Vencimiento ≈1 mes (desde el cierre del mes anterior)")}
      <hr />
      ${chk("em2s", "show2Sigma", "Mostrar también ±2σ (≈95 %)")}
      ${chk("emFill", "fill", "Sombrear el rango ±1σ")}
      <label>Color próximo vencimiento ${renderDualColorInput("emColNext", cfg.colorNext)}</label>
      <label>Color semanal ${renderDualColorInput("emColWeek", cfg.colorWeek)}</label>
      <label>Color mensual ${renderDualColorInput("emColMonth", cfg.colorMonth)}</label>
      ${renderTimeframeVisibilityHtml(cfg.visibleTimeframes, "emTfVis")}
    `;
    wireDualColorInputs(body);
    wireTimeframeVisibilityControls(body, "emTfVis");
    modal.classList.remove("hidden");
    document.getElementById("btnSaveObjModal").onclick = () => {
      const val = id => document.getElementById(id).checked;
      ind.showNext = val("emNext");
      ind.showWeek = val("emWeek");
      ind.showMonth = val("emMonth");
      ind.show2Sigma = val("em2s");
      ind.fill = val("emFill");
      ind.colorNext = readDualColorValue("emColNext", DEFAULT_EM_CFG.colorNext);
      ind.colorWeek = readDualColorValue("emColWeek", DEFAULT_EM_CFG.colorWeek);
      ind.colorMonth = readDualColorValue("emColMonth", DEFAULT_EM_CFG.colorMonth);
      ind.visibleTimeframes = readTimeframeVisibility(body, "emTfVis");
      modal.classList.add("hidden");
      scheduleCloudSave();
      syncIndicatorSeries();
    };
  }

  const origSyncEm = window.syncIndicatorSeries;
  window.syncIndicatorSeries = function () {
    origSyncEm.apply(this, arguments);
    const container = document.getElementById("activeIndicatorsHud");
    const prof = getCurrentProfile();
    if (container && prof && Array.isArray(prof.indicators)) emHudBadge(container, prof);
  };

  const origRenderEm = window.renderOverlay;
  window.renderOverlay = function () {
    origRenderEm.apply(this, arguments);
    if (!getEmInd()) return;
    const rect = overlayCanvas.getBoundingClientRect();
    const plotRightX = typeof chart.paneSize === "function" ? chart.paneSize().width : rect.width - 62;
    try { renderEm(plotRightX, rect.height); } catch (err) { console.warn("Movimiento esperado:", err); }
  };

  const origLoadEm = window.loadChartData;
  window.loadChartData = async function () {
    const r = await origLoadEm.apply(this, arguments);
    if (getEmInd()) refreshEm();
    return r;
  };
  setInterval(() => { if (getEmInd()) refreshEm(); }, 60000);
  document.addEventListener("sessionstats", () => { if (getEmInd()) syncIndicatorSeries(); });

  function addExpectedMove() {
    const prof = getCurrentProfile();
    let ind = prof.indicators.find(i => i.type === "EXPECTED_MOVE");
    if (!ind) {
      ind = { id: "ind_expected_move", type: "EXPECTED_MOVE", visible: true, ...JSON.parse(JSON.stringify(DEFAULT_EM_CFG)) };
      prof.indicators.push(ind);
    } else ind.visible = true;
    scheduleCloudSave();
    syncIndicatorSeries();
    refreshEm(true);
  }

  window.Gex = { add, addExpectedMove, refresh, refreshEm, _test: { gexAt, findFlip, computeLevels, bsGamma, solveIv, run, cache, em, emBands, atmIv, pickExpiries } };
  syncAll();
  refresh();
  refreshEm();
})();
