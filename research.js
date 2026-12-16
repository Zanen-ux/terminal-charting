// ============================================================================
// RESEARCH — M1 Macro & Liquidez · M2 Equity & Opciones · M3 Ejecución & Riesgo
// ----------------------------------------------------------------------------
// Se descarga recién al abrir Research (ver loadResearchModule en app.js), así que
// no suma nada al arranque ni al gráfico. Mientras el modal está cerrado no corre
// ningún temporizador ni cálculo.
//
// Flujo (opción B, sin API): la terminal arma el prompt con datos reales ya
// calculados → el usuario lo pega en Claude → pega la respuesta aquí → se guarda
// en su perfil (Gist) y los niveles clave se dibujan en el gráfico.
// ============================================================================
(function () {
  "use strict";

  const MAX_TEXT = 90000;     // tope por informe guardado (el Gist sincroniza todo el perfil)
  const MAX_TICKERS = 25;     // informes M2/M3 que se conservan por perfil
  const OPTIONS_STALE_DAYS = 3;
  const CLAUDE_URL = "https://claude.ai/new";

  // --------------------------------------------------------------------------
  // Utilidades
  // --------------------------------------------------------------------------
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = v => {
    if (v === null || v === undefined || v === "" || typeof v === "boolean") return null;
    const n = typeof v === "number" ? v : parseFloat(String(v).replace(/[^0-9.\-eE]/g, ""));
    return Number.isFinite(n) ? n : null;
  };
  const pDec = p => (Math.abs(p) >= 1000 ? 2 : Math.abs(p) >= 1 ? 2 : 4);
  const fp = (n, d) => (n === null || n === undefined || !Number.isFinite(n) ? "n/d" : Number(n).toFixed(d ?? pDec(n)));
  const fpct = (n, d = 2) => (n === null || !Number.isFinite(n) ? "n/d" : `${n >= 0 ? "+" : ""}${(n * 100).toFixed(d)}%`);
  const fNum = (n, d = 2) => (n === null || n === undefined || !Number.isFinite(Number(n)) ? "—"
    : Number(n).toLocaleString("es-AR", { minimumFractionDigits: d, maximumFractionDigits: d }));
  const isoUtc = d => d.toISOString().slice(0, 10);
  const todayArt = () => isoUtc(new Date(Date.now() - 3 * 3600 * 1000));
  const dateFromIso = s => (s && /^\d{4}-\d{2}-\d{2}/.test(s) ? new Date(`${s.slice(0, 10)}T00:00:00Z`) : null);
  const daysSince = s => { const d = dateFromIso(s); return d ? Math.floor((Date.now() - d.getTime()) / 86400000) : null; };
  const fmtDate = s => { const d = dateFromIso(s); return d ? d.toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }) : "—"; };

  function relTime(ms) {
    if (!ms) return "—";
    const s = Math.max(0, (Date.now() - ms) / 1000);
    if (s < 90) return "hace un momento";
    if (s < 3600) return `hace ${Math.round(s / 60)} min`;
    if (s < 86400) return `hace ${Math.round(s / 3600)} h`;
    return `hace ${Math.round(s / 86400)} d`;
  }

  function businessDaysUntil(iso) {
    const target = dateFromIso(iso);
    if (!target) return null;
    const d = dateFromIso(todayArt());
    if (target < d) return -1;
    let n = 0;
    while (d < target) {
      d.setUTCDate(d.getUTCDate() + 1);
      const dow = d.getUTCDay();
      if (dow !== 0 && dow !== 6) n++;
    }
    return n;
  }

  function mondayOf(iso) {
    const d = dateFromIso(iso);
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    return isoUtc(d);
  }

  function dayKey(t, type) {
    if (type === "crypto") return isoUtc(new Date(t * 1000));
    const ny = getNyLocalParts(t);
    return `${ny.year}-${String(ny.month).padStart(2, "0")}-${String(ny.day).padStart(2, "0")}`;
  }

  function timeLabel(t, type, intraday) {
    if (!intraday) return dayKey(t, type);
    if (type === "crypto") return new Date(t * 1000).toISOString().slice(0, 16).replace("T", " ") + " UTC";
    const ny = getNyLocalParts(t);
    return `${dayKey(t, type)} ${String(ny.hour).padStart(2, "0")}:${String(ny.minute).padStart(2, "0")} ET`;
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;left:-9999px;top:0;";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
      ta.remove();
      return ok;
    }
  }

  // --------------------------------------------------------------------------
  // Datos de mercado (solo cuando se pide un prompt; usan la caché de la terminal)
  // --------------------------------------------------------------------------
  async function getBars(sym, tf) {
    const route = resolveSymbolRouting(sym);
    const bars = await fetchFinalBars(route, tf);
    return { route, bars: (bars || []).filter(b => b && Number.isFinite(b.close) && Number.isFinite(b.high) && Number.isFinite(b.low)) };
  }

  function aggregate(list) {
    return {
      time: list[0].time,
      open: list[0].open,
      high: Math.max(...list.map(b => b.high)),
      low: Math.min(...list.map(b => b.low)),
      close: list[list.length - 1].close,
      volume: list.reduce((s, b) => s + (Number(b.volume) || 0), 0)
    };
  }

  // Velas diarias con su fecha de mercado (NY para acciones, UTC para cripto).
  function toDaily(bars, type) {
    const groups = new Map();
    bars.forEach(b => {
      const k = dayKey(b.time, type);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(b);
    });
    return [...groups.entries()].map(([date, list]) => ({ date, ...aggregate(list) }));
  }

  function toWeekly(daily) {
    const groups = new Map();
    daily.forEach(b => {
      const k = mondayOf(b.date);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(b);
    });
    return [...groups.entries()].map(([week, list]) => ({ week, date: week, days: list.length, lastDate: list[list.length - 1].date, ...aggregate(list) }));
  }

  // Semana cerrada = anterior a la semana operativa actual.
  function weekSplit(weekly) {
    const current = getResearchWeekId();
    const done = weekly.filter(w => w.week < current);
    const live = weekly.find(w => w.week >= current) || null;
    return { done, live };
  }

  function atr(bars, n = 14) {
    if (bars.length < n + 1) return null;
    let s = 0;
    for (let i = bars.length - n; i < bars.length; i++) {
      const b = bars[i], pc = bars[i - 1].close;
      s += Math.max(b.high - b.low, Math.abs(b.high - pc), Math.abs(b.low - pc));
    }
    return s / n;
  }

  function volumeProfile(bars, rows = 80, vaPct = 70) {
    let minP = Infinity, maxP = -Infinity;
    bars.forEach(b => { if (b.low < minP) minP = b.low; if (b.high > maxP) maxP = b.high; });
    if (!(maxP > minP)) return null;
    const step = (maxP - minP) / rows;
    const bins = new Array(rows).fill(0);
    bars.forEach(b => {
      const vol = Number(b.volume) > 0 ? Number(b.volume) : 0;
      if (vol) distributeVolumeUniform(bins, b.low, b.high, vol, minP, step, rows);
    });
    const va = computeValueArea(bins, vaPct);
    if (!(va.maxVal > 0)) return null;
    return {
      minP, maxP,
      poc: minP + (va.pocIdx + 0.5) * step,
      vah: minP + (va.highVaIdx + 1) * step,
      val: minP + va.lowVaIdx * step
    };
  }

  function avwap(bars, fromSec) {
    let pv = 0, v = 0;
    for (const b of bars) {
      if (b.time < fromSec) continue;
      const vol = Number(b.volume) || 0;
      pv += ((b.high + b.low + b.close) / 3) * vol;
      v += vol;
    }
    return v > 0 ? pv / v : null;
  }

  // FVG, Order Blocks con desplazamiento y Breakers con reglas objetivas.
  function findStructures(bars, price, atrVal, type, intraday) {
    const fvgs = [], obs = [];
    const start = Math.max(2, bars.length - 160);
    for (let i = start; i < bars.length; i++) {
      const a = bars[i - 2], m = bars[i - 1], c = bars[i];
      const later = bars.slice(i + 1);
      const body = Math.abs(m.close - m.open);
      const displaced = atrVal ? body >= 1.2 * atrVal : true;
      // FVG alcista
      if (a.high < c.low) {
        let top = c.low, bottom = a.high, filled = false;
        for (const b of later) { if (b.low <= bottom) { filled = true; break; } if (b.low < top) top = b.low; }
        if (!filled) fvgs.push({ dir: "alcista", bottom, top, time: m.time, partial: top < c.low });
        if (displaced && m.close > m.open) {
          for (let k = i - 2; k >= Math.max(0, i - 5); k--) {
            const ob = bars[k];
            if (ob.close < ob.open) { obs.push(classifyOb(ob, "alcista", bars.slice(i + 1))); break; }
          }
        }
      }
      // FVG bajista
      if (a.low > c.high) {
        let bottom = c.high, top = a.low, filled = false;
        for (const b of later) { if (b.high >= top) { filled = true; break; } if (b.high > bottom) bottom = b.high; }
        if (!filled) fvgs.push({ dir: "bajista", bottom, top, time: m.time, partial: bottom > c.high });
        if (displaced && m.close < m.open) {
          for (let k = i - 2; k >= Math.max(0, i - 5); k--) {
            const ob = bars[k];
            if (ob.close > ob.open) { obs.push(classifyOb(ob, "bajista", bars.slice(i + 1))); break; }
          }
        }
      }
    }
    // Dos FVG seguidos pueden apuntar al mismo Order Block: se deja una sola copia.
    const seen = new Set();
    for (let k = obs.length - 1; k >= 0; k--) {
      const id = `${obs[k].dir}|${obs[k].time}`;
      if (seen.has(id)) obs.splice(k, 1); else seen.add(id);
    }
    const dist = z => Math.min(Math.abs(price - z.bottom), Math.abs(price - z.top));
    const near = (list, n) => list.sort((x, y) => dist(x) - dist(y)).slice(0, n);
    const lbl = z => timeLabel(z.time, type, intraday);
    return {
      fvgs: near(fvgs, 6).map(z => ({ ...z, label: lbl(z) })),
      obs: near(obs.filter(o => o.status !== "breaker"), 5).map(z => ({ ...z, label: lbl(z) })),
      breakers: near(obs.filter(o => o.status === "breaker"), 3).map(z => ({ ...z, label: lbl(z) }))
    };
  }

  function classifyOb(ob, dir, after) {
    let status = "sin mitigar";
    for (const b of after) {
      if (dir === "alcista") {
        if (b.close < ob.low) { status = "breaker"; break; }
        if (b.low <= ob.high) status = "testeado";
      } else {
        if (b.close > ob.high) { status = "breaker"; break; }
        if (b.high >= ob.low) status = "testeado";
      }
    }
    return { dir, bottom: ob.low, top: ob.high, time: ob.time, status };
  }

  function crt(prev, cur) {
    if (!prev || !cur) return null;
    const eq = (prev.high + prev.low) / 2;
    const notes = [];
    if (cur.high > prev.high && cur.close < prev.high) notes.push("barrió el máximo anterior y cerró/está por debajo (sweep de máximos)");
    if (cur.low < prev.low && cur.close > prev.low) notes.push("barrió el mínimo anterior y cerró/está por encima (sweep de mínimos)");
    if (cur.close > prev.high) notes.push("expansión por encima del rango anterior");
    if (cur.close < prev.low) notes.push("expansión por debajo del rango anterior");
    if (!notes.length) notes.push("dentro del rango anterior");
    return { high: prev.high, low: prev.low, eq, curHigh: cur.high, curLow: cur.low, curClose: cur.close, notes };
  }

  function dealingRange(daily, sessions, price) {
    const slice = daily.slice(-sessions);
    if (!slice.length) return null;
    const hi = Math.max(...slice.map(b => b.high));
    const lo = Math.min(...slice.map(b => b.low));
    const pos = hi > lo ? (price - lo) / (hi - lo) : 0.5;
    const hiBar = slice.find(b => b.high === hi);
    const loBar = slice.find(b => b.low === lo);
    return {
      sessions, hi, lo, eq: (hi + lo) / 2, pos,
      zone: pos > 0.55 ? "Premium" : pos < 0.45 ? "Discount" : "Equilibrium",
      hiDate: hiBar && hiBar.date, loDate: loBar && loBar.date
    };
  }

  // Sweep de swing: un mínimo/máximo de 20 sesiones perforado y recuperado en las últimas 5.
  function recentSweeps(daily) {
    const out = [];
    if (daily.length < 30) return out;
    const ref = daily.slice(-25, -5);
    const swingLo = Math.min(...ref.map(b => b.low));
    const swingHi = Math.max(...ref.map(b => b.high));
    daily.slice(-5).forEach(b => {
      if (b.low < swingLo && b.close > swingLo) out.push(`${b.date}: barrida del mínimo de 20 sesiones (${fp(swingLo)}) con cierre por encima (${fp(b.close)})`);
      if (b.high > swingHi && b.close < swingHi) out.push(`${b.date}: barrida del máximo de 20 sesiones (${fp(swingHi)}) con cierre por debajo (${fp(b.close)})`);
    });
    return out;
  }

  // POC de cada sesión diaria (velas de 1h) y si sigue "naked" (sin volver a tocarse).
  function nakedPocs(hourly, type, price, sessions = 30) {
    const groups = new Map();
    hourly.forEach(b => {
      const k = dayKey(b.time, type);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(b);
    });
    const days = [...groups.entries()].slice(-sessions - 1, -1); // la sesión en curso no cuenta
    const out = [];
    days.forEach(([date, list]) => {
      const vp = volumeProfile(list, 40);
      if (!vp) return;
      const endT = list[list.length - 1].time;
      const touched = hourly.some(b => b.time > endT && b.low <= vp.poc && b.high >= vp.poc);
      if (!touched) out.push({ date, poc: vp.poc, dist: (vp.poc - price) / price });
    });
    const above = out.filter(x => x.poc > price).sort((a, b) => a.poc - b.poc).slice(0, 3);
    const below = out.filter(x => x.poc < price).sort((a, b) => b.poc - a.poc).slice(0, 3);
    return { above, below };
  }

  // --------------------------------------------------------------------------
  // Almacenamiento (perfil activo → Gist)
  // --------------------------------------------------------------------------
  function research() { return getProfileResearch(getCurrentProfile()); }

  function persist() {
    scheduleCloudSave();
    refreshResearchUi();
  }

  function pruneTickers(map) {
    const keys = Object.keys(map);
    if (keys.length <= MAX_TICKERS) return;
    keys.sort((a, b) => (map[a].savedAt || 0) - (map[b].savedAt || 0))
      .slice(0, keys.length - MAX_TICKERS)
      .forEach(k => delete map[k]);
  }

  // Localiza el objeto JSON que contiene "modulo" (el último de la respuesta), con o
  // sin las marcas ``` : al copiar desde Claude el bloque suele perderlas.
  // Devuelve { start, end } (end exclusivo) o null.
  function findJsonObject(text) {
    const re = /"modulo"\s*:/g;
    let m, lastKey = -1;
    while ((m = re.exec(text))) lastKey = m.index;
    if (lastKey < 0) return null;
    // Retrocede hasta la llave que abre el objeto que contiene "modulo".
    let start = -1, depth = 0;
    for (let i = lastKey; i >= 0; i--) {
      const c = text[i];
      if (c === "}") depth++;
      else if (c === "{") { if (depth === 0) { start = i; break; } depth--; }
    }
    if (start < 0) return null;
    // Avanza contando llaves (ignorando las que están dentro de textos) hasta cerrarlo.
    let inStr = false, esc2 = false;
    depth = 0;
    for (let i = start; i < text.length; i++) {
      const c = text[i];
      if (inStr) {
        if (esc2) esc2 = false;
        else if (c === "\\") esc2 = true;
        else if (c === '"' || c === "“" || c === "”") inStr = false;
        continue;
      }
      if (c === '"' || c === "“" || c === "”") inStr = true;
      else if (c === "{") depth++;
      else if (c === "}") { depth--; if (depth === 0) return { start, end: i + 1 }; }
    }
    return null;
  }

  function extractJson(text) {
    const pos = findJsonObject(text);
    if (!pos) return { data: null, error: "No encontré el bloque de datos JSON al final de la respuesta." };
    const clean = text.slice(pos.start, pos.end)
      .replace(/[“”]/g, '"')
      .replace(/,\s*([}\]])/g, "$1");
    try { return { data: JSON.parse(clean), error: null }; }
    catch (err) { return { data: null, error: `El bloque JSON no es válido (${err.message}).` }; }
  }

  // Quita el bloque de datos del informe que se muestra (con o sin ``` y la palabra "json").
  function stripJsonBlock(text) {
    const pos = findJsonObject(text);
    if (!pos) return text.trim();
    let before = text.slice(0, pos.start).replace(/(```\s*json|```|\bjson)\s*$/i, "");
    let after = text.slice(pos.end).replace(/^\s*```/, "");
    return (before + after).trim();
  }

  const zone = z => (z && typeof z === "object" ? { desde: num(z.desde), hasta: num(z.hasta) } : null);

  function normalize(mod, d) {
    if (mod === "M1") {
      const mult = num(d.multiplicadorSizing);
      return {
        fechaInforme: d.fechaInforme || null,
        regimen: String(d.regimen || "").toUpperCase().replace(/\s+/g, " ").trim() || null,
        multiplicadorSizing: mult,
        sesgoCCL: d.sesgoCCL || null,
        ccl: num(d.ccl), mep: num(d.mep), oficial: num(d.oficial), brechaCCL: num(d.brechaCCL),
        riesgoPais: num(d.riesgoPais),
        liquidezNetaFed: num(d.liquidezNetaFed),
        vix: num(d.vix), us10y: num(d.us10y), dxy: num(d.dxy),
        nivelesControl: d.nivelesControl || null,
        invalidacion: d.invalidacion || null,
        resumen: Array.isArray(d.resumen) ? d.resumen.slice(0, 8) : []
      };
    }
    if (mod === "M2") {
      return {
        ticker: String(d.ticker || "").toUpperCase() || null,
        fechaDatos: d.fechaDatos || null,
        precio: num(d.precio),
        scoreFinal: num(d.scoreFinal),
        aprobado: typeof d.aprobado === "boolean" ? d.aprobado : (num(d.scoreFinal) !== null ? num(d.scoreFinal) >= 6.5 : null),
        zonaConfort: zone(d.zonaConfort),
        escenarios12m: d.escenarios12m || null,
        escenarios3a5: d.escenarios3a5 || null,
        targetConsenso: num(d.targetConsenso),
        putWall: num(d.putWall), callWall: num(d.callWall), gammaFlip: num(d.gammaFlip),
        gammaFlipInferido: d.gammaFlipInferido !== false,
        regimenGamma: d.regimenGamma || null,
        iv30: num(d.iv30), ivRank: num(d.ivRank),
        fechaOpciones: d.fechaOpciones || d.fechaDatos || null,
        proximoBalance: d.proximoBalance || null,
        ultimoBalance: d.ultimoBalance || null,
        movimientoImplicito: num(d.movimientoImplicito),
        cedear: d.cedear || null,
        invalidacion: Array.isArray(d.invalidacion) ? d.invalidacion.slice(0, 5) : [],
        resumen: Array.isArray(d.resumen) ? d.resumen.slice(0, 8) : []
      };
    }
    if (mod === "M2C") {
      return {
        ticker: String(d.ticker || "").toUpperCase() || null,
        putWall: num(d.putWall), callWall: num(d.callWall), gammaFlip: num(d.gammaFlip),
        gammaFlipInferido: d.gammaFlipInferido !== false,
        regimenGamma: d.regimenGamma || null,
        iv30: num(d.iv30), ivRank: num(d.ivRank),
        movimientoImplicito: num(d.movimientoImplicito),
        fechaOpciones: d.fechaOpciones || todayArt()
      };
    }
    // M3
    return {
      ticker: String(d.ticker || "").toUpperCase() || null,
      temporalidad: d.temporalidad || null,
      decision: String(d.decision || "").toUpperCase() || null,
      entrada: zone(d.entrada),
      stop: num(d.stop), tp1: num(d.tp1), tp2: num(d.tp2), tp3: num(d.tp3),
      rr: num(d.rr), riesgoPorUnidad: num(d.riesgoPorUnidad),
      riesgoEfectivo: num(d.riesgoEfectivo), capitalAsignado: num(d.capitalAsignado),
      trigger: d.trigger || null,
      resumen: Array.isArray(d.resumen) ? d.resumen.slice(0, 8) : []
    };
  }

  // --------------------------------------------------------------------------
  // Bloques comunes de los prompts
  // --------------------------------------------------------------------------
  const COMMON_RULES = `### Formato de la respuesta (obligatorio)
* Empezá con un **Resumen ejecutivo de 5 líneas**: conclusión, dato que más pesa, riesgo principal, acción concreta y qué la invalidaría.
* Usá Markdown con títulos (##), tablas y listas. Nada de texto de relleno.
* Terminá **siempre** con un único bloque \`\`\`json con exactamente el esquema indicado al final: números sin símbolos ni separadores de miles (punto decimal), fechas YYYY-MM-DD y \`null\` cuando un dato no esté disponible. La terminal lee ese bloque automáticamente.`;

  function m1Context() {
    const m1 = research().m1;
    if (!m1 || !m1.data) return { line: "Módulo 1: **no disponible** (no hay informe macro guardado).", stale: true, data: null };
    const d = m1.data;
    const stale = m1.week !== getResearchWeekId();
    return {
      data: d, stale,
      line: `Módulo 1 (semana del ${m1.week}${stale ? ", **desactualizado**" : ""}): Régimen **${d.regimen || "n/d"}** | Multiplicador de sizing **${d.multiplicadorSizing ?? "n/d"}%** | Sesgo CCL **${d.sesgoCCL || "n/d"}** | CCL ${fp(d.ccl, 2)} | MEP ${fp(d.mep, 2)} | Riesgo país ${d.riesgoPais ?? "n/d"}`
    };
  }

  // --------------------------------------------------------------------------
  // M1 — Panorama macro semanal
  // --------------------------------------------------------------------------
  const M1_BOARD = [
    { sym: "SPY", label: "SPY (S&P 500)" },
    { sym: "QQQ", label: "QQQ (Nasdaq 100)" },
    { sym: "IWM", label: "IWM (Russell 2000)" },
    { sym: "RSP", label: "RSP (S&P 500 equiponderado)" },
    { sym: "SMH", label: "SMH (Semiconductores)" },
    { sym: "HYG", label: "HYG (Crédito High Yield)" },
    { sym: "BTCUSDT", label: "BTC (Binance spot)" }
  ];

  async function buildM1Board(onProgress) {
    const rows = [];
    let i = 0;
    for (const item of M1_BOARD) {
      onProgress && onProgress(`Recopilando cierres semanales… ${++i}/${M1_BOARD.length}`);
      try {
        const { route, bars } = await getBars(item.sym, "1D");
        const weekly = toWeekly(toDaily(bars, route.type));
        const { done } = weekSplit(weekly);
        const w = done[done.length - 1], p = done[done.length - 2], p4 = done[done.length - 5];
        if (!w || !p) throw new Error("sin semanas completas");
        const avgVol = done.slice(-11, -1).reduce((s, x) => s + x.volume, 0) / Math.max(1, done.slice(-11, -1).length);
        rows.push({
          ...item, ok: true, weekEnd: w.lastDate, close: w.close, chg: w.close / p.close - 1,
          chg4: p4 ? w.close / p4.close - 1 : null, relVol: avgVol > 0 ? w.volume / avgVol : null,
          high: w.high, low: w.low
        });
      } catch (err) {
        rows.push({ ...item, ok: false, error: err.message });
      }
    }
    return rows;
  }

  function m1BoardText(rows) {
    const ok = rows.filter(r => r.ok);
    if (!ok.length) return "_La terminal no pudo obtener cierres (faltan claves de Alpaca o no hay conexión). Buscalos vos en fuentes públicas._";
    const by = s => rows.find(r => r.sym === s && r.ok);
    const ratio = (a, b) => { const x = by(a), y = by(b); return x && y ? (1 + x.chg) / (1 + y.chg) - 1 : null; };
    const lines = [
      "| Activo | Cierre semana | Var. semanal | Var. 4 semanas | Máx / Mín semana | Volumen vs. prom. 10s |",
      "|---|---|---|---|---|---|"
    ];
    rows.forEach(r => {
      lines.push(r.ok
        ? `| ${r.label} | ${fp(r.close)} (${r.weekEnd}) | ${fpct(r.chg)} | ${fpct(r.chg4)} | ${fp(r.high)} / ${fp(r.low)} | ${r.relVol ? r.relVol.toFixed(2) + "x" : "n/d"} |`
        : `| ${r.label} | n/d | n/d | n/d | n/d | n/d |`);
    });
    lines.push("", "Cruces relativos calculados por la terminal (variación semanal del ratio):");
    [["IWM", "SPY"], ["RSP", "SPY"], ["BTCUSDT", "QQQ"], ["SMH", "SPY"], ["HYG", "SPY"]].forEach(([a, b]) => {
      lines.push(`* ${a.replace("USDT", "")}/${b}: ${fpct(ratio(a, b))}`);
    });
    return lines.join("\n");
  }

  function buildM1Prompt(boardText) {
    const week = getResearchWeekId();
    return `Actuá como un estratega macroeconómico y cuantitativo institucional. Generá mi *Panorama Macroeconómico Semanal* recopilando datos reales de cierre de la semana anterior y el calendario económico de la semana entrante. Usá búsqueda web para cada dato.

**Fecha de generación:** ${todayArt()} (hora Argentina). **Semana operativa:** la que empieza el lunes ${week}.

## Protocolo de uso
Este es el Módulo 1 de 3 y se ejecuta primero: define el Régimen de Mercado, el Multiplicador de Sizing y el Sesgo Cambiario (CCL/MEP) que usarán el Módulo 2 (Equity Research & Derivados) y el Módulo 3 (Ejecución Técnica & Gestión de Riesgo).

### Reglas estrictas de integridad de datos (obligatorio)
* Declarar explícitamente la **fecha de corte** de cada dato.
* **Fechas de corte esperables** al generar el informe el fin de semana o el lunes antes de la apertura (no busques datos más nuevos que estos, porque todavía no existen):
  * Precios de mercado: cierre del **viernes**.
  * Balance de la Fed (H.4.1), WALCL, TGA y ON RRP: reporte del **jueves** anterior (semana que termina el miércoles).
  * Informe COT (CFTC): publicado el **viernes** con posiciones al **martes**.
  * M2 de EE.UU.: dato **mensual**, con unas 4 semanas de retraso.
  * Balances de BCE, BoJ y PBoC: semanales o mensuales según el banco; reportar la fecha exacta de cada uno.
* **Prohibido inventar o interpolar variaciones semanales** en series mensuales o trimestrales (M2, balances de algunos bancos centrales): reportar el último dato oficial, su fecha y su variación mensual/interanual real.
* Si un dato propietario no está en fuentes públicas, indicarlo y usar el proxy público más cercano.
* Los **datos verificados por la terminal** (abajo) son reales: usalos tal cual y no los contradigas; solo completá lo que falte.

### Datos verificados por la terminal (cierres semanales)
${boardText}

---

### 1. Liquidez estructural (EE.UU. y global)
* **Liquidez Neta Fed (WALCL − TGA − ON RRP):** nivel actual en billones de USD, variación semanal neta de cada componente (último H.4.1) y estado del colchón de Reverse Repo (ON RRP).
* **Masa Monetaria M2 (EE.UU.) y Liquidez Global (G4: Fed, BCE, PBoC, BoJ):** último nivel total en USD (aclarando el tipo de cambio de conversión), crecimiento trimestral/interanual y régimen de impulso monetario (expansión vs. contracción).

### 2. Tasas reales, carry trade y posicionamiento institucional
* **Tasas EE.UU.:** US10Y y US02Y (spread 2s10s), tasa real a 10 años (DFII10) e inflación implícita (Breakeven 10Y).
* **Yen carry trade:** diferencial US10Y − JP10Y y cierre de USD/JPY (riesgo de desarme o intervención del BoJ).
* **Derivados y posicionamiento:** CBOE Total Put/Call vs. Equity Put/Call, régimen de volatilidad (VIX y estructura VIX/VIX3M: contango o backwardation) y resumen del último COT en futuros de índices (ES/NQ) y bonos si hubo cambios extremos de posicionamiento comercial/especulativo.

### 3. Tablero de activos base y cruces cross-asset
Completá el tablero con cierre semanal, variación % semanal y lectura de flujo institucional (usando los datos verificados de arriba donde estén):
* **Renta variable y capex IA:** SPX/SPY, QQQ, IWM, SMH.
* **Crédito, divisas, volatilidad y commodities:** HYG, DXY, VIX, WTI y Oro (XAU).
* **Cripto / liquidez marginal:** BTC, incluyendo flujos netos semanales de los ETF spot de EE.UU. (IBIT y total).

Calculá explícitamente estos **4 cruces de confirmación**:
1. **Liquidez Neta Fed vs. SPY y BTC:** ¿el precio acompaña la liquidez neta o hay divergencia?
2. **HYG vs. renta variable:** ¿el crédito confirma el apetito por riesgo o anticipa estrés?
3. **IWM/SPY y amplitud (RSP vs. SPY):** ¿participación amplia o distribución oculta sostenida por mega-caps?
4. **BTC/QQQ y SMH/SPY:** liderazgo de la liquidez marginal y de la infraestructura de IA.

### 4. Filtro local Argentina (CEDEARs y cobertura cambiaria)
* Cierre y variación semanal del **Dólar CCL** (vía bonos/ADRs) y del **Dólar MEP**, brecha frente al oficial y **Riesgo País (EMBI+ Argentina)**.
* **Posición del dólar oficial dentro de la banda cambiaria vigente** (piso y techo actuales y distancia % a cada extremo) como contexto del tipo de cambio.
* **Diagnóstico cambiario:** ¿el CCL está en zona de compresión (oportunidad para dolarizar o comprar CEDEARs con tipo de cambio bajo) o de sobrecompra (riesgo de caída en pesos por compresión de brecha)? Clasificalo como **Comprimido / Neutral / Extendido**.

### 5. Drivers macro y matriz de ejecución operativa
* Resumen de los datos macro de la semana pasada y su impacto en las expectativas de tasas de la Fed (CME FedWatch).
* Calendario de catalizadores de alto impacto de la semana entrante: día, hora en ART y ET, consenso y dato previo.
* **Semáforo de régimen:** RISK-ON (Ofensivo) | NEUTRAL - SELECTIVO | RISK-OFF (Defensivo).
* **Regla de ejecución para los Módulos 2 y 3:**
  * *Multiplicador de sizing permitido:* 100% (Risk-On) / 50% (Neutral) / 25% (Risk-Off).
  * *Sesgo operativo para Order Flow / CRT:* priorizar compras en Discount profundo vs. continuaciones en Premium.
  * *Niveles críticos de control* en SPX, US10Y y DXY, más el **criterio exacto de invalidación** del régimen.

${COMMON_RULES}

Esquema del bloque final:
\`\`\`json
{
  "modulo": "M1",
  "fechaInforme": "${todayArt()}",
  "semana": "${week}",
  "regimen": "RISK-ON | NEUTRAL | RISK-OFF",
  "multiplicadorSizing": 100,
  "sesgoCCL": "Comprimido | Neutral | Extendido",
  "ccl": 0, "mep": 0, "oficial": 0, "brechaCCL": 0, "riesgoPais": 0,
  "liquidezNetaFed": 0, "vix": 0, "us10y": 0, "dxy": 0,
  "nivelesControl": { "SPX": { "soporte": 0, "resistencia": 0 }, "US10Y": { "soporte": 0, "resistencia": 0 }, "DXY": { "soporte": 0, "resistencia": 0 } },
  "invalidacion": "criterio exacto en una frase",
  "resumen": ["línea 1", "línea 2", "línea 3", "línea 4", "línea 5"]
}
\`\`\``;
  }

  // --------------------------------------------------------------------------
  // M2 — Equity research y mapa de opciones
  // --------------------------------------------------------------------------
  async function buildM2Facts(ticker) {
    const { route, bars } = await getBars(ticker, "1D");
    if (route.type === "crypto") throw new Error("El Módulo 2 es para acciones/ETF (no cripto).");
    const daily = toDaily(bars, route.type);
    if (daily.length < 30) throw new Error("No hay suficientes velas diarias.");
    const last = daily[daily.length - 1];
    const y = daily.slice(-252);
    const hi = Math.max(...y.map(b => b.high)), lo = Math.min(...y.map(b => b.low));
    const yearStart = daily.find(b => b.date >= `${last.date.slice(0, 4)}-01-01`);
    return {
      price: last.close, date: last.date, hi52: hi, lo52: lo,
      fromHi: last.close / hi - 1, fromLo: last.close / lo - 1,
      ytd: yearStart ? last.close / yearStart.open - 1 : null,
      atr: atr(daily)
    };
  }

  function buildM2Prompt(ticker, facts) {
    const ctx = m1Context();
    const factsText = facts
      ? `* Último precio: **${fp(facts.price)} USD** (sesión ${facts.date}; ajustado por splits).
* Rango 52 semanas: ${fp(facts.lo52)} – ${fp(facts.hi52)} (precio a ${fpct(facts.fromHi)} del máximo y ${fpct(facts.fromLo)} del mínimo).
* Variación en el año: ${fpct(facts.ytd)}. ATR(14) diario: ${fp(facts.atr)}.`
      : "_La terminal no pudo obtener precios: buscalos vos._";
    return `Actuá como un analista de Equity Research y estratega de derivados institucional. Evaluá la empresa **${ticker}** buscando datos reales y vigentes del mercado con búsqueda web.

**Fecha de generación:** ${todayArt()} (hora Argentina).

## Protocolo de uso
Este es el Módulo 2 de 3: filtra calidad fundamental, valuación asimétrica y mapa de Gamma/Open Interest. Sus resultados (zona de confort, Put Wall, Call Wall, Gamma Flip, balances) alimentan el Módulo 3 (Ejecución Técnica).

### Contexto del Módulo 1 (macro)
${ctx.line}
${ctx.data && ctx.data.ccl ? `Usá este CCL (${fp(ctx.data.ccl, 2)}) para el precio teórico del CEDEAR, salvo que encuentres uno más reciente (indicá cuál usaste).` : "Buscá el CCL vigente para el precio teórico del CEDEAR."}

### Datos verificados por la terminal
${factsText}

### Reglas estrictas de integridad de datos (obligatorio)
* Todos los múltiplos, precios y estimaciones deben corresponder al **último cierre de mercado** y al **último reporte trimestral/anual (10-Q / 10-K)** presentado. Indicá la fecha de cada fuente.
* **Protocolo fallback para opciones/GEX:** si el Net GEX en dólares o el Gamma Flip de plataformas propietarias (SpotGamma/MenthorQ) no está disponible públicamente para este ticker, **no lo inventes**. Inferí el régimen de gamma y los muros (Put Wall y Call Wall) a partir de la concentración de Open Interest por strike en los próximos vencimientos mensuales y el IV30 / IV Rank en cadenas públicas (Barchart, Market Chameleon, Yahoo Finance), aclarando qué dato es **reportado** y cuál es **inferido**.
* **Vigencia:** los bloques A y B valen hasta el próximo balance; el bloque C (opciones) cambia a diario, así que indicá la **fecha exacta de la cadena de opciones** que usaste.

---

### Paso 0: Anclaje de datos vigentes y filtro CEDEAR (obligatorio antes de analizar)
Declará en el encabezado:
* **Precio actual ($)** y **rango de 52 semanas** (ajustado por splits).
* **Consenso promedio de Wall Street ($)**, rango de targets (mínimo/máximo) y **% de potencial** vs. el precio actual.
* **Fecha del próximo balance trimestral** (y del último publicado) y movimiento implícito descontado por opciones (±%).
* **Operativa local (Argentina):** si cotiza como **CEDEAR**, su **ratio de conversión**, volumen/liquidez local y **precio teórico en ARS** = precio USD × CCL ÷ ratio.

### Bloque A: Scorecard fundamental ponderado (0 a 10)
Calificá del 1 al 10 con métricas reales del último 10-Q/10-K y calculá el **Score Final Ponderado** (mostrá la tabla con puntaje, peso y aporte):
1. **Calidad del negocio (15%):** ROIC vs. WACC, márgenes brutos/operativos y recurrencia de ingresos.
2. **Salud financiera (15%):** caja neta o Deuda Neta/EBITDA, FCF Yield e impacto del capex.
3. **Ventaja competitiva / MOAT (15%):** cuota de mercado, pricing power, barreras de entrada e infraestructura propia.
4. **Potencial de crecimiento (20%):** crecimiento YoY de ingresos/EPS, backlog/guidance y expansión de márgenes.
5. **Perfil de riesgo (10% — 10 = bajo riesgo):** regulatorio, ciclicidad, inventarios (DIO), concentración de clientes y competencia.
6. **Sentimiento y consenso (10%):** revisiones de EPS de los últimos 90 días y reacción histórica post-balance.
7. **Valuación relativa (15%):** Trailing P/E, Forward P/E, EV/EBITDA y PEG vs. su promedio de 5 años y sus pares directos (*si es cíclica, normalizá el EPS de ciclo medio para evitar la trampa de múltiplos bajos en techo de márgenes*).

> **Filtro de aprobación:** si el Score Final Ponderado es menor a 6.5/10, descartar el activo para cartera estructural (solo apto para trades tácticos de corto plazo).

### Bloque B: Matriz de escenarios y precio de confort (horizonte estructural)
Tabla **Bear / Base / Bull** a **12 meses** y a **3–5 años** con: supuesto fundamental clave, EPS proyectado, múltiplo P/E (o EV/FCF) asignado, **precio proyectado ($)** y **% de distancia exacta vs. el precio actual**.
* **Zona de Precio de Confort Fundamental ($ y % de distancia vs. hoy):** rango donde el riesgo/retorno es asimétrico para acumular, cerca del escenario Bear y con amplio margen de seguridad hacia el Base.

### Bloque C: Flujo de opciones y mapa de gamma (horizonte táctico: 1 a 3 meses)
Analizá la cadena de opciones de los próximos vencimientos mensuales (hasta ~90 días):
* **Régimen de gamma y volatilidad (IV30 / IV Rank):** dealers en **Gamma Positiva** (absorción de volatilidad / mean reversion / pinning) o **Gamma Negativa** (expansión de volatilidad / aceleración direccional).
* **Niveles estructurales:** *Gamma Flip (Zero Gamma)*, *Put Wall* (mayor OI en puts: soporte institucional) y *Call Wall* (mayor OI en calls: techo de cobertura / imán alcista).
* **Cruce táctico y gatillos de invalidación:** cómo combinar la Zona de Confort (Bloque B) con el mapa de opciones para planificar entradas, más **3 gatillos concretos** (fundamentales o de flujo) que invalidarían la tesis.

${COMMON_RULES}

Esquema del bloque final:
\`\`\`json
{
  "modulo": "M2",
  "ticker": "${ticker}",
  "fechaDatos": "YYYY-MM-DD",
  "precio": 0,
  "targetConsenso": 0,
  "scoreFinal": 0,
  "aprobado": true,
  "zonaConfort": { "desde": 0, "hasta": 0 },
  "escenarios12m": { "bear": 0, "base": 0, "bull": 0 },
  "escenarios3a5": { "bear": 0, "base": 0, "bull": 0 },
  "putWall": 0, "callWall": 0, "gammaFlip": 0,
  "gammaFlipInferido": true,
  "regimenGamma": "Positiva | Negativa",
  "iv30": 0, "ivRank": 0,
  "fechaOpciones": "YYYY-MM-DD",
  "proximoBalance": "YYYY-MM-DD",
  "ultimoBalance": "YYYY-MM-DD",
  "movimientoImplicito": 0,
  "cedear": { "cotiza": true, "ratio": 0, "precioTeoricoArs": 0 },
  "invalidacion": ["gatillo 1", "gatillo 2", "gatillo 3"],
  "resumen": ["línea 1", "línea 2", "línea 3", "línea 4", "línea 5"]
}
\`\`\``;
  }

  function buildM2OptionsPrompt(ticker, prev) {
    const d = (prev && prev.data) || {};
    return `Actuá como un estratega de derivados institucional. Actualizá **solo el mapa de opciones** de **${ticker}** con datos de hoy, usando búsqueda web.

**Fecha de generación:** ${todayArt()} (hora Argentina). Es una actualización del Bloque C del Módulo 2; los bloques fundamentales no cambian.

### Valores anteriores (cadena del ${d.fechaOpciones || "n/d"})
* Put Wall: ${fp(d.putWall)} | Call Wall: ${fp(d.callWall)} | Gamma Flip: ${fp(d.gammaFlip)}${d.gammaFlipInferido ? " (inferido)" : ""} | Régimen: ${d.regimenGamma || "n/d"} | IV30: ${d.iv30 ?? "n/d"} | IV Rank: ${d.ivRank ?? "n/d"}
* Zona de confort fundamental vigente: ${d.zonaConfort ? `${fp(d.zonaConfort.desde)} – ${fp(d.zonaConfort.hasta)}` : "n/d"} | Próximo balance: ${d.proximoBalance || "n/d"}

### Qué hacer
* Cadena de los próximos vencimientos mensuales (hasta ~90 días): concentración de OI por strike, **Put Wall**, **Call Wall**, **Gamma Flip**, régimen de gamma (positiva/negativa), **IV30 / IV Rank** y movimiento implícito al próximo balance.
* Si no hay Net GEX ni Gamma Flip públicos (SpotGamma/MenthorQ), **no los inventes**: inferilos por concentración de OI (Barchart, Market Chameleon, Yahoo Finance) y aclaralo.
* Compará con los valores anteriores: qué muros se movieron y qué implica para el plan táctico.
* Indicá la **fecha exacta** de la cadena usada.

${COMMON_RULES}

Esquema del bloque final:
\`\`\`json
{
  "modulo": "M2C",
  "ticker": "${ticker}",
  "fechaOpciones": "YYYY-MM-DD",
  "putWall": 0, "callWall": 0, "gammaFlip": 0,
  "gammaFlipInferido": true,
  "regimenGamma": "Positiva | Negativa",
  "iv30": 0, "ivRank": 0,
  "movimientoImplicito": 0,
  "resumen": ["línea 1", "línea 2", "línea 3", "línea 4", "línea 5"]
}
\`\`\``;
  }

  // --------------------------------------------------------------------------
  // M3 — Ejecución técnica (niveles calculados por la terminal)
  // --------------------------------------------------------------------------
  const OP_TFS = { "4h": { label: "4H", sessions: 20 }, "1D": { label: "1D", sessions: 65 }, "1W": { label: "1W", sessions: 260 } };

  async function buildTechPack(ticker, opTf, m2data, onProgress) {
    onProgress && onProgress("Velas diarias…");
    const { route, bars: dRaw } = await getBars(ticker, "1D");
    const type = route.type;
    const daily = toDaily(dRaw, type);
    if (daily.length < 40) throw new Error("No hay suficientes velas diarias para el análisis.");
    onProgress && onProgress("Velas de 1 hora (perfiles y VWAP)…");
    let hourly = [];
    try { hourly = (await getBars(ticker, "1h")).bars; } catch (_) { hourly = []; }
    let opBars = null;
    if (opTf === "4h") {
      onProgress && onProgress("Velas de 4 horas…");
      try { opBars = (await getBars(ticker, "4h")).bars; } catch (_) { opBars = null; }
    }
    onProgress && onProgress("Calculando niveles…");

    const live = state.symbol && resolveSymbolRouting(state.symbol).query === route.query && state.candles.length
      ? state.candles[state.candles.length - 1].close : null;
    const price = live || daily[daily.length - 1].close;
    const dAtr = atr(daily);
    const weekly = toWeekly(daily);
    const { done: wDone, live: wLive } = weekSplit(weekly);

    // CRT semanal y diario
    const crtW = crt(wDone[wDone.length - 1], wLive || wDone[wDone.length - 1]);
    const crtWprev = wLive ? null : crt(wDone[wDone.length - 2], wDone[wDone.length - 1]);
    const crtD = crt(daily[daily.length - 2], daily[daily.length - 1]);

    // Rangos de negociación (dealing ranges)
    const ranges = [20, 65, 260].map(n => dealingRange(daily, n, price)).filter(Boolean);
    const opSessions = OP_TFS[opTf].sessions;

    // Perfil de volumen del rango operativo (1h si cubre el rango, si no diarias)
    const rangeStartT = daily[Math.max(0, daily.length - opSessions)].time;
    const hourlyCovers = hourly.length && hourly[0].time <= rangeStartT;
    const profBars = hourlyCovers ? hourly.filter(b => b.time >= rangeStartT) : daily.slice(-opSessions);
    const vpOp = volumeProfile(profBars, 80);
    const vp52 = volumeProfile(daily.slice(-252), 80);
    const npocs = hourly.length ? nakedPocs(hourly, type, price, 30) : { above: [], below: [] };

    // AVWAPs
    const vwBars = t => (hourly.length && hourly[0].time <= t ? hourly : daily);
    const last60 = daily.slice(-60);
    const swingLow = last60.reduce((a, b) => (b.low < a.low ? b : a));
    const swingHigh = last60.reduce((a, b) => (b.high > a.high ? b : a));
    const yStart = daily.find(b => b.date >= `${daily[daily.length - 1].date.slice(0, 4)}-01-01`);
    const anchors = [
      { name: `Mínimo de swing de 60 sesiones (${swingLow.date}, ${fp(swingLow.low)})`, t: swingLow.time },
      { name: `Máximo de swing de 60 sesiones (${swingHigh.date}, ${fp(swingHigh.high)})`, t: swingHigh.time },
      yStart ? { name: `YTD (${yStart.date})`, t: yStart.time } : null
    ].filter(Boolean);
    if (m2data && m2data.ultimoBalance) {
      const eb = daily.find(b => b.date >= m2data.ultimoBalance);
      if (eb) anchors.push({ name: `Último balance (sesión del ${eb.date})`, t: eb.time });
    }
    const avwaps = anchors.map(a => { const v = avwap(vwBars(a.t), a.t); return { ...a, v, dist: v ? price / v - 1 : null }; });

    // Estructuras (FVG / OB / Breakers) en la temporalidad operativa y en diario
    const structOp = opTf === "4h" && opBars && opBars.length > 50
      ? findStructures(opBars, price, atr(opBars), type, true)
      : opTf === "1W" ? findStructures(weekly, price, atr(weekly), type, false) : null;
    const structD = findStructures(daily, price, dAtr, type, false);

    // Volumen relativo y barridas recientes
    const lastD = daily[daily.length - 1];
    const avgVol20 = daily.slice(-21, -1).reduce((s, b) => s + (b.volume || 0), 0) / 20;
    const sweeps = recentSweeps(daily);

    return {
      ticker, type, opTf, price, priceSource: live ? "último precio del gráfico" : `cierre ${lastD.date}`,
      atr: dAtr, crtW, crtWprev, crtD, ranges, opSessions, vpOp, vp52,
      vpPrecision: hourlyCovers ? "velas de 1h" : "velas diarias", npocs, avwaps,
      structOp, structD, relVol: avgVol20 > 0 ? (lastD.volume || 0) / avgVol20 : null, sweeps, lastDate: lastD.date
    };
  }

  function techPackText(p) {
    const L = [];
    const pct = v => { const d = (v - p.price) / p.price * 100; return `${d >= 0 ? "+" : ""}${d.toFixed(2)}%`; };
    L.push(`* Precio de referencia: **${fp(p.price)}** (${p.priceSource}). ATR(14) diario: ${fp(p.atr)} (${(p.atr / p.price * 100).toFixed(2)}%). Volumen de la última sesión vs. promedio 20: ${p.relVol ? p.relVol.toFixed(2) + "x" : "n/d"}.`);
    L.push("", "**CRT — rango de la vela anterior**");
    const crtLine = (name, c) => c && L.push(`* ${name}: máx ${fp(c.high)} | mín ${fp(c.low)} | 50% ${fp(c.eq)} → vela actual: máx ${fp(c.curHigh)}, mín ${fp(c.curLow)}, último ${fp(c.curClose)}: ${c.notes.join("; ")}.`);
    crtLine("Semanal (semana cerrada anterior vs. semana en curso)", p.crtW);
    crtLine("Semanal (última semana cerrada vs. la previa)", p.crtWprev);
    crtLine("Diario (sesión anterior vs. actual)", p.crtD);
    if (p.sweeps.length) { L.push("", "**Barridas de liquidez recientes (swing de 20 sesiones)**"); p.sweeps.forEach(s => L.push(`* ${s}`)); }
    L.push("", "**Rangos de negociación (Premium / Discount)**");
    L.push("| Rango | Máximo (Premium) | Mínimo (Discount) | 50% Equilibrium | Posición del precio | Zona |", "|---|---|---|---|---|---|");
    p.ranges.forEach(r => L.push(`| ${r.sessions} sesiones${r.sessions === p.opSessions ? " **(operativo)**" : ""} | ${fp(r.hi)} (${r.hiDate}) | ${fp(r.lo)} (${r.loDate}) | ${fp(r.eq)} | ${(r.pos * 100).toFixed(0)}% | ${r.zone} |`));
    L.push("", `**Perfil de volumen** (VA 70%; calculado con ${p.vpPrecision})`);
    if (p.vpOp) L.push(`* Rango operativo (${p.opSessions} sesiones): POC ${fp(p.vpOp.poc)} (${pct(p.vpOp.poc)}) | VAH ${fp(p.vpOp.vah)} (${pct(p.vpOp.vah)}) | VAL ${fp(p.vpOp.val)} (${pct(p.vpOp.val)})`);
    if (p.vp52) L.push(`* 52 semanas (velas diarias): POC ${fp(p.vp52.poc)} | VAH ${fp(p.vp52.vah)} | VAL ${fp(p.vp52.val)}`);
    const np = [...p.npocs.above.map(x => `${fp(x.poc)} (${x.date}, ${pct(x.poc)})`)];
    const nb = [...p.npocs.below.map(x => `${fp(x.poc)} (${x.date}, ${pct(x.poc)})`)];
    L.push(`* Naked POCs diarios (últimas 30 sesiones) por encima: ${np.join("; ") || "ninguno"}`);
    L.push(`* Naked POCs diarios por debajo: ${nb.join("; ") || "ninguno"}`);
    L.push("", "**VWAPs anclados**");
    p.avwaps.forEach(a => L.push(`* ${a.name}: ${fp(a.v)} → precio ${a.dist === null ? "n/d" : `${a.dist >= 0 ? "por encima" : "por debajo"} (${fpct(a.dist)})`}`));
    const structText = (title, s) => {
      if (!s) return;
      L.push("", `**${title}**`);
      s.fvgs.forEach(z => L.push(`* FVG ${z.dir} sin llenar${z.partial ? " (parcialmente mitigado)" : ""}: ${fp(z.bottom)} – ${fp(z.top)} (${z.label}; ${pct((z.bottom + z.top) / 2)})`));
      s.obs.forEach(z => L.push(`* Order Block ${z.dir} con desplazamiento, ${z.status}: ${fp(z.bottom)} – ${fp(z.top)} (${z.label}; ${pct((z.bottom + z.top) / 2)})`));
      s.breakers.forEach(z => L.push(`* Breaker Block (OB ${z.dir} roto, ahora actúa al revés): ${fp(z.bottom)} – ${fp(z.top)} (${z.label}; ${pct((z.bottom + z.top) / 2)})`));
      if (!s.fvgs.length && !s.obs.length && !s.breakers.length) L.push("* Sin zonas relevantes detectadas.");
    };
    structText(`PD Arrays en ${OP_TFS[p.opTf].label} (operativa)`, p.structOp);
    structText("PD Arrays en diario", p.structD);
    return L.join("\n");
  }

  function buildM3Prompt(ticker, opTf, riskBase, pack, m2) {
    const ctx = m1Context();
    const d = (m2 && m2.data) || null;
    const optAge = d ? daysSince(d.fechaOpciones) : null;
    const bdays = d ? businessDaysUntil(d.proximoBalance) : null;
    const mult = ctx.data && ctx.data.multiplicadorSizing ? ctx.data.multiplicadorSizing : null;
    const m2line = d
      ? `Zona de Confort Fundamental **${fp(d.zonaConfort && d.zonaConfort.desde)} – ${fp(d.zonaConfort && d.zonaConfort.hasta)}** | Put Wall **${fp(d.putWall)}** | Call Wall **${fp(d.callWall)}** | Gamma Flip **${fp(d.gammaFlip)}**${d.gammaFlipInferido ? " (inferido por OI)" : ""} | Régimen gamma ${d.regimenGamma || "n/d"} | Próximo balance **${d.proximoBalance || "n/d"}**${bdays !== null && bdays >= 0 ? ` (en ${bdays} días hábiles)` : ""} | Target base 12m ${fp(d.escenarios12m && num(d.escenarios12m.base))} | Score ${d.scoreFinal ?? "n/d"}/10 (${d.aprobado === false ? "NO aprobado: solo táctico" : "aprobado"}) | CEDEAR ratio ${d.cedear && d.cedear.ratio ? d.cedear.ratio : "n/d"}
  * Datos de opciones del ${d.fechaOpciones || "n/d"}${optAge !== null && optAge > OPTIONS_STALE_DAYS ? ` (**${optAge} días de antigüedad**: tratá los muros como referencia, no como nivel exacto)` : ""}.`
      : "Módulo 2: **no disponible** para este ticker. Operá solo con la estructura técnica y aclaralo; sin zona de confort ni muros de opciones el setup debe ser más exigente.";

    return `Actuá como un trader institucional especialista en Estructura de Mercado, Volume Profile, Order Flow y Candle Range Theory (CRT). Evaluá **${ticker}** en el marco temporal operativo **${OP_TFS[opTf].label}**, integrando obligatoriamente los Módulos 1 y 2.

**Fecha de generación:** ${todayArt()} (hora Argentina).

## Protocolo de uso
Este es el Módulo 3 de 3: se corre sobre activos aprobados en el Módulo 2 cuando se acercan a la Zona de Confort Fundamental o a un muro institucional (Put Wall).

### Inputs
* **Módulo 1 (macro):** ${ctx.line.replace(/^Módulo 1 /, "")}
* **Módulo 2 (fundamental y opciones):** ${m2line}
* **Riesgo base de cartera por operación:** ${riskBase}%.

### Reglas estrictas (obligatorio)
* Los niveles técnicos de abajo los **calculó la terminal con datos reales** (velas de Alpaca/Binance). Usá **exclusivamente** estos niveles para POC/VAH/VAL, nPOC, AVWAP, rangos, FVG, Order Blocks y Breakers. **No inventes velas, niveles ni zonas** que no estén en la lista; si falta algo, decilo.
* La búsqueda web solo se usa para lo que no esté acá (noticias del día, confirmar la fecha de balance si falta).
* Si los inputs del Módulo 1 o 2 están desactualizados o no disponibles, decilo y ajustá la exigencia del setup.

### Niveles técnicos calculados por la terminal
${techPackText(pack)}

---

### 1. Contexto estructural y CRT
* **Rango HTF (semanal y diario):** máximo (Premium), mínimo (Discount) y 50% Equilibrium; ubicación actual del precio.
* **Dinámica de liquidez:** ¿viene de una toma de liquidez externa (Liquidity Sweep / Turtle Soup sobre máximos o mínimos previos) o está en expansión hacia liquidez pendiente?
* **Zonas institucionales (PD Arrays):** Order Blocks con desplazamiento, Breaker Blocks y FVG sin mitigar que confluyan con el **Put Wall** o la **Zona de Confort Fundamental**.

### 2. Perfil de volumen y anclajes dinámicos
* **Niveles de volumen del rango:** POC, VAH, VAL y nPOCs cercanos que actúen como imán o soporte.
* **VWAPs anclados:** relación del precio con el AVWAP desde el último mínimo de swing, desde el último balance y YTD.
* **Criterio de confirmación (trigger):** la confirmación exacta antes de entrar (p. ej. recuperación del VAL tras barrida de liquidez, absorción de volumen en Discount o cierre diario sobre nivel clave) para no atrapar cuchillos cayendo.

### 3. Plan de ejecución, invalidación y sizing real
Ficha operativa con estos campos obligatorios:
* **Zona de gatillo (entrada):** rango exacto en USD y su equivalente estimado en ARS por CEDEAR (precio USD × CCL ÷ ratio${ctx.data && ctx.data.ccl ? `; CCL ${fp(ctx.data.ccl, 2)}` : ""}).
* **Stop loss estructural (invalidación):** nivel técnico exacto (por debajo del mínimo del sweep, del VAL y del Put Wall) y **% de riesgo por unidad** desde la entrada.
* **Objetivos:**
  * *TP1 (gestión / reducción de riesgo):* 50% del rango HTF / nPOC / Gamma Flip.
  * *TP2 (objetivo principal):* Call Wall / VAH / máximo del rango HTF.
  * *TP3 (runner estructural):* hacia el target Base a 12 meses del Módulo 2.
* **Tamaño de posición** — usá exactamente estas fórmulas y mostrá el cálculo:
  * Riesgo efectivo (% de cartera) = riesgo base ${riskBase}% × multiplicador del Módulo 1 (${mult !== null ? `${mult}%` : "100% / 50% / 25% según régimen"}).
  * % de capital a asignar = riesgo efectivo ÷ % de distancia entrada→stop. *Ejemplo: 0,5% de riesgo efectivo con stop a 8% → 0,5 / 8 = 6,25% de la cartera.*
* **Filtro de calidad:** calculá el **R:R al TP2**. Si R:R < 1:2.5, o si el balance trimestral cae dentro de los próximos 5 días hábiles sin colchón suficiente${bdays !== null && bdays >= 0 && bdays <= 5 ? ` (**atención: faltan ${bdays} días hábiles**)` : ""}, la decisión es **NO OPERAR / ESPERAR**.

${COMMON_RULES}

Esquema del bloque final:
\`\`\`json
{
  "modulo": "M3",
  "ticker": "${ticker}",
  "temporalidad": "${OP_TFS[opTf].label}",
  "decision": "OPERAR | ESPERAR | NO OPERAR",
  "entrada": { "desde": 0, "hasta": 0 },
  "stop": 0,
  "riesgoPorUnidad": 0,
  "tp1": 0, "tp2": 0, "tp3": 0,
  "rr": 0,
  "riesgoEfectivo": 0,
  "capitalAsignado": 0,
  "trigger": "confirmación exacta en una frase",
  "resumen": ["línea 1", "línea 2", "línea 3", "línea 4", "línea 5"]
}
\`\`\``;
  }

  // --------------------------------------------------------------------------
  // Markdown → HTML (seguro: todo se escapa antes de dar formato)
  // --------------------------------------------------------------------------
  function inline(s) {
    let t = esc(s);
    t = t.replace(/\$([^$\n]{1,120})\$/g, (m, inner) => (/[\\^_{]/.test(inner)
      ? `<span class="md-math">${inner.replace(/\\text\{([^}]*)\}/g, "$1").replace(/\\(times|cdot)/g, "×").replace(/\\pm/g, "±").replace(/\\[a-zA-Z]+/g, "").replace(/[{}]/g, "")}</span>`
      : m));
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>");
    t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return t;
  }

  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;
    const isTableSep = l => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);
    const cells = l => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
    while (i < lines.length) {
      const line = lines[i];
      if (/^\s*```/.test(line)) {
        const buf = [];
        i++;
        while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++]);
        i++;
        out.push(`<pre><code>${esc(buf.join("\n"))}</code></pre>`);
        continue;
      }
      const h = line.match(/^(#{1,6})\s+(.*)$/);
      if (h) { const lv = Math.min(4, h[1].length + 1); out.push(`<h${lv}>${inline(h[2])}</h${lv}>`); i++; continue; }
      if (/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(line)) { out.push("<hr>"); i++; continue; }
      if (line.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        const head = cells(line);
        i += 2;
        const body = [];
        while (i < lines.length && lines[i].includes("|") && lines[i].trim()) body.push(cells(lines[i++]));
        out.push(`<div class="md-table"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }
      if (/^\s*>/.test(line)) {
        const buf = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) buf.push(lines[i++].replace(/^\s*>\s?/, ""));
        out.push(`<blockquote>${buf.map(inline).join("<br>")}</blockquote>`);
        continue;
      }
      if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
        const items = [];
        const ordered = /^\s*\d+[.)]\s+/.test(line);
        while (i < lines.length && /^\s*([-*+]|\d+[.)])\s+/.test(lines[i])) {
          const indent = lines[i].match(/^\s*/)[0].length;
          items.push(`<li class="${indent >= 2 ? "md-sub" : ""}">${inline(lines[i].replace(/^\s*([-*+]|\d+[.)])\s+/, ""))}</li>`);
          i++;
        }
        out.push(ordered ? `<ol>${items.join("")}</ol>` : `<ul>${items.join("")}</ul>`);
        continue;
      }
      if (!line.trim()) { i++; continue; }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|\s*```|\s*>|\s*([-*+]|\d+[.)])\s+)/.test(lines[i])
        && !(lines[i].includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1]))) buf.push(lines[i++]);
      if (!buf.length) { out.push(`<p>${inline(lines[i++])}</p>`); continue; }
      out.push(`<p>${buf.map(inline).join("<br>")}</p>`);
    }
    return out.join("\n");
  }

  // --------------------------------------------------------------------------
  // Interfaz
  // --------------------------------------------------------------------------
  const ui = {
    tab: "m1",
    m2Ticker: null,
    m3Ticker: null,
    m3Tf: null,
    m3Risk: "1.0",
    lastPrompt: { m1: "", m2: "", m3: "" },
    busy: false
  };

  function injectStyles() {
    if ($("researchStyles")) return;
    const st = document.createElement("style");
    st.id = "researchStyles";
    st.textContent = `
.research-modal-card { width: min(1240px, 96vw); max-width: 96vw; height: 90vh; max-height: 90vh; display: flex; flex-direction: column; overflow: hidden; }
.research-modal-card .modal-header { flex: 0 0 auto; }
.res-header-left { display: flex; align-items: center; gap: 10px; }
.res-header-left h3 { margin: 0; font-size: 15px; font-weight: 600; }
.res-pill { font-size: 11px; padding: 2px 8px; border-radius: 10px; background: #1c2434; border: 1px solid var(--border); color: var(--text-muted); }
.res-tabs { display: flex; gap: 2px; padding: 0 12px; border-bottom: 1px solid var(--border); flex: 0 0 auto; }
.res-tab { background: none; border: none; border-bottom: 2px solid transparent; color: var(--text-muted); padding: 10px 14px; font-size: 12.5px; cursor: pointer; display: flex; align-items: center; gap: 6px; }
.res-tab b { font-size: 10.5px; padding: 1px 5px; border-radius: 3px; background: #1c2434; color: var(--text-main); }
.res-tab:hover { color: var(--text-main); }
.res-tab.active { color: #fff; border-bottom-color: var(--accent); }
.res-tab.active b { background: var(--accent); color: #fff; }
.res-tab .res-dot { width: 7px; height: 7px; border-radius: 50%; background: #ffb74d; }
.res-body { flex: 1 1 auto; min-height: 0; display: grid; grid-template-columns: 360px 1fr; }
.res-side { border-right: 1px solid var(--border); overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 12px; font-size: 12px; }
.res-main { overflow-y: auto; padding: 18px 24px 28px; min-width: 0; }
.res-card { background: #131925; border: 1px solid var(--border); border-radius: 6px; padding: 12px; display: flex; flex-direction: column; gap: 9px; }
.res-card h4 { margin: 0; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: var(--text-muted); font-weight: 600; display: flex; align-items: center; gap: 7px; }
.res-step { width: 18px; height: 18px; border-radius: 50%; background: var(--accent); color: #fff; font-size: 10.5px; display: inline-flex; align-items: center; justify-content: center; letter-spacing: 0; }
.res-row { display: flex; gap: 8px; align-items: center; }
.res-row > * { flex: 1; min-width: 0; }
.res-field { display: flex; flex-direction: column; gap: 4px; color: var(--text-muted); font-size: 11px; }
.res-field input, .res-field select { background: #0f141e; border: 1px solid var(--border); color: #fff; padding: 6px 8px; border-radius: 4px; font-size: 12px; outline: none; }
.res-field input:focus, .res-field select:focus, .res-paste:focus { border-color: var(--accent); }
.res-paste { width: 100%; min-height: 150px; resize: vertical; background: #0f141e; border: 1px solid var(--border); color: var(--text-main); border-radius: 4px; padding: 8px; font: 11.5px/1.45 ui-monospace, Consolas, monospace; outline: none; box-sizing: border-box; }
.res-btns { display: flex; gap: 6px; flex-wrap: wrap; }
.res-btns .btn-primary, .res-btns .btn-secondary { font-size: 12px; }
.res-btns .btn-primary:disabled { opacity: .55; cursor: wait; }
.res-note { color: var(--text-muted); font-size: 11px; line-height: 1.45; }
.res-msg { font-size: 11.5px; line-height: 1.4; padding: 7px 9px; border-radius: 4px; display: none; }
.res-msg.show { display: block; }
.res-msg.ok { background: rgba(38,166,154,.12); color: #4fd1c5; border: 1px solid rgba(38,166,154,.35); }
.res-msg.warn { background: rgba(255,183,77,.1); color: #ffcc80; border: 1px solid rgba(255,183,77,.35); }
.res-msg.err { background: rgba(242,54,69,.12); color: #fc8181; border: 1px solid rgba(242,54,69,.4); }
.res-kv { display: grid; grid-template-columns: auto 1fr; gap: 5px 10px; font-size: 12px; }
.res-kv span:nth-child(odd) { color: var(--text-muted); }
.res-kv span:nth-child(even) { color: var(--text-main); text-align: right; font-variant-numeric: tabular-nums; }
.res-tag { display: inline-block; font-size: 10.5px; font-weight: 600; padding: 2px 7px; border-radius: 3px; letter-spacing: .03em; }
.res-tag.on { background: rgba(38,166,154,.16); color: #4fd1c5; }
.res-tag.neu { background: rgba(255,183,77,.14); color: #ffcc80; }
.res-tag.off { background: rgba(242,54,69,.15); color: #fc8181; }
.res-tag.mut { background: #1c2434; color: var(--text-muted); }
.res-check { display: flex; align-items: center; gap: 7px; color: var(--text-main); cursor: pointer; font-size: 12px; }
.res-tickers { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.res-ticker { background: #131925; border: 1px solid var(--border); color: var(--text-main); border-radius: 4px; padding: 4px 9px; font-size: 11.5px; cursor: pointer; display: inline-flex; gap: 6px; align-items: center; }
.res-ticker.active { border-color: var(--accent); background: rgba(41,98,255,.14); }
.res-ticker small { color: var(--text-muted); }
.res-report-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding-bottom: 12px; margin-bottom: 14px; border-bottom: 1px solid var(--border); }
.res-report-head h2 { margin: 0 0 4px; font-size: 18px; font-weight: 600; color: #fff; }
.res-report-head .res-note { font-size: 11.5px; }
.res-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-bottom: 18px; }
.res-kpi { background: #131925; border: 1px solid var(--border); border-radius: 6px; padding: 9px 11px; }
.res-kpi .k { font-size: 10.5px; text-transform: uppercase; letter-spacing: .05em; color: var(--text-muted); }
.res-kpi .v { font-size: 15px; font-weight: 600; color: #fff; margin-top: 3px; font-variant-numeric: tabular-nums; }
.res-kpi .s { font-size: 10.5px; color: var(--text-muted); margin-top: 2px; }
.res-keypoints { background: rgba(41,98,255,.06); border: 1px solid rgba(41,98,255,.28); border-radius: 6px; padding: 12px 16px 14px; margin-bottom: 22px; }
.res-kp-head { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #90a4ff; font-weight: 600; margin-bottom: 8px; }
.res-kp-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 10px 22px; }
.res-kp-block { min-width: 0; font-size: 12.5px; line-height: 1.55; color: var(--text-main); overflow-wrap: anywhere; }
.res-kp-title { font-size: 10.5px; text-transform: uppercase; letter-spacing: .05em; color: var(--text-muted); margin: 2px 0 4px; font-weight: 600; }
.res-kp-block ol, .res-kp-block ul { margin: 0; padding-left: 18px; }
.res-kp-block li { margin: 3px 0; }
.res-kp-block strong { color: #fff; }
.res-kp-table { border-collapse: collapse; width: 100%; font-size: 12px; font-variant-numeric: tabular-nums; }
.res-kp-table th, .res-kp-table td { padding: 4px 6px; border-bottom: 1px solid var(--border); text-align: right; white-space: nowrap; }
.res-kp-table th:first-child, .res-kp-table td:first-child { text-align: left; color: var(--text-muted); }
.res-kp-table th { color: var(--text-muted); font-weight: 600; font-size: 10.5px; text-transform: uppercase; }
.res-kp-table small { color: var(--text-muted); font-size: 10.5px; margin-left: 3px; }
.res-full-head { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: var(--text-muted); font-weight: 600; padding-bottom: 6px; border-bottom: 1px solid var(--border); margin-bottom: 4px; }
.res-empty { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: var(--text-muted); gap: 8px; padding: 40px; }
.res-empty .big { font-size: 34px; opacity: .6; }
.res-empty h3 { margin: 0; color: var(--text-main); font-size: 15px; font-weight: 600; }
.res-md { font-size: 13px; line-height: 1.62; color: var(--text-main); max-width: 920px; overflow-wrap: anywhere; }
.res-md h2 { font-size: 16px; color: #fff; margin: 22px 0 8px; padding-bottom: 5px; border-bottom: 1px solid var(--border); }
.res-md h3 { font-size: 14px; color: #fff; margin: 18px 0 6px; }
.res-md h4 { font-size: 13px; color: #fff; margin: 14px 0 4px; }
.res-md p { margin: 7px 0; }
.res-md ul, .res-md ol { margin: 6px 0; padding-left: 20px; }
.res-md li { margin: 3px 0; }
.res-md li.md-sub { margin-left: 18px; list-style-type: circle; }
.res-md code { background: #1c2434; padding: 1px 5px; border-radius: 3px; font-size: 12px; }
.res-md pre { background: #0f141e; border: 1px solid var(--border); border-radius: 4px; padding: 10px; overflow-x: auto; }
.res-md pre code { background: none; padding: 0; }
.res-md blockquote { margin: 10px 0; padding: 8px 12px; border-left: 3px solid var(--accent); background: #131925; color: var(--text-main); }
.res-md hr { border: none; border-top: 1px solid var(--border); margin: 16px 0; }
.res-md a { color: #64b5f6; }
.res-md strong { color: #fff; }
.res-md .md-math { font-family: ui-monospace, Consolas, monospace; font-size: 12px; color: #ffcc80; }
.res-md .md-table { overflow-x: auto; margin: 10px 0; }
.res-md table { border-collapse: collapse; width: 100%; font-size: 12px; }
.res-md th, .res-md td { border: 1px solid var(--border); padding: 6px 9px; text-align: left; vertical-align: top; }
.res-md th { background: #161d2b; color: #fff; font-weight: 600; }
.res-md tbody tr:nth-child(even) { background: rgba(255,255,255,.015); }
.res-preview { margin-top: 2px; }
.res-preview summary { cursor: pointer; color: var(--text-muted); font-size: 11px; }
.res-preview textarea { margin-top: 6px; min-height: 120px; }
@media (max-width: 860px) {
  .research-modal-card { height: 96vh; max-height: 96vh; }
  .res-body { grid-template-columns: 1fr; overflow-y: auto; }
  .res-side { border-right: none; border-bottom: 1px solid var(--border); overflow: visible; }
  .res-main { overflow: visible; padding: 14px; }
  .res-tab { padding: 9px 8px; font-size: 11.5px; }
}`;
    document.head.appendChild(st);
  }

  function regimeTag(reg) {
    const r = String(reg || "").toUpperCase();
    if (r.includes("ON")) return `<span class="res-tag on">${esc(reg)}</span>`;
    if (r.includes("OFF")) return `<span class="res-tag off">${esc(reg)}</span>`;
    if (r) return `<span class="res-tag neu">${esc(reg)}</span>`;
    return `<span class="res-tag mut">n/d</span>`;
  }

  function decisionTag(dec) {
    const r = String(dec || "").toUpperCase();
    if (r.startsWith("OPERAR")) return `<span class="res-tag on">${esc(dec)}</span>`;
    if (r.includes("NO")) return `<span class="res-tag off">${esc(dec)}</span>`;
    if (r) return `<span class="res-tag neu">${esc(dec)}</span>`;
    return `<span class="res-tag mut">n/d</span>`;
  }

  const kpi = (k, v, s = "") => `<div class="res-kpi"><div class="k">${esc(k)}</div><div class="v">${v}</div>${s ? `<div class="s">${s}</div>` : ""}</div>`;

  // Panel "Puntos clave": se arma con el bloque JSON (datos ya validados), así se
  // lee igual sin importar cómo Claude haya redactado el informe.
  function keyPoints(mod, d, entry) {
    const blocks = [];
    const list = (title, items, ordered = false) => {
      const clean = (items || []).filter(x => x !== null && x !== undefined && String(x).trim());
      if (!clean.length) return;
      const tag = ordered ? "ol" : "ul";
      blocks.push(`<div class="res-kp-block"><div class="res-kp-title">${esc(title)}</div><${tag}>${clean.map(x => `<li>${inline(String(x))}</li>`).join("")}</${tag}></div>`);
    };
    const pctVs = (v, ref) => {
      if (num(v) === null || !ref) return "";
      const p = (num(v) / ref - 1) * 100;
      return `${p >= 0 ? "+" : ""}${fNum(p, 1)}%`;
    };
    const habiles = n => `${n} ${n === 1 ? "día hábil" : "días hábiles"}`;

    list("Resumen ejecutivo", d.resumen, true);

    if (mod === "m1") {
      const nc = d.nivelesControl || {};
      const lvl = k => nc[k] ? `**${k}:** soporte ${fNum(num(nc[k].soporte))} · resistencia ${fNum(num(nc[k].resistencia))}` : null;
      list("Niveles de control", [lvl("SPX"), lvl("US10Y"), lvl("DXY")]);
      list("Invalidación del régimen", [d.invalidacion]);
    } else if (mod === "m2") {
      const ref = d.precio;
      const sc = (name, s) => s ? `<tr><td>${name}</td><td>${fNum(num(s.bear))} <small>${pctVs(s.bear, ref)}</small></td><td>${fNum(num(s.base))} <small>${pctVs(s.base, ref)}</small></td><td>${fNum(num(s.bull))} <small>${pctVs(s.bull, ref)}</small></td></tr>` : "";
      if (d.escenarios12m || d.escenarios3a5) {
        blocks.push(`<div class="res-kp-block"><div class="res-kp-title">Escenarios</div><table class="res-kp-table"><thead><tr><th></th><th>Bear</th><th>Base</th><th>Bull</th></tr></thead><tbody>${sc("12 meses", d.escenarios12m)}${sc("3–5 años", d.escenarios3a5)}</tbody></table></div>`);
      }
      const bd = businessDaysUntil(d.proximoBalance);
      const optAge = daysSince(d.fechaOpciones);
      list("Plan y contexto", [
        d.zonaConfort ? `**Zona de confort:** ${fNum(d.zonaConfort.desde)} – ${fNum(d.zonaConfort.hasta)} (${pctVs(d.zonaConfort.desde, ref)} / ${pctVs(d.zonaConfort.hasta, ref)} vs. precio)` : null,
        d.putWall !== null || d.callWall !== null ? `**Opciones:** Put Wall ${fNum(d.putWall)} · Call Wall ${fNum(d.callWall)}${d.regimenGamma ? ` · gamma ${d.regimenGamma}` : ""}${d.iv30 !== null ? ` · IV30 ${fNum(d.iv30, 1)}%` : ""}${optAge !== null ? ` (cadena de hace ${optAge} d)` : ""}` : null,
        d.proximoBalance ? `**Balance:** ${fmtDate(d.proximoBalance)}${bd !== null && bd >= 0 ? ` (en ${habiles(bd)})` : ""}${d.movimientoImplicito ? ` · ±${fNum(d.movimientoImplicito, 1)}% implícito` : ""}${bd !== null && bd >= 0 && bd <= 5 ? " — **no operar antes del balance**" : ""}` : null,
        d.cedear && d.cedear.cotiza ? `**CEDEAR:** ratio ${d.cedear.ratio}:1${num(d.cedear.precioTeoricoArs) ? ` · precio teórico ${fNum(num(d.cedear.precioTeoricoArs), 0)} ARS` : ""}` : null
      ]);
      list("Gatillos de invalidación", d.invalidacion);
    } else {
      list("Plan", [
        d.trigger ? `**Gatillo:** ${d.trigger}` : null,
        d.entrada ? `**Entrada:** ${fNum(d.entrada.desde)} – ${fNum(d.entrada.hasta)} · **Stop:** ${fNum(d.stop)}${d.riesgoPorUnidad ? ` (${fNum(d.riesgoPorUnidad)}% por unidad)` : ""}` : null,
        d.tp1 !== null || d.tp2 !== null ? `**Objetivos:** TP1 ${fNum(d.tp1)} · TP2 ${fNum(d.tp2)} · TP3 ${fNum(d.tp3)}${d.rr !== null ? ` · R:R 1:${fNum(d.rr, 1)}` : ""}` : null,
        d.riesgoEfectivo !== null ? `**Tamaño:** riesgo ${fNum(d.riesgoEfectivo)}% de la cartera → ${fNum(d.capitalAsignado)}% del capital` : null
      ]);
    }
    if (!blocks.length) return "";
    return `<div class="res-keypoints"><div class="res-kp-head">Puntos clave</div><div class="res-kp-grid">${blocks.join("")}</div></div>`;
  }

  // Quita del texto la sección "Resumen ejecutivo" (ya aparece en Puntos clave).
  function stripSummarySection(md) {
    const lines = md.split(/\r?\n/);
    const i = lines.findIndex(l => /^#{1,6}\s+.*resumen ejecutivo/i.test(l));
    if (i < 0) return md;
    const level = lines[i].match(/^#+/)[0].length;
    let j = i + 1;
    while (j < lines.length) {
      const h = lines[j].match(/^(#{1,6})\s/);
      if ((h && h[1].length <= level) || /^\s*(-{3,}|\*{3,})\s*$/.test(lines[j])) break;
      j++;
    }
    if (j < lines.length && /^\s*(-{3,}|\*{3,})\s*$/.test(lines[j])) j++;
    return [...lines.slice(0, i), ...lines.slice(j)].join("\n");
  }

  function pasteCard(mod, step) {
    return `<div class="res-card">
      <h4><span class="res-step">${step}</span> Pegar la respuesta</h4>
      <textarea id="resPaste_${mod}" class="res-paste" placeholder="Pegá acá la respuesta completa de Claude (incluido el bloque JSON del final)."></textarea>
      <div class="res-btns"><button type="button" class="btn-primary" data-res-save="${mod}">💾 Guardar informe</button></div>
      <div id="resSaveMsg_${mod}" class="res-msg"></div>
    </div>`;
  }

  function promptCard(mod, step, fieldsHtml, note, extraBtns = "") {
    return `<div class="res-card">
      <h4><span class="res-step">${step}</span> Generar el prompt</h4>
      ${fieldsHtml}
      <div class="res-btns">
        <button type="button" class="btn-primary" data-res-copy="${mod}">📋 Copiar prompt</button>
        <button type="button" class="btn-secondary" data-res-claude="1">Abrir Claude ↗</button>
        ${extraBtns}
      </div>
      <div id="resCopyMsg_${mod}" class="res-msg"></div>
      <div class="res-note">${note}</div>
      <details class="res-preview" id="resPreviewWrap_${mod}" ${ui.lastPrompt[mod] ? "" : "hidden"}>
        <summary>Ver el último prompt generado</summary>
        <textarea class="res-paste" readonly id="resPreview_${mod}">${esc(ui.lastPrompt[mod])}</textarea>
      </details>
    </div>`;
  }

  function levelsToggle() {
    const prof = getCurrentProfile();
    return `<label class="res-check"><input type="checkbox" id="resShowLevels" ${prof.researchShowLevels !== false ? "checked" : ""}> Mostrar niveles de M2/M3 en el gráfico</label>`;
  }

  // ---- M1 ----
  function renderM1() {
    const m1 = research().m1;
    const week = getResearchWeekId();
    const current = m1 && m1.week === week;
    const side = `
      <div class="res-card">
        <h4>Estado</h4>
        <div class="res-kv">
          <span>Semana operativa</span><span>lun ${fmtDate(week)}</span>
          <span>Informe guardado</span><span>${m1 ? `semana ${fmtDate(m1.week)}` : "ninguno"}</span>
          <span>Régimen</span><span>${m1 && m1.data ? regimeTag(m1.data.regimen) : "—"}</span>
          <span>Multiplicador</span><span>${m1 && m1.data && m1.data.multiplicadorSizing !== null ? `${m1.data.multiplicadorSizing}%` : "—"}</span>
          <span>Sesgo CCL</span><span>${m1 && m1.data ? esc(m1.data.sesgoCCL || "—") : "—"}</span>
        </div>
        ${current ? "" : `<div class="res-msg warn show">${m1 ? "El informe guardado es de otra semana." : "Todavía no hay informe macro."} Generalo el domingo a la noche o el lunes antes de la apertura.</div>`}
      </div>
      ${promptCard("m1", 1, "", "Incluye los cierres semanales reales de SPY, QQQ, IWM, RSP, SMH, HYG y BTC calculados por la terminal, y las fechas de corte de cada dato. Pegalo en Claude con la búsqueda web activada.")}
      ${pasteCard("m1", 2)}`;
    const main = m1 && m1.text ? reportView("m1", m1) : emptyView("🌐", "Panorama macro semanal", "Generá el prompt, pegalo en Claude y guardá la respuesta. El régimen y el multiplicador quedan disponibles para M2 y M3.");
    return { side, main };
  }

  // ---- M2 ----
  function renderM2() {
    const store = research().m2;
    const t = (ui.m2Ticker || defaultStockTicker()).toUpperCase();
    const entry = store[t];
    const d = entry && entry.data;
    const optAge = d ? daysSince(d.fechaOpciones) : null;
    const side = `
      ${promptCard("m2", 1, `<div class="res-row"><label class="res-field">Ticker<input id="resM2Ticker" value="${esc(t)}" maxlength="12" spellcheck="false"></label></div>`,
        "Incluye el precio, el rango de 52 semanas y el contexto del M1 (régimen y CCL). Los bloques A y B valen hasta el próximo balance; las opciones conviene actualizarlas cada pocos días.",
        entry ? `<button type="button" class="btn-secondary" data-res-copy="m2c" title="Prompt corto: solo el Bloque C (opciones)">↻ Solo opciones</button>` : "")}
      ${pasteCard("m2", 2)}
      <div class="res-card">
        <h4>Vigencia de ${esc(t)}</h4>
        ${entry ? `<div class="res-kv">
          <span>Informe</span><span>${relTime(entry.savedAt)}</span>
          <span>Opciones</span><span>${d && d.fechaOpciones ? `${fmtDate(d.fechaOpciones)}${optAge !== null ? ` (${optAge} d)` : ""}` : "—"}</span>
          <span>Próximo balance</span><span>${d && d.proximoBalance ? fmtDate(d.proximoBalance) : "—"}</span>
        </div>
        ${optAge !== null && optAge > OPTIONS_STALE_DAYS ? `<div class="res-msg warn show">Las opciones tienen ${optAge} días: usá «↻ Solo opciones» para actualizar los muros.</div>` : ""}
        ${d && d.ultimoBalance && entry.savedAt && dateFromIso(d.proximoBalance) && dateFromIso(d.proximoBalance).getTime() < Date.now() ? `<div class="res-msg warn show">Ya pasó el balance del ${fmtDate(d.proximoBalance)}: conviene rehacer el M2 completo.</div>` : ""}`
        : `<div class="res-note">Sin informe para ${esc(t)}.</div>`}
        ${levelsToggle()}
      </div>`;
    const tickers = tickerStrip("m2", store, t);
    const main = tickers + (entry && entry.text ? reportView("m2", entry, t) : emptyView("📑", `Equity research — ${t}`, "Scorecard fundamental, escenarios con zona de confort y mapa de opciones. La zona de confort, el Put Wall, el Call Wall y el Gamma Flip se dibujan en el gráfico."));
    return { side, main };
  }

  // ---- M3 ----
  function renderM3() {
    const store = research().m3;
    const t = (ui.m3Ticker || state.symbol || "").toUpperCase();
    const entry = store[t];
    const m2 = research().m2[t];
    const ctx = m1Context();
    const tf = ui.m3Tf || (["4h", "1D", "1W"].includes(state.timeframe) ? state.timeframe : "1D");
    const m2d = m2 && m2.data;
    const optAge = m2d ? daysSince(m2d.fechaOpciones) : null;
    const bdays = m2d ? businessDaysUntil(m2d.proximoBalance) : null;
    const side = `
      <div class="res-card">
        <h4>Inputs heredados</h4>
        <div class="res-kv">
          <span>M1 régimen</span><span>${ctx.data ? regimeTag(ctx.data.regimen) : '<span class="res-tag mut">sin M1</span>'}</span>
          <span>M1 multiplicador</span><span>${ctx.data && ctx.data.multiplicadorSizing !== null ? `${ctx.data.multiplicadorSizing}%` : "—"}</span>
          <span>M2 zona confort</span><span>${m2d && m2d.zonaConfort ? `${fp(m2d.zonaConfort.desde)} – ${fp(m2d.zonaConfort.hasta)}` : "—"}</span>
          <span>M2 Put / Call Wall</span><span>${m2d ? `${fp(m2d.putWall)} / ${fp(m2d.callWall)}` : "—"}</span>
          <span>M2 Gamma Flip</span><span>${m2d ? fp(m2d.gammaFlip) : "—"}</span>
          <span>Próximo balance</span><span>${m2d && m2d.proximoBalance ? `${fmtDate(m2d.proximoBalance)}${bdays !== null && bdays >= 0 ? ` (${bdays} d háb.)` : ""}` : "—"}</span>
        </div>
        ${ctx.stale ? `<div class="res-msg warn show">${ctx.data ? "El M1 es de otra semana." : "No hay M1 guardado."} El prompt lo indicará.</div>` : ""}
        ${!m2d ? `<div class="res-msg warn show">No hay M2 para ${esc(t)}: el plan saldrá solo con la estructura técnica.</div>` : ""}
        ${m2d && m2d.aprobado === false ? `<div class="res-msg warn show">${esc(t)} no aprobó el filtro del M2 (score ${m2d.scoreFinal}): solo trades tácticos.</div>` : ""}
        ${optAge !== null && optAge > OPTIONS_STALE_DAYS ? `<div class="res-msg warn show">Opciones del M2 con ${optAge} días.</div>` : ""}
        ${bdays !== null && bdays >= 0 && bdays <= 5 ? `<div class="res-msg err show">Balance en ${bdays} días hábiles.</div>` : ""}
      </div>
      ${promptCard("m3", 1, `
        <div class="res-row">
          <label class="res-field">Ticker<input id="resM3Ticker" value="${esc(t)}" maxlength="14" spellcheck="false"></label>
          <label class="res-field">Temporalidad<select id="resM3Tf">${Object.entries(OP_TFS).map(([k, v]) => `<option value="${k}" ${k === tf ? "selected" : ""}>${v.label}</option>`).join("")}</select></label>
          <label class="res-field">Riesgo base<select id="resM3Risk">${["0.5", "1.0"].map(r => `<option value="${r}" ${r === ui.m3Risk ? "selected" : ""}>${r.replace(".", ",")}%</option>`).join("")}</select></label>
        </div>`,
        "La terminal calcula los niveles reales (CRT semanal y diario, rangos Premium/Discount, POC/VAH/VAL, naked POCs, AVWAPs, FVG, Order Blocks y Breakers) y los manda junto con los datos de M1 y M2. Claude solo los interpreta y arma el plan.")}
      ${pasteCard("m3", 2)}
      <div class="res-card">${levelsToggle()}<div class="res-note">Entrada, stop y TP1–TP3 se dibujan en el gráfico de ${esc(t)}.</div></div>`;
    const tickers = tickerStrip("m3", store, t);
    const main = tickers + (entry && entry.text ? reportView("m3", entry, t) : emptyView("🎯", `Plan de ejecución — ${t}`, "Combina el régimen del M1 y la zona de confort y los muros del M2 con los niveles técnicos del gráfico."));
    return { side, main };
  }

  function defaultStockTicker() {
    const sym = String(state.symbol || "");
    const r = resolveSymbolRouting(sym);
    return r.type === "stock" ? r.query : "";
  }

  function tickerStrip(mod, store, active) {
    const keys = Object.keys(store).sort((a, b) => (store[b].savedAt || 0) - (store[a].savedAt || 0));
    if (!keys.length) return "";
    return `<div class="res-tickers">${keys.map(k => `<button type="button" class="res-ticker ${k === active ? "active" : ""}" data-res-ticker="${mod}" data-t="${esc(k)}">${esc(k)} <small>${relTime(store[k].savedAt).replace("hace ", "")}</small></button>`).join("")}</div>`;
  }

  function emptyView(icon, title, text) {
    return `<div class="res-empty"><div class="big">${icon}</div><h3>${esc(title)}</h3><div style="max-width:420px;line-height:1.5;">${esc(text)}</div></div>`;
  }

  function reportView(mod, entry, ticker) {
    const d = entry.data || {};
    let title = "", sub = "", kpis = "";
    if (mod === "m1") {
      title = `Panorama macro — semana del ${fmtDate(entry.week)}`;
      sub = `Guardado ${relTime(entry.savedAt)}${d.fechaInforme ? ` · datos al ${fmtDate(d.fechaInforme)}` : ""}`;
      kpis = kpi("Régimen", regimeTag(d.regimen)) + kpi("Sizing", d.multiplicadorSizing !== null ? `${d.multiplicadorSizing}%` : "—")
        + kpi("Sesgo CCL", esc(d.sesgoCCL || "—"), d.ccl ? `CCL ${fNum(d.ccl)} · MEP ${fNum(d.mep)}` : "")
        + kpi("Riesgo país", d.riesgoPais !== null ? fNum(d.riesgoPais, 0) : "—")
        + kpi("VIX", d.vix !== null ? fNum(d.vix) : "—") + kpi("US10Y", d.us10y !== null ? `${fNum(d.us10y)}%` : "—");
    } else if (mod === "m2") {
      title = `${ticker} — Equity research`;
      sub = `Guardado ${relTime(entry.savedAt)}${d.fechaDatos ? ` · datos al ${fmtDate(d.fechaDatos)}` : ""}${entry.optionsAt ? ` · opciones actualizadas ${relTime(entry.optionsAt)}` : ""}`;
      const sc = d.scoreFinal;
      kpis = kpi("Score", sc !== null ? `${fNum(sc, 1)}/10` : "—", d.aprobado === false ? '<span class="res-tag off">No aprobado</span>' : d.aprobado ? '<span class="res-tag on">Aprobado</span>' : "")
        + kpi("Precio", d.precio !== null ? fNum(d.precio) : "—", d.targetConsenso ? `Consenso ${fNum(d.targetConsenso)}` : "")
        + kpi("Zona confort", d.zonaConfort ? `${fNum(d.zonaConfort.desde)} – ${fNum(d.zonaConfort.hasta)}` : "—")
        + kpi("Put / Call Wall", `${d.putWall !== null ? fNum(d.putWall) : "—"} / ${d.callWall !== null ? fNum(d.callWall) : "—"}`, d.regimenGamma ? `Gamma ${esc(d.regimenGamma)}` : "")
        + kpi("Gamma Flip", d.gammaFlip !== null ? fNum(d.gammaFlip) : "—", d.gammaFlipInferido ? "inferido por OI" : "reportado")
        + kpi("Próx. balance", d.proximoBalance ? fmtDate(d.proximoBalance) : "—", d.movimientoImplicito ? `±${fNum(d.movimientoImplicito, 1)}% implícito` : "");
    } else {
      title = `${ticker} — Plan de ejecución ${d.temporalidad ? `(${esc(d.temporalidad)})` : ""}`;
      sub = `Guardado ${relTime(entry.savedAt)}`;
      kpis = kpi("Decisión", decisionTag(d.decision)) + kpi("Entrada", d.entrada ? `${fNum(d.entrada.desde)} – ${fNum(d.entrada.hasta)}` : "—")
        + kpi("Stop", d.stop !== null ? fNum(d.stop) : "—", d.riesgoPorUnidad ? `${fNum(d.riesgoPorUnidad)}% por unidad` : "")
        + kpi("TP1 / TP2 / TP3", `${fNum(d.tp1)} / ${fNum(d.tp2)} / ${fNum(d.tp3)}`)
        + kpi("R:R al TP2", d.rr !== null ? `1:${fNum(d.rr, 1)}` : "—")
        + kpi("Riesgo / Capital", `${d.riesgoEfectivo !== null ? fNum(d.riesgoEfectivo) + "%" : "—"} / ${d.capitalAsignado !== null ? fNum(d.capitalAsignado) + "%" : "—"}`);
    }
    const optionsHtml = mod === "m2" && entry.optionsText
      ? `<h2 style="font-size:16px;color:#fff;margin:26px 0 8px;padding-bottom:5px;border-bottom:1px solid var(--border);">Actualización de opciones (${fmtDate(d.fechaOpciones)})</h2>${renderMarkdown(stripJsonBlock(entry.optionsText))}`
      : "";
    return `<div class="res-report-head">
        <div><h2>${title}</h2><div class="res-note">${sub}</div></div>
        <div class="res-btns">
          <button type="button" class="btn-secondary" data-res-copyreport="${mod}" data-t="${esc(ticker || "")}">📋 Copiar informe</button>
          <button type="button" class="btn-secondary" data-res-delete="${mod}" data-t="${esc(ticker || "")}">🗑 Borrar</button>
        </div>
      </div>
      <div class="res-kpis">${kpis}</div>
      ${keyPoints(mod, d, entry)}
      <div class="res-full-head">Informe completo</div>
      <div class="res-md">${renderMarkdown(d.resumen && d.resumen.length ? stripSummarySection(stripJsonBlock(entry.text)) : stripJsonBlock(entry.text))}${optionsHtml ? `<div class="res-md">${optionsHtml}</div>` : ""}</div>`;
  }

  // ---- Render general ----
  function render() {
    injectStyles();
    const body = $("resModalBody");
    if (!body) return;
    const prof = getCurrentProfile();
    $("resProfileBadge").textContent = `Perfil: ${prof.name || state.profileId}`;
    const m1 = research().m1;
    document.querySelectorAll("#resTabBar .res-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.resTab === ui.tab);
      const dot = btn.querySelector(".res-dot");
      const needDot = btn.dataset.resTab === "m1" && (!m1 || m1.week !== getResearchWeekId());
      if (needDot && !dot) btn.insertAdjacentHTML("beforeend", '<span class="res-dot" title="Falta el informe de esta semana"></span>');
      if (!needDot && dot) dot.remove();
    });
    // Conserva lo que el usuario estaba pegando al re-renderizar.
    const drafts = {};
    ["m1", "m2", "m3"].forEach(m => { const ta = $(`resPaste_${m}`); if (ta) drafts[m] = ta.value; });
    const view = ui.tab === "m1" ? renderM1() : ui.tab === "m2" ? renderM2() : renderM3();
    body.innerHTML = `<aside class="res-side">${view.side}</aside><section class="res-main">${view.main}</section>`;
    Object.entries(drafts).forEach(([m, v]) => { const ta = $(`resPaste_${m}`); if (ta && v) ta.value = v; });
  }

  function msg(id, type, text) {
    const el = $(id);
    if (!el) return;
    el.className = `res-msg show ${type}`;
    el.textContent = text;
  }

  // --------------------------------------------------------------------------
  // Acciones
  // --------------------------------------------------------------------------
  async function onCopy(mod, btn) {
    if (ui.busy) return;
    ui.busy = true;
    const target = mod === "m2c" ? "m2" : mod;
    const msgId = `resCopyMsg_${target}`;
    const label = btn.textContent;
    btn.disabled = true;
    const progress = t => { btn.textContent = "⏳ " + t; };
    try {
      let prompt = "";
      if (mod === "m1") {
        const board = await buildM1Board(progress);
        prompt = buildM1Prompt(m1BoardText(board));
        const missing = board.filter(r => !r.ok).length;
        if (missing) msg(msgId, "warn", `Faltaron ${missing} de ${board.length} cierres; Claude los buscará.`);
      } else if (mod === "m2" || mod === "m2c") {
        const t = ($("resM2Ticker").value || "").trim().toUpperCase();
        if (!t) throw new Error("Escribí un ticker.");
        ui.m2Ticker = t;
        if (mod === "m2c") {
          prompt = buildM2OptionsPrompt(t, research().m2[t]);
        } else {
          let facts = null;
          progress("Precio y rango de 52 semanas…");
          try { facts = await buildM2Facts(t); } catch (err) { if (/cripto/.test(err.message)) throw err; }
          prompt = buildM2Prompt(t, facts);
        }
      } else {
        const t = ($("resM3Ticker").value || "").trim().toUpperCase();
        if (!t) throw new Error("Escribí un ticker.");
        ui.m3Ticker = t;
        ui.m3Tf = $("resM3Tf").value;
        ui.m3Risk = $("resM3Risk").value;
        const m2 = research().m2[t];
        const pack = await buildTechPack(t, ui.m3Tf, m2 && m2.data, progress);
        prompt = buildM3Prompt(t, ui.m3Tf, ui.m3Risk.replace(".", ","), pack, m2);
      }
      ui.lastPrompt[target] = prompt;
      const ok = await copyText(prompt);
      const wrap = $(`resPreviewWrap_${target}`);
      if (wrap) { wrap.hidden = false; $(`resPreview_${target}`).value = prompt; if (!ok) wrap.open = true; }
      const el = $(msgId);
      if (!el || !el.classList.contains("warn")) {
        msg(msgId, ok ? "ok" : "warn", ok
          ? `Prompt copiado (${prompt.length.toLocaleString("es-AR")} caracteres). Pegalo en Claude con la búsqueda web activada.`
          : "No se pudo copiar automáticamente: copialo desde «Ver el último prompt generado».");
      }
    } catch (err) {
      msg(msgId, "err", err.message || String(err));
    } finally {
      ui.busy = false;
      btn.disabled = false;
      btn.textContent = label;
    }
  }

  function onSave(mod) {
    const ta = $(`resPaste_${mod}`);
    const msgId = `resSaveMsg_${mod}`;
    const text = (ta.value || "").trim();
    if (text.length < 200) { msg(msgId, "err", "La respuesta parece incompleta. Pegá el texto completo de Claude."); return; }
    const { data, error } = extractJson(text);
    if (error) { msg(msgId, "err", `${error} Pedile a Claude: «Repetí solo el bloque JSON final con el esquema indicado».`); return; }
    const modulo = String(data.modulo || "").toUpperCase();
    const r = research();
    const clipped = text.slice(0, MAX_TEXT);
    const warns = [];

    if (mod === "m1") {
      if (modulo !== "M1") { msg(msgId, "err", `Esta respuesta es del módulo ${modulo || "?"}, no del M1.`); return; }
      const nd = normalize("M1", data);
      if (!nd.regimen) warns.push("sin régimen");
      if (nd.multiplicadorSizing === null) warns.push("sin multiplicador");
      r.m1 = { week: getResearchWeekId(), savedAt: Date.now(), text: clipped, data: nd };
    } else if (mod === "m2") {
      if (modulo === "M2C") {
        const nd = normalize("M2C", data);
        const t = nd.ticker || ui.m2Ticker;
        const entry = r.m2[t];
        if (!entry) { msg(msgId, "err", `No hay un M2 completo de ${t} para actualizar. Generá primero el M2 completo.`); return; }
        Object.entries(nd).forEach(([k, v]) => { if (k !== "ticker" && v !== null) entry.data[k] = v; });
        entry.optionsText = clipped;
        entry.optionsAt = Date.now();
        ui.m2Ticker = t;
      } else if (modulo === "M2") {
        const nd = normalize("M2", data);
        const inputT = (($("resM2Ticker") && $("resM2Ticker").value) || ui.m2Ticker || "").trim().toUpperCase();
        const t = nd.ticker || inputT;
        if (!t) { msg(msgId, "err", "No se pudo determinar el ticker."); return; }
        if (inputT && nd.ticker && inputT !== nd.ticker) warns.push(`el JSON dice ${nd.ticker} (se guardó así)`);
        if (!nd.zonaConfort) warns.push("sin zona de confort");
        if (nd.putWall === null || nd.callWall === null) warns.push("faltan muros de opciones");
        r.m2[t] = { savedAt: Date.now(), text: clipped, data: nd };
        pruneTickers(r.m2);
        ui.m2Ticker = t;
      } else { msg(msgId, "err", `Esta respuesta es del módulo ${modulo || "?"}, no del M2.`); return; }
    } else {
      if (modulo !== "M3") { msg(msgId, "err", `Esta respuesta es del módulo ${modulo || "?"}, no del M3.`); return; }
      const nd = normalize("M3", data);
      const inputT = (($("resM3Ticker") && $("resM3Ticker").value) || ui.m3Ticker || "").trim().toUpperCase();
      const t = nd.ticker || inputT;
      if (!t) { msg(msgId, "err", "No se pudo determinar el ticker."); return; }
      if (nd.stop === null) warns.push("sin stop");
      if (!nd.entrada) warns.push("sin zona de entrada");
      r.m3[t] = { savedAt: Date.now(), text: clipped, data: nd, tf: ui.m3Tf };
      pruneTickers(r.m3);
      ui.m3Ticker = t;
    }
    ta.value = "";
    persist();
    render();
    msg(msgId, warns.length ? "warn" : "ok", warns.length ? `Guardado, pero: ${warns.join("; ")}.` : "Informe guardado en tu perfil y sincronizado.");
  }

  function onDelete(mod, t) {
    const name = mod === "m1" ? "el informe macro" : `el informe ${mod.toUpperCase()} de ${t}`;
    if (!confirm(`¿Borrar ${name} de este perfil? No se puede deshacer.`)) return;
    const r = research();
    if (mod === "m1") r.m1 = null; else delete r[mod][t];
    persist();
    render();
  }

  function onCopyReport(mod, t) {
    const r = research();
    const entry = mod === "m1" ? r.m1 : r[mod][t];
    if (!entry) return;
    copyText(stripJsonBlock(entry.text) + (entry.optionsText ? `\n\n---\n\n${stripJsonBlock(entry.optionsText)}` : ""))
      .then(ok => setStatus(ok ? "Informe copiado al portapapeles" : "No se pudo copiar", ok ? "ok" : "error"));
  }

  let wired = false;
  function wire() {
    if (wired) return;
    wired = true;
    $("resTabBar").addEventListener("click", e => {
      const b = e.target.closest(".res-tab");
      if (!b) return;
      ui.tab = b.dataset.resTab;
      render();
    });
    const body = $("resModalBody");
    body.addEventListener("click", e => {
      const el = e.target.closest("button");
      if (!el) return;
      if (el.dataset.resCopy) onCopy(el.dataset.resCopy, el);
      else if (el.dataset.resSave) onSave(el.dataset.resSave);
      else if (el.dataset.resClaude) window.open(CLAUDE_URL, "_blank", "noopener");
      else if (el.dataset.resTicker) {
        if (el.dataset.resTicker === "m2") ui.m2Ticker = el.dataset.t; else ui.m3Ticker = el.dataset.t;
        render();
      } else if (el.dataset.resDelete) onDelete(el.dataset.resDelete, el.dataset.t);
      else if (el.dataset.resCopyreport) onCopyReport(el.dataset.resCopyreport, el.dataset.t);
    });
    body.addEventListener("change", e => {
      if (e.target.id === "resShowLevels") {
        getCurrentProfile().researchShowLevels = e.target.checked;
        scheduleCloudSave();
        syncResearchLevels();
      } else if (e.target.id === "resM2Ticker") {
        ui.m2Ticker = e.target.value.trim().toUpperCase();
        render();
      } else if (e.target.id === "resM3Ticker") {
        ui.m3Ticker = e.target.value.trim().toUpperCase();
        render();
      } else if (e.target.id === "resM3Tf") ui.m3Tf = e.target.value;
      else if (e.target.id === "resM3Risk") ui.m3Risk = e.target.value;
    });
  }

  function open() {
    wire();
    // Cada vez que se abre, M2/M3 apuntan al símbolo del gráfico.
    const stock = defaultStockTicker();
    if (stock) ui.m2Ticker = stock;
    ui.m3Ticker = String(state.symbol || "").toUpperCase();
    ui.m3Tf = null;
    render();
    $("researchModal").classList.remove("hidden");
  }

  function isOpen() {
    const m = $("researchModal");
    return Boolean(m && !m.classList.contains("hidden"));
  }

  window.Research = { open, render, isOpen, _test: { extractJson, normalize, renderMarkdown, buildTechPack, techPackText, buildM1Board, m1BoardText, buildM1Prompt, buildM2Prompt, buildM3Prompt } };
})();
