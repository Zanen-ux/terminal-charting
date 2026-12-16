// ============================================================================
// 1. PLANTILLA INICIAL DE PERFILES, TEMA VISUAL, SVP, TPO Y CATÁLOGO
// ============================================================================
const ALL_TIMEFRAMES = ["1m", "5m", "15m", "30m", "1h", "4h", "1D", "1W", "1M", "1Y"];
const TIMEFRAME_LABELS = {
  "1m": "1m", "5m": "5m", "15m": "15m", "30m": "30m",
  "1h": "1h", "4h": "4h", "1D": "D", "1W": "S", "1M": "1M", "1Y": "1Y"
};

const DEFAULT_WATCHLISTS = {
  ETFS: ["XLE", "IWM", "XLU", "URA", "XLV", "ARKK", "SPX500USD", "NAS100USD", "SMH", "EWZ", "COPX"],
  CRYPTO: ["BTCUSDT", "ETHUSDT", "HYPEUSDT"],
  Commodities: ["XAUUSD", "XAGUSD", "CL1!"],
  IA: [
    "GEV", "TSLA", "MRVL", "MU", "IREN", "CAT", "HOOD", "GOOGL", "ASML", "VST",
    "AMZN", "AAPL", "RKLB", "CIBR", "ASTS", "ANET", "NVDA", "PLTR", "TSM", "MP",
    "MSFT", "AVGO", "META", "AMD", "INTC", "LRCX", "QCOM", "SPCX", "NBIS", "CRWV",
    "PANW", "ANT"
  ],
  BLUECHIPS: [
    "VIST", "COP", "XOM", "NVO", "JPM", "MA", "UBER", "DIS", "NU", "V",
    "MELI", "UNH", "BRK.B", "NFLX", "LMT", "LLY", "PAM", "RACE", "NEM"
  ]
};

const DEFAULT_THEME = {
  bgMain: "#0b0e14",
  bgPanel: "#10141d",
  gridColor: "#222938",
  textColor: "#8a8f98",
  upBody: "#132b3d",
  upBorder: "#2e86c1",
  upWick: "#2e86c1",
  downBody: "#2a2e39",
  downBorder: "#8a8f98",
  downWick: "#8a8f98",
  lineColor: "#2962ff",
  lineWidth: 2
};

const DEFAULT_FRVP_CONFIG = {
  rows: 100,
  vaPercent: 70,
  widthPercent: 100,
  extendRight: false,
  vaColor: "#7a8294",
  vaOpacity: 0.48,
  outVaColor: "#9b2a3c",
  outVaOpacity: 0.38,
  showPoc: true,
  pocColor: "#f23645",
  pocLineStyle: "solid",
  pocLineWidth: 1.5,
  showVah: true,
  vahColor: "#d1d4dc",
  vahLineStyle: "dotted",
  vahLineWidth: 1.1,
  showVal: true,
  valColor: "#ffffff",
  valLineStyle: "dashed",
  valLineWidth: 1.1,
  showLabels: false
};

const DEFAULT_SVP_CONFIG = {
  rows: 60,
  vaPercent: 70,
  widthPercent: 45,
  maxSessions: 14,
  sessionPeriod: "D", // "D" (Diaria) | "W" (Semanal) | "M" (Mensual)
  stockSessionMode: "ETH", // "ETH" (04:00-20:00 ET) | "RTH" (09:30-16:00 ET)
  visibleTimeframes: [...ALL_TIMEFRAMES],
  vaColor: "#2962ff",
  vaOpacity: 0.42,
  outVaColor: "#4a5568",
  outVaOpacity: 0.28,
  showPoc: true,
  pocColor: "#f23645",
  pocLineStyle: "solid",
  pocLineWidth: 1.5,
  extendPoc: false,
  showVah: true,
  vahColor: "#d1d4dc",
  vahLineStyle: "dotted",
  vahLineWidth: 1,
  showVal: true,
  valColor: "#d1d4dc",
  valLineStyle: "dotted",
  valLineWidth: 1,
  showSessionDividers: true
};

const DEFAULT_TPO_CONFIG = {
  rows: 48,
  vaPercent: 70,
  widthPercent: 52,
  maxSessions: 10,
  sessionPeriod: "D", // "D" (Diaria) | "W" (Semanal) | "M" (Mensual)
  stockSessionMode: "ETH", // "ETH" | "RTH"
  visibleTimeframes: [...ALL_TIMEFRAMES],
  showLetters: true,
  vaColor: "#26a69a",
  vaOpacity: 0.42,
  outVaColor: "#4a5568",
  outVaOpacity: 0.25,
  showPoc: true,
  pocColor: "#ff9800",
  pocLineStyle: "solid",
  pocLineWidth: 1.6,
  showVah: true,
  vahColor: "#d1d4dc",
  vahLineStyle: "dotted",
  vahLineWidth: 1,
  showVal: true,
  valColor: "#d1d4dc",
  valLineStyle: "dotted",
  valLineWidth: 1,
  showIB: true,
  ibColor: "#63b3ed",
  showImbalances: true,
  showTails: true,
  singlePrintColor: "#ecc94b",
  singlePrintOpacity: 0.24,
  tailBuyColor: "#089981",
  tailSellColor: "#f23645",
  extendUnmitigated: true
};

const DEFAULT_MA_GROUP = {
  id: "ind_ma_group",
  type: "MA_GROUP",
  visible: true,
  items: [
    { id: "ma_1", type: "EMA", period: 20, color: "#ffffff", lineStyle: "solid", lineWidth: 1.5, visible: true },
    { id: "ma_2", type: "SMA", period: 30, color: "#2962ff", lineStyle: "solid", lineWidth: 1.5, visible: true }
  ]
};

const SYMBOL_CATALOG = [
  { symbol: "SBUX", name: "Starbucks Corporation", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#00704a" },
  { symbol: "NVDA", name: "NVIDIA Corporation", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#76b900" },
  { symbol: "MU", name: "Micron Technology, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#2962ff" },
  { symbol: "MRVL", name: "Marvell Technology, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#b71c1c" },
  { symbol: "GOOGL", name: "Alphabet Inc. Class A", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#ea4335" },
  { symbol: "GOOG", name: "Alphabet Inc. Class C", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#ea4335" },
  { symbol: "MSFT", name: "Microsoft Corporation", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#00a4ef" },
  { symbol: "AAPL", name: "Apple Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#555555" },
  { symbol: "AMZN", name: "Amazon.com, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#ff9900" },
  { symbol: "META", name: "Meta Platforms, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#0668E1" },
  { symbol: "TSLA", name: "Tesla, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#e82127" },
  { symbol: "AVGO", name: "Broadcom Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#cc092f" },
  { symbol: "AMD", name: "Advanced Micro Devices, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#ed1c24" },
  { symbol: "ASML", name: "ASML Holding N.V.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#0f238c" },
  { symbol: "TSM", name: "Taiwan Semiconductor Manufacturing", cat: "Acciones", tag: "STOCK", exchange: "NYSE", color: "#b71c1c" },
  { symbol: "PLTR", name: "Palantir Technologies Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#10141d" },
  { symbol: "GEV", name: "GE Vernova Inc.", cat: "Acciones", tag: "STOCK", exchange: "NYSE", color: "#005e60" },
  { symbol: "VST", name: "Vistra Corp.", cat: "Acciones", tag: "STOCK", exchange: "NYSE", color: "#1565c0" },
  { symbol: "IREN", name: "IREN Limited", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#2e7d32" },
  { symbol: "NBIS", name: "Nebius Group N.V.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#6a1b9a" },
  { symbol: "CRWV", name: "CoreWeave, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#283593" },
  { symbol: "ASTS", name: "AST SpaceMobile, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#1a237e" },
  { symbol: "RKLB", name: "Rocket Lab USA, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#212121" },
  { symbol: "MELI", name: "MercadoLibre, Inc.", cat: "Acciones", tag: "STOCK", exchange: "NASDAQ", color: "#f9a825" },
  { symbol: "VIST", name: "Vista Energy, S.A.B. de C.V.", cat: "Acciones", tag: "STOCK", exchange: "NYSE", color: "#00838f" },
  { symbol: "NU", name: "Nu Holdings Ltd.", cat: "Acciones", tag: "STOCK", exchange: "NYSE", color: "#820ad1" },
  { symbol: "LLY", name: "Eli Lilly and Company", cat: "Acciones", tag: "STOCK", exchange: "NYSE", color: "#d50000" },
  { symbol: "NVO", name: "Novo Nordisk A/S", cat: "Acciones", tag: "STOCK", exchange: "NYSE", color: "#001965" },
  { symbol: "SPY", name: "SPDR S&P 500 ETF Trust", cat: "Fondos", tag: "ETF", exchange: "ARCA", color: "#1565c0" },
  { symbol: "QQQ", name: "Invesco QQQ Trust", cat: "Fondos", tag: "ETF", exchange: "NASDAQ", color: "#0d47a1" },
  { symbol: "IWM", name: "iShares Russell 2000 ETF", cat: "Fondos", tag: "ETF", exchange: "ARCA", color: "#37474f" },
  { symbol: "SMH", name: "VanEck Semiconductor ETF", cat: "Fondos", tag: "ETF", exchange: "NASDAQ", color: "#00695c" },
  { symbol: "URA", name: "Global X Uranium ETF", cat: "Fondos", tag: "ETF", exchange: "ARCA", color: "#ef6c00" },
  { symbol: "COPX", name: "Global X Copper Miners ETF", cat: "Fondos", tag: "ETF", exchange: "ARCA", color: "#b87333" },
  { symbol: "XLE", name: "Energy Select Sector SPDR Fund", cat: "Fondos", tag: "ETF", exchange: "ARCA", color: "#2e7d32" },
  { symbol: "XLU", name: "Utilities Select Sector SPDR Fund", cat: "Fondos", tag: "ETF", exchange: "ARCA", color: "#0288d1" },
  { symbol: "XLV", name: "Health Care Select Sector SPDR Fund", cat: "Fondos", tag: "ETF", exchange: "ARCA", color: "#c2185b" },
  { symbol: "IBIT", name: "iShares Bitcoin Trust ETF", cat: "Fondos", tag: "ETF", exchange: "NASDAQ", color: "#f7931a" },
  { symbol: "USO", name: "United States Oil Fund, LP", cat: "Fondos", tag: "ETF", exchange: "ARCA", color: "#1b5e20" },
  { symbol: "SPX500USD", name: "S&P 500 Index (vía SPY)", cat: "Índices", tag: "INDEX", exchange: "CME/ARCA", color: "#c62828" },
  { symbol: "NAS100USD", name: "Nasdaq 100 Index (vía QQQ)", cat: "Índices", tag: "INDEX", exchange: "NASDAQ", color: "#1565c0" },
  { symbol: "CL1!", name: "Petróleo Crudo WTI (vía USO)", cat: "Futuros", tag: "FUTURES", exchange: "NYMEX/ARCA", color: "#2e7d32" },
  { symbol: "CL", name: "Crude Oil WTI Futures (vía USO)", cat: "Futuros", tag: "FUTURES", exchange: "NYMEX/ARCA", color: "#2e7d32" },
  { symbol: "USOIL", name: "WTI Crude Oil Spot / CFD (vía USO)", cat: "Futuros", tag: "COMMODITY", exchange: "NYMEX/ARCA", color: "#2e7d32" },
  { symbol: "XAUUSD", name: "Oro / US Dollar (vía PAXG)", cat: "Futuros", tag: "COMMODITY", exchange: "COMEX/BIN", color: "#d4af37" },
  { symbol: "XAGUSD", name: "Plata / US Dollar (vía SLV)", cat: "Futuros", tag: "COMMODITY", exchange: "COMEX/ARCA", color: "#90a4ae" },
  { symbol: "BTCUSDT", name: "Bitcoin / TetherUS", cat: "Cripto", tag: "CRYPTO", exchange: "BINANCE", color: "#f7931a" },
  { symbol: "ETHUSDT", name: "Ethereum / TetherUS", cat: "Cripto", tag: "CRYPTO", exchange: "BINANCE", color: "#627eea" },
  { symbol: "HYPEUSDT", name: "Hyperliquid / TetherUS", cat: "Cripto", tag: "CRYPTO", exchange: "BINANCE", color: "#26a69a" }
];

function createInitialCloudState() {
  const defaultIndicators = [
    {
      id: "ind_vol_default",
      type: "VOLUME",
      maType: "SMA",
      period: 20,
      maColor: "#ffffff",
      upColor: "#26a69a",
      downColor: "#787b86",
      lineStyle: "solid",
      lineWidth: 1.4,
      visible: true
    },
    JSON.parse(JSON.stringify(DEFAULT_MA_GROUP))
  ];

  return {
    perfil_1: {
      name: "Santiago",
      chartType: "candles",
      watchlists: JSON.parse(JSON.stringify(DEFAULT_WATCHLISTS)),
      drawings: {},
      indicators: JSON.parse(JSON.stringify(defaultIndicators)),
      presets: {},
      alerts: [],
      theme: JSON.parse(JSON.stringify(DEFAULT_THEME))
    },
    perfil_2: {
      name: "Matias",
      chartType: "candles",
      watchlists: JSON.parse(JSON.stringify(DEFAULT_WATCHLISTS)),
      drawings: {},
      indicators: JSON.parse(JSON.stringify(defaultIndicators)),
      presets: {},
      alerts: [],
      theme: JSON.parse(JSON.stringify(DEFAULT_THEME))
    }
  };
}

// ============================================================================
// 2. HELPERS DE COLOR HEXADECIMAL (#RRGGBB), ESTILO DE LÍNEA Y TIMEFRAMES
// ============================================================================
function normalizeHex(val, fallback = "#ffffff") {
  if (!val) return fallback;
  let clean = val.trim();
  if (!clean.startsWith("#")) clean = "#" + clean;
  if (/^#[0-9A-Fa-f]{6}$/.test(clean)) return clean.toLowerCase();
  if (/^#[0-9A-Fa-f]{3}$/.test(clean)) {
    const r = clean[1], g = clean[2], b = clean[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

function renderDualColorInput(id, initialColor) {
  const hex = normalizeHex(initialColor, "#ffffff");
  return `
    <div class="color-dual-row">
      <input type="color" id="${id}" value="${hex}" />
      <input type="text" id="${id}_hex" class="hex-input" maxlength="7" value="${hex.toUpperCase()}" placeholder="#RRGGBB" />
    </div>
  `;
}

function wireDualColorInputs(container) {
  container.querySelectorAll('input[type="color"]').forEach(picker => {
    const txt = container.querySelector(`#${picker.id}_hex`);
    if (!txt) return;
    picker.addEventListener("input", () => {
      txt.value = picker.value.toUpperCase();
    });
    txt.addEventListener("input", () => {
      const valid = normalizeHex(txt.value, "");
      if (valid) picker.value = valid;
    });
    txt.addEventListener("blur", () => {
      const valid = normalizeHex(txt.value, picker.value);
      picker.value = valid;
      txt.value = valid.toUpperCase();
    });
  });
}

function readDualColorValue(id, fallback = "#ffffff") {
  const txt = document.getElementById(`${id}_hex`);
  const picker = document.getElementById(id);
  if (txt) return normalizeHex(txt.value, picker ? picker.value : fallback);
  return picker ? picker.value : fallback;
}

function renderLineStyleSelect(id, currentStyle = "solid") {
  const st = currentStyle || "solid";
  return `
    <select id="${id}">
      <option value="solid" ${st === "solid" ? "selected" : ""}>Continua (———)</option>
      <option value="dashed" ${st === "dashed" ? "selected" : ""}>Discontinua (- - -)</option>
      <option value="dotted" ${st === "dotted" ? "selected" : ""}>Punteada (•••••)</option>
    </select>
  `;
}

function getCanvasLineDash(style) {
  if (style === "dashed") return [6, 4];
  if (style === "dotted") return [2, 3];
  return [];
}

function getLwcLineStyle(style) {
  if (style === "dotted") return LightweightCharts.LineStyle.Dotted;
  if (style === "dashed") return LightweightCharts.LineStyle.Dashed;
  return LightweightCharts.LineStyle.Solid;
}

function isVisibleInTimeframe(obj, tf = state.timeframe) {
  if (!obj || !Array.isArray(obj.visibleTimeframes)) return true;
  return obj.visibleTimeframes.includes(tf);
}

function renderTimeframeVisibilityHtml(visibleList, prefix = "tfVis") {
  const activeSet = new Set(Array.isArray(visibleList) ? visibleList : ALL_TIMEFRAMES);
  const boxes = ALL_TIMEFRAMES.map(tf => `
    <label class="checkbox-row" style="font-size:11px; gap:4px;">
      <input type="checkbox" class="${prefix}-chk" value="${tf}" ${activeSet.has(tf) ? "checked" : ""} />
      ${TIMEFRAME_LABELS[tf] || tf}
    </label>
  `).join("");

  return `
    <hr />
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <span class="menu-title">Visibilidad por Temporalidad</span>
      <button type="button" class="btn-secondary" id="${prefix}ToggleAll" style="padding:2px 7px; font-size:10px;">Todas / Ninguna</button>
    </div>
    <div class="fib-grid" style="grid-template-columns: repeat(5, 1fr); gap:6px; margin-top:4px;">
      ${boxes}
    </div>
  `;
}

function wireTimeframeVisibilityControls(container, prefix = "tfVis") {
  const btn = container.querySelector(`#${prefix}ToggleAll`);
  if (!btn) return;
  btn.addEventListener("click", () => {
    const chks = [...container.querySelectorAll(`.${prefix}-chk`)];
    const allChecked = chks.every(c => c.checked);
    chks.forEach(c => { c.checked = !allChecked; });
  });
}

function readTimeframeVisibility(container, prefix = "tfVis") {
  const chks = [...container.querySelectorAll(`.${prefix}-chk`)];
  if (!chks.length) return [...ALL_TIMEFRAMES];
  return chks.filter(c => c.checked).map(c => c.value);
}

// ============================================================================
// 3. ESTADO GLOBAL DE LA TERMINAL
// ============================================================================
const state = {
  symbol: "MU",
  timeframe: "4h",
  activeProfile: localStorage.getItem("tv_active_profile") || "perfil_1",
  activeCategory: "ETFS",
  cloudData: JSON.parse(localStorage.getItem("tv_cloud_cache") || "null") || createInitialCloudState(),
  apis: {
    alpacaKey: localStorage.getItem("tv_alpaca_key") || "",
    alpacaSecret: localStorage.getItem("tv_alpaca_secret") || "",
    gistId: localStorage.getItem("tv_gist_id") || "",
    githubToken: localStorage.getItem("tv_github_token") || ""
  },
  frvpDefault: {
    ...DEFAULT_FRVP_CONFIG,
    ...(JSON.parse(localStorage.getItem("tv_frvp_cfg") || "null") || {})
  },
  candles: [],
  sessionSubBarsCache: new Map(),
  sessionSubBarsPending: new Set(),
  frvpSubCache: new Map(),
  frvpPendingFetches: new Set(),
  symbolMetaCache: JSON.parse(localStorage.getItem("tv_symbol_meta_cache") || "{}"),
  activeTool: "cursor",
  magnetEnabled: false,
  ctrlPressed: false,
  shiftPressed: false,
  maSnapPoint: null,
  pendingPoint: null,
  mousePos: null,
  contextMenuPoint: null,
  measureBox: null,
  selectedDrawingId: null,
  draggingState: null,
  seriesMap: new Map(),
  wlMetrics: {},
  wlSortOrder: "none",
  lastSymbolPrice: {},
  ws: null,
  sipRefreshTimer: null,
  saveTimer: null,
  dirtyProfiles: new Set(JSON.parse(localStorage.getItem("tv_dirty_profiles") || "[]")),
  lastCloudPull: 0,
  cloudPullInFlight: false,
  saveInFlight: false,
  saveQueued: false,
  loadSeq: 0,
  activeLoads: 0
};

// ============================================================================
// 4. INICIALIZACIÓN DE LIGHTWEIGHT CHARTS (VELAS + LÍNEA + ESCALA LOG)
// ============================================================================
const chartContainer = document.getElementById("chartContainer");
const overlayCanvas = document.getElementById("overlayCanvas");
const ctx = overlayCanvas.getContext("2d");

const chart = LightweightCharts.createChart(chartContainer, {
  layout: {
    background: { type: "solid", color: DEFAULT_THEME.bgMain },
    textColor: DEFAULT_THEME.textColor,
    fontSize: 11
  },
  grid: {
    vertLines: { color: "rgba(34, 41, 56, 0.35)" },
    horzLines: { color: "rgba(34, 41, 56, 0.35)" }
  },
  crosshair: {
    mode: LightweightCharts.CrosshairMode.Normal,
    vertLine: { color: "#4a5568", width: 1, style: 2 },
    horzLine: { color: "#4a5568", width: 1, style: 2 }
  },
  rightPriceScale: {
    borderColor: "#222938",
    mode: LightweightCharts.PriceScaleMode.Logarithmic,
    autoScale: true,
    minimumWidth: 56,
    scaleMargins: { top: 0.08, bottom: 0.16 }
  },
  timeScale: {
    borderColor: "#222938",
    timeVisible: true,
    secondsVisible: false,
    rightOffset: 6
  }
});

const candleSeries = chart.addCandlestickSeries({
  upColor: DEFAULT_THEME.upBody,
  borderUpColor: DEFAULT_THEME.upBorder,
  wickUpColor: DEFAULT_THEME.upWick,
  downColor: DEFAULT_THEME.downBody,
  borderDownColor: DEFAULT_THEME.downBorder,
  wickDownColor: DEFAULT_THEME.downWick,
  priceLineVisible: true,
  lastValueVisible: false,
  visible: true
});

const lineSeries = chart.addLineSeries({
  color: DEFAULT_THEME.lineColor,
  lineWidth: DEFAULT_THEME.lineWidth,
  priceLineVisible: true,
  lastValueVisible: false,
  visible: false
});

function getActiveMainSeries() {
  const prof = getCurrentProfile();
  return (prof.chartType || "candles") === "line" ? lineSeries : candleSeries;
}

function applyChartType(save = false) {
  const prof = getCurrentProfile();
  const cType = prof.chartType || "candles";
  const isLine = cType === "line";

  candleSeries.applyOptions({ visible: !isLine, lastValueVisible: false });
  lineSeries.applyOptions({ visible: isLine, lastValueVisible: false });

  document.getElementById("chartTypeIcon").textContent = isLine ? "📈" : "🕯️";
  document.getElementById("chartTypeLabel").textContent = isLine ? "Línea" : "Velas";
  document.querySelectorAll("#chartTypeMenu [data-chart-type]").forEach(btn => {
    btn.classList.toggle("active-opt", btn.dataset.chartType === cType);
  });

  // Los niveles de Research van en la serie visible (velas o línea).
  if (typeof syncResearchLevels === "function" && document.readyState !== "loading") syncResearchLevels();
  if (save) scheduleCloudSave();
  requestRedraw();
}

function applyProfileTheme() {
  const prof = getCurrentProfile();
  const th = { ...DEFAULT_THEME, ...(prof.theme || {}) };
  document.documentElement.style.setProperty("--bg-main", th.bgMain);
  document.documentElement.style.setProperty("--bg-panel", th.bgPanel);
  document.documentElement.style.setProperty("--border", th.gridColor);

  chart.applyOptions({
    layout: {
      background: { type: "solid", color: th.bgMain },
      textColor: th.textColor
    },
    grid: {
      vertLines: { color: hexToRgba(th.gridColor, 0.45) },
      horzLines: { color: hexToRgba(th.gridColor, 0.45) }
    },
    rightPriceScale: {
      borderColor: th.gridColor,
      mode: LightweightCharts.PriceScaleMode.Logarithmic
    },
    timeScale: {
      borderColor: th.gridColor
    }
  });

  candleSeries.applyOptions({
    upColor: th.upBody,
    borderUpColor: th.upBorder,
    wickUpColor: th.upWick,
    downColor: th.downBody,
    borderDownColor: th.downBorder,
    wickDownColor: th.downWick,
    lastValueVisible: false
  });

  lineSeries.applyOptions({
    color: th.lineColor || DEFAULT_THEME.lineColor,
    lineWidth: th.lineWidth || DEFAULT_THEME.lineWidth,
    lastValueVisible: false
  });

  applyChartType(false);
}

// ============================================================================
// 5. SINCRONIZACIÓN CON GITHUB GIST Y MIGRACIÓN DE DIBUJOS MULTI-TIMEFRAME
// ============================================================================
function setStatus(text, type = "") {
  const el = document.getElementById("statusBadge");
  el.textContent = text;
  el.className = "status-badge " + type;
}

function migrateLegacyDrawings(prof) {
  if (!prof.drawings) prof.drawings = {};
  const legacyKeys = Object.keys(prof.drawings).filter(k =>
    /_(1m|5m|15m|30m|1h|4h|1D|1W|1M|1Y)$/.test(k)
  );
  if (!legacyKeys.length) return;

  legacyKeys.forEach(oldKey => {
    const sym = oldKey.replace(/_(1m|5m|15m|30m|1h|4h|1D|1W|1M|1Y)$/, "");
    if (!prof.drawings[sym]) prof.drawings[sym] = [];
    const seenIds = new Set(prof.drawings[sym].map(d => d.id));
    (prof.drawings[oldKey] || []).forEach(drw => {
      if (!seenIds.has(drw.id)) {
        if (!Array.isArray(drw.visibleTimeframes)) {
          drw.visibleTimeframes = [...ALL_TIMEFRAMES];
        }
        prof.drawings[sym].push(drw);
        seenIds.add(drw.id);
      }
    });
    delete prof.drawings[oldKey];
  });
}

function migrateLegacyIndicators(prof) {
  if (!prof.indicators) prof.indicators = [];
  const legacyMas = prof.indicators.filter(i => i.type === "EMA" || i.type === "SMA");
  let maGroup = prof.indicators.find(i => i.type === "MA_GROUP");

  if (legacyMas.length > 0) {
    if (!maGroup) {
      maGroup = { id: "ind_ma_group", type: "MA_GROUP", visible: true, items: [] };
      prof.indicators.push(maGroup);
    }
    legacyMas.forEach(m => {
      maGroup.items.push({
        id: m.id,
        type: m.type,
        period: m.period,
        color: m.color || "#ffffff",
        lineStyle: m.lineStyle || "solid",
        lineWidth: m.lineWidth || 1.5,
        visible: m.visible !== false
      });
    });
    prof.indicators = prof.indicators.filter(i => i.type !== "EMA" && i.type !== "SMA" && i.type !== "AVWAP");
  }
}

// ---------------------------------------------------------------------------
// SINCRONIZACIÓN POR PERFIL
// Cada perfil vive en su propio archivo del Gist (terminal_perfil_1.json /
// terminal_perfil_2.json). Un dispositivo solo sube los perfiles que modificó,
// así un perfil nunca puede pisar los datos del otro. Cada perfil lleva la
// marca _updatedAt (ms) para quedarse siempre con la versión más reciente.
// El archivo antiguo terminal_data.json se lee solo para migrar y no se borra.
// ---------------------------------------------------------------------------
const PROFILE_IDS = ["perfil_1", "perfil_2"];
const LEGACY_GIST_FILE = "terminal_data.json";
const CLOUD_PULL_MIN_INTERVAL_MS = 15000;

function profileGistFile(pid) {
  return `terminal_${pid}.json`;
}

function getProfileStamp(p) {
  return (p && Number(p._updatedAt)) || 0;
}

function hasCloudCredentials() {
  return Boolean(state.apis.gistId && state.apis.githubToken);
}

function gistHeaders(extra = {}) {
  return {
    Authorization: `Bearer ${state.apis.githubToken}`,
    Accept: "application/vnd.github+json",
    ...extra
  };
}

function persistLocalCloudCache() {
  localStorage.setItem("tv_cloud_cache", JSON.stringify(state.cloudData));
  localStorage.setItem("tv_dirty_profiles", JSON.stringify([...state.dirtyProfiles]));
}

async function readGistFileText(file) {
  if (!file) return null;
  // La API corta el contenido de archivos grandes (>1 MB): se lee el raw completo.
  if (file.truncated && file.raw_url) {
    const raw = await fetch(file.raw_url, { cache: "no-store" });
    return raw.ok ? raw.text() : null;
  }
  return file.content || null;
}

async function fetchRemoteProfiles() {
  const res = await fetch(`https://api.github.com/gists/${state.apis.gistId}`, {
    headers: gistHeaders(),
    cache: "no-store"
  });
  if (!res.ok) throw new Error(`Error leyendo Gist (${res.status})`);
  const data = await res.json();
  const files = data.files || {};
  const remote = {};
  const missingFiles = [];

  let legacy = null;
  for (const pid of PROFILE_IDS) {
    const txt = await readGistFileText(files[profileGistFile(pid)]);
    if (txt) {
      try { remote[pid] = JSON.parse(txt); continue; } catch { /* archivo dañado: se trata como ausente */ }
    }
    missingFiles.push(pid);
    if (legacy === null) {
      const legacyTxt = await readGistFileText(files[LEGACY_GIST_FILE]);
      try { legacy = legacyTxt ? JSON.parse(legacyTxt) : {}; } catch { legacy = {}; }
    }
    if (legacy[pid]) remote[pid] = legacy[pid];
  }
  return { remote, missingFiles };
}

// Devuelve la lista de perfiles cuyo contenido local cambió por datos remotos.
function mergeRemoteProfiles(remote) {
  const changed = [];
  PROFILE_IDS.forEach(pid => {
    const r = remote[pid];
    const l = state.cloudData[pid];
    if (!r) {
      if (l) state.dirtyProfiles.add(pid); // existe aquí pero no en la nube: hay que subirlo
      return;
    }
    const localWins = l && state.dirtyProfiles.has(pid) && getProfileStamp(l) >= getProfileStamp(r);
    if (localWins) return;
    if (!l || JSON.stringify(l) !== JSON.stringify(r)) {
      state.cloudData[pid] = r;
      changed.push(pid);
    }
    state.dirtyProfiles.delete(pid);
  });
  return changed;
}

function refreshProfileSelectNames() {
  const sel = document.getElementById("profileSelect");
  if (!sel) return;
  Array.from(sel.options).forEach(opt => {
    const p = state.cloudData[opt.value];
    if (p && p.name) opt.textContent = p.name;
  });
}

function applyProfileFrvpDefault() {
  const prof = getCurrentProfile();
  if (!prof.frvpDefault) {
    const legacyCfg = JSON.parse(localStorage.getItem("tv_frvp_cfg") || "null");
    if (legacyCfg) prof.frvpDefault = legacyCfg;
  }
  state.frvpDefault = { ...DEFAULT_FRVP_CONFIG, ...(prof.frvpDefault || {}) };
}

// Repinta todo lo que depende del perfil activo (sin recargar las velas).
function refreshActiveProfileUi() {
  applyProfileFrvpDefault();
  applyProfileTheme();
  updateAlertsBadge();
  refreshProfileSelectNames();
  if (state.selectedDrawingId && !getCurrentDrawings().some(d => d.id === state.selectedDrawingId)) {
    selectDrawing(null);
  }
  renderWatchlist();
  syncIndicatorSeries();
  refreshResearchUi();
  ensureGexModule();
  requestRedraw();
}

async function pullProfilesFromCloud({ force = false } = {}) {
  if (!hasCloudCredentials() || state.cloudPullInFlight) return false;
  if (!force && Date.now() - state.lastCloudPull < CLOUD_PULL_MIN_INTERVAL_MS) return false;
  // No interrumpir al usuario mientras dibuja o arrastra un objeto.
  if (state.draggingState || state.pendingPoint) return false;

  state.cloudPullInFlight = true;
  try {
    const { remote, missingFiles } = await fetchRemoteProfiles();
    state.lastCloudPull = Date.now();
    const changed = mergeRemoteProfiles(remote);
    // Migración: perfiles que aún no tienen su propio archivo en el Gist.
    missingFiles.forEach(pid => { if (state.cloudData[pid]) state.dirtyProfiles.add(pid); });
    persistLocalCloudCache();
    if (changed.includes(state.activeProfile)) refreshActiveProfileUi();
    else refreshProfileSelectNames();
    if (state.dirtyProfiles.size) {
      clearTimeout(state.saveTimer);
      state.saveTimer = setTimeout(saveToGist, 1500);
    }
    return true;
  } finally {
    state.cloudPullInFlight = false;
  }
}

async function loadFromGist() {
  if (!hasCloudCredentials()) {
    setStatus("Modo Local (Configura APIs)", "warn");
    refreshActiveProfileUi();
    return;
  }
  try {
    setStatus("Sincronizando nube...");
    await pullProfilesFromCloud({ force: true });
    setStatus(`Nube OK (${getCurrentProfile().name})`, "ok");
  } catch (err) {
    console.error(err);
    setStatus("Error Gist (usando caché local)", "warn");
  }
  refreshActiveProfileUi();
}

function scheduleCloudSave() {
  const pid = state.activeProfile;
  if (state.cloudData[pid]) state.cloudData[pid]._updatedAt = Date.now();
  state.dirtyProfiles.add(pid);
  persistLocalCloudCache();
  clearTimeout(state.saveTimer);
  state.saveTimer = setTimeout(saveToGist, 1500);
}

async function saveToGist({ all = false, keepalive = false } = {}) {
  if (!hasCloudCredentials()) return;
  if (state.saveInFlight) { state.saveQueued = true; return; }
  clearTimeout(state.saveTimer);

  const pids = (all ? PROFILE_IDS : [...state.dirtyProfiles]).filter(pid => state.cloudData[pid]);
  if (!pids.length) {
    setStatus(`Todo guardado (${getCurrentProfile().name})`, "ok");
    return;
  }

  const files = {};
  const sentStamps = {};
  pids.forEach(pid => {
    files[profileGistFile(pid)] = { content: JSON.stringify(state.cloudData[pid]) };
    sentStamps[pid] = getProfileStamp(state.cloudData[pid]);
  });
  const body = JSON.stringify({ files });

  state.saveInFlight = true;
  try {
    setStatus("Guardando...");
    const res = await fetch(`https://api.github.com/gists/${state.apis.gistId}`, {
      method: "PATCH",
      headers: gistHeaders({ "Content-Type": "application/json" }),
      body,
      // keepalive permite terminar el guardado al cerrar/ocultar la pestaña (límite 64 KB).
      keepalive: keepalive && body.length < 60000
    });
    if (!res.ok) throw new Error(`Error guardando Gist (${res.status})`);
    // Solo se limpian los perfiles que no se volvieron a editar mientras se subían.
    pids.forEach(pid => {
      if (getProfileStamp(state.cloudData[pid]) === sentStamps[pid]) state.dirtyProfiles.delete(pid);
    });
    persistLocalCloudCache();
    setStatus(`Guardado (${getCurrentProfile().name})`, "ok");
  } catch (err) {
    console.error(err);
    setStatus("Error al guardar en Gist (se reintentará)", "warn");
    state.saveTimer = setTimeout(saveToGist, 20000);
  } finally {
    state.saveInFlight = false;
    if (state.saveQueued) {
      state.saveQueued = false;
      saveToGist();
    }
  }
}

function getCurrentProfile() {
  if (!state.cloudData[state.activeProfile]) {
    state.cloudData[state.activeProfile] = createInitialCloudState()[state.activeProfile]
      || createInitialCloudState().perfil_1;
  }
  const p = state.cloudData[state.activeProfile];
  if (!p.chartType) p.chartType = "candles";
  if (!p.drawings) p.drawings = {};
  if (!p.indicators) p.indicators = [];
  if (!p.presets) p.presets = {};
  if (!p.alerts) p.alerts = [];
  if (!p.theme) p.theme = JSON.parse(JSON.stringify(DEFAULT_THEME));
  migrateLegacyDrawings(p);
  migrateLegacyIndicators(p);
  return p;
}

function getOrCreateMaGroup() {
  const prof = getCurrentProfile();
  let group = prof.indicators.find(i => i.type === "MA_GROUP");
  if (!group) {
    group = { id: "ind_ma_group", type: "MA_GROUP", visible: true, items: [] };
    prof.indicators.push(group);
  }
  return group;
}

function getDrawingKey() {
  return state.symbol;
}

function getCurrentDrawings() {
  const prof = getCurrentProfile();
  const key = getDrawingKey();
  if (!prof.drawings[key]) prof.drawings[key] = [];
  return prof.drawings[key];
}

// ============================================================================
// 6. ALINEACIÓN HORARIO AMPLIADO (ETH) TRADINGVIEW Y SESIONES D / W / M
// ============================================================================
const nyDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false
});

// El desfase de Nueva York respecto a UTC solo cambia en horas exactas (cambio de
// horario de verano), así que se calcula una vez por hora UTC y se reutiliza.
// Intl.formatToParts es lento; con esta caché la conversión es casi instantánea.
const nyOffsetCache = new Map();

function getNyOffsetSec(epochSec) {
  const hourKey = Math.floor(epochSec / 3600);
  let offsetSec = nyOffsetCache.get(hourKey);
  if (offsetSec === undefined) {
    const refSec = hourKey * 3600;
    const parts = nyDateFormatter.formatToParts(new Date(refSec * 1000));
    const map = {};
    for (const p of parts) {
      if (p.type !== "literal") map[p.type] = parseInt(p.value, 10);
    }
    const hour = map.hour === 24 ? 0 : map.hour;
    const nyPseudoUtcSec = Math.floor(Date.UTC(map.year, map.month - 1, map.day, hour, map.minute, map.second) / 1000);
    offsetSec = nyPseudoUtcSec - refSec;
    if (nyOffsetCache.size > 200000) nyOffsetCache.clear();
    nyOffsetCache.set(hourKey, offsetSec);
  }
  return offsetSec;
}

function getNyLocalParts(epochSec) {
  const offsetSec = getNyOffsetSec(epochSec);
  const d = new Date((Math.floor(epochSec) + offsetSec) * 1000);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
    offsetSec
  };
}

function nyWallClockToEpochSec(year, month, day, hour, minute, refEpochSec) {
  const guessPseudo = Math.floor(Date.UTC(year, month - 1, day, hour, minute, 0) / 1000);
  const refParts = getNyLocalParts(refEpochSec);
  let epoch = guessPseudo - refParts.offsetSec;
  const checkParts = getNyLocalParts(epoch);
  if (checkParts.offsetSec !== refParts.offsetSec) {
    epoch = guessPseudo - checkParts.offsetSec;
  }
  return epoch;
}

function getTradingViewEthStockBucket(epochSec, tf) {
  const ny = getNyLocalParts(epochSec);
  const minsOfDay = ny.hour * 60 + ny.minute;

  if (tf === "4h") {
    let startMin, endMin;
    if (minsOfDay < 8 * 60) {
      startMin = 4 * 60;
      endMin = 8 * 60;
    } else if (minsOfDay < 12 * 60) {
      startMin = 8 * 60;
      endMin = 12 * 60;
    } else if (minsOfDay < 16 * 60) {
      startMin = 12 * 60;
      endMin = 16 * 60;
    } else {
      startMin = 16 * 60;
      endMin = 20 * 60;
    }
    const start = nyWallClockToEpochSec(ny.year, ny.month, ny.day, Math.floor(startMin / 60), startMin % 60, epochSec);
    const end = nyWallClockToEpochSec(ny.year, ny.month, ny.day, Math.floor(endMin / 60), endMin % 60, epochSec);
    return { start, end };
  }

  if (tf === "1h") {
    const startHour = ny.hour;
    const endHour = startHour + 1;
    const start = nyWallClockToEpochSec(ny.year, ny.month, ny.day, startHour, 0, epochSec);
    const end = nyWallClockToEpochSec(ny.year, ny.month, ny.day, endHour, 0, epochSec);
    return { start, end };
  }

  if (tf === "30m") {
    const slot = Math.floor(minsOfDay / 30);
    const startMin = slot * 30;
    const endMin = startMin + 30;
    const start = nyWallClockToEpochSec(ny.year, ny.month, ny.day, Math.floor(startMin / 60), startMin % 60, epochSec);
    const end = nyWallClockToEpochSec(ny.year, ny.month, ny.day, Math.floor(endMin / 60), endMin % 60, epochSec);
    return { start, end };
  }

  const tfSec = getTimeframeSeconds(tf);
  const start = Math.floor(epochSec / tfSec) * tfSec;
  return { start, end: start + tfSec };
}

function aggregateStockSessionBars(bars1h, tf) {
  const buckets = new Map();
  for (const b of bars1h) {
    const { start } = getTradingViewEthStockBucket(b.time, tf);
    if (!buckets.has(start)) {
      buckets.set(start, {
        time: start,
        open: b.open,
        high: b.high,
        low: b.low,
        close: b.close,
        volume: b.volume || 0
      });
    } else {
      const acc = buckets.get(start);
      if (b.high > acc.high) acc.high = b.high;
      if (b.low < acc.low) acc.low = b.low;
      acc.close = b.close;
      acc.volume += (b.volume || 0);
    }
  }
  return Array.from(buckets.values()).sort((a, b) => a.time - b.time);
}

function getPeriodSessionInfo(epochSec, routeType, stockSessionMode = "ETH", sessionPeriod = "D") {
  const isIntradayChart = !["1D", "1W", "1M", "1Y"].includes(state.timeframe);

  if (routeType === "crypto") {
    const dayStartSec = Math.floor(epochSec / 86400) * 86400;
    const d = new Date(dayStartSec * 1000);
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth();
    const day = d.getUTCDate();

    if (sessionPeriod === "M") {
      const mStart = Math.floor(Date.UTC(y, m, 1) / 1000);
      const mEnd = Math.floor(Date.UTC(y, m + 1, 1) / 1000);
      return {
        key: `${y}-${String(m + 1).padStart(2, "0")}`,
        sessionStartSec: mStart,
        sessionEndSec: mEnd,
        inSession: true
      };
    }
    if (sessionPeriod === "W") {
      const dow = d.getUTCDay();
      const diffToMon = dow === 0 ? -6 : (1 - dow);
      const wStart = Math.floor(Date.UTC(y, m, day + diffToMon) / 1000);
      const wEnd = wStart + 7 * 86400;
      const wd = new Date(wStart * 1000);
      return {
        key: `W_${wd.getUTCFullYear()}-${String(wd.getUTCMonth() + 1).padStart(2, "0")}-${String(wd.getUTCDate()).padStart(2, "0")}`,
        sessionStartSec: wStart,
        sessionEndSec: wEnd,
        inSession: true
      };
    }

    return {
      key: `${y}-${String(m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      sessionStartSec: dayStartSec,
      sessionEndSec: dayStartSec + 86400,
      inSession: true
    };
  } else {
    const ny = getNyLocalParts(epochSec);
    const mins = ny.hour * 60 + ny.minute;
    const inSession = !isIntradayChart || stockSessionMode !== "RTH"
      ? true
      : (mins >= (9 * 60 + 30) && mins < (16 * 60));

    if (sessionPeriod === "M") {
      const mStart = nyWallClockToEpochSec(ny.year, ny.month, 1, 0, 0, epochSec);
      const nextY = ny.month === 12 ? ny.year + 1 : ny.year;
      const nextM = ny.month === 12 ? 1 : ny.month + 1;
      const mEnd = nyWallClockToEpochSec(nextY, nextM, 1, 0, 0, epochSec);
      return {
        key: `${ny.year}-${String(ny.month).padStart(2, "0")}`,
        sessionStartSec: mStart,
        sessionEndSec: mEnd,
        inSession
      };
    }

    if (sessionPeriod === "W") {
      const pseudoDate = new Date(Date.UTC(ny.year, ny.month - 1, ny.day));
      const dow = pseudoDate.getUTCDay();
      const diffToMon = dow === 0 ? -6 : (1 - dow);
      const monDate = new Date(Date.UTC(ny.year, ny.month - 1, ny.day + diffToMon));
      const sunNextDate = new Date(Date.UTC(ny.year, ny.month - 1, ny.day + diffToMon + 7));
      const wStart = nyWallClockToEpochSec(monDate.getUTCFullYear(), monDate.getUTCMonth() + 1, monDate.getUTCDate(), 0, 0, epochSec);
      const wEnd = nyWallClockToEpochSec(sunNextDate.getUTCFullYear(), sunNextDate.getUTCMonth() + 1, sunNextDate.getUTCDate(), 0, 0, epochSec);
      return {
        key: `W_${monDate.getUTCFullYear()}-${String(monDate.getUTCMonth() + 1).padStart(2, "0")}-${String(monDate.getUTCDate()).padStart(2, "0")}`,
        sessionStartSec: wStart,
        sessionEndSec: wEnd,
        inSession
      };
    }

    const key = `${ny.year}-${String(ny.month).padStart(2, "0")}-${String(ny.day).padStart(2, "0")}`;
    if (stockSessionMode === "RTH") {
      const rthStart = nyWallClockToEpochSec(ny.year, ny.month, ny.day, 9, 30, epochSec);
      const rthEnd = nyWallClockToEpochSec(ny.year, ny.month, ny.day, 16, 0, epochSec);
      return { key, sessionStartSec: rthStart, sessionEndSec: rthEnd, inSession };
    }
    const ethStart = nyWallClockToEpochSec(ny.year, ny.month, ny.day, 4, 0, epochSec);
    const ethEnd = nyWallClockToEpochSec(ny.year, ny.month, ny.day, 20, 0, epochSec);
    return { key, sessionStartSec: ethStart, sessionEndSec: ethEnd, inSession: true };
  }
}

// ============================================================================
// 7. MOTOR DE DATOS HÍBRIDO + SOPORTE DE PETRÓLEO (CL / CL1! / USOIL)
// ============================================================================
function resolveSymbolRouting(rawSym) {
  const s = rawSym.toUpperCase().trim();
  if (s.endsWith("USDT")) return { type: "crypto", query: s, label: "BINANCE 24/7" };
  const aliases = {
    SPX500USD: { type: "stock", query: "SPY", label: "SPY · SIP+IEX (ETH)" },
    NAS100USD: { type: "stock", query: "QQQ", label: "QQQ · SIP+IEX (ETH)" },
    XAUUSD: { type: "crypto", query: "PAXGUSDT", label: "ORO · 24/7" },
    XAGUSD: { type: "stock", query: "SLV", label: "SLV · SIP+IEX (ETH)" },
    CL: { type: "stock", query: "USO", label: "WTI OIL (USO) · SIP+IEX" },
    "CL1!": { type: "stock", query: "USO", label: "WTI OIL (USO) · SIP+IEX" },
    USOIL: { type: "stock", query: "USO", label: "WTI OIL (USO) · SIP+IEX" },
    WTI: { type: "stock", query: "USO", label: "WTI OIL (USO) · SIP+IEX" }
  };
  if (aliases[s]) return aliases[s];
  return { type: "stock", query: s, label: "SIP + IEX (ETH)" };
}

function mapTimeframeAlpaca(tf) {
  const map = {
    "1m": "1Min", "5m": "5Min", "15m": "15Min", "30m": "30Min",
    "1h": "1Hour", "4h": "1Hour", "1D": "1Day", "1W": "1Week",
    "1M": "1Month", "1Y": "1Month"
  };
  return map[tf] || "1Hour";
}

function mapTimeframeBinance(tf) {
  const map = {
    "1m": "1m", "5m": "5m", "15m": "15m", "30m": "30m",
    "1h": "1h", "4h": "4h", "1D": "1d", "1W": "1w",
    "1M": "1M", "1Y": "1M"
  };
  return map[tf] || "4h";
}

function getTimeframeSeconds(tf) {
  const map = {
    "1m": 60, "5m": 300, "15m": 900, "30m": 1800,
    "1h": 3600, "4h": 14400, "1D": 86400, "1W": 604800,
    "1M": 2592000, "1Y": 31536000
  };
  return map[tf] || 14400;
}

function aggregateYearlyBars(monthlyBars) {
  const byYear = new Map();
  monthlyBars.forEach(b => {
    const year = new Date(b.time * 1000).getUTCFullYear();
    if (!byYear.has(year)) {
      byYear.set(year, {
        time: Math.floor(Date.UTC(year, 0, 1) / 1000),
        open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume
      });
    } else {
      const acc = byYear.get(year);
      if (b.high > acc.high) acc.high = b.high;
      if (b.low < acc.low) acc.low = b.low;
      acc.close = b.close;
      acc.volume += b.volume;
    }
  });
  return Array.from(byYear.values()).sort((a, b) => a.time - b.time);
}

// ---------------------------------------------------------------------------
// CACHÉ DE VELAS (memoria + IndexedDB del navegador)
// Datos de mercado compartidos por ambos perfiles (no son datos de usuario).
//  - "raw|..."  : velas de origen que usan los descargadores para pedir solo lo nuevo.
//  - "view|..." : velas finales que se pintan al instante al abrir un símbolo.
// ---------------------------------------------------------------------------
const FULL_REFRESH_MS = 6 * 60 * 60 * 1000; // historial completo como mucho cada 6 h (splits, correcciones)

const CACHE_DB_NAME = "tv_terminal_cache";
const CACHE_DB_STORES = ["bars", "intrabar"];
let cacheDbPromise = null;

function openCacheDb() {
  if (!("indexedDB" in window)) return Promise.resolve(null);
  if (!cacheDbPromise) {
    cacheDbPromise = new Promise(resolve => {
      try {
        const req = indexedDB.open(CACHE_DB_NAME, 2);
        req.onupgradeneeded = () => {
          const db = req.result;
          CACHE_DB_STORES.forEach(name => {
            if (!db.objectStoreNames.contains(name)) {
              db.createObjectStore(name, { keyPath: "key" }).createIndex("savedAt", "savedAt");
            }
          });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
        req.onblocked = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }
  return cacheDbPromise;
}

function createCacheStore(STORE, { MAX_DB_ENTRIES = 400, MAX_MEM_ENTRIES = 120 } = {}) {
  const mem = new Map();
  let writes = 0;
  const openDb = openCacheDb;

  function remember(key, entry) {
    mem.delete(key);
    mem.set(key, entry);
    if (mem.size > MAX_MEM_ENTRIES) mem.delete(mem.keys().next().value);
  }

  function peek(key) {
    const entry = mem.get(key);
    if (entry) remember(key, entry);
    return entry || null;
  }

  async function get(key) {
    const hit = peek(key);
    if (hit) return hit;
    const db = await openDb();
    if (!db) return null;
    return new Promise(resolve => {
      try {
        const req = db.transaction(STORE, "readonly").objectStore(STORE).get(key);
        req.onsuccess = () => {
          const entry = req.result || null;
          if (entry) remember(key, entry);
          resolve(entry);
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  function prune(db) {
    try {
      const os = db.transaction(STORE, "readwrite").objectStore(STORE);
      const countReq = os.count();
      countReq.onsuccess = () => {
        let excess = countReq.result - MAX_DB_ENTRIES;
        if (excess <= 0) return;
        os.index("savedAt").openCursor().onsuccess = ev => {
          const cur = ev.target.result;
          if (!cur || excess <= 0) return;
          cur.delete();
          excess--;
          cur.continue();
        };
      };
    } catch { /* sin espacio o base cerrada: se ignora */ }
  }

  async function put(key, bars, extra = {}) {
    const entry = { key, bars, savedAt: Date.now(), ...extra };
    remember(key, entry);
    const db = await openDb();
    if (!db) return entry;
    try {
      db.transaction(STORE, "readwrite").objectStore(STORE).put(entry);
    } catch { /* cuota llena: la caché en memoria sigue funcionando */ }
    if (++writes % 25 === 0) prune(db);
    return entry;
  }

  return { get, peek, put };
}

const BarStore = createCacheStore("bars", { MAX_DB_ENTRIES: 400, MAX_MEM_ENTRIES: 120 });

function mergeBarsByTime(baseBars, newBars) {
  const map = new Map();
  baseBars.forEach(b => map.set(b.time, b));
  newBars.forEach(b => map.set(b.time, b));
  return Array.from(map.values()).sort((a, b) => a.time - b.time);
}

function parseBinanceKline(k) {
  return {
    time: Math.floor(k[0] / 1000),
    open: parseFloat(k[1]), high: parseFloat(k[2]),
    low: parseFloat(k[3]), close: parseFloat(k[4]), volume: parseFloat(k[5]),
    takerBuyVol: parseFloat(k[9]) // volumen comprador agresor (lo usa el CVD)
  };
}

async function fetchBinanceKlinesPage(symbol, interval, extraParams) {
  const qs = `symbol=${symbol}&interval=${interval}&limit=1000${extraParams}`;
  let res = await fetch(`https://api.binance.com/api/v3/klines?${qs}`);
  if (!res.ok) res = await fetch(`https://fapi.binance.com/fapi/v1/klines?${qs}`);
  if (!res.ok) return null;
  return res.json();
}

async function fetchCryptoBars(symbol, tf) {
  const interval = mapTimeframeBinance(tf);
  const pages = tf === "1Y" ? 1 : (["1m", "5m", "15m", "30m", "1h", "4h"].includes(tf) ? 3 : 2);
  const rawKey = `raw|crypto|${symbol}|${tf}`;
  const ivMs = getTimeframeSeconds(tf) * 1000;
  const fixedInterval = !["1M", "1Y"].includes(tf);

  // 1) Incremental: si hay caché reciente, solo se piden las velas nuevas.
  const cached = tf !== "1Y" ? await BarStore.get(rawKey) : null;
  if (cached && cached.bars.length && Date.now() - (cached.fullAt || 0) < FULL_REFRESH_MS) {
    const lastT = cached.bars[cached.bars.length - 1].time;
    const raw = await fetchBinanceKlinesPage(symbol, interval, `&startTime=${lastT * 1000}`);
    if (raw && raw.length < 1000) {
      let bars = mergeBarsByTime(cached.bars, raw.map(parseBinanceKline));
      if (bars.length > pages * 1000) bars = bars.slice(-pages * 1000);
      BarStore.put(rawKey, bars, { fullAt: cached.fullAt });
      return bars.slice();
    }
  }

  // 2) Descarga completa: con intervalo fijo las páginas se piden en paralelo.
  let allRaw = [];
  if (fixedInterval) {
    const now = Date.now();
    const results = await Promise.all(
      Array.from({ length: pages }, (_, p) =>
        fetchBinanceKlinesPage(symbol, interval, `&endTime=${now - p * 1000 * ivMs}`).catch(() => null)
      )
    );
    results.forEach(raw => { if (raw && raw.length) allRaw = allRaw.concat(raw); });
  } else {
    let endTime = Date.now();
    for (let p = 0; p < pages; p++) {
      const raw = await fetchBinanceKlinesPage(symbol, interval, `&endTime=${endTime}`);
      if (!raw || !raw.length) break;
      allRaw = raw.concat(allRaw);
      endTime = raw[0][0] - 1;
      if (raw.length < 1000) break;
    }
  }

  const bars = mergeBarsByTime([], allRaw.map(parseBinanceKline));
  if (!bars.length) return [];
  if (tf === "1Y") return aggregateYearlyBars(bars);
  BarStore.put(rawKey, bars, { fullAt: Date.now() });
  return bars.slice();
}

// Límite de Alpaca (plan gratuito: ~200 peticiones/min). Si responde 429, todas las
// descargas de Alpaca esperan a que pase la pausa en lugar de seguir fallando.
const alpacaRate = { backoffUntil: 0 };

function noteAlpacaRateLimit(res) {
  const retryAfter = parseInt(res.headers.get("Retry-After") || "", 10);
  const waitMs = Number.isFinite(retryAfter) ? retryAfter * 1000 : 20000;
  alpacaRate.backoffUntil = Math.max(alpacaRate.backoffUntil, Date.now() + waitMs);
}

async function waitForAlpacaSlot() {
  const waitMs = alpacaRate.backoffUntil - Date.now();
  if (waitMs > 0) await new Promise(r => setTimeout(r, Math.min(waitMs, 30000)));
}

// Fila única para TODOS los pedidos HTTP a Alpaca (gráfico, SVP/TPO, precarga,
// watchlist, GEX...). Reparte el cupo del plan gratuito (~200/min) con prioridades:
//   0 = símbolo abierto en el gráfico · 1 = opciones (GEX) y búsqueda · 2 = segundo plano.
// La prioridad se evalúa al despachar: si cambias de símbolo, lo pendiente del
// anterior pasa atrás de la fila.
const ALPACA_MAX_CONCURRENT = 4;
// 150 y no 200: deja margen si la misma clave está abierta en otra pestaña o dispositivo.
const ALPACA_MAX_PER_MIN = 150;
const ALPACA_MAX_RETRIES = 4;
const ALPACA_BG_MAX_PER_MIN = 110;   // tope para prioridad 2 (precarga); el resto queda libre
const alpacaQueue = { items: [], active: 0, stamps: [], timer: null, seq: 0 };

function alpacaPriorityFor(url) {
  try {
    const q = resolveSymbolRouting(state.symbol || "").query;
    if (q && url.includes(`/stocks/${encodeURIComponent(q)}/`)) return 0;
  } catch (_) {}
  if (url.includes("/options/") || url.includes("/v2/assets/")) return 1;
  return 2;
}

function alpacaFetch(url, opts = {}, priority = null) {
  return new Promise((resolve, reject) => {
    alpacaQueue.items.push({ url, opts, priority, seq: alpacaQueue.seq++, resolve, reject });
    pumpAlpacaQueue();
  });
}

function scheduleAlpacaPump(ms) {
  if (alpacaQueue.timer) return;
  alpacaQueue.timer = setTimeout(() => {
    alpacaQueue.timer = null;
    pumpAlpacaQueue();
  }, Math.max(50, ms));
}

function pumpAlpacaQueue() {
  while (alpacaQueue.items.length && alpacaQueue.active < ALPACA_MAX_CONCURRENT) {
    const now = Date.now();
    if (alpacaRate.backoffUntil > now) return scheduleAlpacaPump(alpacaRate.backoffUntil - now);
    while (alpacaQueue.stamps.length && now - alpacaQueue.stamps[0] >= 60000) alpacaQueue.stamps.shift();
    if (alpacaQueue.stamps.length >= ALPACA_MAX_PER_MIN) {
      return scheduleAlpacaPump(60000 - (now - alpacaQueue.stamps[0]) + 50);
    }
    let best = 0, bestPri = Infinity;
    alpacaQueue.items.forEach((it, i) => {
      const p = it.priority !== null ? it.priority : alpacaPriorityFor(it.url);
      if (p < bestPri || (p === bestPri && it.seq < alpacaQueue.items[best].seq)) { best = i; bestPri = p; }
    });
    // El segundo plano no puede gastar todo el cupo del minuto: queda reservado
    // para el gráfico, la watchlist y los perfiles, que así nunca esperan a la precarga.
    if (bestPri >= 2 && alpacaQueue.stamps.length >= ALPACA_BG_MAX_PER_MIN) {
      const oldestBgWindow = alpacaQueue.stamps[alpacaQueue.stamps.length - ALPACA_BG_MAX_PER_MIN];
      return scheduleAlpacaPump(60000 - (now - oldestBgWindow) + 50);
    }
    const it = alpacaQueue.items.splice(best, 1)[0];
    alpacaQueue.stamps.push(now);
    alpacaQueue.active++;
    fetch(it.url, it.opts)
      .then(res => {
        // 429 (límite) o error 5xx: el pedido vuelve a la fila y se reintenta
        // después de la pausa, en vez de perder ese tramo de datos.
        const retriable = res.status === 429 || res.status >= 500;
        if (res.status === 429) noteAlpacaRateLimit(res);
        if (retriable && (it.tries || 0) < ALPACA_MAX_RETRIES) {
          it.tries = (it.tries || 0) + 1;
          if (res.status >= 500) alpacaRate.backoffUntil = Math.max(alpacaRate.backoffUntil, Date.now() + 1500 * it.tries);
          alpacaQueue.items.push(it);
          return;
        }
        it.resolve(res);
      }, err => {
        // Corte de red: un reintento antes de dar el pedido por fallido.
        if ((it.tries || 0) < 1) {
          it.tries = (it.tries || 0) + 1;
          setTimeout(() => { alpacaQueue.items.push(it); pumpAlpacaQueue(); }, 1500);
          return;
        }
        it.reject(err);
      })
      .finally(() => {
        alpacaQueue.active--;
        pumpAlpacaQueue();
      });
  }
}

// partial=true indica que una página intermedia falló: los datos están incompletos.
async function fetchAlpacaFeedPaginated(symbol, alpacaTf, startIso, endIso, feed, headers, maxPages = 6, priority = null) {
  const collected = [];
  let pageToken = null;
  for (let page = 0; page < maxPages; page++) {
    let url = `https://data.alpaca.markets/v2/stocks/${encodeURIComponent(symbol)}/bars?timeframe=${alpacaTf}&start=${startIso}&end=${endIso}&limit=10000&sort=desc&feed=${feed}&adjustment=split`;
    if (pageToken) url += `&page_token=${encodeURIComponent(pageToken)}`;

    const res = await alpacaFetch(url, { headers }, priority);
    if (!res.ok) {
      if (page === 0) return { ok: false, status: res.status, bars: [] };
      return { ok: true, partial: true, status: res.status, bars: collected };
    }
    const json = await res.json();
    (json.bars || []).forEach(b => {
      collected.push({
        time: Math.floor(new Date(b.t).getTime() / 1000),
        open: b.o, high: b.h, low: b.l, close: b.c, volume: b.v
      });
    });
    pageToken = json.next_page_token;
    if (!pageToken) break;
  }
  return { ok: true, bars: collected };
}

async function fetchAlpacaHybridBars(symbol, tf) {
  const { alpacaKey, alpacaSecret } = state.apis;
  if (!alpacaKey || !alpacaSecret) {
    throw new Error("Faltan API Keys de Alpaca. Configúralas en 🔑 APIs.");
  }
  const headers = { "APCA-API-KEY-ID": alpacaKey, "APCA-API-SECRET-KEY": alpacaSecret };
  const alpacaTf = mapTimeframeAlpaca(tf);
  const now = new Date();
  const cutoff16m = new Date(now.getTime() - 16 * 60 * 1000);

  const daysBackMap = {
    "1m": 30,
    "5m": 90,
    "15m": 240,
    "30m": 450,
    "1h": 900,
    "4h": 1600,
    "1D": 2500,
    "1W": 5400,
    "1M": 9000,
    "1Y": 12000
  };
  const pagesByTf = {
    "1m": 4,
    "5m": 4,
    "15m": 4,
    "30m": 4,
    "1h": 8,
    "4h": 12
  };
  const maxPages = pagesByTf[tf] || 2;
  const startDate = new Date(now.getTime() - (daysBackMap[tf] || 730) * 86400 * 1000);
  const oldestAllowedSec = Math.floor(startDate.getTime() / 1000);
  const rawKey = `raw|stock|${symbol}|${tf}`;

  // El último precio (snapshot) se pide a la vez que las velas, no al final.
  const snapPromise = alpacaFetch(`https://data.alpaca.markets/v2/stocks/${encodeURIComponent(symbol)}/snapshot?feed=iex`, { headers })
    .then(r => (r.ok ? r.json() : null))
    .catch(() => null);

  // Une IEX (hasta ahora) con SIP (hasta hace 16 min): SIP reemplaza a IEX donde existe.
  const mergeFeeds = (baseBars, iexBars, sipBars) => {
    const map = new Map();
    baseBars.forEach(b => map.set(b.time, b));
    iexBars.forEach(b => map.set(b.time, b));
    sipBars.forEach(b => { if (b.time >= oldestAllowedSec) map.set(b.time, b); });
    return Array.from(map.values())
      .filter(b => b.time >= oldestAllowedSec)
      .sort((a, b) => a.time - b.time);
  };

  let rawBars = null;

  // 1) Incremental: con caché reciente se piden solo los 2 últimos días
  //    (así las velas que eran solo IEX se reemplazan por SIP completo).
  const cached = await BarStore.get(rawKey);
  if (cached && cached.bars.length && Date.now() - (cached.fullAt || 0) < FULL_REFRESH_MS) {
    const incStart = new Date((cached.bars[cached.bars.length - 1].time - 2 * 86400) * 1000);
    const [iexInc, sipInc] = await Promise.all([
      fetchAlpacaFeedPaginated(symbol, alpacaTf, incStart.toISOString(), now.toISOString(), "iex", headers, 3),
      fetchAlpacaFeedPaginated(symbol, alpacaTf, incStart.toISOString(), cutoff16m.toISOString(), "sip", headers, 3)
    ]);
    if (!iexInc.ok || iexInc.partial || !sipInc.ok || sipInc.partial) {
      // Sin datos completos no se toca la caché; el gráfico sigue mostrando la guardada.
      throw new Error(`Alpaca error (${iexInc.status || sipInc.status || "parcial"})`);
    }
    rawBars = mergeFeeds(cached.bars, iexInc.bars, sipInc.bars);
    BarStore.put(rawKey, rawBars, { fullAt: cached.fullAt });
  }

  // 2) Descarga completa: el rango se parte en tramos que se piden en paralelo.
  if (!rawBars) {
    const spanDays = (now.getTime() - startDate.getTime()) / 86400000;
    const chunks = spanDays > 60 ? 3 : 1;
    const fetchFeedChunked = async (endDate, feed) => {
      const startMs = startDate.getTime();
      const step = (endDate.getTime() - startMs) / chunks;
      const parts = await Promise.all(Array.from({ length: chunks }, (_, i) => {
        const s = new Date(startMs + step * i);
        const e = new Date(i === chunks - 1 ? endDate.getTime() : startMs + step * (i + 1));
        return fetchAlpacaFeedPaginated(symbol, alpacaTf, s.toISOString(), e.toISOString(), feed, headers, maxPages);
      }));
      return {
        ok: parts.some(p => p.ok),
        complete: parts.every(p => p.ok && !p.partial),
        status: (parts.find(p => !p.ok || p.partial) || {}).status,
        bars: parts.flatMap(p => p.bars)
      };
    };
    const [iexResult, sipResult] = await Promise.all([
      fetchFeedChunked(now, "iex"),
      fetchFeedChunked(cutoff16m, "sip")
    ]);

    if (!iexResult.ok && !sipResult.ok) {
      throw new Error(`Alpaca error (${iexResult.status || sipResult.status})`);
    }
    rawBars = mergeFeeds([], iexResult.bars, sipResult.bars);
    // Solo un historial completo se guarda; si faltó algún tramo se muestra lo que
    // llegó y la próxima carga vuelve a pedirlo entero.
    if (iexResult.complete && sipResult.complete) BarStore.put(rawKey, rawBars, { fullAt: Date.now() });
  }

  let sorted = rawBars.slice();

  if (tf === "1h" || tf === "4h") {
    sorted = aggregateStockSessionBars(sorted, tf);
  } else if (tf === "1Y") {
    sorted = aggregateYearlyBars(sorted);
  }

  try {
    const snap = await snapPromise;
    if (snap && sorted.length) {
      const lt = snap?.latestTrade;
      if (lt && lt.p && lt.t) {
        const tradeSec = Math.floor(new Date(lt.t).getTime() / 1000);
        const bucketStart = ["30m", "1h", "4h"].includes(tf)
          ? getTradingViewEthStockBucket(tradeSec, tf).start
          : Math.floor(tradeSec / getTimeframeSeconds(tf)) * getTimeframeSeconds(tf);
        // Copia de la última vela: no se modifica la vela guardada en caché.
        const lastBar = { ...sorted[sorted.length - 1] };
        sorted[sorted.length - 1] = lastBar;

        if (bucketStart === lastBar.time) {
          lastBar.close = lt.p;
          if (lt.p > lastBar.high) lastBar.high = lt.p;
          if (lt.p < lastBar.low) lastBar.low = lt.p;
        } else if (bucketStart > lastBar.time && !["1D", "1W", "1M", "1Y"].includes(tf)) {
          sorted.push({
            time: bucketStart,
            open: lastBar.close,
            high: Math.max(lastBar.close, lt.p),
            low: Math.min(lastBar.close, lt.p),
            close: lt.p,
            volume: lt.s || 1
          });
        }
      }
    }
  } catch {}

  return sorted;
}

function connectLiveStream(route) {
  if (state.ws) { state.ws.close(); state.ws = null; }
  clearInterval(state.sipRefreshTimer);
  if (state.timeframe === "1Y") return;

  if (route.type === "crypto") {
    const interval = mapTimeframeBinance(state.timeframe);
    const stream = `${route.query.toLowerCase()}@kline_${interval}`;
    const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${stream}`);
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (!msg.k) return;
      const k = msg.k;
      upsertLiveBar({
        time: Math.floor(k.t / 1000),
        open: parseFloat(k.o), high: parseFloat(k.h),
        low: parseFloat(k.l), close: parseFloat(k.c), volume: parseFloat(k.v)
      });
    };
    state.ws = ws;
  } else if (route.type === "stock" && state.apis.alpacaKey) {
    const ws = new WebSocket("wss://stream.data.alpaca.markets/v2/iex");
    ws.onopen = () => {
      ws.send(JSON.stringify({ action: "auth", key: state.apis.alpacaKey, secret: state.apis.alpacaSecret }));
    };
    ws.onmessage = (ev) => {
      const msgs = JSON.parse(ev.data);
      msgs.forEach(m => {
        if (m.T === "success" && m.msg === "authenticated") {
          ws.send(JSON.stringify({ action: "subscribe", bars: [route.query], trades: [route.query] }));
        }
        if (m.T === "b" && m.S === route.query && state.candles.length) {
          const barSec = Math.floor(new Date(m.t).getTime() / 1000);
          const bucketStart = ["30m", "1h", "4h"].includes(state.timeframe)
            ? getTradingViewEthStockBucket(barSec, state.timeframe).start
            : Math.floor(barSec / getTimeframeSeconds(state.timeframe)) * getTimeframeSeconds(state.timeframe);
          const last = state.candles[state.candles.length - 1];

          if (bucketStart === last.time) {
            upsertLiveBar({
              time: last.time,
              open: last.open,
              high: Math.max(last.high, m.h),
              low: Math.min(last.low, m.l),
              close: m.c,
              volume: (last.volume || 0) + (m.v || 0)
            });
          } else if (bucketStart > last.time && !["1D", "1W", "1M", "1Y"].includes(state.timeframe)) {
            upsertLiveBar({
              time: bucketStart,
              open: m.o,
              high: m.h,
              low: m.l,
              close: m.c,
              volume: m.v || 0
            });
          }
        }
        if (m.T === "t" && m.S === route.query && state.candles.length) {
          const tradeSec = Math.floor(new Date(m.t).getTime() / 1000);
          const bucketStart = ["30m", "1h", "4h"].includes(state.timeframe)
            ? getTradingViewEthStockBucket(tradeSec, state.timeframe).start
            : Math.floor(tradeSec / getTimeframeSeconds(state.timeframe)) * getTimeframeSeconds(state.timeframe);
          const last = state.candles[state.candles.length - 1];
          if (bucketStart === last.time) {
            upsertLiveBar({
              time: last.time,
              open: last.open,
              high: Math.max(last.high, m.p),
              low: Math.min(last.low, m.p),
              close: m.p,
              volume: (last.volume || 0) + (m.s || 0)
            });
          } else if (bucketStart > last.time && !["1D", "1W", "1M", "1Y"].includes(state.timeframe)) {
            upsertLiveBar({
              time: bucketStart,
              open: last.close,
              high: Math.max(last.close, m.p),
              low: Math.min(last.close, m.p),
              close: m.p,
              volume: m.s || 1
            });
          }
        }
      });
    };
    state.ws = ws;
    state.sipRefreshTimer = setInterval(() => loadChartData(false), 15 * 60 * 1000);
  }
}

function upsertLiveBar(bar) {
  if (!state.candles.length) return;
  const last = state.candles[state.candles.length - 1];
  if (bar.time === last.time) state.candles[state.candles.length - 1] = bar;
  else if (bar.time > last.time) state.candles.push(bar);
  candleSeries.update(bar);
  lineSeries.update({ time: bar.time, value: bar.close });
  evaluatePriceAlerts(state.symbol, bar.close);
  scheduleLiveIndicatorRecompute();
  requestRedraw();
}

// Con mucho flujo llegan decenas de operaciones por segundo: la vela se mueve al
// instante, pero las medias y el volumen se recalculan como mucho 4 veces por segundo.
let liveIndicatorTimer = null;
function scheduleLiveIndicatorRecompute() {
  if (liveIndicatorTimer) return;
  liveIndicatorTimer = setTimeout(() => {
    liveIndicatorTimer = null;
    recomputeAllIndicators();
    requestRedraw();
  }, 250);
}

function getViewCacheKey(route, tf) {
  return `view|${route.type}|${route.query}|${tf}`;
}

function fetchFinalBars(route, tf) {
  return route.type === "crypto"
    ? fetchCryptoBars(route.query, tf)
    : fetchAlpacaHybridBars(route.query, tf).then(bars => cleanBadTicks(bars, route.query, tf));
}

// ----------------------------------------------------------------------------
// Filtro de ticks erróneos (Alpaca a veces trae una operación fuera de mercado que
// deja una mecha imposible, p. ej. un máximo de 1.255 cuando el real fue 1.089).
// Solo recorta MECHAS aisladas: la parte de la mecha que supera a la vez
//   · 3 veces el rango típico de las velas vecinas, y
//   · el extremo de las 3 velas anteriores y las 3 siguientes por 3 rangos típicos.
// El cuerpo (apertura/cierre) nunca se toca, así que gaps y velas de balance reales
// quedan intactos. Devuelve una copia; los datos originales siguen en caché.
// ----------------------------------------------------------------------------
const BAD_TICK_K = 3;

function cleanBadTicks(bars, symbol = "", tf = "") {
  if (!Array.isArray(bars) || bars.length < 8) return bars;
  const n = bars.length;
  const ranges = bars.map(b => Math.max(0, b.high - b.low));
  const median = arr => {
    const s = arr.filter(v => v > 0).sort((a, b) => a - b);
    return s.length ? s[Math.floor(s.length / 2)] : 0;
  };
  let out = null, fixed = 0;
  for (let i = 0; i < n; i++) {
    const b = bars[i];
    const bodyTop = Math.max(b.open, b.close), bodyBot = Math.min(b.open, b.close);
    const lo = Math.max(0, i - 10), hi = Math.min(n - 1, i + 10);
    const nbRanges = [];
    for (let j = lo; j <= hi; j++) if (j !== i) nbRanges.push(ranges[j]);
    const typ = median(nbRanges);
    if (!(typ > 0)) continue;
    // Atajo: si la vela no es anormalmente larga, no hay nada que revisar.
    if (ranges[i] < BAD_TICK_K * typ) continue;

    let nbHigh = -Infinity, nbLow = Infinity, wicksUp = [], wicksDn = [];
    for (let j = Math.max(0, i - 3); j <= Math.min(n - 1, i + 3); j++) {
      if (j === i) continue;
      const c = bars[j];
      nbHigh = Math.max(nbHigh, c.high);
      nbLow = Math.min(nbLow, c.low);
      wicksUp.push(c.high - Math.max(c.open, c.close));
      wicksDn.push(Math.min(c.open, c.close) - c.low);
    }
    let newHigh = b.high, newLow = b.low;
    if (b.high - bodyTop > BAD_TICK_K * typ && b.high - nbHigh > BAD_TICK_K * typ) {
      newHigh = bodyTop + Math.min(median(wicksUp) || 0, typ);
    }
    if (bodyBot - b.low > BAD_TICK_K * typ && nbLow - b.low > BAD_TICK_K * typ) {
      newLow = bodyBot - Math.min(median(wicksDn) || 0, typ);
    }
    if (newHigh !== b.high || newLow !== b.low) {
      if (!out) out = bars.slice();
      out[i] = { ...b, high: newHigh, low: newLow };
      fixed++;
    }
  }
  if (fixed) console.info(`Filtro de ticks: ${fixed} mecha(s) corregida(s) en ${symbol} ${tf}`);
  return out || bars;
}

// Pinta las velas en el gráfico. Con preserveView mantiene la posición del zoom
// (se usa al reemplazar las velas de caché por las recién descargadas).
function applyBarsToChart(bars, { resetZoom = false, preserveView = false, fresh = true } = {}) {
  let keepFromEnd = null;
  if (preserveView && state.candles.length) {
    const lr = chart.timeScale().getVisibleLogicalRange();
    if (lr) keepFromEnd = { from: state.candles.length - lr.from, to: state.candles.length - lr.to };
  }

  state.candles = bars;
  candleSeries.setData(bars);
  lineSeries.setData(bars.map(b => ({ time: b.time, value: b.close })));
  // Las alertas solo se evalúan con datos frescos, nunca con la caché.
  if (fresh && bars.length) evaluatePriceAlerts(state.symbol, bars[bars.length - 1].close);

  if (keepFromEnd) {
    chart.timeScale().setVisibleLogicalRange({ from: bars.length - keepFromEnd.from, to: bars.length - keepFromEnd.to });
  } else if (resetZoom) {
    centerChartView();
  }
  if (!preserveView) selectDrawing(null);
  syncIndicatorSeries();
  syncResearchLevels();
  requestRedraw();
}

async function loadChartData(resetZoom = true) {
  const sym = state.symbol;
  const tf = state.timeframe;
  const route = resolveSymbolRouting(sym);
  const reqId = ++state.loadSeq;
  const isCurrent = () => reqId === state.loadSeq;

  document.getElementById("topSymbolText").textContent = sym;
  document.getElementById("hudSymbol").textContent = sym;
  document.getElementById("hudTf").textContent = tf;
  document.getElementById("hudFeed").textContent = route.label;

  const viewKey = getViewCacheKey(route, tf);
  state.activeLoads++;
  let shownFromCache = false;
  try {
    // 1) Pintado instantáneo desde la caché (memoria o IndexedDB).
    const cached = BarStore.peek(viewKey) || await BarStore.get(viewKey);
    if (!isCurrent()) return;
    if (cached && cached.bars.length) {
      applyBarsToChart(cached.bars.slice(), { resetZoom, fresh: false });
      shownFromCache = true;
      setStatus(`${sym} (${cached.bars.length} velas · actualizando...)`);
    } else {
      setStatus(`Cargando ${sym}...`);
    }

    // 2) Datos frescos (incrementales si ya había caché).
    const bars = await fetchFinalBars(route, tf);
    if (!isCurrent()) return; // el usuario ya cambió de símbolo/temporalidad
    if (!bars.length && shownFromCache) throw new Error("La fuente no devolvió velas");
    BarStore.put(viewKey, bars.slice());
    applyBarsToChart(bars, { resetZoom: resetZoom && !shownFromCache, preserveView: shownFromCache });
    connectLiveStream(route);
    setStatus(`${sym} (${bars.length} velas)`, "ok");
  } catch (err) {
    if (!isCurrent()) return;
    console.error(err);
    setStatus(shownFromCache ? `${sym} (caché · ${err.message})` : err.message, "warn");
  } finally {
    state.activeLoads--;
    schedulePrefetch();
  }
}

// ---------------------------------------------------------------------------
// PRECARGA EN SEGUNDO PLANO
// Mientras la terminal está visible y sin cargas del usuario, descarga (de a uno
// y con pausas para respetar los límites de Alpaca/Binance) las temporalidades
// habituales del símbolo actual y los símbolos de las watchlists del perfil.
// ---------------------------------------------------------------------------
const PREFETCH_MAX_AGE_MS = 10 * 60 * 1000;
const PREFETCH_COMMON_TFS = ["15m", "1h", "4h", "1D"];
const prefetchState = { timer: null, running: false, gen: 0, restart: false, inflight: new Map() };

const sleepMs = ms => new Promise(r => setTimeout(r, ms));

function prefetchSymbol(sym, tf, maxAgeMs = PREFETCH_MAX_AGE_MS) {
  const route = resolveSymbolRouting(sym);
  if (route.type === "stock" && !state.apis.alpacaKey) return Promise.resolve();
  const viewKey = getViewCacheKey(route, tf);
  if (prefetchState.inflight.has(viewKey)) return prefetchState.inflight.get(viewKey);

  const job = (async () => {
    const existing = await BarStore.get(viewKey);
    if (existing && Date.now() - existing.savedAt < maxAgeMs) return;
    const bars = await fetchFinalBars(route, tf);
    if (bars.length) BarStore.put(viewKey, bars.slice());
  })().finally(() => prefetchState.inflight.delete(viewKey));

  prefetchState.inflight.set(viewKey, job);
  return job;
}

function buildPrefetchQueue() {
  const prof = getCurrentProfile();
  const tf = state.timeframe;
  const items = [];
  const seen = new Set();
  const add = (sym, itemTf) => {
    const k = `${sym}|${itemTf}`;
    if (seen.has(k) || (sym === state.symbol && itemTf === tf)) return;
    seen.add(k);
    items.push({ sym, tf: itemTf });
  };
  PREFETCH_COMMON_TFS.forEach(t => add(state.symbol, t));
  (prof.watchlists[state.activeCategory] || []).forEach(sym => add(sym, tf));
  Object.entries(prof.watchlists || {}).forEach(([cat, list]) => {
    if (cat !== state.activeCategory) (list || []).forEach(sym => add(sym, tf));
  });
  return items;
}

function schedulePrefetch(delay = 2500) {
  prefetchState.gen++; // la cola en curso se detiene y se rearma con el contexto nuevo
  clearTimeout(prefetchState.timer);
  prefetchState.timer = setTimeout(runPrefetchQueue, delay);
}

async function runPrefetchQueue() {
  if (prefetchState.running) { prefetchState.restart = true; return; }
  prefetchState.running = true;
  const gen = prefetchState.gen;
  try {
    for (const item of buildPrefetchQueue()) {
      if (gen !== prefetchState.gen || document.visibilityState !== "visible") break;
      // Prioridad: el gráfico abierto y sus perfiles (SVP/TPO/FRVP) van antes que la precarga.
      while (state.activeLoads > 0 || intrabar.active > 0 || intrabar.queue.length > 0 || alpacaRate.backoffUntil > Date.now() || alpacaQueue.items.length > 0) {
        await sleepMs(500);
        if (gen !== prefetchState.gen) break;
      }
      if (gen !== prefetchState.gen) break;
      try {
        await prefetchSymbol(item.sym, item.tf);
      } catch (err) {
        // Límite de peticiones alcanzado: pausa larga antes de seguir.
        if (String(err && err.message).includes("429")) await sleepMs(60000);
      }
      // Acciones: pausa larga para quedar muy por debajo del límite de Alpaca.
      await sleepMs(resolveSymbolRouting(item.sym).type === "crypto" ? 300 : 4000);
    }
  } finally {
    prefetchState.running = false;
    if (prefetchState.restart) {
      prefetchState.restart = false;
      schedulePrefetch();
    }
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") schedulePrefetch(4000);
});

function centerChartView() {
  chart.priceScale("right").applyOptions({
    autoScale: true,
    mode: LightweightCharts.PriceScaleMode.Logarithmic
  });
  const total = state.candles.length;
  if (total > 180) {
    chart.timeScale().setVisibleLogicalRange({ from: total - 160, to: total + 5 });
  } else {
    chart.timeScale().fitContent();
    chart.timeScale().scrollToPosition(5, false);
  }
  requestRedraw();
}

// ============================================================================
// 8. MOTOR DE ALERTAS DE PRECIO + MENÚ CONTEXTUAL CLIC DERECHO
// ============================================================================
function playAlertTone() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const actx = new AudioCtx();
    const now = actx.currentTime;

    [880, 1174.66].forEach((freq, idx) => {
      const osc = actx.createOscillator();
      const gain = actx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.16, now + idx * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.28);
      osc.connect(gain);
      gain.connect(actx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.3);
    });
  } catch {}
}

function showAlertToast(alertItem, currentPrice) {
  const container = document.getElementById("alertToastContainer");
  const toast = document.createElement("div");
  toast.className = "alert-toast";
  const condTxt = alertItem.condition === "above"
    ? "cruzó hacia arriba"
    : alertItem.condition === "below" ? "cruzó hacia abajo" : "alcanzó";
  toast.innerHTML = `
    <div class="alert-toast-header">
      <span>🔔 ALERTA: ${alertItem.symbol}</span>
      <button class="alert-toast-close">✕</button>
    </div>
    <div class="alert-toast-body">
      ${alertItem.symbol} ${condTxt} <strong>${alertItem.price.toFixed(2)}</strong> (Actual: ${currentPrice.toFixed(2)})
      ${alertItem.note ? `<div style="margin-top:3px; color:#cbd5e0; font-size:11px;">${alertItem.note}</div>` : ""}
    </div>
  `;
  toast.querySelector(".alert-toast-close").onclick = () => toast.remove();
  container.appendChild(toast);
  setTimeout(() => { if (toast.parentNode) toast.remove(); }, 12000);

  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification(`Alerta ${alertItem.symbol} (${alertItem.price.toFixed(2)})`, {
        body: alertItem.note || `Precio actual: ${currentPrice.toFixed(2)}`
      });
    } catch {}
  }
}

function evaluatePriceAlerts(symbol, currentPrice) {
  if (currentPrice === null || currentPrice === undefined || isNaN(currentPrice)) return;
  const sym = symbol.toUpperCase().trim();
  const prevPrice = state.lastSymbolPrice[sym];
  state.lastSymbolPrice[sym] = currentPrice;

  if (prevPrice === undefined) return;

  const prof = getCurrentProfile();
  let modified = false;

  (prof.alerts || []).forEach(al => {
    if (!al.active || al.symbol !== sym) return;
    if (al.frequency === "once" && al.triggered) return;

    const target = al.price;
    const crossedUp = prevPrice < target && currentPrice >= target;
    const crossedDown = prevPrice > target && currentPrice <= target;
    let hit = false;

    if (al.condition === "above" && crossedUp) hit = true;
    else if (al.condition === "below" && crossedDown) hit = true;
    else if (al.condition === "cross" && (crossedUp || crossedDown)) hit = true;

    if (hit) {
      al.triggered = true;
      al.lastTriggeredAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      if (al.frequency === "once") {
        al.active = false;
      }
      modified = true;
      playAlertTone();
      showAlertToast(al, currentPrice);
    }
  });

  if (modified) {
    updateAlertsBadge();
    scheduleCloudSave();
    requestRedraw();
    if (!document.getElementById("alertsModal").classList.contains("hidden")) {
      renderAlertsList();
    }
  }
}

function updateAlertsBadge() {
  const prof = getCurrentProfile();
  const activeCount = (prof.alerts || []).filter(a => a.active).length;
  const badge = document.getElementById("activeAlertsBadge");
  badge.textContent = activeCount;
  badge.classList.toggle("hidden", activeCount === 0);
}

function openAlertsModal(prefillPrice = null, prefillNote = "") {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().catch(() => {});
  }
  const lastClose = state.candles.length ? state.candles[state.candles.length - 1].close : 0;
  const targetPrice = prefillPrice !== null ? prefillPrice : lastClose;
  document.getElementById("inpAlertSymbol").value = state.symbol;
  document.getElementById("inpAlertPrice").value = targetPrice.toFixed(2);
  document.getElementById("inpAlertNote").value = prefillNote;

  if (lastClose > 0 && prefillPrice !== null) {
    document.getElementById("selAlertCond").value = prefillPrice >= lastClose ? "above" : "below";
  } else {
    document.getElementById("selAlertCond").value = "cross";
  }

  renderAlertsList();
  document.getElementById("alertsModal").classList.remove("hidden");
}

function renderAlertsList() {
  const container = document.getElementById("alertsListContainer");
  const filterCurr = document.getElementById("chkFilterCurrentSymbol").checked;
  const prof = getCurrentProfile();
  let list = [...(prof.alerts || [])];
  if (filterCurr) {
    list = list.filter(a => a.symbol === state.symbol);
  }

  container.innerHTML = "";
  if (!list.length) {
    container.innerHTML = `<p class="modal-note">No hay alertas configuradas${filterCurr ? ` para ${state.symbol}` : ""}.</p>`;
    return;
  }

  const condLabels = { cross: "Cruza", above: "Cruza ≥", below: "Cruza ≤" };

  list.forEach(al => {
    const row = document.createElement("div");
    const statusCls = al.active ? "active" : (al.triggered ? "triggered" : "paused");
    const statusTxt = al.active ? "Activa" : (al.triggered ? `Disparada ${al.lastTriggeredAt || ""}` : "Pausada");

    row.className = `alert-item-row ${statusCls}`;
    row.innerHTML = `
      <div class="alert-item-info">
        <div class="alert-item-main">
          <span>${al.symbol}</span>
          <span style="color:#63b3ed;">${condLabels[al.condition] || "Cruza"} ${al.price.toFixed(2)}</span>
          <span class="alert-status-tag ${statusCls}">${statusTxt}</span>
        </div>
        <div class="alert-item-sub">
          ${al.frequency === "every" ? "Repetitiva" : "Una vez"}${al.note ? ` · ${al.note}` : ""}
        </div>
      </div>
      <div class="alert-item-actions">
        <button class="btn-secondary btn-toggle-al" title="${al.active ? "Pausar" : "Activar / Reiniciar"}">${al.active ? "⏸" : "▶"}</button>
        <button class="btn-danger-sm btn-del-al" title="Eliminar alerta">✕</button>
      </div>
    `;
    row.querySelector(".btn-toggle-al").onclick = () => {
      al.active = !al.active;
      if (al.active) al.triggered = false;
      updateAlertsBadge();
      scheduleCloudSave();
      renderAlertsList();
      requestRedraw();
    };
    row.querySelector(".btn-del-al").onclick = () => {
      prof.alerts = prof.alerts.filter(x => x.id !== al.id);
      updateAlertsBadge();
      scheduleCloudSave();
      renderAlertsList();
      requestRedraw();
    };
    container.appendChild(row);
  });
}

function hideContextMenu() {
  document.getElementById("chartContextMenu").classList.add("hidden");
}

chartContainer.addEventListener("contextmenu", e => {
  e.preventDefault();
  const rect = chartContainer.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  const rawPt = xToChartPoint(mx, my);
  if (!rawPt) return;
  const pt = applyMagnet(mx, my, rawPt, e.ctrlKey || e.metaKey);
  state.contextMenuPoint = pt;

  document.getElementById("ctxAlertPriceLabel").textContent = pt.price.toFixed(2);
  const menu = document.getElementById("chartContextMenu");
  menu.classList.remove("hidden");

  const menuW = 255;
  const menuH = 145;
  const posX = Math.min(mx, rect.width - menuW - 8);
  const posY = Math.min(my, rect.height - menuH - 8);
  menu.style.left = `${Math.max(8, posX)}px`;
  menu.style.top = `${Math.max(8, posY)}px`;
});

window.addEventListener("click", e => {
  if (!e.target.closest("#chartContextMenu")) {
    hideContextMenu();
  }
  if (!e.target.closest("#btnChartType") && !e.target.closest("#chartTypeMenu")) {
    document.getElementById("chartTypeMenu").classList.add("hidden");
  }
  if (!e.target.closest("#btnIndicators") && !e.target.closest("#indicatorsMenu")) {
    document.getElementById("indicatorsMenu").classList.add("hidden");
  }
});

document.getElementById("ctxAddAlertBtn").addEventListener("click", () => {
  const pt = state.contextMenuPoint;
  hideContextMenu();
  openAlertsModal(pt ? pt.price : null);
});

document.getElementById("ctxAddHlineBtn").addEventListener("click", () => {
  const pt = state.contextMenuPoint;
  hideContextMenu();
  if (!pt) return;
  const item = {
    id: "drw_" + Date.now(),
    type: "hline",
    price: pt.price,
    color: "#4299e1",
    lineStyle: "solid",
    lineWidth: 1.4,
    visibleTimeframes: [...ALL_TIMEFRAMES]
  };
  getCurrentDrawings().push(item);
  scheduleCloudSave();
  selectDrawing(item.id);
});

document.getElementById("ctxAddHrayBtn").addEventListener("click", () => {
  const pt = state.contextMenuPoint;
  hideContextMenu();
  if (!pt) return;
  const item = {
    id: "drw_" + Date.now(),
    type: "hray",
    pt: { time: pt.time, futureBars: pt.futureBars || 0, price: pt.price },
    color: "#4299e1",
    lineStyle: "solid",
    lineWidth: 1.4,
    visibleTimeframes: [...ALL_TIMEFRAMES]
  };
  getCurrentDrawings().push(item);
  scheduleCloudSave();
  selectDrawing(item.id);
});

document.getElementById("ctxOpenAlertsBtn").addEventListener("click", () => {
  hideContextMenu();
  openAlertsModal();
});

document.getElementById("ctxCenterChartBtn").addEventListener("click", () => {
  hideContextMenu();
  centerChartView();
});

document.getElementById("btnAlertsManager").addEventListener("click", () => openAlertsModal());
document.getElementById("btnTestAlertSound").addEventListener("click", playAlertTone);
document.getElementById("chkFilterCurrentSymbol").addEventListener("change", renderAlertsList);

document.getElementById("btnCreateAlert").addEventListener("click", () => {
  const sym = document.getElementById("inpAlertSymbol").value.trim().toUpperCase();
  const price = parseFloat(document.getElementById("inpAlertPrice").value);
  const condition = document.getElementById("selAlertCond").value;
  const frequency = document.getElementById("selAlertFreq").value;
  const note = document.getElementById("inpAlertNote").value.trim();

  if (!sym || isNaN(price) || price <= 0) {
    return alert("Ingresá un símbolo y un precio objetivo válido.");
  }

  const prof = getCurrentProfile();
  prof.alerts.unshift({
    id: "al_" + Date.now(),
    symbol: sym,
    price,
    condition,
    frequency,
    note,
    active: true,
    triggered: false
  });

  document.getElementById("inpAlertNote").value = "";
  updateAlertsBadge();
  scheduleCloudSave();
  renderAlertsList();
  requestRedraw();
});

// ============================================================================
// 9. INDICADORES: VOLUMEN + MEDIAS MÓVILES + SVP + TPO/MARKET PROFILE
// ============================================================================
function calcSMA(data, period) {
  const out = [];
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i].close;
    if (i >= period) sum -= data[i - period].close;
    if (i >= period - 1) out.push({ time: data[i].time, value: sum / period });
  }
  return out;
}

function calcEMA(data, period) {
  const out = [];
  const k = 2 / (period + 1);
  let ema = data[0]?.close || 0;
  for (let i = 0; i < data.length; i++) {
    ema = i === 0 ? data[i].close : data[i].close * k + ema * (1 - k);
    if (i >= period - 1) out.push({ time: data[i].time, value: ema });
  }
  return out;
}

function calcVolumeSeries(data, ind) {
  const bars = [];
  const ma = [];
  const period = ind.period || 20;
  const k = 2 / (period + 1);
  let sum = 0;
  let ema = data[0]?.volume || 0;

  for (let i = 0; i < data.length; i++) {
    const c = data[i];
    const v = c.volume || 0;
    const isUp = c.close >= c.open;
    bars.push({
      time: c.time,
      value: v,
      color: isUp ? hexToRgba(ind.upColor || "#26a69a", 0.45) : hexToRgba(ind.downColor || "#787b86", 0.42)
    });

    if (ind.maType === "EMA") {
      ema = i === 0 ? v : v * k + ema * (1 - k);
      if (i >= period - 1) ma.push({ time: c.time, value: ema });
    } else {
      sum += v;
      if (i >= period) sum -= (data[i - period].volume || 0);
      if (i >= period - 1) ma.push({ time: c.time, value: sum / period });
    }
  }
  return { bars, ma };
}

function syncIndicatorSeries() {
  const prof = getCurrentProfile();
  const validSeriesIds = new Set();

  prof.indicators.forEach(ind => {
    if (ind.type === "VOLUME") {
      validSeriesIds.add(ind.id);
      let entry = state.seriesMap.get(ind.id);
      if (!entry) {
        const hist = chart.addHistogramSeries({
          priceFormat: { type: "volume" },
          priceScaleId: "volume_scale",
          visible: ind.visible !== false,
          lastValueVisible: false,
          priceLineVisible: false
        });
        const ma = chart.addLineSeries({
          color: ind.maColor || "#ffffff",
          lineWidth: ind.lineWidth || 1.4,
          lineStyle: getLwcLineStyle(ind.lineStyle),
          priceScaleId: "volume_scale",
          visible: ind.visible !== false,
          lastValueVisible: false,
          priceLineVisible: false
        });
        chart.priceScale("volume_scale").applyOptions({
          scaleMargins: { top: 0.78, bottom: 0.0 }
        });
        state.seriesMap.set(ind.id, { hist, ma });
      } else {
        entry.hist.applyOptions({ visible: ind.visible !== false });
        entry.ma.applyOptions({
          color: ind.maColor || "#ffffff",
          lineWidth: ind.lineWidth || 1.4,
          lineStyle: getLwcLineStyle(ind.lineStyle),
          visible: ind.visible !== false
        });
      }
    } else if (ind.type === "MA_GROUP") {
      const groupVisible = ind.visible !== false;
      (ind.items || []).forEach(maItem => {
        const sid = `mag_${maItem.id}`;
        validSeriesIds.add(sid);
        let series = state.seriesMap.get(sid);
        const isVis = groupVisible && (maItem.visible !== false);
        if (!series) {
          series = chart.addLineSeries({
            color: maItem.color || "#ffffff",
            lineWidth: maItem.lineWidth || 1.5,
            lineStyle: getLwcLineStyle(maItem.lineStyle),
            visible: isVis,
            lastValueVisible: false,
            priceLineVisible: false
          });
          state.seriesMap.set(sid, series);
        } else {
          series.applyOptions({
            color: maItem.color || "#ffffff",
            lineWidth: maItem.lineWidth || 1.5,
            lineStyle: getLwcLineStyle(maItem.lineStyle),
            visible: isVis
          });
        }
      });
    }
  });

  for (const [id, entry] of state.seriesMap.entries()) {
    if (!validSeriesIds.has(id)) {
      if (entry.hist) {
        chart.removeSeries(entry.hist);
        chart.removeSeries(entry.ma);
      } else {
        chart.removeSeries(entry);
      }
      state.seriesMap.delete(id);
    }
  }

  recomputeAllIndicators();
  renderIndicatorsHud();
  requestRedraw();
}

function recomputeAllIndicators() {
  if (!state.candles.length) return;
  const prof = getCurrentProfile();
  prof.indicators.forEach(ind => {
    if (ind.type === "VOLUME") {
      const entry = state.seriesMap.get(ind.id);
      if (!entry) return;
      const { bars, ma } = calcVolumeSeries(state.candles, ind);
      entry.hist.setData(bars);
      entry.ma.setData(ma);
    } else if (ind.type === "MA_GROUP") {
      (ind.items || []).forEach(maItem => {
        const series = state.seriesMap.get(`mag_${maItem.id}`);
        if (!series) return;
        const data = maItem.type === "SMA"
          ? calcSMA(state.candles, maItem.period)
          : calcEMA(state.candles, maItem.period);
        series.setData(data);
      });
    }
  });
}

function renderIndicatorsHud() {
  const container = document.getElementById("activeIndicatorsHud");
  container.innerHTML = "";
  const prof = getCurrentProfile();

  prof.indicators.forEach(ind => {
    if (ind.type === "SVP") {
      const per = ind.sessionPeriod || "D";
      const badge = document.createElement("div");
      badge.className = "ind-badge";
      badge.innerHTML = `
        <span class="ind-color-dot" style="background:${ind.pocColor || "#f23645"}"></span>
        <span style="opacity:${ind.visible === false ? 0.45 : 1}">SVP [${per}] (${ind.rows || 60} · VA ${ind.vaPercent || 70}%)</span>
        <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
        <button class="edit-ind" title="Configurar SVP">⚙</button>
        <button class="del" title="Eliminar indicador">✕</button>
      `;
      badge.querySelector(".toggle-vis").addEventListener("click", () => {
        ind.visible = ind.visible === false ? true : false;
        syncIndicatorSeries();
        scheduleCloudSave();
      });
      badge.querySelector(".edit-ind").addEventListener("click", () => openSvpModal(ind));
      badge.querySelector(".del").addEventListener("click", () => {
        prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
        syncIndicatorSeries();
        scheduleCloudSave();
      });
      container.appendChild(badge);
    } else if (ind.type === "TPO") {
      const per = ind.sessionPeriod || "D";
      const badge = document.createElement("div");
      badge.className = "ind-badge";
      badge.innerHTML = `
        <span class="ind-color-dot" style="background:${ind.pocColor || "#ff9800"}"></span>
        <span style="opacity:${ind.visible === false ? 0.45 : 1}">TPO [${per}] (${ind.showImbalances !== false ? "SP ON" : "Base"})</span>
        <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
        <button class="edit-ind" title="Configurar TPO">⚙</button>
        <button class="del" title="Eliminar indicador">✕</button>
      `;
      badge.querySelector(".toggle-vis").addEventListener("click", () => {
        ind.visible = ind.visible === false ? true : false;
        syncIndicatorSeries();
        scheduleCloudSave();
      });
      badge.querySelector(".edit-ind").addEventListener("click", () => openTpoModal(ind));
      badge.querySelector(".del").addEventListener("click", () => {
        prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
        syncIndicatorSeries();
        scheduleCloudSave();
      });
      container.appendChild(badge);
    } else if (ind.type === "VOLUME") {
      const badge = document.createElement("div");
      badge.className = "ind-badge";
      badge.innerHTML = `
        <span class="ind-color-dot" style="background:${ind.maColor || "#ffffff"}"></span>
        <span style="opacity:${ind.visible === false ? 0.45 : 1}">Vol (${ind.maType || "SMA"} ${ind.period || 20})</span>
        <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
        <button class="edit-ind" title="Configurar">⚙</button>
        <button class="del" title="Eliminar indicador">✕</button>
      `;
      badge.querySelector(".toggle-vis").addEventListener("click", () => {
        ind.visible = ind.visible === false ? true : false;
        syncIndicatorSeries();
        scheduleCloudSave();
      });
      badge.querySelector(".edit-ind").addEventListener("click", () => openVolumeModal(ind));
      badge.querySelector(".del").addEventListener("click", () => {
        prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
        syncIndicatorSeries();
        scheduleCloudSave();
      });
      container.appendChild(badge);
    } else if (ind.type === "MA_GROUP") {
      const items = ind.items || [];
      if (!items.length) return;
      const dotsHtml = items
        .map(m => `<span class="ind-color-dot" style="background:${m.color}; opacity:${m.visible === false ? 0.3 : 1}"></span>`)
        .join("");
      const summaryTxt = items.map(m => `${m.type} ${m.period}`).join(" · ");

      const badge = document.createElement("div");
      badge.className = "ind-badge";
      badge.innerHTML = `
        <span class="ind-dots-row">${dotsHtml}</span>
        <span style="opacity:${ind.visible === false ? 0.45 : 1}">Medias Móviles (${summaryTxt})</span>
        <button class="toggle-vis" title="Mostrar / Ocultar todas">${ind.visible === false ? "🚫" : "👁"}</button>
        <button class="edit-ind" title="Administrar Medias Móviles">⚙</button>
        <button class="del" title="Eliminar grupo">✕</button>
      `;
      badge.querySelector(".toggle-vis").addEventListener("click", () => {
        ind.visible = ind.visible === false ? true : false;
        syncIndicatorSeries();
        scheduleCloudSave();
      });
      badge.querySelector(".edit-ind").addEventListener("click", openMaGroupModal);
      badge.querySelector(".del").addEventListener("click", () => {
        prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
        syncIndicatorSeries();
        scheduleCloudSave();
      });
      container.appendChild(badge);
    }
  });
}

// ============================================================================
// 10. MOTOR DE SESIONES D / W / M (SVP + TPO / MARKET PROFILE CON TAILS)
// ============================================================================
async function ensureSessionSubBars(startSec, endSec) {
  const route = resolveSymbolRouting(state.symbol);
  const spanDays = (endSec - startSec) / 86400;
  const subTf = spanDays > 45 ? { bin: "1h", alp: "1Hour" } : { bin: "15m", alp: "15Min" };
  const cacheKey = `${route.query}_sess_${subTf.bin}_${Math.floor(startSec / 86400)}_${Math.floor(endSec / 86400)}`;

  if (state.sessionSubBarsCache.has(cacheKey)) return state.sessionSubBarsCache.get(cacheKey);
  if (state.sessionSubBarsPending.has(cacheKey)) return null;

  state.sessionSubBarsPending.add(cacheKey);
  try {
    let subBars = [];
    if (route.type === "crypto") {
      const startMs = startSec * 1000;
      const endMs = endSec * 1000;
      let cursor = startMs;
      let guard = 0;
      while (cursor < endMs && guard < 6) {
        guard++;
        const url = `https://api.binance.com/api/v3/klines?symbol=${route.query}&interval=${subTf.bin}&startTime=${cursor}&endTime=${endMs}&limit=1000`;
        const res = await fetch(url);
        if (!res.ok) break;
        const raw = await res.json();
        if (!raw.length) break;
        raw.forEach(k => {
          subBars.push({
            time: Math.floor(k[0] / 1000),
            open: parseFloat(k[1]), high: parseFloat(k[2]),
            low: parseFloat(k[3]), close: parseFloat(k[4]), volume: parseFloat(k[5])
          });
        });
        cursor = raw[raw.length - 1][0] + 1;
        if (raw.length < 1000) break;
      }
    } else if (state.apis.alpacaKey) {
      const headers = { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
      const sIso = new Date(startSec * 1000).toISOString();
      const eIso = new Date(Math.min(Date.now(), endSec * 1000)).toISOString();
      const url = `https://data.alpaca.markets/v2/stocks/${encodeURIComponent(route.query)}/bars?timeframe=${subTf.alp}&start=${sIso}&end=${eIso}&limit=10000&sort=asc&feed=iex&adjustment=split`;
      const res = await alpacaFetch(url, { headers });
      if (res.ok) {
        const json = await res.json();
        subBars = (json.bars || []).map(b => ({
          time: Math.floor(new Date(b.t).getTime() / 1000),
          open: b.o, high: b.h, low: b.l, close: b.c, volume: b.v
        }));
      }
    }

    if (subBars.length > 0) {
      state.sessionSubBarsCache.set(cacheKey, subBars);
      requestRedraw();
    }
    return subBars;
  } catch {
    return null;
  } finally {
    state.sessionSubBarsPending.delete(cacheKey);
  }
}

// ============================================================================
// 10b. MOTOR INTRABAR PARA SVP / TPO / FRVP
// Fuente de datos fina para los perfiles de volumen, al estilo de TradingView:
//  - Velas de 1 minuto (o 5m / 15m / 1h si el rango es muy largo), SIP+IEX en
//    acciones y Binance en cripto. Se guardan por tramos en IndexedDB: los tramos
//    cerrados no se vuelven a descargar nunca.
//  - Ticks en vivo (cada operación del WebSocket) registrados por minuto: en los
//    minutos cubiertos, el volumen se reparte según los precios reales operados.
//  - Cada perfil se memoriza y solo se recalcula si cambian sus datos o su config.
// ============================================================================
const INTRABAR_RES = [
  { id: "1m", sec: 60, bin: "1m", alp: "1Min", chunkSec: 86400 },
  { id: "5m", sec: 300, bin: "5m", alp: "5Min", chunkSec: 7 * 86400 },
  { id: "15m", sec: 900, bin: "15m", alp: "15Min", chunkSec: 30 * 86400 },
  { id: "1h", sec: 3600, bin: "1h", alp: "1Hour", chunkSec: 120 * 86400 }
];
const INTRABAR_MAX_BARS = 45000;
const INTRABAR_MAX_CHUNKS_PER_RANGE = 400;
const INTRABAR_REFRESH_MS = 60000;
const INTRABAR_MAX_PARALLEL = 4;
const IntrabarStore = createCacheStore("intrabar", { MAX_DB_ENTRIES: 900, MAX_MEM_ENTRIES: 60 });

const intrabar = {
  chunks: new Map(),       // clave de tramo -> { bars, final, fetchedAt, v }
  pending: new Set(),      // tramos en descarga
  failedUntil: new Map(),  // tramos con error: no reintentar hasta esta hora
  queue: [],               // descargas en espera (límite de paralelismo)
  active: 0,
  ticks: new Map(),        // minuto (epoch s) -> Map(precio -> volumen)
  tickVersion: 0,
  liveQuery: null,
  liveSince: Infinity      // primer minuto cubierto por completo con ticks
};

function pickIntrabarRes(spanSec, routeType, maxResSec = Infinity) {
  const density = routeType === "crypto" ? 1 : 0.5; // acciones: ~16 h de mercado al día, 5 días
  let pick = INTRABAR_RES[0];
  for (const r of INTRABAR_RES) {
    if (r.sec > maxResSec) break;
    pick = r;
    if ((spanSec / r.sec) * density <= INTRABAR_MAX_BARS) return r;
  }
  return pick;
}

// "v2": invalida los tramos guardados por la versión anterior (podían estar vacíos
// por un error de límite de Alpaca y producir perfiles incompletos).
function intrabarChunkKey(route, res, chunkId) {
  return `v2|${route.type}|${route.query}|${res.id}|${chunkId}`;
}

function setIntrabarChunk(key, bars, final, fetchedAt) {
  const prev = intrabar.chunks.get(key);
  intrabar.chunks.delete(key);
  intrabar.chunks.set(key, { bars, final, fetchedAt, v: (prev ? prev.v : 0) + 1 });
  // Límite de memoria: se descartan los tramos usados hace más tiempo.
  while (intrabar.chunks.size > 300) intrabar.chunks.delete(intrabar.chunks.keys().next().value);
  requestRedraw();
}

async function fetchIntrabarCrypto(symbol, res, startSec, endSec) {
  const startMs = startSec * 1000;
  const endMs = Math.min(endSec * 1000, Date.now()) - 1;
  if (endMs <= startMs) return [];
  const perPageMs = 1000 * res.sec * 1000;
  const pages = Math.ceil((endMs - startMs) / perPageMs);
  const results = await Promise.all(Array.from({ length: pages }, (_, p) => {
    const s = startMs + p * perPageMs;
    const e = Math.min(endMs, s + perPageMs - 1);
    return fetchBinanceKlinesPage(symbol, res.bin, `&startTime=${s}&endTime=${e}`).catch(() => null);
  }));
  if (results.some(r => r === null)) return null;
  return mergeBarsByTime([], results.flat().map(parseBinanceKline));
}

async function fetchIntrabarStock(symbol, res, startSec, endSec) {
  if (!state.apis.alpacaKey) return null;
  const headers = { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
  const nowMs = Date.now();
  const startMs = startSec * 1000;
  const endMs = Math.min(endSec * 1000, nowMs);
  if (endMs <= startMs) return [];
  const cutoffMs = nowMs - 16 * 60 * 1000; // SIP (todo el mercado) llega con 16 min de retraso
  const empty = Promise.resolve({ ok: true, bars: [] });
  const sipEnd = Math.min(endMs, cutoffMs);
  const sipP = sipEnd > startMs
    ? fetchAlpacaFeedPaginated(symbol, res.alp, new Date(startMs).toISOString(), new Date(sipEnd).toISOString(), "sip", headers, 4, 1)
    : empty;
  // IEX solo cubre el tramo reciente que SIP todavía no tiene.
  const iexStart = Math.max(startMs, cutoffMs - 30 * 60 * 1000);
  const iexP = endMs > iexStart
    ? fetchAlpacaFeedPaginated(symbol, res.alp, new Date(iexStart).toISOString(), new Date(endMs).toISOString(), "iex", headers, 2, 1)
    : empty;
  const [sip, iex] = await Promise.all([sipP, iexP]);
  // Si cualquiera de los dos feeds pedidos falló (o quedó a medias), el tramo NO es
  // válido: se reintenta más tarde. Nunca se guarda un tramo incompleto.
  if (!sip.ok || sip.partial || !iex.ok || iex.partial) return null;
  return mergeBarsByTime(iex.bars, sip.bars);
}

// ¿El tramo cae entero en fin de semana en Nueva York? (sin mercado: vacío es normal)
function isNyWeekendChunk(startSec, endSec) {
  for (let t = startSec; t < endSec; t += 3600) {
    const ny = getNyLocalParts(t);
    const dow = new Date(Date.UTC(ny.year, ny.month - 1, ny.day)).getUTCDay();
    if (dow !== 0 && dow !== 6) return false;
  }
  return true;
}

function pumpIntrabarQueue() {
  while (intrabar.active < INTRABAR_MAX_PARALLEL && intrabar.queue.length) {
    const job = intrabar.queue.shift();
    intrabar.active++;
    job().finally(() => {
      intrabar.active--;
      pumpIntrabarQueue();
    });
  }
}

function requestIntrabarChunk(route, res, chunkId) {
  const key = intrabarChunkKey(route, res, chunkId);
  const mem = intrabar.chunks.get(key);
  const now = Date.now();
  if (mem && (mem.final || now - mem.fetchedAt < INTRABAR_REFRESH_MS)) return;
  if (intrabar.pending.has(key) || (intrabar.failedUntil.get(key) || 0) > now) return;
  if (route.type === "stock" && !state.apis.alpacaKey) return;

  intrabar.pending.add(key);
  intrabar.queue.push(async () => {
    try {
      if (!mem) {
        const stored = await IntrabarStore.get(key);
        if (stored && stored.final) {
          setIntrabarChunk(key, stored.bars, true, stored.savedAt);
          return;
        }
      }
      const startSec = chunkId * res.chunkSec;
      const endSec = startSec + res.chunkSec;
      const bars = route.type === "crypto"
        ? await fetchIntrabarCrypto(route.query, res, startSec, endSec)
        : await fetchIntrabarStock(route.query, res, startSec, endSec);
      if (!bars) {
        // Reintento pronto: si fue por el límite de Alpaca, waitForAlpacaSlot ya espera lo necesario.
        intrabar.failedUntil.set(key, Date.now() + 5000);
        return;
      }
      // Un tramo es definitivo cuando ya terminó (y SIP ya cubrió todo su rango).
      const settleSec = route.type === "crypto" ? 120 : 20 * 60;
      let final = endSec < Date.now() / 1000 - settleSec;
      // Un día hábil sin ninguna vela es sospechoso (feriado o fallo silencioso): se
      // usa pero no se guarda como definitivo, así se vuelve a comprobar más tarde.
      if (final && !bars.length && !(route.type === "stock" && isNyWeekendChunk(startSec, endSec))) final = false;
      setIntrabarChunk(key, bars, final, Date.now());
      if (final) IntrabarStore.put(key, bars, { final: true });
    } catch (err) {
      console.warn("Intrabar:", err);
      intrabar.failedUntil.set(key, Date.now() + 30000);
    } finally {
      intrabar.pending.delete(key);
    }
  });
  pumpIntrabarQueue();
}

// Devuelve los tramos que cubren [startSec, endSec) y una firma que cambia
// solo cuando cambian sus datos. complete=false si falta alguno por descargar.
function getIntrabarRange(route, res, startSec, endSec) {
  const c0 = Math.floor(startSec / res.chunkSec);
  const c1 = Math.floor((endSec - 1) / res.chunkSec);
  if (c1 < c0 || c1 - c0 > INTRABAR_MAX_CHUNKS_PER_RANGE) return null;
  let sig = res.id;
  let complete = true;
  const parts = [];
  for (let c = c0; c <= c1; c++) {
    requestIntrabarChunk(route, res, c);
    const ch = intrabar.chunks.get(intrabarChunkKey(route, res, c));
    if (!ch) {
      complete = false;
      continue;
    }
    sig += `|${c}:${ch.v}`;
    parts.push(ch.bars);
  }
  return { complete, sig, parts, res };
}

function lowerBoundByTime(bars, t) {
  let lo = 0, hi = bars.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (bars[mid].time < t) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function sliceBarsByTime(parts, startSec, endSec) {
  const out = [];
  parts.forEach(bars => {
    const i0 = lowerBoundByTime(bars, startSec);
    const i1 = lowerBoundByTime(bars, endSec);
    for (let i = i0; i < i1; i++) out.push(bars[i]);
  });
  return out;
}

// Registra cada operación del WebSocket (cripto: Binance aggTrade; acciones: Alpaca).
function recordIntrabarTick(routeType, query, tradeSec, price, qty) {
  if (!(price > 0) || !(qty > 0) || !Number.isFinite(tradeSec)) return;
  const minute = Math.floor(tradeSec / 60) * 60;
  if (intrabar.liveQuery !== query) {
    intrabar.liveQuery = query;
    intrabar.ticks.clear();
    intrabar.liveSince = minute + 60; // el minuto en curso puede estar incompleto
  }
  let m = intrabar.ticks.get(minute);
  if (!m) {
    m = new Map();
    intrabar.ticks.set(minute, m);
    const oldest = minute - 24 * 3600;
    for (const t of intrabar.ticks.keys()) {
      if (t >= oldest) break;
      intrabar.ticks.delete(t);
    }
  }
  m.set(price, (m.get(price) || 0) + qty);
  intrabar.tickVersion++;

  // Actualiza en memoria las velas finas del tramo en curso (sin esperar a la API).
  const route = { type: routeType, query };
  INTRABAR_RES.forEach(res => {
    const key = intrabarChunkKey(route, res, Math.floor(tradeSec / res.chunkSec));
    const ch = intrabar.chunks.get(key);
    if (!ch || ch.final) return;
    const bucket = Math.floor(tradeSec / res.sec) * res.sec;
    const last = ch.bars[ch.bars.length - 1];
    if (last && last.time === bucket) {
      ch.bars[ch.bars.length - 1] = {
        ...last,
        high: Math.max(last.high, price),
        low: Math.min(last.low, price),
        close: price,
        volume: (last.volume || 0) + qty
      };
    } else if (!last || bucket > last.time) {
      ch.bars.push({ time: bucket, open: price, high: price, low: price, close: price, volume: qty });
    } else {
      return;
    }
    ch.v++;
  });
}

// Reparte el volumen de una vela de forma uniforme entre las filas de precio que
// toca, en proporción exacta al solapamiento (método de TradingView con intrabar).
function distributeVolumeUniform(bins, lo, hi, vol, minP, step, numRows) {
  const clampRow = r => (r < 0 ? 0 : (r >= numRows ? numRows - 1 : r));
  const r0 = clampRow(Math.floor((lo - minP) / step));
  if (!(hi > lo)) {
    bins[r0] += vol;
    return;
  }
  const r1 = clampRow(Math.floor((hi - minP) / step));
  if (r0 === r1) {
    bins[r0] += vol;
    return;
  }
  const perPrice = vol / (hi - lo);
  for (let r = r0; r <= r1; r++) {
    const bottom = minP + r * step;
    const overlap = Math.min(hi, bottom + step) - Math.max(lo, bottom);
    if (overlap > 0) bins[r] += overlap * perPrice;
  }
}

function accumulateIntrabarVolume(bins, bars, minP, step, numRows, route, res) {
  const useTicks = res && res.sec === 60 && intrabar.liveQuery === route.query;
  for (let i = 0; i < bars.length; i++) {
    const b = bars[i];
    const vol = Number(b.volume) > 0 ? Number(b.volume) : 0;
    if (!vol) continue;
    if (useTicks && b.time >= intrabar.liveSince) {
      const m = intrabar.ticks.get(b.time);
      if (m && m.size) {
        let total = 0;
        m.forEach(q => { total += q; });
        m.forEach((q, p) => {
          let r = Math.floor((p - minP) / step);
          r = r < 0 ? 0 : (r >= numRows ? numRows - 1 : r);
          bins[r] += vol * (q / total);
        });
        continue;
      }
    }
    distributeVolumeUniform(bins, b.low, b.high, vol, minP, step, numRows);
  }
}

function computeValueArea(values, vaPercent) {
  const numRows = values.length;
  let pocIdx = 0, maxVal = 0, total = 0;
  for (let i = 0; i < numRows; i++) {
    total += values[i];
    if (values[i] > maxVal) { maxVal = values[i]; pocIdx = i; }
  }
  const target = total * ((vaPercent || 70) / 100);
  let current = values[pocIdx];
  let lowVaIdx = pocIdx, highVaIdx = pocIdx;
  while (current < target && (lowVaIdx > 0 || highVaIdx < numRows - 1)) {
    const up = highVaIdx < numRows - 1 ? values[highVaIdx + 1] : -1;
    const down = lowVaIdx > 0 ? values[lowVaIdx - 1] : -1;
    if (up >= down && highVaIdx < numRows - 1) {
      highVaIdx++;
      current += values[highVaIdx];
    } else if (lowVaIdx > 0) {
      lowVaIdx--;
      current += values[lowVaIdx];
    } else break;
  }
  return { pocIdx, maxVal, total, lowVaIdx, highVaIdx };
}

// Memoria de perfiles ya calculados: clave = qué perfil; firma = con qué datos.
const profileMemo = new Map();
function memoProfile(key, sig, compute) {
  const hit = profileMemo.get(key);
  if (hit && hit.sig === sig) return hit.result;
  const result = compute();
  profileMemo.delete(key);
  profileMemo.set(key, { sig, result });
  if (profileMemo.size > 500) profileMemo.delete(profileMemo.keys().next().value);
  return result;
}

function chartBarsSignature(bars) {
  if (!bars.length) return "0";
  const last = bars[bars.length - 1];
  return `${bars.length}|${bars[0].time}|${last.time}|${last.high}|${last.low}|${last.close}|${last.volume}`;
}

function tickSignatureFor(res, endSec) {
  return res && res.sec === 60 && endSec > intrabar.liveSince ? `t${intrabar.tickVersion}` : "";
}

function getVisibleSessions(maxSessions = 12, stockSessionMode = "ETH", sessionPeriod = "D") {
  if (!state.candles.length) return [];
  if (sessionPeriod === "D" && ["1D", "1W", "1M", "1Y"].includes(state.timeframe)) return [];
  if (sessionPeriod === "W" && ["1W", "1M", "1Y"].includes(state.timeframe)) return [];
  if (sessionPeriod === "M" && ["1M", "1Y"].includes(state.timeframe)) return [];

  const route = resolveSymbolRouting(state.symbol);
  const logicalRange = chart.timeScale().getVisibleLogicalRange();
  const fromIdx = logicalRange ? Math.max(0, Math.floor(logicalRange.from) - 10) : Math.max(0, state.candles.length - 200);
  const toIdx = logicalRange ? Math.min(state.candles.length - 1, Math.ceil(logicalRange.to) + 5) : state.candles.length - 1;

  const sessionsMap = new Map();
  for (let i = fromIdx; i <= toIdx; i++) {
    const c = state.candles[i];
    const info = getPeriodSessionInfo(c.time, route.type, stockSessionMode, sessionPeriod);
    if (!sessionsMap.has(info.key)) {
      sessionsMap.set(info.key, {
        key: info.key,
        sessionStartSec: info.sessionStartSec,
        sessionEndSec: info.sessionEndSec,
        firstCandleTime: c.time,
        lastCandleTime: c.time,
        bars: [c]
      });
    } else {
      const s = sessionsMap.get(info.key);
      s.lastCandleTime = c.time;
      s.bars.push(c);
    }
  }

  const allSessions = Array.from(sessionsMap.values());
  return allSessions.slice(-maxSessions);
}

function computeSessionVolumeProfiles(ind) {
  const cfg = { ...DEFAULT_SVP_CONFIG, ...ind };
  const period = cfg.sessionPeriod || "D";
  const sessions = getVisibleSessions(cfg.maxSessions || 14, cfg.stockSessionMode || "ETH", period);
  if (!sessions.length) return [];

  const route = resolveSymbolRouting(state.symbol);
  const mode = cfg.stockSessionMode || "ETH";
  const rangeStart = sessions[0].sessionStartSec;
  const rangeEnd = sessions[sessions.length - 1].sessionEndSec;
  const res = pickIntrabarRes(rangeEnd - rangeStart, route.type);
  const isIntradayChart = !["1D", "1W", "1M", "1Y"].includes(state.timeframe);
  // En W/M con RTH hay que descartar las velas fuera del horario regular.
  const needsRthFilter = route.type === "stock" && mode === "RTH" && period !== "D" && isIntradayChart;
  const cfgKey = JSON.stringify(cfg);

  return sessions.map(sess => {
    const ib = getIntrabarRange(route, res, sess.sessionStartSec, sess.sessionEndSec);
    const useIb = Boolean(ib && ib.complete);
    const sig = useIb
      ? `${ib.sig}|${tickSignatureFor(res, sess.sessionEndSec)}`
      : `chart|${chartBarsSignature(sess.bars)}`;

    const core = memoProfile(`svp|${route.query}|${state.timeframe}|${sess.key}|${cfgKey}`, sig, () => {
      let bars = sess.bars;
      if (useIb) {
        let fine = sliceBarsByTime(ib.parts, sess.sessionStartSec, sess.sessionEndSec);
        if (needsRthFilter) fine = fine.filter(b => getPeriodSessionInfo(b.time, route.type, mode, period).inSession);
        if (fine.length) bars = fine;
      }

      let minP = Infinity, maxP = -Infinity;
      for (const c of bars) {
        if (c.low < minP) minP = c.low;
        if (c.high > maxP) maxP = c.high;
      }
      if (!(maxP > minP)) return null;

      const numRows = cfg.rows || 60;
      const step = (maxP - minP) / numRows;
      const bins = new Array(numRows).fill(0);
      accumulateIntrabarVolume(bins, bars, minP, step, numRows, route, useIb ? res : null);

      const va = computeValueArea(bins, cfg.vaPercent);
      return {
        minP, maxP, step, bins, maxVol: va.maxVal,
        pocPrice: minP + (va.pocIdx + 0.5) * step,
        vahPrice: minP + (va.highVaIdx + 1) * step,
        valPrice: minP + va.lowVaIdx * step,
        lowVaIdx: va.lowVaIdx, highVaIdx: va.highVaIdx, cfg,
        precision: useIb ? res.id : "gráfico"
      };
    });
    return core ? { ...sess, ...core } : null;
  }).filter(Boolean);
}

const TPO_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function computeTpoMarketProfiles(ind) {
  const cfg = { ...DEFAULT_TPO_CONFIG, ...ind };
  const period = cfg.sessionPeriod || "D";
  const sessions = getVisibleSessions(cfg.maxSessions || 10, cfg.stockSessionMode || "ETH", period);
  if (!sessions.length) return [];

  const route = resolveSymbolRouting(state.symbol);
  const mode = cfg.stockSessionMode || "ETH";
  const rangeStart = sessions[0].sessionStartSec;
  const rangeEnd = sessions[sessions.length - 1].sessionEndSec;
  const bracketSec = period === "M" ? 86400 : (period === "W" ? 14400 : 1800);
  // La resolución fina nunca supera el tamaño del bracket (30 min en sesiones diarias).
  const res = pickIntrabarRes(rangeEnd - rangeStart, route.type, Math.min(bracketSec, 3600));
  const isIntradayChart = !["1D", "1W", "1M", "1Y"].includes(state.timeframe);
  const needsRthFilter = route.type === "stock" && mode === "RTH" && period !== "D" && isIntradayChart;
  const cfgKey = JSON.stringify(cfg);

  return sessions.map((sess, sIdx) => {
    const ib = getIntrabarRange(route, res, sess.sessionStartSec, sess.sessionEndSec);
    const useIb = Boolean(ib && ib.complete);
    const sig = useIb ? ib.sig : `chart|${chartBarsSignature(sess.bars)}`;

    const core = memoProfile(`tpo|${route.query}|${state.timeframe}|${sess.key}|${cfgKey}`, sig, () => {
      let rawBars = sess.bars;
      if (useIb) {
        let fine = sliceBarsByTime(ib.parts, sess.sessionStartSec, sess.sessionEndSec);
        if (needsRthFilter) fine = fine.filter(b => getPeriodSessionInfo(b.time, route.type, mode, period).inSession);
        if (fine.length >= rawBars.length) rawBars = fine;
      }
      return buildTpoCore(sess, rawBars, cfg, bracketSec);
    });
    if (!core) return null;

    // Las zonas "single print" se marcan mitigadas si alguna sesión posterior las tocó.
    const singlePrintZones = core.singlePrintZones.map(z => {
      let mitigated = false;
      if (cfg.extendUnmitigated) {
        for (let j = sIdx + 1; j < sessions.length && !mitigated; j++) {
          mitigated = sessions[j].bars.some(fb => fb.low <= z.high && fb.high >= z.low);
        }
      }
      return { ...z, mitigated };
    });
    return { ...sess, ...core, singlePrintZones };
  }).filter(Boolean);
}

function buildTpoCore(sess, rawBars, cfg, bracketSec) {
  {
    const periodMap = new Map();
    rawBars.forEach(b => {
      const slot = Math.floor((b.time - sess.sessionStartSec) / bracketSec);
      if (!periodMap.has(slot)) {
        periodMap.set(slot, { high: b.high, low: b.low, slot });
      } else {
        const p = periodMap.get(slot);
        if (b.high > p.high) p.high = b.high;
        if (b.low < p.low) p.low = b.low;
      }
    });

    const periods = Array.from(periodMap.values()).sort((a, b) => a.slot - b.slot);
    if (!periods.length) return null;

    let minP = Infinity, maxP = -Infinity;
    periods.forEach(p => {
      if (p.low < minP) minP = p.low;
      if (p.high > maxP) maxP = p.high;
    });
    if (maxP <= minP) return null;

    const numRows = cfg.rows || 48;
    const step = (maxP - minP) / numRows;
    const rowLetters = Array.from({ length: numRows }, () => []);

    periods.forEach((p, idx) => {
      const letter = TPO_LETTERS[idx % TPO_LETTERS.length];
      const lowIdx = Math.max(0, Math.floor((p.low - minP) / step));
      const highIdx = Math.min(numRows - 1, Math.floor((p.high - minP) / step));
      for (let r = lowIdx; r <= highIdx; r++) {
        rowLetters[r].push(letter);
      }
    });

    const counts = rowLetters.map(arr => arr.length);
    let pocIdx = 0, maxCount = 0, totalTpos = 0;
    counts.forEach((cnt, idx) => {
      totalTpos += cnt;
      if (cnt > maxCount) { maxCount = cnt; pocIdx = idx; }
    });

    const targetVaTpos = totalTpos * ((cfg.vaPercent || 70) / 100);
    let currentVa = counts[pocIdx];
    let lowVaIdx = pocIdx, highVaIdx = pocIdx;
    while (currentVa < targetVaTpos && (lowVaIdx > 0 || highVaIdx < numRows - 1)) {
      const upCnt = highVaIdx < numRows - 1 ? counts[highVaIdx + 1] : -1;
      const downCnt = lowVaIdx > 0 ? counts[lowVaIdx - 1] : -1;
      if (upCnt >= downCnt && highVaIdx < numRows - 1) {
        highVaIdx++;
        currentVa += counts[highVaIdx];
      } else if (lowVaIdx > 0) {
        lowVaIdx--;
        currentVa += counts[lowVaIdx];
      } else break;
    }

    const ibPeriods = periods.slice(0, 2);
    const ibHigh = Math.max(...ibPeriods.map(p => p.high));
    const ibLow = Math.min(...ibPeriods.map(p => p.low));

    let bottomSingles = 0;
    while (bottomSingles < numRows && counts[bottomSingles] === 1) bottomSingles++;
    const buyingTailEndIdx = bottomSingles >= 2 ? bottomSingles - 1 : -1;

    let topSingles = 0;
    while (topSingles < numRows && counts[numRows - 1 - topSingles] === 1) topSingles++;
    const sellingTailStartIdx = topSingles >= 2 ? numRows - topSingles : numRows;

    const singlePrintZones = [];
    let r = Math.max(0, buyingTailEndIdx + 1);
    const upperLimit = Math.min(numRows - 1, sellingTailStartIdx - 1);
    while (r <= upperLimit) {
      if (counts[r] === 1) {
        let endR = r;
        while (endR + 1 <= upperLimit && counts[endR + 1] === 1) endR++;
        const zLow = minP + r * step;
        const zHigh = minP + (endR + 1) * step;
        singlePrintZones.push({ low: zLow, high: zHigh });
        r = endR + 1;
      } else {
        r++;
      }
    }

    return {
      minP, maxP, step, rowLetters, counts, maxCount,
      pocPrice: minP + (pocIdx + 0.5) * step,
      vahPrice: minP + (highVaIdx + 1) * step,
      valPrice: minP + lowVaIdx * step,
      lowVaIdx, highVaIdx,
      ibHigh, ibLow,
      buyingTail: buyingTailEndIdx >= 0 ? { low: minP, high: minP + (buyingTailEndIdx + 1) * step } : null,
      sellingTail: sellingTailStartIdx < numRows ? { low: minP + sellingTailStartIdx * step, high: maxP } : null,
      singlePrintZones,
      cfg
    };
  }
}

// ============================================================================
// 11. CUENTA REGRESIVA ALINEADA CON HORARIO AMPLIADO ETH
// ============================================================================
function getNextCandleCloseTimestamp(lastBarTime, tf) {
  const nowSec = Math.floor(Date.now() / 1000);
  const route = resolveSymbolRouting(state.symbol);

  if (route.type === "stock" && ["30m", "1h", "4h"].includes(tf)) {
    const activeBucket = getTradingViewEthStockBucket(Math.max(nowSec, lastBarTime), tf);
    return activeBucket.end;
  }

  const d = new Date(nowSec * 1000);
  if (tf === "1Y") {
    return Math.floor(Date.UTC(d.getUTCFullYear() + 1, 0, 1) / 1000);
  }
  if (tf === "1M") {
    return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) / 1000);
  }
  if (tf === "1W") {
    const day = d.getUTCDay();
    const daysUntilNextMon = day === 0 ? 1 : (8 - day);
    return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + daysUntilNextMon) / 1000);
  }
  if (tf === "1D") {
    const nextMidnightUtc = Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) / 1000);
    return (lastBarTime + 86400 > nowSec) ? (lastBarTime + 86400) : nextMidnightUtc;
  }

  const tfSec = getTimeframeSeconds(tf);
  if (lastBarTime + tfSec > nowSec) {
    return lastBarTime + tfSec;
  }
  return (Math.floor(nowSec / tfSec) + 1) * tfSec;
}

function getCandleCountdownString() {
  if (!state.candles.length) return "";
  const last = state.candles[state.candles.length - 1];
  const nowSec = Math.floor(Date.now() / 1000);
  const closeSec = getNextCandleCloseTimestamp(last.time, state.timeframe);

  const rem = Math.max(0, closeSec - nowSec);
  const days = Math.floor(rem / 86400);
  const hrs = Math.floor((rem % 86400) / 3600);
  const mins = Math.floor((rem % 3600) / 60);
  const secs = rem % 60;
  const pad = n => String(n).padStart(2, "0");

  if (days > 0) return `${days}d ${pad(hrs)}:${pad(mins)}`;
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function drawCurrentPriceCountdownBadge(canvasRect) {
  if (!state.candles.length) return;
  const last = state.candles[state.candles.length - 1];
  const mainSeries = getActiveMainSeries();
  const y = mainSeries.priceToCoordinate(last.close);
  if (y === null || y < 6 || y > canvasRect.height - 26) return;

  const isUp = last.close >= last.open;
  const bgCol = isUp ? "#1f7a68" : "#4a505d";
  const priceStr = last.close.toFixed(2).replace(".", ",");
  const timerStr = getCandleCountdownString();

  const paneW = typeof chart.paneSize === "function"
    ? chart.paneSize().width
    : (canvasRect.width - 62);

  const badgeX = paneW + 2;
  const badgeW = 54;
  const badgeH = 28;
  const badgeY = Math.max(2, Math.min(canvasRect.height - badgeH - 2, y - 10));

  ctx.save();
  ctx.fillStyle = bgCol;
  ctx.beginPath();
  ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 10px monospace";
  ctx.fillText(priceStr, badgeX + 3, badgeY + 11, badgeW - 5);

  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.font = "9px monospace";
  ctx.fillText(timerStr, badgeX + 3, badgeY + 22, badgeW - 5);
  ctx.restore();
}

// ============================================================================
// 12. MOTOR DE COORDENADAS CON PROYECCIÓN FUTURA E IMÁN (CTRL / BOTÓN)
// ============================================================================
function xToChartPoint(x, y) {
  const ts = chart.timeScale();
  const price = getActiveMainSeries().coordinateToPrice(y);
  if (!state.candles.length || price === null) return null;

  const logical = ts.coordinateToLogical(x);
  if (logical === null) return null;

  const roundedIdx = Math.round(logical);
  const lastIdx = state.candles.length - 1;

  if (roundedIdx <= lastIdx) {
    const safeIdx = Math.max(0, roundedIdx);
    return { time: state.candles[safeIdx].time, futureBars: 0, price };
  } else {
    return { time: state.candles[lastIdx].time, futureBars: roundedIdx - lastIdx, price };
  }
}

function chartPointToX(pt) {
  if (!pt || !state.candles.length) return null;
  const ts = chart.timeScale();
  const lastIdx = state.candles.length - 1;

  let baseIdx = state.candles.findIndex(c => c.time >= pt.time);
  if (baseIdx === -1) baseIdx = lastIdx;
  const targetLogical = baseIdx + (pt.futureBars || 0);

  const coord = ts.logicalToCoordinate(targetLogical);
  if (coord !== null) return coord;

  const logicalRange = ts.getVisibleLogicalRange();
  if (!logicalRange) return null;
  const width = overlayCanvas.getBoundingClientRect().width - 60;
  const barWidth = width / Math.max(1, logicalRange.to - logicalRange.from);
  return (targetLogical - logicalRange.from) * barWidth;
}

function getEffectiveTimeForFilter(pt) {
  if (!pt || !state.candles.length) return 0;
  if (!pt.futureBars) return pt.time;
  const last = state.candles[state.candles.length - 1];
  const prev = state.candles[state.candles.length - 2] || last;
  const stepSec = Math.max(60, last.time - prev.time);
  return last.time + pt.futureBars * stepSec;
}

function getMovingAverageCandidatesAtIdx(idx) {
  const out = [];
  if (idx < 0 || idx >= state.candles.length) return out;
  const prof = getCurrentProfile();
  const group = prof.indicators.find(i => i.type === "MA_GROUP" && i.visible !== false);
  if (!group || !Array.isArray(group.items)) return out;

  const targetTime = state.candles[idx].time;
  group.items.forEach(maItem => {
    if (maItem.visible === false) return;
    const period = maItem.period || 20;
    if (idx < period - 1) return;
    let val = null;
    if (maItem.type === "SMA") {
      let sum = 0;
      for (let k = idx - period + 1; k <= idx; k++) sum += state.candles[k].close;
      val = sum / period;
    } else {
      const kMult = 2 / (period + 1);
      let ema = state.candles[0].close;
      for (let k = 1; k <= idx; k++) {
        ema = state.candles[k].close * kMult + ema * (1 - kMult);
      }
      val = ema;
    }
    if (val !== null && Number.isFinite(val)) {
      out.push({
        price: val,
        label: `${maItem.type} ${period}`,
        color: maItem.color || "#ffffff",
        time: targetTime
      });
    }
  });
  return out;
}

function applyMagnet(x, y, rawPt, forceCtrl = false) {
  const ohlcActive = state.magnetEnabled || state.ctrlPressed || forceCtrl;
  state.maSnapPoint = null;

  if (!rawPt || !state.candles.length || rawPt.futureBars > 0) {
    updateMagnetIndicator(ohlcActive);
    return rawPt;
  }

  let idx = state.candles.findIndex(c => c.time >= rawPt.time);
  if (idx === -1) idx = state.candles.length - 1;
  const bar = state.candles[idx];
  const mainSeries = getActiveMainSeries();

  // 1. Imantación libre a Medias Móviles (activa al desplazar el cursor sobre las líneas)
  const maCandidates = getMovingAverageCandidatesAtIdx(idx);
  let bestMa = null;
  let bestMaDist = Infinity;
  maCandidates.forEach(mc => {
    const py = mainSeries.priceToCoordinate(mc.price);
    if (py !== null) {
      const dist = Math.abs(py - y);
      if (dist < bestMaDist) {
        bestMaDist = dist;
        bestMa = mc;
      }
    }
  });

  // 2. Imantación a OHLC de velas cuando el imán manual o Ctrl están activos
  let bestOhlcPrice = rawPt.price;
  let bestOhlcDist = Infinity;
  if (ohlcActive) {
    [bar.open, bar.high, bar.low, bar.close].forEach(p => {
      const py = mainSeries.priceToCoordinate(p);
      if (py !== null) {
        const dist = Math.abs(py - y);
        if (dist < bestOhlcDist) {
          bestOhlcDist = dist;
          bestOhlcPrice = p;
        }
      }
    });
  }

  const maSnapThreshold = ohlcActive ? 35 : 14;
  if (bestMa && bestMaDist <= maSnapThreshold && (!ohlcActive || bestMaDist <= bestOhlcDist)) {
    state.maSnapPoint = bestMa;
    updateMagnetIndicator(true, `🧲 ${bestMa.label} (${bestMa.price.toFixed(2)})`);
    return { time: bar.time, futureBars: 0, price: bestMa.price };
  }

  if (ohlcActive && (state.ctrlPressed || forceCtrl || bestOhlcDist <= 55)) {
    updateMagnetIndicator(true, "🧲 Imán OHLC activo");
    return { time: bar.time, futureBars: 0, price: bestOhlcPrice };
  }

  updateMagnetIndicator(ohlcActive);
  return rawPt;
}

function updateMagnetIndicator(show, text = "🧲 Imán activo (Ctrl)") {
  const pill = document.getElementById("magnetIndicator");
  if (!pill) return;
  pill.textContent = text;
  pill.classList.toggle("hidden", !show);
}

// ============================================================================
// 13. CÁLCULO DE ANCHORED VWAP COMO HERRAMIENTA DE DIBUJO
// ============================================================================
function calculateDrawingAVWAP(d) {
  if (!state.candles.length) return null;
  const anchorTime = d.pt?.time || d.anchorTime;
  const key = `avwap|${d.id || "_"}|${state.symbol}|${state.timeframe}|${anchorTime}|${d.source || "hlc3"}`;
  return memoProfile(key, chartBarsSignature(state.candles), () => computeDrawingAVWAP(d, anchorTime));
}

function computeDrawingAVWAP(d, anchorTime) {
  const startIdx = state.candles.findIndex(c => c.time >= anchorTime);
  if (startIdx === -1) return null;

  const src = d.source || "hlc3";
  let cumPV = 0, cumV = 0, cumP2V = 0;
  const points = [];

  for (let i = startIdx; i < state.candles.length; i++) {
    const c = state.candles[i];
    let p = (c.high + c.low + c.close) / 3;
    if (src === "close") p = c.close;
    else if (src === "hl2") p = (c.high + c.low) / 2;
    else if (src === "ohlc4") p = (c.open + c.high + c.low + c.close) / 4;

    const v = c.volume || 1;
    cumPV += p * v;
    cumV += v;
    cumP2V += p * p * v;

    const vwap = cumPV / cumV;
    const variance = Math.max(0, cumP2V / cumV - vwap * vwap);
    const std = Math.sqrt(variance);

    points.push({
      time: c.time,
      vwap,
      u1: vwap + std,
      l1: vwap - std,
      u2: vwap + 2 * std,
      l2: vwap - 2 * std
    });
  }
  return { anchorCandle: state.candles[startIdx], points };
}

// ============================================================================
// 14. CÁLCULO DE FRVP DE ALTA PRECISIÓN (SOPORTE COMPLETO EN 1W / 1M / 1Y Y 1 SOLA VELA)
// ============================================================================
function getSubTimeframeForFRVP(tf, spanSec) {
  if (tf === "1m" || tf === "5m") return { bin: "1m", alp: "1Min" };
  if (tf === "15m" || tf === "30m") return { bin: "1m", alp: "1Min" };
  if (tf === "1h") return { bin: "5m", alp: "5Min" };
  if (tf === "4h") return spanSec > 35 * 86400 ? { bin: "15m", alp: "15Min" } : { bin: "5m", alp: "5Min" };
  if (tf === "1D") return spanSec > 180 * 86400 ? { bin: "1h", alp: "1Hour" } : { bin: "15m", alp: "15Min" };
  return { bin: "1h", alp: "1Hour" };
}

async function ensureFRVPSubBars(startSec, endSec) {
  const route = resolveSymbolRouting(state.symbol);
  const spanSec = Math.max(3600, endSec - startSec);
  const subTf = spanSec > 120 * 86400
    ? { bin: "1h", alp: "1Hour" }
    : getSubTimeframeForFRVP(state.timeframe, spanSec);
  const cacheKey = `${route.query}_${subTf.bin}_${Math.floor(startSec / 3600)}_${Math.floor(endSec / 3600)}`;

  if (state.frvpSubCache.has(cacheKey)) return state.frvpSubCache.get(cacheKey);
  if (state.frvpPendingFetches.has(cacheKey)) return null;

  state.frvpPendingFetches.add(cacheKey);
  try {
    let subBars = [];
    if (route.type === "crypto") {
      const startMs = startSec * 1000;
      const endMs = (endSec + getTimeframeSeconds(state.timeframe)) * 1000;
      let cursor = startMs;
      let guard = 0;
      while (cursor < endMs && guard < 8) {
        guard++;
        const url = `https://api.binance.com/api/v3/klines?symbol=${route.query}&interval=${subTf.bin}&startTime=${cursor}&endTime=${endMs}&limit=1000`;
        const res = await fetch(url);
        if (!res.ok) break;
        const raw = await res.json();
        if (!raw.length) break;
        raw.forEach(k => {
          subBars.push({
            time: Math.floor(k[0] / 1000),
            open: parseFloat(k[1]), high: parseFloat(k[2]),
            low: parseFloat(k[3]), close: parseFloat(k[4]), volume: parseFloat(k[5])
          });
        });
        cursor = raw[raw.length - 1][0] + 1;
        if (raw.length < 1000) break;
      }
    } else if (state.apis.alpacaKey) {
      const headers = { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
      const sIso = new Date(startSec * 1000).toISOString();
      const eIso = new Date(Math.min(Date.now(), (endSec + getTimeframeSeconds(state.timeframe)) * 1000)).toISOString();
      let pageToken = null;
      let page = 0;
      while (page < 8) {
        page++;
        let url = `https://data.alpaca.markets/v2/stocks/${encodeURIComponent(route.query)}/bars?timeframe=${subTf.alp}&start=${sIso}&end=${eIso}&limit=10000&sort=asc&feed=iex&adjustment=split`;
        if (pageToken) url += `&page_token=${encodeURIComponent(pageToken)}`;
        const res = await alpacaFetch(url, { headers }, 1);
        if (!res.ok) break;
        const json = await res.json();
        (json.bars || []).forEach(b => {
          subBars.push({
            time: Math.floor(new Date(b.t).getTime() / 1000),
            open: b.o, high: b.h, low: b.l, close: b.c, volume: b.v
          });
        });
        pageToken = json.next_page_token;
        if (!pageToken) break;
      }
    }

    if (subBars.length > 0) {
      state.frvpSubCache.set(cacheKey, subBars);
      requestRedraw();
    }
    return subBars;
  } catch (err) {
    console.warn("Sub-bars FRVP fallback:", err);
    return null;
  } finally {
    state.frvpPendingFetches.delete(cacheKey);
  }
}

// Vela más cercana a un instante (búsqueda binaria: las velas están ordenadas).
function findCandleIndexAtTime(effTime) {
  const n = state.candles.length;
  if (!n) return -1;
  const i = lowerBoundByTime(state.candles, effTime);
  if (i <= 0) return 0;
  if (i >= n) return n - 1;
  return (effTime - state.candles[i - 1].time) <= (state.candles[i].time - effTime) ? i - 1 : i;
}

function calculateFRVP(d) {
  if (!state.candles.length) return null;
  const pt1 = d.pt1 || { time: d.t1, futureBars: 0 };
  const pt2 = d.pt2 || { time: d.t2, futureBars: 0 };
  const eff1 = getEffectiveTimeForFilter(pt1);
  const eff2 = getEffectiveTimeForFilter(pt2);
  const startEff = Math.min(eff1, eff2);
  const endEff = Math.max(eff1, eff2);

  const idx1 = findCandleIndexAtTime(startEff);
  const idx2 = findCandleIndexAtTime(endEff);
  const isSingleCandle = idx1 !== -1 && idx1 === idx2;

  let visibleSlice = [];
  if (isSingleCandle) {
    visibleSlice = [state.candles[idx1]];
  } else {
    const loIdx = Math.max(0, Math.min(idx1, idx2));
    const hiIdx = Math.min(state.candles.length - 1, Math.max(idx1, idx2));
    if (loIdx >= 0 && hiIdx >= loIdx) {
      visibleSlice = state.candles.slice(loIdx, hiIdx + 1);
    } else {
      visibleSlice = state.candles.filter(c => c.time >= startEff && c.time <= endEff);
    }
  }

  if (!visibleSlice.length) return null;

  const cfg = { ...DEFAULT_FRVP_CONFIG, ...(d.config || state.frvpDefault) };
  const route = resolveSymbolRouting(state.symbol);
  const tfSec = getTimeframeSeconds(state.timeframe);
  // Rango exacto cubierto por las velas marcadas: desde la apertura de la primera
  // hasta el cierre de la última.
  const rangeStart = visibleSlice[0].time;
  const rangeEnd = visibleSlice[visibleSlice.length - 1].time + tfSec;
  const res = pickIntrabarRes(rangeEnd - rangeStart, route.type);

  // Mientras se arrastra (vista previa) o si el gráfico ya es de 1 minuto, se usan
  // las propias velas del gráfico; en el resto, velas finas de 1m (o la mínima posible).
  let ib = null;
  if (!d.preview && tfSec > res.sec) ib = getIntrabarRange(route, res, rangeStart, rangeEnd);
  const useIb = Boolean(ib && ib.complete);
  const sig = useIb
    ? `${ib.sig}|${tickSignatureFor(res, rangeEnd)}`
    : `chart|${chartBarsSignature(visibleSlice)}`;
  const key = `frvp|${d.id || "_"}|${route.query}|${state.timeframe}|${rangeStart}|${rangeEnd}|${JSON.stringify(cfg)}`;

  const core = memoProfile(key, sig, () => {
    let bars = visibleSlice;
    if (useIb) {
      const fine = sliceBarsByTime(ib.parts, rangeStart, rangeEnd);
      if (fine.length) bars = fine;
    }
    const fineData = bars !== visibleSlice;

    let minP = Infinity, maxP = -Infinity;
    for (const c of bars) {
      if (c.low < minP) minP = c.low;
      if (c.high > maxP) maxP = c.high;
    }
    if (!(maxP > minP)) return null;

    const numRows = cfg.rows || 100;
    const step = (maxP - minP) / numRows;
    const bins = new Array(numRows).fill(0);

    if (fineData) {
      // Velas finas + ticks en vivo: reparto exacto por solapamiento de precio.
      accumulateIntrabarVolume(bins, bars, minP, step, numRows, route, res);
    } else {
      // Sin datos finos (mientras cargan o en vista previa): aproximación con las
      // velas del gráfico, cargando más volumen en el cuerpo que en las mechas.
      bars.forEach(c => {
        const vol = Number(c.volume) > 0 ? Number(c.volume) : 1;
        const lowIdx = Math.max(0, Math.floor((c.low - minP) / step));
        const highIdx = Math.min(numRows - 1, Math.floor((c.high - minP) / step));
        const bodyLow = Math.min(c.open, c.close);
        const bodyHigh = Math.max(c.open, c.close);
        const bLowIdx = Math.max(lowIdx, Math.floor((bodyLow - minP) / step));
        const bHighIdx = Math.min(highIdx, Math.floor((bodyHigh - minP) / step));
        const totalSpan = highIdx - lowIdx + 1;
        const bodySpan = Math.max(1, bHighIdx - bLowIdx + 1);
        const wickVol = (vol * 0.35) / totalSpan;
        const bodyVol = (vol * 0.65) / bodySpan;
        for (let i = lowIdx; i <= highIdx; i++) bins[i] += wickVol;
        for (let i = bLowIdx; i <= bHighIdx; i++) bins[i] += bodyVol;
      });
    }

    const va = computeValueArea(bins, cfg.vaPercent);
    if (va.maxVal <= 0) return null;
    return {
      minP, maxP, step, bins, maxVol: va.maxVal,
      pocPrice: minP + (va.pocIdx + 0.5) * step,
      vahPrice: minP + (va.highVaIdx + 1) * step,
      valPrice: minP + va.lowVaIdx * step,
      lowVaIdx: va.lowVaIdx, highVaIdx: va.highVaIdx, cfg,
      precision: fineData ? res.id : "gráfico"
    };
  });
  if (!core) return null;

  return {
    pt1, pt2, isSingleCandle, singleCandleTime: isSingleCandle ? visibleSlice[0].time : null,
    ...core
  };
}

// ============================================================================
// 15. RENDERIZADO EN CANVAS (SVP, TPO + TAILS, DIBUJOS MULTI-TF Y ALERTAS)
// ============================================================================
function hexToRgba(hex, alpha) {
  const clean = (hex || "#4299e1").replace("#", "");
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

let lastYScaleCheck = "";
let lastTimerTick = "";
function startRenderLoop() {
  function tick() {
    const mainSeries = getActiveMainSeries();
    const topP = mainSeries.coordinateToPrice(10);
    const botP = mainSeries.coordinateToPrice(300);
    const timerNow = getCandleCountdownString();
    const sig = `${topP?.toFixed(4)}_${botP?.toFixed(4)}`;
    if (sig !== lastYScaleCheck || timerNow !== lastTimerTick) {
      lastYScaleCheck = sig;
      lastTimerTick = timerNow;
      renderOverlay();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

let redrawQueued = false;
function requestRedraw() {
  if (redrawQueued) return;
  redrawQueued = true;
  requestAnimationFrame(() => {
    redrawQueued = false;
    renderOverlay();
  });
}

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const rect = overlayCanvas.getBoundingClientRect();
  overlayCanvas.width = rect.width * dpr;
  overlayCanvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  requestRedraw();
}

function drawHandle(x, y, fill = "#0b0e14", stroke = "#4299e1") {
  if (x === null || y === null) return;
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function renderSessionIndicators(plotRightX, canvasHeight) {
  const prof = getCurrentProfile();
  const mainSeries = getActiveMainSeries();
  const tfSec = getTimeframeSeconds(state.timeframe);

  const svpInd = prof.indicators.find(i => i.type === "SVP" && i.visible !== false && isVisibleInTimeframe(i));
  if (svpInd) {
    const profiles = computeSessionVolumeProfiles(svpInd);
    profiles.forEach((vp, idx) => {
      const nextSess = profiles[idx + 1];
      const xStart = chartPointToX({ time: vp.firstCandleTime, futureBars: 0 });
      const xEnd = nextSess
        ? chartPointToX({ time: nextSess.firstCandleTime, futureBars: 0 })
        : Math.min(plotRightX, chartPointToX({ time: vp.lastCandleTime + tfSec, futureBars: 0 }) || plotRightX);

      if (xStart === null || xEnd === null) return;
      const sessWidth = Math.max(18, xEnd - xStart);
      const maxBarW = sessWidth * ((vp.cfg.widthPercent || 45) / 100);

      if (vp.cfg.showSessionDividers) {
        ctx.strokeStyle = "rgba(120, 123, 134, 0.22)";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(xStart, 0);
        ctx.lineTo(xStart, canvasHeight);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      for (let i = 0; i < vp.bins.length; i++) {
        const vol = vp.bins[i];
        if (vol <= 0) continue;
        const pBot = vp.minP + i * vp.step;
        const pTop = pBot + vp.step;
        const yTop = mainSeries.priceToCoordinate(pTop);
        const yBot = mainSeries.priceToCoordinate(pBot);
        if (yTop === null || yBot === null) continue;

        const barH = Math.max(1, Math.abs(yBot - yTop) - 0.5);
        const barW = (vol / vp.maxVol) * maxBarW;
        const inVA = i >= vp.lowVaIdx && i <= vp.highVaIdx;

        ctx.fillStyle = inVA
          ? hexToRgba(vp.cfg.vaColor || "#2962ff", vp.cfg.vaOpacity ?? 0.42)
          : hexToRgba(vp.cfg.outVaColor || "#4a5568", vp.cfg.outVaOpacity ?? 0.28);
        ctx.fillRect(xStart, yTop, barW, barH);
      }

      if (vp.cfg.showVah) {
        const yVah = mainSeries.priceToCoordinate(vp.vahPrice);
        if (yVah !== null) {
          ctx.strokeStyle = vp.cfg.vahColor || "#d1d4dc";
          ctx.lineWidth = vp.cfg.vahLineWidth || 1;
          ctx.setLineDash(getCanvasLineDash(vp.cfg.vahLineStyle || "dotted"));
          ctx.beginPath(); ctx.moveTo(xStart, yVah); ctx.lineTo(xEnd, yVah); ctx.stroke();
        }
      }
      if (vp.cfg.showVal) {
        const yVal = mainSeries.priceToCoordinate(vp.valPrice);
        if (yVal !== null) {
          ctx.strokeStyle = vp.cfg.valColor || "#d1d4dc";
          ctx.lineWidth = vp.cfg.valLineWidth || 1;
          ctx.setLineDash(getCanvasLineDash(vp.cfg.valLineStyle || "dotted"));
          ctx.beginPath(); ctx.moveTo(xStart, yVal); ctx.lineTo(xEnd, yVal); ctx.stroke();
        }
      }
      if (vp.cfg.showPoc) {
        const yPoc = mainSeries.priceToCoordinate(vp.pocPrice);
        if (yPoc !== null) {
          ctx.strokeStyle = vp.cfg.pocColor || "#f23645";
          ctx.lineWidth = vp.cfg.pocLineWidth || 1.5;
          ctx.setLineDash(getCanvasLineDash(vp.cfg.pocLineStyle || "solid"));
          ctx.beginPath();
          ctx.moveTo(xStart, yPoc);
          ctx.lineTo(vp.cfg.extendPoc ? plotRightX : xEnd, yPoc);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
    });
  }

  const tpoInd = prof.indicators.find(i => i.type === "TPO" && i.visible !== false && isVisibleInTimeframe(i));
  if (tpoInd) {
    const profiles = computeTpoMarketProfiles(tpoInd);
    profiles.forEach((tp, idx) => {
      const nextSess = profiles[idx + 1];
      const xStart = chartPointToX({ time: tp.firstCandleTime, futureBars: 0 });
      const xEnd = nextSess
        ? chartPointToX({ time: nextSess.firstCandleTime, futureBars: 0 })
        : Math.min(plotRightX, chartPointToX({ time: tp.lastCandleTime + tfSec, futureBars: 0 }) || plotRightX);

      if (xStart === null || xEnd === null) return;
      const sessWidth = Math.max(20, xEnd - xStart);
      const maxProfileW = sessWidth * ((tp.cfg.widthPercent || 52) / 100);

      if (tp.cfg.showImbalances !== false) {
        tp.singlePrintZones.forEach(sp => {
          const yTop = mainSeries.priceToCoordinate(sp.high);
          const yBot = mainSeries.priceToCoordinate(sp.low);
          if (yTop === null || yBot === null) return;
          const spRight = (!sp.mitigated && tp.cfg.extendUnmitigated) ? plotRightX : xEnd;
          const h = Math.max(2, yBot - yTop);
          ctx.fillStyle = hexToRgba(tp.cfg.singlePrintColor || "#ecc94b", tp.cfg.singlePrintOpacity ?? 0.24);
          ctx.fillRect(xStart, yTop, spRight - xStart, h);
          ctx.strokeStyle = hexToRgba(tp.cfg.singlePrintColor || "#ecc94b", 0.65);
          ctx.lineWidth = 0.8;
          ctx.setLineDash([2, 2]);
          ctx.strokeRect(xStart, yTop, spRight - xStart, h);
          ctx.setLineDash([]);
        });
      }

      if (tp.cfg.showTails !== false) {
        if (tp.buyingTail) {
          const yTop = mainSeries.priceToCoordinate(tp.buyingTail.high);
          const yBot = mainSeries.priceToCoordinate(tp.buyingTail.low);
          if (yTop !== null && yBot !== null) {
            ctx.fillStyle = hexToRgba(tp.cfg.tailBuyColor || "#089981", 0.26);
            ctx.fillRect(xStart, yTop, xEnd - xStart, Math.max(3, yBot - yTop));
          }
        }
        if (tp.sellingTail) {
          const yTop = mainSeries.priceToCoordinate(tp.sellingTail.high);
          const yBot = mainSeries.priceToCoordinate(tp.sellingTail.low);
          if (yTop !== null && yBot !== null) {
            ctx.fillStyle = hexToRgba(tp.cfg.tailSellColor || "#f23645", 0.26);
            ctx.fillRect(xStart, yTop, xEnd - xStart, Math.max(3, yBot - yTop));
          }
        }
      }

      for (let i = 0; i < tp.counts.length; i++) {
        const cnt = tp.counts[i];
        if (cnt <= 0) continue;
        const pBot = tp.minP + i * tp.step;
        const pTop = pBot + tp.step;
        const yTop = mainSeries.priceToCoordinate(pTop);
        const yBot = mainSeries.priceToCoordinate(pBot);
        if (yTop === null || yBot === null) continue;

        const rowH = Math.max(1.5, Math.abs(yBot - yTop) - 0.5);
        const rowW = (cnt / tp.maxCount) * maxProfileW;
        const inVA = i >= tp.lowVaIdx && i <= tp.highVaIdx;

        ctx.fillStyle = inVA
          ? hexToRgba(tp.cfg.vaColor || "#26a69a", tp.cfg.vaOpacity ?? 0.42)
          : hexToRgba(tp.cfg.outVaColor || "#4a5568", tp.cfg.outVaOpacity ?? 0.25);
        ctx.fillRect(xStart, yTop, rowW, rowH);

        if (tp.cfg.showLetters && rowH >= 8 && maxProfileW >= 36) {
          ctx.fillStyle = "rgba(255,255,255,0.88)";
          ctx.font = "8px monospace";
          const txt = tp.rowLetters[i].join("");
          ctx.fillText(txt, xStart + 2, yBot - 1.5, maxProfileW);
        }
      }

      if (tp.cfg.showIB) {
        const yIbH = mainSeries.priceToCoordinate(tp.ibHigh);
        const yIbL = mainSeries.priceToCoordinate(tp.ibLow);
        if (yIbH !== null && yIbL !== null) {
          ctx.strokeStyle = tp.cfg.ibColor || "#63b3ed";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(xStart + 2, yIbH);
          ctx.lineTo(xStart + 2, yIbL);
          ctx.stroke();
        }
      }

      if (tp.cfg.showVah) {
        const yVah = mainSeries.priceToCoordinate(tp.vahPrice);
        if (yVah !== null) {
          ctx.strokeStyle = tp.cfg.vahColor || "#d1d4dc";
          ctx.lineWidth = tp.cfg.vahLineWidth || 1;
          ctx.setLineDash(getCanvasLineDash(tp.cfg.vahLineStyle || "dotted"));
          ctx.beginPath(); ctx.moveTo(xStart, yVah); ctx.lineTo(xEnd, yVah); ctx.stroke();
        }
      }
      if (tp.cfg.showVal) {
        const yVal = mainSeries.priceToCoordinate(tp.valPrice);
        if (yVal !== null) {
          ctx.strokeStyle = tp.cfg.valColor || "#d1d4dc";
          ctx.lineWidth = tp.cfg.valLineWidth || 1;
          ctx.setLineDash(getCanvasLineDash(tp.cfg.valLineStyle || "dotted"));
          ctx.beginPath(); ctx.moveTo(xStart, yVal); ctx.lineTo(xEnd, yVal); ctx.stroke();
        }
      }
      if (tp.cfg.showPoc) {
        const yPoc = mainSeries.priceToCoordinate(tp.pocPrice);
        if (yPoc !== null) {
          ctx.strokeStyle = tp.cfg.pocColor || "#ff9800";
          ctx.lineWidth = tp.cfg.pocLineWidth || 1.6;
          ctx.setLineDash(getCanvasLineDash(tp.cfg.pocLineStyle || "solid"));
          ctx.beginPath(); ctx.moveTo(xStart, yPoc); ctx.lineTo(xEnd, yPoc); ctx.stroke();
        }
      }
      ctx.setLineDash([]);
    });
  }
}

function renderOverlay() {
  const rect = overlayCanvas.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);
  const plotRightX = typeof chart.paneSize === "function"
    ? chart.paneSize().width
    : (rect.width - (chart.priceScale("right").width() || 62));

  renderSessionIndicators(plotRightX, rect.height);

  const mainSeries = getActiveMainSeries();
  const drawings = getCurrentDrawings().filter(d => isVisibleInTimeframe(d));
  const listToDraw = [...drawings];

  if (state.pendingPoint && state.mousePos) {
    const t = state.activeTool;
    if (t === "trendline") {
      const p2Prev = state.shiftPressed
        ? { ...state.mousePos, price: state.pendingPoint.price }
        : state.mousePos;
      listToDraw.push({ id: "_prev", type: "trendline", p1: state.pendingPoint, p2: p2Prev, preview: true });
    }
    else if (t === "rect") listToDraw.push({ id: "_prev", type: "rect", p1: state.pendingPoint, p2: state.mousePos, color: "#2962ff", opacity: 0.16, preview: true });
    else if (t === "fib") listToDraw.push({ id: "_prev", type: "fib", p1: state.pendingPoint, p2: state.mousePos, preview: true });
    else if (t === "frvp") listToDraw.push({ id: "_prev", type: "frvp", pt1: state.pendingPoint, pt2: state.mousePos, config: state.frvpDefault, preview: true });
    else if (t === "measure") listToDraw.push({ id: "_prev", type: "measure", p1: state.pendingPoint, p2: state.mousePos, preview: true });
  }
  if (state.measureBox) {
    listToDraw.push({ id: "_measure", type: "measure", p1: state.measureBox.p1, p2: state.measureBox.p2 });
  }

  listToDraw.forEach(d => {
    const isSel = d.id === state.selectedDrawingId;
    const style = d.lineStyle || (d.dashed ? "dashed" : "solid");

    if (d.type === "hline") {
      const y = mainSeries.priceToCoordinate(d.price);
      if (y === null) return;
      ctx.strokeStyle = d.color || "#4299e1";
      ctx.lineWidth = d.lineWidth || 1.4;
      ctx.setLineDash(getCanvasLineDash(style));
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(plotRightX, y); ctx.stroke();
      ctx.setLineDash([]);
      if (isSel) drawHandle(plotRightX * 0.5, y);
    }

    if (d.type === "hray") {
      const xStart = chartPointToX(d.pt);
      const y = mainSeries.priceToCoordinate(d.pt.price);
      if (xStart === null || y === null) return;
      const rayCol = d.color || "#4299e1";
      ctx.strokeStyle = rayCol;
      ctx.lineWidth = d.lineWidth || 1.4;
      ctx.setLineDash(getCanvasLineDash(style));
      ctx.beginPath(); ctx.moveTo(xStart, y); ctx.lineTo(plotRightX, y); ctx.stroke();
      ctx.setLineDash([]);
      if (isSel) {
        drawHandle(xStart, y, "#ffffff", rayCol);
        drawHandle((xStart + plotRightX) * 0.5, y);
      } else {
        ctx.fillStyle = rayCol;
        ctx.beginPath();
        ctx.arc(xStart, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (d.type === "trendline") {
      const x1 = chartPointToX(d.p1), y1 = mainSeries.priceToCoordinate(d.p1.price);
      const x2 = chartPointToX(d.p2), y2 = mainSeries.priceToCoordinate(d.p2.price);
      if (x1 === null || y1 === null || x2 === null || y2 === null) return;
      ctx.strokeStyle = d.color || "#63b3ed";
      ctx.lineWidth = d.lineWidth || 1.5;
      ctx.setLineDash(d.preview ? [4, 4] : getCanvasLineDash(style));
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.setLineDash([]);
      if (isSel) { drawHandle(x1, y1); drawHandle(x2, y2); }
    }

    if (d.type === "rect") {
      const x1 = chartPointToX(d.p1), y1 = mainSeries.priceToCoordinate(d.p1.price);
      const x2 = chartPointToX(d.p2), y2 = mainSeries.priceToCoordinate(d.p2.price);
      if (x1 === null || y1 === null || x2 === null || y2 === null) return;
      const left = Math.min(x1, x2), top = Math.min(y1, y2);
      const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
      const baseColor = d.color || "#2962ff";
      ctx.fillStyle = hexToRgba(baseColor, d.opacity ?? 0.16);
      ctx.fillRect(left, top, w, h);
      ctx.strokeStyle = baseColor;
      ctx.lineWidth = d.lineWidth || 1.2;
      ctx.setLineDash(getCanvasLineDash(style));
      ctx.strokeRect(left, top, w, h);
      ctx.setLineDash([]);
      if (isSel) {
        const midY = (y1 + y2) * 0.5;
        drawHandle(x1, y1);
        drawHandle(x2, y2);
        drawHandle(left, midY, "#2962ff", "#ffffff");
        drawHandle(left + w, midY, "#2962ff", "#ffffff");
      }
    }

    if (d.type === "fib") {
      const x1 = chartPointToX(d.p1), y1 = mainSeries.priceToCoordinate(d.p1.price);
      const x2 = chartPointToX(d.p2), y2 = mainSeries.priceToCoordinate(d.p2.price);
      if (x1 === null || y1 === null || x2 === null || y2 === null) return;
      const left = Math.min(x1, x2);
      const right = d.extendRight ? plotRightX : Math.max(x1, x2);
      const levels = [...(d.levels || [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1])].sort((a, b) => a - b);
      const useLog = d.logScale !== false && d.p1.price > 0 && d.p2.price > 0;
      const log1 = useLog ? Math.log(d.p1.price) : 0;
      const log2 = useLog ? Math.log(d.p2.price) : 0;
      const diff = d.p2.price - d.p1.price;

      ctx.strokeStyle = "rgba(140, 150, 170, 0.45)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

      ctx.setLineDash(getCanvasLineDash(style));
      levels.forEach(lvl => {
        const priceAtLvl = useLog
          ? Math.exp(log2 - (log2 - log1) * lvl)
          : (d.p2.price - diff * lvl);
        const yLvl = mainSeries.priceToCoordinate(priceAtLvl);
        if (yLvl === null) return;
        const col = (lvl === 0.5 || lvl === 0.618) ? "#f6ad55" : (d.color || "#63b3ed");
        ctx.strokeStyle = col;
        ctx.lineWidth = d.lineWidth || 1.2;
        ctx.beginPath(); ctx.moveTo(left, yLvl); ctx.lineTo(right, yLvl); ctx.stroke();

        ctx.fillStyle = col;
        ctx.font = "11px monospace";
        ctx.fillText(`${lvl} (${priceAtLvl.toFixed(2)})`, left + 4, yLvl - 3);
      });
      ctx.setLineDash([]);

      if (isSel) { drawHandle(x1, y1); drawHandle(x2, y2); }
    }

    if (d.type === "avwap") {
      const res = calculateDrawingAVWAP(d);
      if (!res || !res.points.length) return;
      const col = d.color || "#ab47bc";

      const drawPolyline = (key, strokeCol, width, dashArr) => {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = width;
        ctx.setLineDash(dashArr);
        ctx.beginPath();
        let started = false;
        res.points.forEach(pt => {
          const x = chartPointToX({ time: pt.time, futureBars: 0 });
          const y = mainSeries.priceToCoordinate(pt[key]);
          if (x === null || y === null) return;
          if (!started) { ctx.moveTo(x, y); started = true; }
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      };

      drawPolyline("vwap", col, d.lineWidth || 1.8, getCanvasLineDash(style));
      if (d.showStd1) {
        drawPolyline("u1", hexToRgba(col, 0.55), 1, [4, 4]);
        drawPolyline("l1", hexToRgba(col, 0.55), 1, [4, 4]);
      }
      if (d.showStd2) {
        drawPolyline("u2", hexToRgba(col, 0.35), 1, [2, 3]);
        drawPolyline("l2", hexToRgba(col, 0.35), 1, [2, 3]);
      }

      const firstPt = res.points[0];
      const ax = chartPointToX({ time: firstPt.time, futureBars: 0 });
      const ay = mainSeries.priceToCoordinate(firstPt.vwap);
      if (isSel) {
        drawHandle(ax, ay, "#ffffff", col);
      } else if (ax !== null && ay !== null) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(ax, ay, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (d.type === "long" || d.type === "short") {
      const ptStart = d.pt1 || { time: d.t1, futureBars: 0 };
      const ptEnd = d.pt2 || { time: d.t2, futureBars: 0 };
      const x1 = chartPointToX(ptStart);
      const x2 = chartPointToX(ptEnd);
      const yEntry = mainSeries.priceToCoordinate(d.entry);
      const yTp = mainSeries.priceToCoordinate(d.tp);
      const ySl = mainSeries.priceToCoordinate(d.sl);
      if (x1 === null || x2 === null || yEntry === null || yTp === null || ySl === null) return;

      const left = Math.min(x1, x2);
      const w = Math.max(36, Math.abs(x2 - x1));
      const right = left + w;

      const tpTop = Math.min(yEntry, yTp), tpH = Math.abs(yTp - yEntry);
      ctx.fillStyle = "rgba(8, 153, 129, 0.24)";
      ctx.fillRect(left, tpTop, w, tpH);
      ctx.strokeStyle = "#089981";
      ctx.lineWidth = 1.1;
      ctx.strokeRect(left, tpTop, w, tpH);

      const slTop = Math.min(yEntry, ySl), slH = Math.abs(ySl - yEntry);
      ctx.fillStyle = "rgba(242, 54, 69, 0.24)";
      ctx.fillRect(left, slTop, w, slH);
      ctx.strokeStyle = "#f23645";
      ctx.strokeRect(left, slTop, w, slH);

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(left, yEntry); ctx.lineTo(right, yEntry); ctx.stroke();

      const reward = Math.abs(d.tp - d.entry);
      const risk = Math.abs(d.entry - d.sl) || 0.0001;
      const rr = (reward / risk).toFixed(2);
      const tpPct = ((reward / d.entry) * 100).toFixed(2);
      const slPct = ((risk / d.entry) * 100).toFixed(2);

      ctx.fillStyle = "rgba(16, 20, 29, 0.92)";
      ctx.fillRect(left + 4, yEntry - 19, 185, 17);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px monospace";
      ctx.fillText(`R:R ${rr} | +${tpPct}% / -${slPct}%`, left + 8, yEntry - 7);

      if (isSel) {
        const midX = (left + right) * 0.5;
        drawHandle(midX, yTp, "#089981", "#ffffff");
        drawHandle(midX, ySl, "#f23645", "#ffffff");
        drawHandle(left, yEntry, "#2962ff", "#ffffff");
        drawHandle(right, yEntry, "#2962ff", "#ffffff");
      }
    }

    if (d.type === "frvp") {
      const vp = calculateFRVP(d);
      if (!vp) return;
      let xStart = chartPointToX(vp.pt1);
      let xEnd = chartPointToX(vp.pt2);
      if (xStart === null || xEnd === null) return;

      // En perfil de 1 sola vela, centrar y dimensionar el recuadro sobre la vela seleccionada
      if (vp.isSingleCandle && vp.singleCandleTime !== null) {
        const cx = chartPointToX({ time: vp.singleCandleTime, futureBars: 0 });
        if (cx !== null) {
          const ts = chart.timeScale();
          const range = ts.getVisibleLogicalRange();
          const barSpacing = range
            ? (plotRightX / Math.max(1, range.to - range.from))
            : 18;
          const singleW = Math.max(24, Math.min(90, barSpacing * 2.2));
          xStart = cx - singleW * 0.35;
          xEnd = cx + singleW * 0.65;
        }
      }

      const boxLeft = Math.min(xStart, xEnd);
      const boxRight = vp.cfg.extendRight ? plotRightX : Math.max(xStart, xEnd);
      const boxWidth = Math.max(18, boxRight - boxLeft);
      const maxBarWidth = boxWidth * ((vp.cfg.widthPercent || 100) / 100);

      for (let i = 0; i < vp.bins.length; i++) {
        const vol = vp.bins[i];
        if (vol <= 0) continue;
        const pBottom = vp.minP + i * vp.step;
        const pTop = pBottom + vp.step;
        const yTop = mainSeries.priceToCoordinate(pTop);
        const yBot = mainSeries.priceToCoordinate(pBottom);
        if (yTop === null || yBot === null) continue;

        const barH = Math.max(1, Math.abs(yBot - yTop) - 0.5);
        const barW = (vol / vp.maxVol) * maxBarWidth;
        const inVA = i >= vp.lowVaIdx && i <= vp.highVaIdx;

        ctx.fillStyle = inVA
          ? hexToRgba(vp.cfg.vaColor || "#7a8294", vp.cfg.vaOpacity ?? 0.48)
          : hexToRgba(vp.cfg.outVaColor || "#9b2a3c", vp.cfg.outVaOpacity ?? 0.38);
        ctx.fillRect(boxLeft, yTop, barW, barH);
      }

      const showVah = vp.cfg.showVah !== undefined ? vp.cfg.showVah : (vp.cfg.showVaLines !== false);
      const showVal = vp.cfg.showVal !== undefined ? vp.cfg.showVal : (vp.cfg.showVaLines !== false);

      if (showVah) {
        const yVah = mainSeries.priceToCoordinate(vp.vahPrice);
        if (yVah !== null) {
          const vahCol = vp.cfg.vahColor || "#d1d4dc";
          ctx.strokeStyle = vahCol;
          ctx.lineWidth = vp.cfg.vahLineWidth || 1.1;
          ctx.setLineDash(getCanvasLineDash(vp.cfg.vahLineStyle || "dotted"));
          ctx.beginPath(); ctx.moveTo(boxLeft, yVah); ctx.lineTo(boxRight, yVah); ctx.stroke();
          if (vp.cfg.showLabels) {
            ctx.fillStyle = vahCol;
            ctx.font = "10px monospace";
            ctx.fillText(`VAH ${vp.vahPrice.toFixed(2)}`, boxLeft + 4, yVah - 3);
          }
        }
      }

      if (showVal) {
        const yVal = mainSeries.priceToCoordinate(vp.valPrice);
        if (yVal !== null) {
          const valCol = vp.cfg.valColor || "#ffffff";
          ctx.strokeStyle = valCol;
          ctx.lineWidth = vp.cfg.valLineWidth || 1.1;
          ctx.setLineDash(getCanvasLineDash(vp.cfg.valLineStyle || "dashed"));
          ctx.beginPath(); ctx.moveTo(boxLeft, yVal); ctx.lineTo(boxRight, yVal); ctx.stroke();
          if (vp.cfg.showLabels) {
            ctx.fillStyle = valCol;
            ctx.font = "10px monospace";
            ctx.fillText(`VAL ${vp.valPrice.toFixed(2)}`, boxLeft + 4, yVal + 11);
          }
        }
      }

      if (vp.cfg.showPoc) {
        const yPoc = mainSeries.priceToCoordinate(vp.pocPrice);
        if (yPoc !== null) {
          const pocCol = vp.cfg.pocColor || "#f23645";
          ctx.strokeStyle = pocCol;
          ctx.lineWidth = vp.cfg.pocLineWidth || 1.5;
          ctx.setLineDash(getCanvasLineDash(vp.cfg.pocLineStyle || "solid"));
          ctx.beginPath(); ctx.moveTo(boxLeft, yPoc); ctx.lineTo(boxRight, yPoc); ctx.stroke();
          if (vp.cfg.showLabels) {
            ctx.fillStyle = pocCol;
            ctx.font = "bold 10px monospace";
            ctx.fillText(`POC ${vp.pocPrice.toFixed(2)}`, boxLeft + 4, yPoc - 3);
          }
        }
      }
      ctx.setLineDash([]);

      if (isSel) {
        const yMid = mainSeries.priceToCoordinate(vp.pocPrice);
        drawHandle(boxLeft, yMid);
        drawHandle(boxLeft + boxWidth, yMid);
      }
    }

    if (d.type === "measure") {
      const x1 = chartPointToX(d.p1), y1 = mainSeries.priceToCoordinate(d.p1.price);
      const x2 = chartPointToX(d.p2), y2 = mainSeries.priceToCoordinate(d.p2.price);
      if (x1 === null || y1 === null || x2 === null || y2 === null) return;

      const isUp = d.p2.price >= d.p1.price;
      const col = isUp ? "#2962ff" : "#f23645";
      const left = Math.min(x1, x2), top = Math.min(y1, y2);
      const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);

      ctx.fillStyle = hexToRgba(col, 0.18);
      ctx.fillRect(left, top, w, h);
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(left, top, w, h);

      const diffP = d.p2.price - d.p1.price;
      const diffPct = ((diffP / d.p1.price) * 100).toFixed(2);
      const i1 = state.candles.findIndex(c => c.time >= d.p1.time) + (d.p1.futureBars || 0);
      const i2 = state.candles.findIndex(c => c.time >= d.p2.time) + (d.p2.futureBars || 0);
      const barsCount = Math.abs(i2 - i1);

      const label = `${diffP >= 0 ? "+" : ""}${diffP.toFixed(2)} (${diffPct}%)  |  ${barsCount} velas`;
      const boxW = Math.max(185, label.length * 7);
      const boxY = isUp ? top - 24 : top + h + 6;
      ctx.fillStyle = col;
      ctx.fillRect(left + w / 2 - boxW / 2, boxY, boxW, 20);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 11px monospace";
      ctx.fillText(label, left + w / 2 - boxW / 2 + 8, boxY + 14);
    }
  });

  const prof = getCurrentProfile();
  (prof.alerts || []).forEach(al => {
    if (!al.active || al.symbol !== state.symbol) return;
    const y = mainSeries.priceToCoordinate(al.price);
    if (y === null) return;
    ctx.strokeStyle = "rgba(236, 201, 75, 0.72)";
    ctx.lineWidth = 1.1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(plotRightX, y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(236, 201, 75, 0.9)";
    ctx.font = "10px monospace";
    ctx.fillText(`🔔 ${al.price.toFixed(2)}`, plotRightX - 74, y - 3);
  });

  if (state.maSnapPoint) {
    const mxSnap = chartPointToX({ time: state.maSnapPoint.time, futureBars: 0 });
    const mySnap = mainSeries.priceToCoordinate(state.maSnapPoint.price);
    if (mxSnap !== null && mySnap !== null) {
      ctx.save();
      ctx.fillStyle = state.maSnapPoint.color || "#ffffff";
      ctx.strokeStyle = "#0b0e14";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(mxSnap, mySnap, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  drawCurrentPriceCountdownBadge(rect);
}

// ============================================================================
// 16. SELECCIÓN Y ARRASTRE DE MANEJADORES
// ============================================================================
function distPoint(ax, ay, bx, by) {
  return Math.hypot(ax - bx, ay - by);
}

function distSegment(px, py, x1, y1, x2, y2) {
  const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
  if (l2 === 0) return distPoint(px, py, x1, y1);
  let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
  t = Math.max(0, Math.min(1, t));
  return distPoint(px, py, x1 + t * (x2 - x1), y1 + t * (y2 - y1));
}

function findHandleAt(mx, my) {
  const d = getCurrentDrawings().find(item => item.id === state.selectedDrawingId && isVisibleInTimeframe(item));
  if (!d) return null;
  const mainSeries = getActiveMainSeries();

  if (d.type === "hline") {
    const y = mainSeries.priceToCoordinate(d.price);
    if (y !== null && Math.abs(my - y) < 12) return { drawing: d, handle: "price" };
  }
  if (d.type === "hray") {
    const xStart = chartPointToX(d.pt);
    const y = mainSeries.priceToCoordinate(d.pt.price);
    if (xStart !== null && y !== null) {
      if (distPoint(mx, my, xStart, y) < 15) return { drawing: d, handle: "hrayAnchor" };
      if (mx >= xStart && Math.abs(my - y) < 10) return { drawing: d, handle: "hrayPrice" };
    }
  }
  if (d.type === "avwap") {
    const res = calculateDrawingAVWAP(d);
    if (!res || !res.points.length) return null;
    const ax = chartPointToX({ time: res.points[0].time, futureBars: 0 });
    const ay = mainSeries.priceToCoordinate(res.points[0].vwap);
    if (distPoint(mx, my, ax, ay) < 16) return { drawing: d, handle: "anchor" };
  }
  if (d.type === "rect") {
    const x1 = chartPointToX(d.p1), y1 = mainSeries.priceToCoordinate(d.p1.price);
    const x2 = chartPointToX(d.p2), y2 = mainSeries.priceToCoordinate(d.p2.price);
    const left = Math.min(x1, x2), right = Math.max(x1, x2);
    const midY = (y1 + y2) * 0.5;
    if (distPoint(mx, my, left, midY) < 15) return { drawing: d, handle: "rectLeftMid" };
    if (distPoint(mx, my, right, midY) < 15) return { drawing: d, handle: "rectRightMid" };
    if (distPoint(mx, my, x1, y1) < 14) return { drawing: d, handle: "p1" };
    if (distPoint(mx, my, x2, y2) < 14) return { drawing: d, handle: "p2" };
  }
  if (d.type === "trendline" || d.type === "fib") {
    const x1 = chartPointToX(d.p1), y1 = mainSeries.priceToCoordinate(d.p1.price);
    const x2 = chartPointToX(d.p2), y2 = mainSeries.priceToCoordinate(d.p2.price);
    if (distPoint(mx, my, x1, y1) < 14) return { drawing: d, handle: "p1" };
    if (distPoint(mx, my, x2, y2) < 14) return { drawing: d, handle: "p2" };
  }
  if (d.type === "frvp") {
    const vp = calculateFRVP(d);
    if (!vp) return null;
    const x1 = chartPointToX(vp.pt1), x2 = chartPointToX(vp.pt2);
    const yMid = mainSeries.priceToCoordinate(vp.pocPrice);
    if (distPoint(mx, my, x1, yMid) < 16) return { drawing: d, handle: "pt1" };
    if (distPoint(mx, my, x2, yMid) < 16) return { drawing: d, handle: "pt2" };
  }
  if (d.type === "long" || d.type === "short") {
    const ptStart = d.pt1 || { time: d.t1, futureBars: 0 };
    const ptEnd = d.pt2 || { time: d.t2, futureBars: 0 };
    const x1 = chartPointToX(ptStart), x2 = chartPointToX(ptEnd);
    const left = Math.min(x1, x2), right = Math.max(left + 36, Math.max(x1, x2));
    const midX = (left + right) * 0.5;
    const yEntry = mainSeries.priceToCoordinate(d.entry);
    const yTp = mainSeries.priceToCoordinate(d.tp);
    const ySl = mainSeries.priceToCoordinate(d.sl);

    if (distPoint(mx, my, midX, yTp) < 15 || (mx >= left && mx <= right && Math.abs(my - yTp) < 7)) {
      return { drawing: d, handle: "tp" };
    }
    if (distPoint(mx, my, midX, ySl) < 15 || (mx >= left && mx <= right && Math.abs(my - ySl) < 7)) {
      return { drawing: d, handle: "sl" };
    }
    if (distPoint(mx, my, left, yEntry) < 15) return { drawing: d, handle: "entryLeft" };
    if (distPoint(mx, my, right, yEntry) < 15) return { drawing: d, handle: "right" };
    if (mx >= left && mx <= right && Math.abs(my - yEntry) < 7) return { drawing: d, handle: "entryOnly" };
  }
  return null;
}

function hitTestDrawing(mx, my) {
  const list = getCurrentDrawings().filter(d => isVisibleInTimeframe(d));
  const mainSeries = getActiveMainSeries();
  for (let i = list.length - 1; i >= 0; i--) {
    const d = list[i];
    if (d.type === "hline") {
      const y = mainSeries.priceToCoordinate(d.price);
      if (y !== null && Math.abs(my - y) < 8) return d;
    } else if (d.type === "hray") {
      const xStart = chartPointToX(d.pt);
      const y = mainSeries.priceToCoordinate(d.pt.price);
      if (xStart !== null && y !== null && mx >= xStart - 6 && Math.abs(my - y) < 8) return d;
    } else if (d.type === "avwap") {
      const res = calculateDrawingAVWAP(d);
      if (!res || !res.points.length) continue;
      for (let j = 0; j < res.points.length - 1; j++) {
        const pA = res.points[j], pB = res.points[j + 1];
        const x1 = chartPointToX({ time: pA.time, futureBars: 0 }), y1 = mainSeries.priceToCoordinate(pA.vwap);
        const x2 = chartPointToX({ time: pB.time, futureBars: 0 }), y2 = mainSeries.priceToCoordinate(pB.vwap);
        if (distSegment(mx, my, x1, y1, x2, y2) < 9) return d;
      }
    } else if (d.type === "trendline") {
      const x1 = chartPointToX(d.p1), y1 = mainSeries.priceToCoordinate(d.p1.price);
      const x2 = chartPointToX(d.p2), y2 = mainSeries.priceToCoordinate(d.p2.price);
      if (distSegment(mx, my, x1, y1, x2, y2) < 9) return d;
    } else if (d.type === "rect" || d.type === "fib") {
      const x1 = chartPointToX(d.p1), y1 = mainSeries.priceToCoordinate(d.p1.price);
      const x2 = chartPointToX(d.p2), y2 = mainSeries.priceToCoordinate(d.p2.price);
      if (mx >= Math.min(x1, x2) - 6 && mx <= Math.max(x1, x2) + 6 &&
          my >= Math.min(y1, y2) - 6 && my <= Math.max(y1, y2) + 6) return d;
    } else if (d.type === "frvp") {
      const vp = calculateFRVP(d);
      if (!vp) continue;
      let x1 = chartPointToX(vp.pt1), x2 = chartPointToX(vp.pt2);
      if (vp.isSingleCandle && vp.singleCandleTime !== null) {
        const cx = chartPointToX({ time: vp.singleCandleTime, futureBars: 0 });
        if (cx !== null) { x1 = cx - 12; x2 = cx + 28; }
      }
      const yTop = mainSeries.priceToCoordinate(vp.maxP);
      const yBot = mainSeries.priceToCoordinate(vp.minP);
      if (mx >= Math.min(x1, x2) - 4 && mx <= Math.max(x1, x2) + 4 && my >= yTop - 4 && my <= yBot + 4) return d;
    } else if (d.type === "long" || d.type === "short") {
      const ptStart = d.pt1 || { time: d.t1, futureBars: 0 };
      const ptEnd = d.pt2 || { time: d.t2, futureBars: 0 };
      const x1 = chartPointToX(ptStart), x2 = chartPointToX(ptEnd);
      const left = Math.min(x1, x2), right = Math.max(left + 36, Math.max(x1, x2));
      const ys = [d.entry, d.tp, d.sl].map(p => mainSeries.priceToCoordinate(p));
      const minY = Math.min(...ys) - 8, maxY = Math.max(...ys) + 8;
      if (mx >= left && mx <= right && my >= minY && my <= maxY) return d;
    }
  }
  return null;
}

function applyPresetDataToDrawing(d, presetData) {
  if (!d || !presetData) return;
  if (d.type === "frvp") {
    d.config = JSON.parse(JSON.stringify(presetData));
  } else {
    Object.assign(d, JSON.parse(JSON.stringify(presetData)));
  }
  scheduleCloudSave();
  requestRedraw();
}

function populateQuickPresetDropdown(d) {
  const sel = document.getElementById("selQuickPreset");
  if (!sel) return;
  const presetSupported = ["frvp", "avwap", "hline", "hray", "rect", "trendline", "fib"];
  if (!d || !presetSupported.includes(d.type)) {
    sel.classList.add("hidden");
    sel.innerHTML = "";
    return;
  }
  const presets = getPresetsForType(d.type);
  sel.innerHTML = `<option value="">🎨 Presets (${presets.length})</option>` +
    presets.map((p, idx) => `<option value="${idx}">${p.name}</option>`).join("");
  sel.classList.remove("hidden");
}

document.getElementById("selQuickPreset").addEventListener("change", e => {
  const idxStr = e.target.value;
  if (idxStr === "") return;
  const d = getCurrentDrawings().find(item => item.id === state.selectedDrawingId);
  if (!d) return;
  const preset = getPresetsForType(d.type)[parseInt(idxStr, 10)];
  if (preset) {
    applyPresetDataToDrawing(d, preset.data);
    setStatus(`Preset "${preset.name}" aplicado`, "ok");
  }
  e.target.value = "";
});

function selectDrawing(id) {
  state.selectedDrawingId = id;
  const bar = document.getElementById("floatingObjBar");
  const alertBtn = document.getElementById("btnAlertSelectedObj");
  const presetSel = document.getElementById("selQuickPreset");
  if (!id) {
    bar.classList.add("hidden");
    alertBtn.classList.add("hidden");
    if (presetSel) presetSel.classList.add("hidden");
    requestRedraw();
    return;
  }
  const d = getCurrentDrawings().find(item => item.id === id);
  if (!d) return;
  const names = {
    hline: "Línea Horizontal", hray: "Rayo Horizontal", trendline: "Línea Tendencia", rect: "Rectángulo",
    fib: "Fibonacci", long: "Posición Long", short: "Posición Short",
    frvp: "FRVP", avwap: "Anchored VWAP"
  };
  document.getElementById("selectedObjTitle").textContent = names[d.type] || "Dibujo";
  alertBtn.classList.toggle("hidden", d.type !== "hline" && d.type !== "hray");
  populateQuickPresetDropdown(d);
  bar.classList.remove("hidden");
  requestRedraw();
}

document.getElementById("btnAlertSelectedObj").addEventListener("click", () => {
  const d = getCurrentDrawings().find(item => item.id === state.selectedDrawingId);
  if (!d || (d.type !== "hline" && d.type !== "hray")) return;
  const targetP = d.type === "hray" ? d.pt.price : d.price;
  openAlertsModal(targetP, `Nivel ${targetP.toFixed(2)}`);
});

chartContainer.addEventListener("mousedown", e => {
  if (e.button !== 0) return;
  state.ctrlPressed = e.ctrlKey || e.metaKey;
  if (state.activeTool !== "cursor") return;
  const rect = chartContainer.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  const hitHandle = findHandleAt(mx, my);
  if (hitHandle) {
    e.preventDefault();
    e.stopPropagation();
    state.draggingState = hitHandle;
    chart.applyOptions({ handleScroll: false, handleScale: false });
  }
}, { capture: true });

window.addEventListener("mousemove", e => {
  state.ctrlPressed = e.ctrlKey || e.metaKey;
  state.shiftPressed = e.shiftKey;
  updateMagnetIndicator(state.magnetEnabled || state.ctrlPressed || Boolean(state.maSnapPoint));

  const rect = chartContainer.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  if (!state.draggingState && state.activeTool === "cursor" && state.selectedDrawingId) {
    const hoverHandle = findHandleAt(mx, my);
    if (hoverHandle) {
      const h = hoverHandle.handle;
      chartContainer.style.cursor = (h === "tp" || h === "sl" || h === "entryOnly" || h === "price" || h === "hrayPrice")
        ? "ns-resize"
        : (h === "right" || h === "pt1" || h === "pt2" || h === "anchor" || h === "rectLeftMid" || h === "rectRightMid") ? "ew-resize" : "grab";
    } else {
      chartContainer.style.cursor = "";
    }
  }

  if (!state.draggingState) return;
  e.preventDefault();
  e.stopPropagation();

  const rawPt = xToChartPoint(mx, my);
  if (!rawPt) return;
  const snapped = applyMagnet(mx, my, rawPt, e.ctrlKey || e.metaKey);

  const { drawing: d, handle } = state.draggingState;
  if (handle === "price") d.price = snapped.price;
  else if (handle === "hrayPrice") d.pt.price = snapped.price;
  else if (handle === "hrayAnchor") d.pt = { time: snapped.time, futureBars: snapped.futureBars || 0, price: snapped.price };
  else if (handle === "anchor") d.pt = { time: snapped.time, futureBars: 0 };
  else if (handle === "rectLeftMid" || handle === "rectRightMid") {
    const x1 = chartPointToX(d.p1);
    const x2 = chartPointToX(d.p2);
    const p1IsLeft = x1 <= x2;
    const targetCorner = (handle === "rectLeftMid")
      ? (p1IsLeft ? d.p1 : d.p2)
      : (p1IsLeft ? d.p2 : d.p1);
    targetCorner.time = snapped.time;
    targetCorner.futureBars = snapped.futureBars || 0;
  }
  else if (handle === "p1") {
    if (d.type === "trendline" && e.shiftKey) {
      d.p1 = { ...snapped, price: d.p2.price };
    } else {
      d.p1 = snapped;
    }
  }
  else if (handle === "p2") {
    if (d.type === "trendline" && e.shiftKey) {
      d.p2 = { ...snapped, price: d.p1.price };
    } else {
      d.p2 = snapped;
    }
  }
  else if (handle === "pt1") d.pt1 = snapped;
  else if (handle === "pt2") d.pt2 = snapped;
  else if (handle === "tp") d.tp = snapped.price;
  else if (handle === "sl") d.sl = snapped.price;
  else if (handle === "entryOnly") d.entry = snapped.price;
  else if (handle === "entryLeft") { d.pt1 = snapped; d.entry = snapped.price; }
  else if (handle === "right") { d.pt2 = snapped; }

  requestRedraw();
}, { capture: true });

window.addEventListener("mouseup", () => {
  if (state.draggingState) {
    state.draggingState = null;
    chartContainer.style.cursor = "";
    chart.applyOptions({ handleScroll: true, handleScale: true });
    scheduleCloudSave();
  }
}, { capture: true });

// ============================================================================
// 17. EVENTOS DEL GRÁFICO Y TECLADO
// ============================================================================
chart.subscribeCrosshairMove(param => {
  const hadMaSnap = Boolean(state.maSnapPoint);
  if (!param.point) {
    if (hadMaSnap) {
      state.maSnapPoint = null;
      updateMagnetIndicator(state.magnetEnabled || state.ctrlPressed);
      requestRedraw();
    }
    return;
  }
  const rawPt = xToChartPoint(param.point.x, param.point.y);
  if (rawPt) {
    state.mousePos = applyMagnet(param.point.x, param.point.y, rawPt);
  }
  if (hadMaSnap || state.maSnapPoint) requestRedraw();
  const bar = param.seriesData.get(candleSeries);
  if (bar) {
    document.getElementById("hudOhlc").textContent =
      `O ${bar.open.toFixed(2)}  H ${bar.high.toFixed(2)}  L ${bar.low.toFixed(2)}  C ${bar.close.toFixed(2)}`;
  } else if (param.time) {
    const found = state.candles.find(c => c.time === param.time);
    if (found) {
      document.getElementById("hudOhlc").textContent =
        `O ${found.open.toFixed(2)}  H ${found.high.toFixed(2)}  L ${found.low.toFixed(2)}  C ${found.close.toFixed(2)}`;
    }
  }
  if (state.pendingPoint) requestRedraw();
});

chart.subscribeClick(param => {
  if (!param.point) return;
  hideContextMenu();
  const rawPt = xToChartPoint(param.point.x, param.point.y);
  if (!rawPt) return;
  const pt = applyMagnet(param.point.x, param.point.y, rawPt);

  if (state.measureBox && state.activeTool !== "measure") {
    state.measureBox = null;
    requestRedraw();
  }

  if (state.activeTool === "cursor") {
    const hit = hitTestDrawing(param.point.x, param.point.y);
    selectDrawing(hit ? hit.id : null);
    return;
  }

  if (state.activeTool === "avwap") {
    const item = {
      id: "drw_" + Date.now(),
      type: "avwap",
      pt: { time: pt.time, futureBars: 0 },
      source: "hlc3",
      color: "#ab47bc",
      lineStyle: "solid",
      lineWidth: 1.8,
      showStd1: false,
      showStd2: false,
      visibleTimeframes: [...ALL_TIMEFRAMES]
    };
    getCurrentDrawings().push(item);
    scheduleCloudSave();
    selectDrawing(item.id);
    setTool("cursor");
    return;
  }

  if (state.activeTool === "hline") {
    const item = {
      id: "drw_" + Date.now(),
      type: "hline",
      price: pt.price,
      color: "#4299e1",
      lineStyle: "solid",
      lineWidth: 1.4,
      visibleTimeframes: [...ALL_TIMEFRAMES]
    };
    getCurrentDrawings().push(item);
    scheduleCloudSave();
    selectDrawing(item.id);
    setTool("cursor");
    return;
  }

  if (state.activeTool === "hray") {
    const item = {
      id: "drw_" + Date.now(),
      type: "hray",
      pt: { time: pt.time, futureBars: pt.futureBars || 0, price: pt.price },
      color: "#4299e1",
      lineStyle: "solid",
      lineWidth: 1.4,
      visibleTimeframes: [...ALL_TIMEFRAMES]
    };
    getCurrentDrawings().push(item);
    scheduleCloudSave();
    selectDrawing(item.id);
    setTool("cursor");
    return;
  }

  if (state.activeTool === "long" || state.activeTool === "short") {
    const isLong = state.activeTool === "long";
    const pt2 = { time: pt.time, futureBars: (pt.futureBars || 0) + 15, price: pt.price };
    const item = {
      id: "drw_" + Date.now(),
      type: state.activeTool,
      pt1: pt,
      pt2,
      entry: pt.price,
      tp: isLong ? pt.price * 1.04 : pt.price * 0.96,
      sl: isLong ? pt.price * 0.98 : pt.price * 1.02,
      visibleTimeframes: [...ALL_TIMEFRAMES]
    };
    getCurrentDrawings().push(item);
    scheduleCloudSave();
    selectDrawing(item.id);
    setTool("cursor");
    return;
  }

  if (!state.pendingPoint) {
    state.pendingPoint = pt;
    showHint("Hacé clic en el segundo punto (o en la misma vela para 1 sola vela · Ctrl = Imán)");
  } else {
    if (state.activeTool === "measure") {
      state.measureBox = { p1: state.pendingPoint, p2: pt };
      state.pendingPoint = null;
      hideHint();
      requestRedraw();
      setTool("cursor");
      return;
    }

    let item = null;
    if (state.activeTool === "trendline") {
      const p2Final = state.shiftPressed ? { ...pt, price: state.pendingPoint.price } : pt;
      item = { id: "drw_" + Date.now(), type: "trendline", p1: state.pendingPoint, p2: p2Final, color: "#63b3ed", lineStyle: "solid", lineWidth: 1.5, visibleTimeframes: [...ALL_TIMEFRAMES] };
    } else if (state.activeTool === "rect") {
      item = { id: "drw_" + Date.now(), type: "rect", p1: state.pendingPoint, p2: pt, color: "#2962ff", lineStyle: "solid", lineWidth: 1.2, opacity: 0.16, visibleTimeframes: [...ALL_TIMEFRAMES] };
    } else if (state.activeTool === "fib") {
      item = {
        id: "drw_" + Date.now(),
        type: "fib",
        p1: state.pendingPoint,
        p2: pt,
        logScale: true,
        levels: [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1],
        color: "#63b3ed",
        lineStyle: "solid",
        lineWidth: 1.2,
        extendRight: false,
        visibleTimeframes: [...ALL_TIMEFRAMES]
      };
    } else if (state.activeTool === "frvp") {
      item = {
        id: "drw_" + Date.now(),
        type: "frvp",
        pt1: state.pendingPoint,
        pt2: pt,
        config: JSON.parse(JSON.stringify(state.frvpDefault)),
        visibleTimeframes: [...ALL_TIMEFRAMES]
      };
    }

    if (item) {
      getCurrentDrawings().push(item);
      scheduleCloudSave();
      selectDrawing(item.id);
    }
    state.pendingPoint = null;
    hideHint();
    setTool("cursor");
  }
});

chart.timeScale().subscribeVisibleTimeRangeChange(requestRedraw);
chart.timeScale().subscribeVisibleLogicalRangeChange(requestRedraw);
window.addEventListener("resize", resizeCanvas);

document.addEventListener("keydown", e => {
  if (e.key === "Shift" || e.shiftKey) {
    state.shiftPressed = true;
    if (state.pendingPoint && state.activeTool === "trendline") requestRedraw();
  }
  if (e.key === "Control" || e.key === "Meta" || e.ctrlKey) {
    state.ctrlPressed = true;
    updateMagnetIndicator(true);
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openSymbolSearchModal();
  }
  if (e.altKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    openAlertsModal(state.mousePos ? state.mousePos.price : null);
  }
  if (e.altKey && e.key.toLowerCase() === "r") {
    e.preventDefault();
    openResearchModal();
  }
  if (e.key === "Escape") {
    hideContextMenu();
    document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
    state.measureBox = null;
    selectDrawing(null);
    setTool("cursor");
  }
  const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName) || document.activeElement.isContentEditable;
  if ((e.key === "Delete" || e.key === "Backspace") && !typing) {
    if (state.selectedDrawingId) deleteSelectedDrawing();
  }
}, { capture: true });

document.addEventListener("keyup", e => {
  if (e.key === "Shift" || !e.shiftKey) {
    state.shiftPressed = false;
    if (state.pendingPoint && state.activeTool === "trendline") requestRedraw();
  }
  if (e.key === "Control" || e.key === "Meta" || !e.ctrlKey) {
    state.ctrlPressed = false;
    updateMagnetIndicator(state.magnetEnabled || Boolean(state.maSnapPoint));
  }
}, { capture: true });

// ============================================================================
// 18. FORMULARIO REUTILIZABLE DE FRVP + CONFIGURACIÓN DE SVP Y TPO
// ============================================================================
function buildFrvpFormHtml(rawCfg, prefix) {
  const c = { ...DEFAULT_FRVP_CONFIG, ...(rawCfg || {}) };
  const showVah = c.showVah !== undefined ? c.showVah : (c.showVaLines !== false);
  const showVal = c.showVal !== undefined ? c.showVal : (c.showVaLines !== false);

  return `
    <div class="menu-title">Estructura y Histograma</div>
    <label>Número de filas <input type="number" id="${prefix}Rows" min="10" max="300" value="${c.rows}" /></label>
    <label>Área de valor (%) <input type="number" id="${prefix}Va" min="10" max="95" value="${c.vaPercent}" /></label>
    <label>Ancho (% recuadro) <input type="number" id="${prefix}Width" min="10" max="100" value="${c.widthPercent}" /></label>
    <label>Color Área de Valor ${renderDualColorInput(`${prefix}VaCol`, c.vaColor)}</label>
    <label>Opacidad Área de Valor (0.05 - 1) <input type="number" step="0.05" min="0.05" max="1" id="${prefix}VaOp" value="${c.vaOpacity ?? 0.48}" /></label>
    <label>Color Fuera de VA ${renderDualColorInput(`${prefix}OutCol`, c.outVaColor)}</label>
    <label>Opacidad Fuera de VA (0.05 - 1) <input type="number" step="0.05" min="0.05" max="1" id="${prefix}OutOp" value="${c.outVaOpacity ?? 0.38}" /></label>
    <label class="checkbox-row"><input type="checkbox" id="${prefix}Ext" ${c.extendRight ? "checked" : ""} /> Ampliar perfil a la derecha</label>
    <label class="checkbox-row"><input type="checkbox" id="${prefix}Labels" ${c.showLabels ? "checked" : ""} /> Mostrar etiquetas de precio (POC / VAH / VAL)</label>

    <hr />
    <div class="menu-title">Línea POC (Point of Control)</div>
    <label class="checkbox-row"><input type="checkbox" id="${prefix}ShowPoc" ${c.showPoc ? "checked" : ""} /> Mostrar línea POC</label>
    <label>Color POC ${renderDualColorInput(`${prefix}PocCol`, c.pocColor)}</label>
    <label>Trazado POC ${renderLineStyleSelect(`${prefix}PocStyle`, c.pocLineStyle || "solid")}</label>
    <label>Grosor POC <input type="number" step="0.5" min="0.5" max="6" id="${prefix}PocWidth" value="${c.pocLineWidth || 1.5}" /></label>

    <hr />
    <div class="menu-title">Línea VAH (Value Area High)</div>
    <label class="checkbox-row"><input type="checkbox" id="${prefix}ShowVah" ${showVah ? "checked" : ""} /> Mostrar línea VAH</label>
    <label>Color VAH ${renderDualColorInput(`${prefix}VahCol`, c.vahColor)}</label>
    <label>Trazado VAH ${renderLineStyleSelect(`${prefix}VahStyle`, c.vahLineStyle || "dotted")}</label>
    <label>Grosor VAH <input type="number" step="0.5" min="0.5" max="6" id="${prefix}VahWidth" value="${c.vahLineWidth || 1.1}" /></label>

    <hr />
    <div class="menu-title">Línea VAL (Value Area Low)</div>
    <label class="checkbox-row"><input type="checkbox" id="${prefix}ShowVal" ${showVal ? "checked" : ""} /> Mostrar línea VAL</label>
    <label>Color VAL ${renderDualColorInput(`${prefix}ValCol`, c.valColor)}</label>
    <label>Trazado VAL ${renderLineStyleSelect(`${prefix}ValStyle`, c.valLineStyle || "dashed")}</label>
    <label>Grosor VAL <input type="number" step="0.5" min="0.5" max="6" id="${prefix}ValWidth" value="${c.valLineWidth || 1.1}" /></label>
  `;
}

function readFrvpFormValues(prefix) {
  return {
    rows: parseInt(document.getElementById(`${prefix}Rows`).value, 10) || 100,
    vaPercent: parseInt(document.getElementById(`${prefix}Va`).value, 10) || 70,
    widthPercent: parseInt(document.getElementById(`${prefix}Width`).value, 10) || 100,
    vaColor: readDualColorValue(`${prefix}VaCol`, DEFAULT_FRVP_CONFIG.vaColor),
    vaOpacity: parseFloat(document.getElementById(`${prefix}VaOp`).value) || 0.48,
    outVaColor: readDualColorValue(`${prefix}OutCol`, DEFAULT_FRVP_CONFIG.outVaColor),
    outVaOpacity: parseFloat(document.getElementById(`${prefix}OutOp`).value) || 0.38,
    extendRight: document.getElementById(`${prefix}Ext`).checked,
    showLabels: document.getElementById(`${prefix}Labels`).checked,

    showPoc: document.getElementById(`${prefix}ShowPoc`).checked,
    pocColor: readDualColorValue(`${prefix}PocCol`, DEFAULT_FRVP_CONFIG.pocColor),
    pocLineStyle: document.getElementById(`${prefix}PocStyle`).value,
    pocLineWidth: parseFloat(document.getElementById(`${prefix}PocWidth`).value) || 1.5,

    showVah: document.getElementById(`${prefix}ShowVah`).checked,
    vahColor: readDualColorValue(`${prefix}VahCol`, DEFAULT_FRVP_CONFIG.vahColor),
    vahLineStyle: document.getElementById(`${prefix}VahStyle`).value,
    vahLineWidth: parseFloat(document.getElementById(`${prefix}VahWidth`).value) || 1.1,

    showVal: document.getElementById(`${prefix}ShowVal`).checked,
    valColor: readDualColorValue(`${prefix}ValCol`, DEFAULT_FRVP_CONFIG.valColor),
    valLineStyle: document.getElementById(`${prefix}ValStyle`).value,
    valLineWidth: parseFloat(document.getElementById(`${prefix}ValWidth`).value) || 1.1
  };
}

function openSvpModal(ind) {
  const c = { ...DEFAULT_SVP_CONFIG, ...ind };
  const body = document.getElementById("objModalBody");
  document.getElementById("objModalTitle").textContent = "Configurar Perfil de Volumen de Sesión (SVP)";
  body.innerHTML = `
    <p class="modal-note">Agrupa perfiles de volumen por sesión Diaria, Semanal o Mensual.</p>
    <label>Período de agrupación
      <select id="svpPeriod">
        <option value="D" ${(c.sessionPeriod || "D") === "D" ? "selected" : ""}>Diaria (D)</option>
        <option value="W" ${c.sessionPeriod === "W" ? "selected" : ""}>Semanal (W)</option>
        <option value="M" ${c.sessionPeriod === "M" ? "selected" : ""}>Mensual (M)</option>
      </select>
    </label>
    <label>Sesión en Acciones / ETFs
      <select id="svpStockMode">
        <option value="ETH" ${c.stockSessionMode === "ETH" ? "selected" : ""}>Sesión Completa ETH (04:00 - 20:00 ET)</option>
        <option value="RTH" ${c.stockSessionMode === "RTH" ? "selected" : ""}>Solo Sesión Regular RTH (09:30 - 16:00 ET)</option>
      </select>
    </label>
    <label>Sesiones visibles máximas <input type="number" id="svpMaxSess" min="2" max="40" value="${c.maxSessions}" /></label>
    <label>Número de filas por sesión <input type="number" id="svpRows" min="15" max="150" value="${c.rows}" /></label>
    <label>Área de valor (%) <input type="number" id="svpVa" min="10" max="95" value="${c.vaPercent}" /></label>
    <label>Ancho histograma (% sesión) <input type="number" id="svpWidth" min="15" max="95" value="${c.widthPercent}" /></label>
    <label>Color Área de Valor ${renderDualColorInput("svpVaCol", c.vaColor)}</label>
    <label>Opacidad Área de Valor <input type="number" step="0.05" min="0.05" max="1" id="svpVaOp" value="${c.vaOpacity}" /></label>
    <label>Color Fuera de VA ${renderDualColorInput("svpOutCol", c.outVaColor)}</label>
    <label class="checkbox-row"><input type="checkbox" id="svpDiv" ${c.showSessionDividers ? "checked" : ""} /> Mostrar líneas divisoras de sesión</label>
    <hr />
    <label class="checkbox-row"><input type="checkbox" id="svpShowPoc" ${c.showPoc ? "checked" : ""} /> Mostrar línea POC</label>
    <label>Color POC ${renderDualColorInput("svpPocCol", c.pocColor)}</label>
    <label class="checkbox-row"><input type="checkbox" id="svpExtPoc" ${c.extendPoc ? "checked" : ""} /> Extender POC a la derecha</label>
    <label class="checkbox-row"><input type="checkbox" id="svpShowVah" ${c.showVah ? "checked" : ""} /> Mostrar VAH y VAL</label>
    ${renderTimeframeVisibilityHtml(c.visibleTimeframes, "svpTfVis")}
  `;
  wireDualColorInputs(body);
  wireTimeframeVisibilityControls(body, "svpTfVis");
  document.getElementById("btnSaveObjModal").onclick = () => {
    ind.sessionPeriod = document.getElementById("svpPeriod").value;
    ind.stockSessionMode = document.getElementById("svpStockMode").value;
    ind.maxSessions = parseInt(document.getElementById("svpMaxSess").value, 10) || 14;
    ind.rows = parseInt(document.getElementById("svpRows").value, 10) || 60;
    ind.vaPercent = parseInt(document.getElementById("svpVa").value, 10) || 70;
    ind.widthPercent = parseInt(document.getElementById("svpWidth").value, 10) || 45;
    ind.vaColor = readDualColorValue("svpVaCol", "#2962ff");
    ind.vaOpacity = parseFloat(document.getElementById("svpVaOp").value) || 0.42;
    ind.outVaColor = readDualColorValue("svpOutCol", "#4a5568");
    ind.showSessionDividers = document.getElementById("svpDiv").checked;
    ind.showPoc = document.getElementById("svpShowPoc").checked;
    ind.pocColor = readDualColorValue("svpPocCol", "#f23645");
    ind.extendPoc = document.getElementById("svpExtPoc").checked;
    const showVa = document.getElementById("svpShowVah").checked;
    ind.showVah = showVa;
    ind.showVal = showVa;
    ind.visibleTimeframes = readTimeframeVisibility(body, "svpTfVis");
    syncIndicatorSeries();
    closeObjModal();
  };
  document.getElementById("objSettingsModal").classList.remove("hidden");
}

function openTpoModal(ind) {
  const c = { ...DEFAULT_TPO_CONFIG, ...ind };
  const body = document.getElementById("objModalBody");
  document.getElementById("objModalTitle").textContent = "Configurar TPO / Market Profile + Imbalances";
  body.innerHTML = `
    <p class="modal-note">Market Profile (A, B, C...) con Single Prints y Buying/Selling Tails activables.</p>
    <label>Período de agrupación
      <select id="tpoPeriod">
        <option value="D" ${(c.sessionPeriod || "D") === "D" ? "selected" : ""}>Diaria (D)</option>
        <option value="W" ${c.sessionPeriod === "W" ? "selected" : ""}>Semanal (W)</option>
        <option value="M" ${c.sessionPeriod === "M" ? "selected" : ""}>Mensual (M)</option>
      </select>
    </label>
    <label>Sesión en Acciones / ETFs
      <select id="tpoStockMode">
        <option value="ETH" ${c.stockSessionMode === "ETH" ? "selected" : ""}>Sesión Completa ETH (04:00 - 20:00 ET)</option>
        <option value="RTH" ${c.stockSessionMode === "RTH" ? "selected" : ""}>Solo Sesión Regular RTH (09:30 - 16:00 ET)</option>
      </select>
    </label>
    <label>Sesiones visibles máximas <input type="number" id="tpoMaxSess" min="2" max="30" value="${c.maxSessions}" /></label>
    <label>Número de filas de precio <input type="number" id="tpoRows" min="15" max="120" value="${c.rows}" /></label>
    <label>Ancho perfil (% sesión) <input type="number" id="tpoWidth" min="15" max="95" value="${c.widthPercent}" /></label>
    <label>Color Área de Valor TPO ${renderDualColorInput("tpoVaCol", c.vaColor)}</label>
    <label>Color TPO POC ${renderDualColorInput("tpoPocCol", c.pocColor)}</label>
    <label class="checkbox-row"><input type="checkbox" id="tpoLetters" ${c.showLetters ? "checked" : ""} /> Mostrar letras TPO (A, B, C...) al hacer zoom</label>
    <label class="checkbox-row"><input type="checkbox" id="tpoIB" ${c.showIB ? "checked" : ""} /> Mostrar Initial Balance (IB High / Low)</label>
    <hr />
    <div class="menu-title">Single Prints y TPO Tails</div>
    <label class="checkbox-row"><input type="checkbox" id="tpoImb" ${c.showImbalances !== false ? "checked" : ""} /> Mostrar Single Prints internos</label>
    <label>Color Single Prints ${renderDualColorInput("tpoSpCol", c.singlePrintColor)}</label>
    <label class="checkbox-row"><input type="checkbox" id="tpoExtSp" ${c.extendUnmitigated ? "checked" : ""} /> Proyectar Single Prints sin mitigar a la derecha</label>
    <label class="checkbox-row"><input type="checkbox" id="tpoShowTails" ${c.showTails !== false ? "checked" : ""} /> Mostrar TPO Tails (Buying / Selling Tails)</label>
    <label>Color Buying Tail (Rechazo abajo) ${renderDualColorInput("tpoBuyTail", c.tailBuyColor)}</label>
    <label>Color Selling Tail (Rechazo arriba) ${renderDualColorInput("tpoSellTail", c.tailSellColor)}</label>
    ${renderTimeframeVisibilityHtml(c.visibleTimeframes, "tpoTfVis")}
  `;
  wireDualColorInputs(body);
  wireTimeframeVisibilityControls(body, "tpoTfVis");
  document.getElementById("btnSaveObjModal").onclick = () => {
    ind.sessionPeriod = document.getElementById("tpoPeriod").value;
    ind.stockSessionMode = document.getElementById("tpoStockMode").value;
    ind.maxSessions = parseInt(document.getElementById("tpoMaxSess").value, 10) || 10;
    ind.rows = parseInt(document.getElementById("tpoRows").value, 10) || 48;
    ind.widthPercent = parseInt(document.getElementById("tpoWidth").value, 10) || 52;
    ind.vaColor = readDualColorValue("tpoVaCol", "#26a69a");
    ind.pocColor = readDualColorValue("tpoPocCol", "#ff9800");
    ind.showLetters = document.getElementById("tpoLetters").checked;
    ind.showIB = document.getElementById("tpoIB").checked;
    ind.showImbalances = document.getElementById("tpoImb").checked;
    ind.singlePrintColor = readDualColorValue("tpoSpCol", "#ecc94b");
    ind.extendUnmitigated = document.getElementById("tpoExtSp").checked;
    ind.showTails = document.getElementById("tpoShowTails").checked;
    ind.tailBuyColor = readDualColorValue("tpoBuyTail", "#089981");
    ind.tailSellColor = readDualColorValue("tpoSellTail", "#f23645");
    ind.visibleTimeframes = readTimeframeVisibility(body, "tpoTfVis");
    syncIndicatorSeries();
    closeObjModal();
  };
  document.getElementById("objSettingsModal").classList.remove("hidden");
}

// ============================================================================
// 19. CONFIGURACIÓN INDIVIDUAL + PRESETS + VISIBILIDAD MULTI-TIMEFRAME
// ============================================================================
function getPresetsForType(type) {
  const prof = getCurrentProfile();
  if (!prof.presets[type]) prof.presets[type] = [];
  return prof.presets[type];
}

function buildPresetSectionHtml(type) {
  const presets = getPresetsForType(type);
  const opts = presets.map((p, idx) => `<option value="${idx}">${p.name}</option>`).join("");
  return `
    <div class="preset-box">
      <div class="menu-title">Plantillas / Presets guardados</div>
      <div class="preset-row">
        <select id="selPreset">
          <option value="">-- Elegir preset --</option>
          ${opts}
        </select>
        <button type="button" id="btnApplyPreset" class="btn-secondary">Aplicar</button>
        <button type="button" id="btnSaveAsPreset" class="btn-secondary">+ Guardar</button>
        <button type="button" id="btnDeletePreset" class="btn-danger-sm" title="Borrar preset seleccionado">🗑 Borrar</button>
      </div>
    </div>
  `;
}

function deleteSelectedDrawing() {
  if (!state.selectedDrawingId) return;
  const prof = getCurrentProfile();
  const key = getDrawingKey();
  prof.drawings[key] = getCurrentDrawings().filter(d => d.id !== state.selectedDrawingId);
  selectDrawing(null);
  scheduleCloudSave();
}

document.getElementById("btnDeleteSelectedObj").addEventListener("click", deleteSelectedDrawing);

document.getElementById("btnEditSelectedObj").addEventListener("click", () => {
  const d = getCurrentDrawings().find(item => item.id === state.selectedDrawingId);
  if (!d) return;
  const body = document.getElementById("objModalBody");
  const title = document.getElementById("objModalTitle");
  body.innerHTML = buildPresetSectionHtml(d.type);

  const wirePresets = (extractFn, applyFn) => {
    body.querySelector("#btnSaveAsPreset").onclick = () => {
      const name = prompt("Nombre del preset:");
      if (!name) return;
      getPresetsForType(d.type).push({ name: name.trim(), data: extractFn() });
      scheduleCloudSave();
      document.getElementById("btnEditSelectedObj").click();
    };
    body.querySelector("#btnApplyPreset").onclick = () => {
      const idx = body.querySelector("#selPreset").value;
      if (idx === "") return;
      const preset = getPresetsForType(d.type)[parseInt(idx, 10)];
      if (preset) applyFn(preset.data);
    };
    body.querySelector("#btnDeletePreset").onclick = () => {
      const sel = body.querySelector("#selPreset");
      if (sel.value === "") return alert("Elegí un preset de la lista para borrarlo.");
      const idx = parseInt(sel.value, 10);
      const list = getPresetsForType(d.type);
      const removed = list[idx];
      if (!confirm(`¿Borrar el preset "${removed.name}"?`)) return;
      list.splice(idx, 1);
      scheduleCloudSave();
      document.getElementById("btnEditSelectedObj").click();
    };
  };

  if (d.type === "frvp") {
    title.textContent = "Configurar este FRVP";
    body.innerHTML += buildFrvpFormHtml(d.config, "edFrvp") + renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis");
    const readForm = () => readFrvpFormValues("edFrvp");
    wirePresets(readForm, data => { d.config = JSON.parse(JSON.stringify(data)); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      d.config = readForm();
      d.visibleTimeframes = readTimeframeVisibility(body, "edTfVis");
      closeObjModal();
    };

  } else if (d.type === "avwap") {
    title.textContent = "Configurar Anchored VWAP";
    body.innerHTML += `
      <label>Fuente de cálculo
        <select id="edVwapSrc">
          <option value="hlc3" ${(d.source || "hlc3") === "hlc3" ? "selected" : ""}>HLC3 (Típico)</option>
          <option value="close" ${d.source === "close" ? "selected" : ""}>Close (Cierre)</option>
          <option value="hl2" ${d.source === "hl2" ? "selected" : ""}>HL2 (Medio)</option>
          <option value="ohlc4" ${d.source === "ohlc4" ? "selected" : ""}>OHLC4</option>
        </select>
      </label>
      <label>Color línea VWAP ${renderDualColorInput("edColor", d.color || "#ab47bc")}</label>
      <label>Formato de trazado ${renderLineStyleSelect("edLineStyle", d.lineStyle || "solid")}</label>
      <label>Grosor de línea <input type="number" step="0.5" min="1" max="5" id="edWidth" value="${d.lineWidth || 1.8}" /></label>
      <label class="checkbox-row"><input type="checkbox" id="edStd1" ${d.showStd1 ? "checked" : ""} /> Mostrar Bandas ±1 Desviación Estándar (1σ)</label>
      <label class="checkbox-row"><input type="checkbox" id="edStd2" ${d.showStd2 ? "checked" : ""} /> Mostrar Bandas ±2 Desviación Estándar (2σ)</label>
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;
    const readForm = () => ({
      source: document.getElementById("edVwapSrc").value,
      color: readDualColorValue("edColor", "#ab47bc"),
      lineStyle: document.getElementById("edLineStyle").value,
      lineWidth: parseFloat(document.getElementById("edWidth").value) || 1.8,
      showStd1: document.getElementById("edStd1").checked,
      showStd2: document.getElementById("edStd2").checked
    });
    wirePresets(readForm, data => { Object.assign(d, data); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      Object.assign(d, readForm());
      d.visibleTimeframes = readTimeframeVisibility(body, "edTfVis");
      closeObjModal();
    };

  } else if (d.type === "hline") {
    title.textContent = "Configurar Línea Horizontal";
    body.innerHTML += `
      <label>Precio exacto <input type="number" step="0.01" id="edPrice" value="${d.price.toFixed(2)}" /></label>
      <label>Color ${renderDualColorInput("edColor", d.color || "#4299e1")}</label>
      <label>Formato de trazado ${renderLineStyleSelect("edLineStyle", d.lineStyle || (d.dashed ? "dashed" : "solid"))}</label>
      <label>Grosor <input type="number" step="0.5" min="1" max="5" id="edWidth" value="${d.lineWidth || 1.4}" /></label>
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;
    const readStyle = () => ({
      color: readDualColorValue("edColor", "#4299e1"),
      lineStyle: document.getElementById("edLineStyle").value,
      lineWidth: parseFloat(document.getElementById("edWidth").value) || 1.4
    });
    wirePresets(readStyle, data => { Object.assign(d, data); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      d.price = parseFloat(document.getElementById("edPrice").value);
      Object.assign(d, readStyle());
      d.visibleTimeframes = readTimeframeVisibility(body, "edTfVis");
      closeObjModal();
    };

  } else if (d.type === "hray") {
    title.textContent = "Configurar Rayo Horizontal";
    body.innerHTML += `
      <label>Precio exacto <input type="number" step="0.01" id="edPrice" value="${d.pt.price.toFixed(2)}" /></label>
      <label>Color ${renderDualColorInput("edColor", d.color || "#4299e1")}</label>
      <label>Formato de trazado ${renderLineStyleSelect("edLineStyle", d.lineStyle || "solid")}</label>
      <label>Grosor <input type="number" step="0.5" min="1" max="5" id="edWidth" value="${d.lineWidth || 1.4}" /></label>
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;
    const readStyle = () => ({
      color: readDualColorValue("edColor", "#4299e1"),
      lineStyle: document.getElementById("edLineStyle").value,
      lineWidth: parseFloat(document.getElementById("edWidth").value) || 1.4
    });
    wirePresets(readStyle, data => { Object.assign(d, data); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      d.pt.price = parseFloat(document.getElementById("edPrice").value);
      Object.assign(d, readStyle());
      d.visibleTimeframes = readTimeframeVisibility(body, "edTfVis");
      closeObjModal();
    };

  } else if (d.type === "rect" || d.type === "trendline") {
    title.textContent = d.type === "rect" ? "Configurar Rectángulo" : "Configurar Línea de Tendencia";
    body.innerHTML += `
      <label>Color ${renderDualColorInput("edColor", d.color || "#2962ff")}</label>
      <label>Formato de trazado ${renderLineStyleSelect("edLineStyle", d.lineStyle || "solid")}</label>
      <label>Grosor de borde/línea <input type="number" step="0.5" min="1" max="5" id="edWidth" value="${d.lineWidth || 1.4}" /></label>
      ${d.type === "rect" ? `<label>Opacidad relleno (0.05 - 0.8) <input type="number" step="0.05" min="0.05" max="0.8" id="edOpacity" value="${d.opacity ?? 0.16}" /></label>` : ""}
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;
    const readForm = () => ({
      color: readDualColorValue("edColor", "#2962ff"),
      lineStyle: document.getElementById("edLineStyle").value,
      lineWidth: parseFloat(document.getElementById("edWidth").value) || 1.4,
      ...(d.type === "rect" ? { opacity: parseFloat(document.getElementById("edOpacity").value) || 0.16 } : {})
    });
    wirePresets(readForm, data => { Object.assign(d, data); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      Object.assign(d, readForm());
      d.visibleTimeframes = readTimeframeVisibility(body, "edTfVis");
      closeObjModal();
    };

  } else if (d.type === "long" || d.type === "short") {
    title.textContent = d.type === "long" ? "Configurar Posición Long" : "Configurar Posición Short";
    body.innerHTML += `
      <label>Precio Entrada <input type="number" step="0.01" id="edEntry" value="${d.entry.toFixed(2)}" /></label>
      <label>Take Profit (TP) <input type="number" step="0.01" id="edTp" value="${d.tp.toFixed(2)}" /></label>
      <label>Stop Loss (SL) <input type="number" step="0.01" id="edSl" value="${d.sl.toFixed(2)}" /></label>
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;
    document.getElementById("btnSaveObjModal").onclick = () => {
      d.entry = parseFloat(document.getElementById("edEntry").value);
      d.tp = parseFloat(document.getElementById("edTp").value);
      d.sl = parseFloat(document.getElementById("edSl").value);
      d.visibleTimeframes = readTimeframeVisibility(body, "edTfVis");
      closeObjModal();
    };

  } else if (d.type === "fib") {
    title.textContent = "Configurar Niveles de Fibonacci";
    const baseLevels = [0, 0.236, 0.382, 0.5, 0.618, 0.65, 0.705, 0.786, 0.886, 1, 1.272, 1.618];
    const current = new Set(d.levels || [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1]);
    const customLevels = [...current].filter(x => !baseLevels.includes(x));
    const allDisplayed = [...new Set([...baseLevels, ...customLevels])].sort((a, b) => a - b);

    const renderFibBoxes = (lvlList) => {
      return lvlList.map(l => `
        <label class="checkbox-row">
          <input type="checkbox" class="fib-chk" value="${l}" ${current.has(l) ? "checked" : ""} /> ${l}
        </label>
      `).join("");
    };

    body.innerHTML += `
      <label>Color base ${renderDualColorInput("edColor", d.color || "#63b3ed")}</label>
      <label>Formato de trazado ${renderLineStyleSelect("edLineStyle", d.lineStyle || "solid")}</label>
      <label>Grosor de línea <input type="number" step="0.5" min="1" max="5" id="edWidth" value="${d.lineWidth || 1.2}" /></label>
      <label class="checkbox-row"><input type="checkbox" id="edLogScale" ${d.logScale !== false ? "checked" : ""} /> Calcular niveles en escala logarítmica</label>
      <label class="checkbox-row"><input type="checkbox" id="edExt" ${d.extendRight ? "checked" : ""} /> Extender líneas a la derecha</label>
      <div class="menu-title">Niveles activos</div>
      <div class="fib-grid" id="fibGridContainer">${renderFibBoxes(allDisplayed)}</div>
      <div class="menu-title" style="margin-top:4px;">Añadir nivel personalizado (ej. 0.75 o -0.27)</div>
      <div class="fib-custom-row">
        <input type="number" step="0.001" id="inpCustomFibLvl" placeholder="Ej: 0.75" />
        <button type="button" id="btnAddCustomFibLvl" class="btn-secondary">+ Agregar nivel</button>
      </div>
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;

    body.querySelector("#btnAddCustomFibLvl").onclick = () => {
      const val = parseFloat(body.querySelector("#inpCustomFibLvl").value);
      if (isNaN(val)) return alert("Ingresá un número decimal válido (ej. 0.75)");
      const existing = [...body.querySelectorAll(".fib-chk")].find(c => parseFloat(c.value) === val);
      if (existing) {
        existing.checked = true;
      } else {
        const lbl = document.createElement("label");
        lbl.className = "checkbox-row";
        lbl.innerHTML = `<input type="checkbox" class="fib-chk" value="${val}" checked /> ${val}`;
        body.querySelector("#fibGridContainer").appendChild(lbl);
      }
      body.querySelector("#inpCustomFibLvl").value = "";
    };

    const readForm = () => {
      const chosen = [...body.querySelectorAll(".fib-chk:checked")].map(el => parseFloat(el.value));
      return {
        color: readDualColorValue("edColor", "#63b3ed"),
        lineStyle: document.getElementById("edLineStyle").value,
        lineWidth: parseFloat(document.getElementById("edWidth").value) || 1.2,
        logScale: document.getElementById("edLogScale").checked,
        extendRight: document.getElementById("edExt").checked,
        levels: chosen.length ? chosen : [0, 0.5, 1]
      };
    };
    wirePresets(readForm, data => { Object.assign(d, data); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      Object.assign(d, readForm());
      d.visibleTimeframes = readTimeframeVisibility(body, "edTfVis");
      closeObjModal();
    };
  }

  wireDualColorInputs(body);
  wireTimeframeVisibilityControls(body, "edTfVis");
  document.getElementById("objSettingsModal").classList.remove("hidden");
});

function closeObjModal() {
  document.getElementById("objSettingsModal").classList.add("hidden");
  if (state.selectedDrawingId) {
    const sel = getCurrentDrawings().find(d => d.id === state.selectedDrawingId);
    if (sel && !isVisibleInTimeframe(sel)) selectDrawing(null);
    else if (sel) populateQuickPresetDropdown(sel);
  }
  scheduleCloudSave();
  requestRedraw();
}

function openVolumeModal(ind) {
  const body = document.getElementById("objModalBody");
  document.getElementById("objModalTitle").textContent = "Configurar Volumen + Media Móvil";
  body.innerHTML = `
    <label>Tipo de Media Móvil de Volumen
      <select id="volMaType">
        <option value="SMA" ${ind.maType !== "EMA" ? "selected" : ""}>SMA (Simple)</option>
        <option value="EMA" ${ind.maType === "EMA" ? "selected" : ""}>EMA (Exponencial)</option>
      </select>
    </label>
    <label>Longitud / Período MA <input type="number" id="volPeriod" min="2" max="500" value="${ind.period || 20}" /></label>
    <label>Color Línea MA ${renderDualColorInput("volMaColor", ind.maColor || "#ffffff")}</label>
    <label>Formato trazado MA ${renderLineStyleSelect("volMaStyle", ind.lineStyle || "solid")}</label>
    <label>Grosor Línea MA <input type="number" step="0.5" min="1" max="5" id="volMaWidth" value="${ind.lineWidth || 1.4}" /></label>
    <label>Color Barra Alcista ${renderDualColorInput("volUpCol", ind.upColor || "#26a69a")}</label>
    <label>Color Barra Bajista ${renderDualColorInput("volDownCol", ind.downColor || "#787b86")}</label>
  `;
  wireDualColorInputs(body);
  document.getElementById("btnSaveObjModal").onclick = () => {
    ind.maType = document.getElementById("volMaType").value;
    ind.period = parseInt(document.getElementById("volPeriod").value, 10) || 20;
    ind.maColor = readDualColorValue("volMaColor", "#ffffff");
    ind.lineStyle = document.getElementById("volMaStyle").value;
    ind.lineWidth = parseFloat(document.getElementById("volMaWidth").value) || 1.4;
    ind.upColor = readDualColorValue("volUpCol", "#26a69a");
    ind.downColor = readDualColorValue("volDownCol", "#787b86");
    syncIndicatorSeries();
    closeObjModal();
  };
  document.getElementById("objSettingsModal").classList.remove("hidden");
}

function openMaGroupModal() {
  const group = getOrCreateMaGroup();
  const body = document.getElementById("objModalBody");
  document.getElementById("objModalTitle").textContent = "Configurar Medias Móviles (Grupo Único)";

  const renderRows = () => {
    const itemsHtml = group.items.map((m, idx) => `
      <div class="ma-item-card" data-idx="${idx}">
        <div class="ma-item-top">
          <input type="checkbox" class="ma-vis" ${m.visible !== false ? "checked" : ""} title="Mostrar/Ocultar" />
          <select class="ma-type">
            <option value="EMA" ${m.type === "EMA" ? "selected" : ""}>EMA</option>
            <option value="SMA" ${m.type === "SMA" ? "selected" : ""}>SMA</option>
          </select>
          <input type="number" class="ma-period" min="1" max="1000" value="${m.period}" style="width:72px;" />
          <select class="ma-style" style="flex:1;">
            <option value="solid" ${(m.lineStyle || "solid") === "solid" ? "selected" : ""}>Continua</option>
            <option value="dashed" ${m.lineStyle === "dashed" ? "selected" : ""}>Discontinua</option>
            <option value="dotted" ${m.lineStyle === "dotted" ? "selected" : ""}>Punteada</option>
          </select>
          <input type="number" class="ma-width" step="0.5" min="1" max="5" value="${m.lineWidth || 1.5}" style="width:58px;" title="Grosor" />
          <button type="button" class="btn-danger-sm ma-del" title="Quitar media">✕</button>
        </div>
        <div class="ma-item-bottom">
          ${renderDualColorInput(`maCol_${idx}`, m.color || "#ffffff")}
        </div>
      </div>
    `).join("");

    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="menu-title">Medias móviles activas (${group.items.length})</span>
        <button type="button" id="btnAddNewMaRow" class="btn-secondary">+ Agregar Media Móvil</button>
      </div>
      <div id="maRowsContainer" style="display:flex; flex-direction:column; gap:8px;">
        ${itemsHtml || `<p class="modal-note">No hay medias móviles en el grupo. Tocá "+ Agregar Media Móvil".</p>`}
      </div>
    `;
    wireDualColorInputs(body);

    body.querySelector("#btnAddNewMaRow").onclick = () => {
      syncDomToGroup();
      group.items.push({
        id: "ma_" + Date.now(),
        type: "EMA",
        period: 50,
        color: "#00bcd4",
        lineStyle: "solid",
        lineWidth: 1.5,
        visible: true
      });
      renderRows();
    };

    body.querySelectorAll(".ma-del").forEach((btn, idx) => {
      btn.onclick = () => {
        syncDomToGroup();
        group.items.splice(idx, 1);
        renderRows();
      };
    });
  };

  const syncDomToGroup = () => {
    const cards = body.querySelectorAll(".ma-item-card");
    if (!cards.length) return;
    cards.forEach((card, idx) => {
      const item = group.items[idx];
      if (!item) return;
      item.visible = card.querySelector(".ma-vis").checked;
      item.type = card.querySelector(".ma-type").value;
      item.period = parseInt(card.querySelector(".ma-period").value, 10) || 20;
      item.lineStyle = card.querySelector(".ma-style").value;
      item.lineWidth = parseFloat(card.querySelector(".ma-width").value) || 1.5;
      item.color = readDualColorValue(`maCol_${idx}`, item.color);
    });
  };

  renderRows();
  document.getElementById("btnSaveObjModal").onclick = () => {
    syncDomToGroup();
    syncIndicatorSeries();
    closeObjModal();
  };
  document.getElementById("objSettingsModal").classList.remove("hidden");
}

// ============================================================================
// 20. BUSCADOR DE SÍMBOLOS CON RESOLUCIÓN REAL DE NOMBRE COMPLETO
// ============================================================================
let tvSearchTimer = null;
let tvActiveCategory = "Todos";
const symbolMetaPending = new Set();

async function fetchSymbolMetadata(sym) {
  const s = sym.toUpperCase().trim();
  if (!s) return null;

  const inCatalog = SYMBOL_CATALOG.find(c => c.symbol === s);
  if (inCatalog) return inCatalog;
  if (state.symbolMetaCache[s]) return state.symbolMetaCache[s];
  if (symbolMetaPending.has(s)) return null;

  symbolMetaPending.add(s);
  try {
    let resolved = null;

    try {
      const yfUrl = `https://query2.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(s)}&quotesCount=6&newsCount=0`;
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(yfUrl)}`;
      const res = await fetch(proxyUrl);
      if (res.ok) {
        const data = await res.json();
        const exact = (data.quotes || []).find(q => (q.symbol || "").toUpperCase() === s) || (data.quotes || [])[0];
        if (exact && (exact.longname || exact.shortname)) {
          const qType = (exact.quoteType || "EQUITY").toUpperCase();
          let cat = "Acciones", tag = "STOCK";
          if (qType === "ETF" || qType === "MUTUALFUND") { cat = "Fondos"; tag = "ETF"; }
          else if (qType === "CRYPTOCURRENCY") { cat = "Cripto"; tag = "CRYPTO"; }
          else if (qType === "INDEX") { cat = "Índices"; tag = "INDEX"; }
          else if (qType === "FUTURE") { cat = "Futuros"; tag = "FUTURES"; }

          resolved = {
            symbol: s,
            name: exact.longname || exact.shortname,
            cat,
            tag,
            exchange: exact.exchDisp || exact.exchange || "US",
            color: "#2962ff"
          };
        }
      }
    } catch {}

    if (!resolved && state.apis.alpacaKey && !s.endsWith("USDT")) {
      try {
        const headers = { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
        const res = await alpacaFetch(`https://paper-api.alpaca.markets/v2/assets/${encodeURIComponent(s)}`, { headers }, 1);
        if (res.ok) {
          const asset = await res.json();
          if (asset && asset.name) {
            resolved = {
              symbol: s,
              name: asset.name,
              cat: asset.name.toUpperCase().includes("ETF") ? "Fondos" : "Acciones",
              tag: asset.name.toUpperCase().includes("ETF") ? "ETF" : "STOCK",
              exchange: asset.exchange || "US",
              color: "#2962ff"
            };
          }
        }
      } catch {}
    }

    if (resolved) {
      state.symbolMetaCache[s] = resolved;
      localStorage.setItem("tv_symbol_meta_cache", JSON.stringify(state.symbolMetaCache));
    }
    return resolved;
  } finally {
    symbolMetaPending.delete(s);
  }
}

function openSymbolSearchModal() {
  const modal = document.getElementById("symbolSearchModal");
  const input = document.getElementById("tvSearchInput");
  modal.classList.remove("hidden");
  input.value = "";
  tvActiveCategory = "Todos";
  document.querySelectorAll(".tv-tab").forEach(t => t.classList.toggle("active", t.dataset.filter === "Todos"));
  renderSymbolSearchResults("");
  setTimeout(() => input.focus(), 40);
}

async function searchLiveSymbols(query) {
  const q = query.trim();
  if (!q) return SYMBOL_CATALOG;

  const qUp = q.toUpperCase();
  const localMatches = SYMBOL_CATALOG.filter(
    item => item.symbol.includes(qUp) || item.name.toUpperCase().includes(qUp)
  );

  const results = [...localMatches];
  const seen = new Set(results.map(r => r.symbol));

  if (state.symbolMetaCache[qUp] && !seen.has(qUp)) {
    results.unshift(state.symbolMetaCache[qUp]);
    seen.add(qUp);
  }

  try {
    const yfUrl = `https://query2.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=14&newsCount=0`;
    const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(yfUrl)}`;
    const res = await fetch(proxyUrl);
    if (res.ok) {
      const data = await res.json();
      (data.quotes || []).forEach(qt => {
        if (!qt.symbol || qt.symbol.includes("=")) return;
        const sym = qt.symbol.toUpperCase();
        if (seen.has(sym)) return;
        seen.add(sym);

        const qType = (qt.quoteType || "EQUITY").toUpperCase();
        let cat = "Acciones";
        let tag = "STOCK";
        if (qType === "ETF" || qType === "MUTUALFUND") { cat = "Fondos"; tag = "ETF"; }
        else if (qType === "CRYPTOCURRENCY") { cat = "Cripto"; tag = "CRYPTO"; }
        else if (qType === "INDEX") { cat = "Índices"; tag = "INDEX"; }
        else if (qType === "FUTURE") { cat = "Futuros"; tag = "FUTURES"; }

        const itemObj = {
          symbol: sym,
          name: qt.longname || qt.shortname || sym,
          cat,
          tag,
          exchange: qt.exchDisp || qt.exchange || "US",
          color: "#2962ff"
        };
        state.symbolMetaCache[sym] = itemObj;
        results.push(itemObj);
      });
      localStorage.setItem("tv_symbol_meta_cache", JSON.stringify(state.symbolMetaCache));
    }
  } catch {}

  if (!seen.has(qUp) && /^[A-Z0-9.\-!]{1,12}$/.test(qUp)) {
    const isCrypto = qUp.endsWith("USDT");
    results.push({
      symbol: qUp,
      name: isCrypto ? `${qUp.replace("USDT", "")} / TetherUS` : `Consultando nombre de ${qUp}...`,
      cat: isCrypto ? "Cripto" : "Acciones",
      tag: isCrypto ? "CRYPTO" : "STOCK",
      exchange: isCrypto ? "BINANCE" : "US",
      color: "#3182ce",
      needsLookup: !isCrypto
    });
  }

  return results;
}

async function renderSymbolSearchResults(query) {
  const container = document.getElementById("tvSearchResults");
  container.innerHTML = `<div style="padding:16px; color:#787b86; font-size:12px;">Buscando "${query || "populares"}"...</div>`;

  const all = await searchLiveSymbols(query);
  const filtered = tvActiveCategory === "Todos"
    ? all
    : all.filter(item => item.cat === tvActiveCategory);

  container.innerHTML = "";
  if (!filtered.length) {
    container.innerHTML = `<div style="padding:20px; color:#787b86; font-size:12px;">No se encontraron activos en "${tvActiveCategory}".</div>`;
    return;
  }

  filtered.forEach(item => {
    const row = document.createElement("div");
    row.className = "tv-res-row";
    row.innerHTML = `
      <div class="tv-res-left">
        <div class="tv-avatar" style="background:${item.color || "#2962ff"}">${item.symbol.slice(0, 2)}</div>
        <div>
          <div class="tv-res-sym">${item.symbol}</div>
          <div class="tv-res-desc">
            <span class="tv-type-tag">${item.tag}</span>
            <span class="tv-res-name">${item.name}</span>
          </div>
        </div>
      </div>
      <div class="tv-res-right">
        <span class="tv-exch-badge">${item.exchange}</span>
      </div>
    `;

    if (item.needsLookup) {
      fetchSymbolMetadata(item.symbol).then(meta => {
        const nameEl = row.querySelector(".tv-res-name");
        const tagEl = row.querySelector(".tv-type-tag");
        const exchEl = row.querySelector(".tv-exch-badge");
        if (meta && nameEl) {
          nameEl.textContent = meta.name;
          if (tagEl) tagEl.textContent = meta.tag;
          if (exchEl) exchEl.textContent = meta.exchange;
        } else if (nameEl) {
          nameEl.textContent = `${item.symbol} (US Equity / ETF)`;
        }
      });
    }

    row.onclick = () => {
      state.symbol = item.symbol;
      document.getElementById("symbolSearchModal").classList.add("hidden");
      renderWatchlist();
      loadChartData(true);
    };
    container.appendChild(row);
  });
}

document.getElementById("btnOpenSymbolSearch").addEventListener("click", openSymbolSearchModal);
document.getElementById("btnClearTvSearch").addEventListener("click", () => {
  const inp = document.getElementById("tvSearchInput");
  inp.value = "";
  inp.focus();
  renderSymbolSearchResults("");
});

document.getElementById("tvSearchInput").addEventListener("input", e => {
  clearTimeout(tvSearchTimer);
  tvSearchTimer = setTimeout(() => renderSymbolSearchResults(e.target.value), 220);
});

document.getElementById("tvSearchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    const val = e.target.value.trim().toUpperCase();
    if (val) {
      state.symbol = val;
      document.getElementById("symbolSearchModal").classList.add("hidden");
      renderWatchlist();
      loadChartData(true);
    }
  }
});

document.querySelectorAll(".tv-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tv-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    tvActiveCategory = tab.dataset.filter;
    renderSymbolSearchResults(document.getElementById("tvSearchInput").value);
  });
});

// ============================================================================
// 21. PANEL DERECHO: WATCHLIST CON ORDENAMIENTO POR CHNG (%) Y HORARIO EXTENDIDO
// ============================================================================
function renderWatchlist() {
  const prof = getCurrentProfile();
  const list = prof.watchlists[state.activeCategory] || [];
  document.getElementById("wlActiveName").textContent = state.activeCategory;
  const container = document.getElementById("watchlistItems");
  container.innerHTML = "";

  const sortBtn = document.getElementById("btnSortWlChng");
  const sortArrow = document.getElementById("wlSortArrow");
  if (state.wlSortOrder === "desc") {
    sortBtn.classList.add("active");
    sortArrow.textContent = "↓";
  } else if (state.wlSortOrder === "asc") {
    sortBtn.classList.add("active");
    sortArrow.textContent = "↑";
  } else {
    sortBtn.classList.remove("active");
    sortArrow.textContent = "⇅";
  }

  let displayList = [...list];
  if (state.wlSortOrder !== "none") {
    displayList.sort((a, b) => {
      const mA = state.wlMetrics[a];
      const mB = state.wlMetrics[b];
      const valA = mA ? (mA.regPct + (mA.extPct || 0)) : -999999;
      const valB = mB ? (mB.regPct + (mB.extPct || 0)) : -999999;
      if (!mA && !mB) return 0;
      if (!mA) return 1;
      if (!mB) return -1;
      return state.wlSortOrder === "desc" ? (valB - valA) : (valA - valB);
    });
  }

  displayList.forEach(sym => {
    const m = state.wlMetrics[sym];
    const row = document.createElement("div");
    row.className = "wl-row" + (sym === state.symbol ? " active" : "");

    let rightHtml = `<span class="wl-chg" style="color:#787b86">--</span>`;
    if (m) {
      const regSign = m.regPct >= 0 ? "+" : "";
      const regCls = m.regPct >= 0 ? "pos" : "neg";
      let extHtml = "";
      if (m.extPct !== null && m.extPct !== undefined && m.extLabel) {
        const flat = Math.abs(m.extPct) < 0.005;
        const extSign = m.extPct > 0 && !flat ? "+" : "";
        const extCls = flat ? "flat" : (m.extPct > 0 ? "pos" : "neg");
        const extVal = flat ? "0.00" : m.extPct.toFixed(2);
        const extTitle = m.extLabel === "PRE" ? "Pre-Market vs. cierre anterior" : "After-Hours vs. cierre de la sesión";
        extHtml = `<span class="wl-ext ${extCls}" title="${extTitle}">${m.extLabel} ${extSign}${extVal}%</span>`;
      }
      rightHtml = `
        <div class="wl-chg-stack">
          <span class="wl-chg ${regCls}">${regSign}${m.regPct.toFixed(2)}%</span>
          ${extHtml}
        </div>
      `;
    }

    row.innerHTML = `
      <div class="wl-sym-left">
        <span class="wl-badge-dot"></span>
        <span>${sym}</span>
      </div>
      <div class="wl-right-box">
        ${rightHtml}
        <button class="wl-del" title="Quitar de la lista">✕</button>
      </div>
    `;

    row.addEventListener("click", e => {
      if (e.target.classList.contains("wl-del")) return;
      state.symbol = sym;
      renderWatchlist();
      loadChartData(true);
    });
    // Al pasar el ratón por encima se adelanta la descarga: el clic se ve al instante.
    row.addEventListener("mouseenter", () => {
      if (sym !== state.symbol) prefetchSymbol(sym, state.timeframe, 60000).catch(() => {});
    });

    row.querySelector(".wl-del").addEventListener("click", () => {
      prof.watchlists[state.activeCategory] = list.filter(s => s !== sym);
      renderWatchlist();
      scheduleCloudSave();
    });

    container.appendChild(row);
  });
}

document.getElementById("btnSortWlChng").addEventListener("click", () => {
  if (state.wlSortOrder === "none") state.wlSortOrder = "desc";
  else if (state.wlSortOrder === "desc") state.wlSortOrder = "asc";
  else state.wlSortOrder = "none";
  renderWatchlist();
});

// Se piden de una vez las variaciones de TODAS las listas del perfil (2 pedidos a Alpaca
// + 1 a Binance): al cambiar de lista los datos ya están y se ven al instante.
// Si ya hay una actualización en curso, se reutiliza en vez de lanzar otra.
let wlRefreshPromise = null;
let wlRefreshAgain = false;
function refreshWatchlistChanges() {
  if (wlRefreshPromise) {
    // Pedido durante una actualización (p. ej. ticker recién agregado): se repite una vez al terminar.
    wlRefreshAgain = true;
    return wlRefreshPromise;
  }
  wlRefreshPromise = refreshWatchlistChangesNow().finally(() => {
    wlRefreshPromise = null;
    if (wlRefreshAgain) { wlRefreshAgain = false; refreshWatchlistChanges(); }
  });
  return wlRefreshPromise;
}

async function refreshWatchlistChangesNow() {
  const prof = getCurrentProfile();
  const allSyms = new Set();
  Object.values(prof.watchlists || {}).forEach(list => (list || []).forEach(s => allSyms.add(s)));
  const stockSyms = [];
  const cryptoMap = {};

  allSyms.forEach(sym => {
    const r = resolveSymbolRouting(sym);
    if (r.type === "crypto") cryptoMap[sym] = r.query;
    else stockSyms.push({ orig: sym, query: r.query });
  });

  const cryptoTask = (async () => {
    const entries = Object.entries(cryptoMap);
    if (!entries.length) return;
    try {
      const symbolsParam = encodeURIComponent(JSON.stringify([...new Set(entries.map(([, q]) => q))]));
      const byQuery = {};
      const res = await fetch(`https://api.binance.com/api/v3/ticker/24hr?symbols=${symbolsParam}`);
      if (res.ok) {
        (await res.json()).forEach(d => { byQuery[d.symbol] = d; });
      } else {
        // Un símbolo inválido hace fallar el pedido conjunto: se piden por separado, en paralelo.
        await Promise.all(entries.map(([, q]) => fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${q}`)
          .then(r => (r.ok ? r.json() : null))
          .then(d => { if (d) byQuery[d.symbol] = d; })
          .catch(() => {})));
      }
      entries.forEach(([orig, q]) => {
        const d = byQuery[q];
        if (!d) return;
        const price = parseFloat(d.lastPrice);
        state.wlMetrics[orig] = { regPct: parseFloat(d.priceChangePercent), extPct: null, extLabel: "" };
        if (!isNaN(price)) evaluatePriceAlerts(orig, price);
      });
    } catch {}
  })();

  const stockTask = (async () => {
  if (stockSyms.length && state.apis.alpacaKey) {
    try {
      const uniqueQueries = [...new Set(stockSyms.map(s => s.query))];
      const groups = [];
      for (let i = 0; i < uniqueQueries.length; i += 100) groups.push(uniqueQueries.slice(i, i + 100).join(","));
      const headers = { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
      // IEX (tiempo real, pero solo ve las operaciones de su bolsa) + SIP demorado 15'
      // (todas las bolsas). En pre/post muchas acciones no operan en IEX: con SIP
      // demorado se obtiene su último precio igual. Se usa la operación más reciente.
      // Prioridad 0: es lo que se ve en pantalla, va antes que la precarga.
      const snapUrl = (feed, syms) => `https://data.alpaca.markets/v2/stocks/snapshots?symbols=${encodeURIComponent(syms)}&feed=${feed}`;
      const getSnaps = async feed => {
        const parts = await Promise.all(groups.map(g => alpacaFetch(snapUrl(feed, g), { headers }, 0)
          .then(r => (r.ok ? r.json() : null))
          .catch(() => null)));
        if (!parts.some(Boolean)) return null;
        return Object.assign({}, ...parts.filter(Boolean));
      };
      const [iexSnaps, sipSnaps] = await Promise.all([getSnaps("iex"), getSnaps("delayed_sip")]);

      // Sesión actual en Nueva York: fuera del horario regular se muestra PRE o POST en todas.
      const ny = getNyLocalParts(Math.floor(Date.now() / 1000));
      const nyMins = ny.hour * 60 + ny.minute;
      const nyWeekday = new Date(Date.UTC(ny.year, ny.month - 1, ny.day)).getUTCDay();
      const isWeekend = nyWeekday === 0 || nyWeekday === 6;
      const sessionLabel = isWeekend ? "POST"
        : nyMins < (9 * 60 + 30) ? "PRE"
        : nyMins >= 16 * 60 ? "POST"
        : "";

      if (iexSnaps || sipSnaps) {
        stockSyms.forEach(({ orig, query }) => {
          const si = iexSnaps && iexSnaps[query];
          const ss = sipSnaps && sipSnaps[query];
          // Velas diarias: IEX como hasta ahora (la variación del día no cambia); SIP si IEX no las trae.
          const daily = (si && si.prevDailyBar && si.dailyBar) ? si : ss;
          if (!daily || !daily.prevDailyBar || !daily.dailyBar) return;

          const prevClose = daily.prevDailyBar.c;
          const regClose = daily.dailyBar.c;
          if (!prevClose || !regClose) return;

          const trades = [si && si.latestTrade, ss && ss.latestTrade].filter(t => t && t.p && t.t);
          trades.sort((a, b) => new Date(b.t) - new Date(a.t));
          const latestPrice = trades.length ? trades[0].p : regClose;

          const regPct = ((regClose - prevClose) / prevClose) * 100;
          let extPct = null;
          let extLabel = "";

          if (sessionLabel) {
            extPct = ((latestPrice - regClose) / regClose) * 100;
            extLabel = sessionLabel;
          }

          state.wlMetrics[orig] = { regPct, extPct, extLabel };
          evaluatePriceAlerts(orig, latestPrice);
        });
      }
    } catch {}
  }
  })();

  await Promise.all([cryptoTask, stockTask]);
  renderWatchlist();
}

// ============================================================================
// 22. CONTROLES UI, TIPO DE GRÁFICO (VELAS/LÍNEA), TEMA Y MODALES
// ============================================================================
function setTool(tool) {
  state.activeTool = tool;
  state.pendingPoint = null;
  document.querySelectorAll(".tool-btn[data-tool]").forEach(b => b.classList.toggle("active", b.dataset.tool === tool));
  if (tool === "cursor") hideHint();
}

function showHint(txt) {
  const el = document.getElementById("drawHint");
  el.textContent = txt;
  el.classList.remove("hidden");
}

function hideHint() {
  document.getElementById("drawHint").classList.add("hidden");
}

document.getElementById("btnMagnet").addEventListener("click", () => {
  state.magnetEnabled = !state.magnetEnabled;
  document.getElementById("btnMagnet").classList.toggle("magnet-on", state.magnetEnabled);
  updateMagnetIndicator(state.magnetEnabled);
});

document.getElementById("btnCenterChart").addEventListener("click", centerChartView);

document.querySelectorAll(".tool-btn[data-tool]").forEach(btn => {
  btn.addEventListener("click", () => setTool(btn.dataset.tool));
});

document.getElementById("btnUndoDraw").addEventListener("click", () => {
  const arr = getCurrentDrawings();
  if (arr.length) {
    arr.pop();
    selectDrawing(null);
    scheduleCloudSave();
  }
});

document.getElementById("btnClearDraws").addEventListener("click", () => {
  if (!confirm(`¿Borrar todos los dibujos de ${state.symbol}?`)) return;
  const prof = getCurrentProfile();
  prof.drawings[getDrawingKey()] = [];
  selectDrawing(null);
  scheduleCloudSave();
});

document.querySelectorAll("#timeframeBar button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#timeframeBar button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.timeframe = btn.dataset.tf;
    loadChartData(true);
  });
});

document.getElementById("btnChartType").addEventListener("click", () => {
  document.getElementById("chartTypeMenu").classList.toggle("hidden");
});

document.querySelectorAll("#chartTypeMenu [data-chart-type]").forEach(btn => {
  btn.addEventListener("click", () => {
    const prof = getCurrentProfile();
    prof.chartType = btn.dataset.chartType;
    applyChartType(true);
    document.getElementById("chartTypeMenu").classList.add("hidden");
  });
});

document.getElementById("btnLineStyleSettings").addEventListener("click", () => {
  document.getElementById("chartTypeMenu").classList.add("hidden");
  const prof = getCurrentProfile();
  const th = { ...DEFAULT_THEME, ...(prof.theme || {}) };
  const body = document.getElementById("objModalBody");
  document.getElementById("objModalTitle").textContent = "Configurar Estilo de Línea";
  body.innerHTML = `
    <label>Color de Línea ${renderDualColorInput("lnCol", th.lineColor || "#2962ff")}</label>
    <label>Grosor de Línea <input type="number" step="0.5" min="1" max="5" id="lnWidth" value="${th.lineWidth || 2}" /></label>
  `;
  wireDualColorInputs(body);
  document.getElementById("btnSaveObjModal").onclick = () => {
    prof.theme = {
      ...th,
      lineColor: readDualColorValue("lnCol", "#2962ff"),
      lineWidth: parseFloat(document.getElementById("lnWidth").value) || 2
    };
    applyProfileTheme();
    closeObjModal();
  };
  document.getElementById("objSettingsModal").classList.remove("hidden");
});

document.getElementById("btnIndicators").addEventListener("click", () => {
  document.getElementById("indicatorsMenu").classList.toggle("hidden");
});

document.getElementById("btnAddSvpInd").addEventListener("click", () => {
  const prof = getCurrentProfile();
  let svp = prof.indicators.find(i => i.type === "SVP");
  if (!svp) {
    svp = { id: "ind_svp", type: "SVP", visible: true, ...JSON.parse(JSON.stringify(DEFAULT_SVP_CONFIG)) };
    prof.indicators.push(svp);
  } else {
    svp.visible = true;
  }
  syncIndicatorSeries();
  scheduleCloudSave();
  document.getElementById("indicatorsMenu").classList.add("hidden");
});

document.getElementById("btnAddTpoInd").addEventListener("click", () => {
  const prof = getCurrentProfile();
  let tpo = prof.indicators.find(i => i.type === "TPO");
  if (!tpo) {
    tpo = { id: "ind_tpo", type: "TPO", visible: true, ...JSON.parse(JSON.stringify(DEFAULT_TPO_CONFIG)) };
    prof.indicators.push(tpo);
  } else {
    tpo.visible = true;
  }
  syncIndicatorSeries();
  scheduleCloudSave();
  document.getElementById("indicatorsMenu").classList.add("hidden");
});

document.getElementById("btnAddVolumeInd").addEventListener("click", () => {
  const prof = getCurrentProfile();
  const exists = prof.indicators.find(i => i.type === "VOLUME");
  if (!exists) {
    prof.indicators.push({
      id: "ind_vol_" + Date.now(),
      type: "VOLUME",
      maType: "SMA",
      period: 20,
      maColor: "#ffffff",
      upColor: "#26a69a",
      downColor: "#787b86",
      lineStyle: "solid",
      lineWidth: 1.4,
      visible: true
    });
    syncIndicatorSeries();
    scheduleCloudSave();
  }
  document.getElementById("indicatorsMenu").classList.add("hidden");
});

document.getElementById("btnOpenMaGroup").addEventListener("click", () => {
  document.getElementById("indicatorsMenu").classList.add("hidden");
  openMaGroupModal();
});

document.querySelectorAll("[data-quick-ma]").forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.quickMa;
    const period = parseInt(btn.dataset.period, 10);
    const color = btn.dataset.color || "#ffffff";
    const group = getOrCreateMaGroup();
    group.visible = true;
    group.items.push({
      id: "ma_" + Date.now(),
      type,
      period,
      color,
      lineStyle: "solid",
      lineWidth: 1.5,
      visible: true
    });
    syncIndicatorSeries();
    scheduleCloudSave();
    document.getElementById("indicatorsMenu").classList.add("hidden");
  });
});

document.querySelectorAll("#wlCategoryPills .pill").forEach(pill => {
  pill.addEventListener("click", () => {
    document.querySelectorAll("#wlCategoryPills .pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    state.activeCategory = pill.dataset.cat;
    renderWatchlist();
    refreshWatchlistChanges();
    schedulePrefetch(); // prioriza la lista recién abierta
  });
});

document.getElementById("btnAddSymbolWl").addEventListener("click", () => {
  const raw = prompt(`Agregar símbolo a ${state.activeCategory} (ej. NVDA, BTCUSDT, CL1!):`);
  if (!raw) return;
  const sym = raw.trim().toUpperCase();
  const prof = getCurrentProfile();
  const list = prof.watchlists[state.activeCategory];
  if (!list.includes(sym)) {
    list.push(sym);
    renderWatchlist();
    refreshWatchlistChanges();
    scheduleCloudSave();
  }
});

document.getElementById("btnRefreshWl").addEventListener("click", refreshWatchlistChanges);

const profileSelect = document.getElementById("profileSelect");
profileSelect.value = state.activeProfile;
refreshProfileSelectNames();
profileSelect.addEventListener("change", () => {
  state.activeProfile = profileSelect.value;
  localStorage.setItem("tv_active_profile", state.activeProfile);
  selectDrawing(null);
  refreshActiveProfileUi();
  loadChartData(true);
  refreshWatchlistChanges();
  setStatus(`Perfil: ${getCurrentProfile().name}`, "ok");
  // Trae la última versión de este perfil (puede haberse editado en otro dispositivo).
  pullProfilesFromCloud({ force: true }).catch(err => console.warn("Sync perfil:", err));
});

// Sincronización entre dispositivos: al volver a la terminal se leen los cambios
// hechos en otros equipos; al salir se suben los cambios pendientes.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    pullProfilesFromCloud().catch(err => console.warn("Sync al volver:", err));
  } else if (state.dirtyProfiles.size) {
    saveToGist({ keepalive: true });
  }
});
window.addEventListener("focus", () => {
  pullProfilesFromCloud().catch(err => console.warn("Sync al enfocar:", err));
});
setInterval(() => {
  if (document.visibilityState === "visible") {
    pullProfilesFromCloud().catch(err => console.warn("Sync periódico:", err));
  }
}, 60000);

document.getElementById("btnThemeSettings").addEventListener("click", () => {
  const prof = getCurrentProfile();
  const th = { ...DEFAULT_THEME, ...(prof.theme || {}) };
  const body = document.getElementById("themeModalBody");
  body.innerHTML = `
    <label>Nombre del perfil <input type="text" id="thProfileName" value="${prof.name || ""}" /></label>
    <label>Fondo del gráfico ${renderDualColorInput("thBgMain", th.bgMain)}</label>
    <label>Fondo de paneles ${renderDualColorInput("thBgPanel", th.bgPanel)}</label>
    <label>Color cuadrícula / bordes ${renderDualColorInput("thGrid", th.gridColor)}</label>
    <label>Color texto ejes ${renderDualColorInput("thText", th.textColor)}</label>
    <hr />
    <div class="menu-title">Velas Alcistas</div>
    <label>Cuerpo alcista ${renderDualColorInput("thUpBody", th.upBody)}</label>
    <label>Borde alcista ${renderDualColorInput("thUpBorder", th.upBorder)}</label>
    <label>Mecha alcista ${renderDualColorInput("thUpWick", th.upWick)}</label>
    <hr />
    <div class="menu-title">Velas Bajistas</div>
    <label>Cuerpo bajista ${renderDualColorInput("thDownBody", th.downBody)}</label>
    <label>Borde bajista ${renderDualColorInput("thDownBorder", th.downBorder)}</label>
    <label>Mecha bajista ${renderDualColorInput("thDownWick", th.downWick)}</label>
    <hr />
    <div class="menu-title">Gráfico de Línea</div>
    <label>Color de línea ${renderDualColorInput("thLineColor", th.lineColor || "#2962ff")}</label>
    <label>Grosor de línea <input type="number" step="0.5" min="1" max="5" id="thLineWidth" value="${th.lineWidth || 2}" /></label>
  `;
  wireDualColorInputs(body);
  document.getElementById("themeModal").classList.remove("hidden");
});

document.getElementById("btnSaveTheme").addEventListener("click", () => {
  const prof = getCurrentProfile();
  prof.name = document.getElementById("thProfileName").value.trim() || prof.name;
  prof.theme = {
    bgMain: readDualColorValue("thBgMain", DEFAULT_THEME.bgMain),
    bgPanel: readDualColorValue("thBgPanel", DEFAULT_THEME.bgPanel),
    gridColor: readDualColorValue("thGrid", DEFAULT_THEME.gridColor),
    textColor: readDualColorValue("thText", DEFAULT_THEME.textColor),
    upBody: readDualColorValue("thUpBody", DEFAULT_THEME.upBody),
    upBorder: readDualColorValue("thUpBorder", DEFAULT_THEME.upBorder),
    upWick: readDualColorValue("thUpWick", DEFAULT_THEME.upWick),
    downBody: readDualColorValue("thDownBody", DEFAULT_THEME.downBody),
    downBorder: readDualColorValue("thDownBorder", DEFAULT_THEME.downBorder),
    downWick: readDualColorValue("thDownWick", DEFAULT_THEME.downWick),
    lineColor: readDualColorValue("thLineColor", DEFAULT_THEME.lineColor),
    lineWidth: parseFloat(document.getElementById("thLineWidth").value) || 2
  };
  applyProfileTheme();
  refreshProfileSelectNames();
  scheduleCloudSave();
  document.getElementById("themeModal").classList.add("hidden");
});

document.getElementById("btnResetTheme").addEventListener("click", () => {
  const prof = getCurrentProfile();
  prof.theme = JSON.parse(JSON.stringify(DEFAULT_THEME));
  applyProfileTheme();
  scheduleCloudSave();
  document.getElementById("themeModal").classList.add("hidden");
});

document.getElementById("btnFrvpSettings").addEventListener("click", () => {
  const body = document.getElementById("frvpModalBody");
  body.innerHTML = buildFrvpFormHtml(state.frvpDefault, "defFrvp");
  wireDualColorInputs(body);
  document.getElementById("frvpModal").classList.remove("hidden");
});

document.getElementById("btnSaveFrvp").addEventListener("click", () => {
  // El FRVP por defecto pertenece al perfil activo (se sincroniza con su archivo del Gist).
  const prof = getCurrentProfile();
  prof.frvpDefault = readFrvpFormValues("defFrvp");
  state.frvpDefault = { ...DEFAULT_FRVP_CONFIG, ...prof.frvpDefault };
  scheduleCloudSave();
  document.getElementById("frvpModal").classList.add("hidden");
  requestRedraw();
});

document.getElementById("btnSeedGist").addEventListener("click", async () => {
  if (!hasCloudCredentials()) {
    setStatus("Falta Gist ID o token de GitHub", "warn");
    return;
  }
  const ok = window.confirm("Se subirán los dos perfiles de este dispositivo al Gist, reemplazando su versión en la nube. ¿Continuar?");
  if (!ok) return;
  PROFILE_IDS.forEach(pid => { if (state.cloudData[pid]) state.cloudData[pid]._updatedAt = Date.now(); });
  await saveToGist({ all: true });
});

document.getElementById("btnApiSettings").addEventListener("click", () => {
  document.getElementById("inpAlpacaKey").value = state.apis.alpacaKey;
  document.getElementById("inpAlpacaSecret").value = state.apis.alpacaSecret;
  document.getElementById("inpGistId").value = state.apis.gistId;
  document.getElementById("inpGithubToken").value = state.apis.githubToken;
  document.getElementById("apiModal").classList.remove("hidden");
});

document.getElementById("btnSaveApis").addEventListener("click", async () => {
  state.apis.alpacaKey = document.getElementById("inpAlpacaKey").value.trim();
  state.apis.alpacaSecret = document.getElementById("inpAlpacaSecret").value.trim();
  state.apis.gistId = document.getElementById("inpGistId").value.trim();
  state.apis.githubToken = document.getElementById("inpGithubToken").value.trim();

  localStorage.setItem("tv_alpaca_key", state.apis.alpacaKey);
  localStorage.setItem("tv_alpaca_secret", state.apis.alpacaSecret);
  localStorage.setItem("tv_gist_id", state.apis.gistId);
  localStorage.setItem("tv_github_token", state.apis.githubToken);

  document.getElementById("apiModal").classList.add("hidden");
  await loadFromGist();
  loadChartData(true);
  refreshWatchlistChanges();
});

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).classList.add("hidden");
  });
});

// ============================================================================
// 22b. RESEARCH (M1 Macro · M2 Equity & Opciones · M3 Ejecución)
// ----------------------------------------------------------------------------
// Todo el módulo vive en research.js y se descarga recién al abrirlo por primera
// vez: no suma peso ni trabajo al arranque. Aquí solo quedan dos cosas baratas:
// los niveles guardados dibujados como líneas de precio nativas del gráfico y el
// aviso de "informe semanal pendiente" en el botón.
// ============================================================================
// Cambiar este valor cada vez que se modifique research.js: obliga al navegador a
// descargar la versión nueva en lugar de usar la guardada.
const RESEARCH_SCRIPT_VERSION = "2026-12-16d";
let researchScriptPromise = null;

function loadResearchModule() {
  if (window.Research) return Promise.resolve(window.Research);
  if (!researchScriptPromise) {
    researchScriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `research.js?v=${RESEARCH_SCRIPT_VERSION}`;
      s.onload = () => window.Research ? resolve(window.Research) : reject(new Error("research.js no se inicializó"));
      s.onerror = () => { researchScriptPromise = null; reject(new Error("No se pudo cargar research.js")); };
      document.head.appendChild(s);
    });
  }
  return researchScriptPromise;
}

async function openResearchModal() {
  try {
    const R = await loadResearchModule();
    R.open();
  } catch (err) {
    console.error(err);
    setStatus(err.message, "error");
  }
}

document.getElementById("btnOpenResearch").addEventListener("click", openResearchModal);

// Semana operativa: sábado y domingo ya cuentan como la semana que empieza el lunes.
function getResearchWeekId(nowSec = Date.now() / 1000) {
  const ny = getNyLocalParts(nowSec);
  const d = new Date(Date.UTC(ny.year, ny.month - 1, ny.day));
  const dow = d.getUTCDay();
  const delta = dow === 6 ? 2 : dow === 0 ? 1 : 1 - dow;
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

function getProfileResearch(prof = getCurrentProfile()) {
  if (!prof.research || typeof prof.research !== "object") prof.research = { m1: null, m2: {}, m3: {} };
  if (!prof.research.m2) prof.research.m2 = {};
  if (!prof.research.m3) prof.research.m3 = {};
  return prof.research;
}

function updateResearchBadge() {
  const btn = document.getElementById("btnOpenResearch");
  if (!btn) return;
  const m1 = getProfileResearch().m1;
  const pending = !m1 || m1.week !== getResearchWeekId();
  btn.classList.toggle("research-pending", pending);
  btn.title = pending
    ? "Research — falta el informe macro de esta semana (Alt+R)"
    : "Research — M1 Macro · M2 Equity · M3 Ejecución (Alt+R)";
}

// Líneas de precio nativas (Lightweight Charts): no pasan por el canvas del
// overlay, así que no suman costo al redibujado.
var researchLines = { series: null, lines: [], sig: "" }; // var: puede usarse antes de esta línea

function syncResearchLevels() {
  const prof = getCurrentProfile();
  const research = getProfileResearch(prof);
  const series = getActiveMainSeries();
  const sym = String(state.symbol || "").toUpperCase();
  const show = prof.researchShowLevels !== false;
  const m2 = show ? research.m2[sym] : null;
  const m3 = show ? research.m3[sym] : null;
  const levels = [];
  const add = (price, title, color, style = 2) => {
    const p = Number(price);
    if (Number.isFinite(p) && p > 0) levels.push({ price: p, title, color, style });
  };
  if (m2 && m2.data) {
    const d = m2.data;
    if (d.zonaConfort) {
      add(d.zonaConfort.desde, "Confort ↓", "#26a69a", 1);
      add(d.zonaConfort.hasta, "Confort ↑", "#26a69a", 1);
    }
    add(d.putWall, "Put Wall", "#ef5350");
    add(d.callWall, "Call Wall", "#42a5f5");
    add(d.gammaFlip, d.gammaFlipInferido ? "Gamma Flip (inf.)" : "Gamma Flip", "#ffb74d");
  }
  if (m3 && m3.data) {
    const d = m3.data;
    if (d.entrada) {
      add(d.entrada.desde, "Entrada ↓", "#b39ddb", 0);
      add(d.entrada.hasta, "Entrada ↑", "#b39ddb", 0);
    }
    add(d.stop, "Stop", "#f44336", 0);
    add(d.tp1, "TP1", "#66bb6a", 0);
    add(d.tp2, "TP2", "#66bb6a", 0);
    add(d.tp3, "TP3", "#66bb6a", 0);
  }
  const sig = `${sym}|${series === lineSeries ? "L" : "C"}|${JSON.stringify(levels)}`;
  if (sig === researchLines.sig) return;
  researchLines.sig = sig;
  if (researchLines.series) researchLines.lines.forEach(l => { try { researchLines.series.removePriceLine(l); } catch (_) {} });
  researchLines.lines = levels.map(l => series.createPriceLine({
    price: l.price, color: l.color, lineWidth: 1, lineStyle: l.style,
    axisLabelVisible: true, title: l.title
  }));
  researchLines.series = series;
}

function refreshResearchUi() {
  updateResearchBadge();
  syncResearchLevels();
  if (window.Research && window.Research.isOpen()) window.Research.render();
}

// ============================================================================
// 22d. AVISO DE VERSIÓN NUEVA — las pestañas que quedan abiertas días enteras
// (otra PC, celular) revisan cada 10 min si se publicó otra versión y ofrecen
// recargar. Solo pide index.html (unos 25 KB) y nunca recarga sin permiso.
// ============================================================================
var APP_VERSION = (() => {
  try {
    const s = document.querySelector('script[src*="app.js"]');
    return s ? new URL(s.src, location.href).searchParams.get("v") || "" : "";
  } catch (_) { return ""; }
})();

async function checkForNewVersion() {
  if (!APP_VERSION || document.getElementById("newVersionBanner")) return;
  try {
    const res = await fetch(`index.html?check=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const m = /app\.js\?v=([\w.-]+)/.exec(await res.text());
    if (!m || m[1] === APP_VERSION) return;
    const bar = document.createElement("div");
    bar.id = "newVersionBanner";
    bar.className = "new-version-banner";
    bar.innerHTML = `<span>Hay una versión nueva de la terminal.</span><button type="button">Recargar</button><button type="button" class="nv-close" title="Más tarde">✕</button>`;
    bar.querySelector("button").onclick = () => location.reload();
    bar.querySelector(".nv-close").onclick = () => bar.remove();
    document.body.appendChild(bar);
  } catch (_) { /* sin conexión: se reintenta en el próximo ciclo */ }
}

setInterval(checkForNewVersion, 10 * 60 * 1000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") checkForNewVersion();
});

// ============================================================================
// 22c. GEX (Gamma Exposure) — el indicador vive en gex.js y solo se descarga si
// el perfil activo lo tiene o al agregarlo desde el menú de indicadores.
// Cambiar GEX_SCRIPT_VERSION cada vez que se modifique gex.js.
// ============================================================================
var GEX_SCRIPT_VERSION = "2026-12-16";
var gexScriptPromise = null;

function loadGexModule() {
  if (window.Gex) return Promise.resolve(window.Gex);
  if (!gexScriptPromise) {
    gexScriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `gex.js?v=${GEX_SCRIPT_VERSION}`;
      s.onload = () => window.Gex ? resolve(window.Gex) : reject(new Error("gex.js no se inicializó"));
      s.onerror = () => { gexScriptPromise = null; reject(new Error("No se pudo cargar gex.js")); };
      document.head.appendChild(s);
    });
  }
  return gexScriptPromise;
}

function ensureGexModule() {
  const prof = getCurrentProfile();
  if (window.Gex || !prof || !Array.isArray(prof.indicators)) return;
  if (prof.indicators.some(i => i.type === "GEX")) loadGexModule().catch(err => console.warn(err));
}

document.getElementById("btnAddGexInd").addEventListener("click", async () => {
  document.getElementById("indicatorsMenu")?.classList.add("hidden");
  try {
    const G = await loadGexModule();
    G.add();
  } catch (err) {
    console.error(err);
    setStatus(err.message, "error");
  }
});

// ============================================================================
// 23. ARRANQUE DE LA TERMINAL
// ============================================================================
(async function init() {
  applyProfileTheme();
  updateAlertsBadge();
  resizeCanvas();
  startRenderLoop();
  renderWatchlist();
  syncIndicatorSeries();
  // Ceder un turno: así los módulos del final del archivo (CVD, Footprint,
  // Big Trades, CRT...) terminan de instalarse antes de la primera carga.
  await Promise.resolve();
  // Velas y perfiles de la nube se piden a la vez: el gráfico no espera al Gist.
  refreshWatchlistChanges();
  await Promise.all([loadFromGist(), loadChartData(true)]);
  refreshResearchUi();
  ensureGexModule();
  setInterval(refreshWatchlistChanges, 30000);
  // El aviso del informe semanal se revisa al volver a la pestaña (cambio de semana).
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") updateResearchBadge();
  });
})();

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
    showDeltaHist: true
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

// ============================================================================
// MÓDULO: CANDLE RANGE THEORY (CRT + KEY LEVELS DE CUERPO H4 / 1D / 1W)
// ============================================================================
(function initCrtIndicatorModule() {
  const CRT_ALLOWED_TFS = ["4h", "1D", "1W"];

  const DEFAULT_CRT_CFG = {
    enable4h: true,
    enable1D: true,
    enable1W: true,
    // Configuración de Rangos CRT
    showCrtRanges: true,
    lookback4h: 1,
    lookback1D: 1,
    lookback1W: 1,
    invalidateOnClose: true,
    onlySweepSetups: false,
    showBox: true,
    showEquilibrium: true,
    showSweepMarkers: true,
    // Configuración de Key Levels (Cuerpos de Vela / Swings)
    showKeyLevels: true,
    klSwingStrength: 2,          // Velas a izquierda y derecha para validar punto de interés de cuerpo
    klLookbackBars: 60,          // Cantidad de velas HTF hacia atrás donde buscar Key Levels
    klShowInvalidated: true,     // Muestra los KLs ya cruzados frenados en la vela de impacto y punteados
    klMaxActivePerTf: 4,         // Máximo de KLs activos (sin tocar) por temporalidad
    klMaxInvalidatedPerTf: 4,    // Máximo de KLs invalidados recientes por temporalidad
    // Colores y etiquetas
    showLabels: true,
    showPriceInLabel: false,
    color4h: "#29b6f6",
    color1D: "#ff9800",
    color1W: "#ab47bc",
    boxOpacity: 0.07,
    visibleTimeframes: [...ALL_TIMEFRAMES]
  };

  state.crtHtfCache = new Map();
  state.crtHtfPending = new Set();

  function getActiveCrt() {
    const prof = typeof getCurrentProfile === "function" ? getCurrentProfile() : null;
    if (!prof || !Array.isArray(prof.indicators)) return null;
    return prof.indicators.find(
      i => i.type === "CRT" && i.visible !== false &&
        (typeof isVisibleInTimeframe !== "function" || isVisibleInTimeframe(i))
    );
  }

  function getTfDurationSec(tf) {
    if (tf === "4h") return 4 * 3600;
    if (tf === "1D") return 86400;
    if (tf === "1W") return 7 * 86400;
    return 14400;
  }

  async function ensureCrtHtfBars(tf) {
    if (!CRT_ALLOWED_TFS.includes(tf)) return [];
    if (state.timeframe === tf && Array.isArray(state.candles) && state.candles.length) {
      return state.candles;
    }

    const cacheKey = `${state.symbol}_${tf}`;
    if (state.crtHtfCache.has(cacheKey)) {
      return state.crtHtfCache.get(cacheKey);
    }
    if (state.crtHtfPending.has(cacheKey)) return [];

    state.crtHtfPending.add(cacheKey);
    try {
      const route = typeof resolveSymbolRouting === "function"
        ? resolveSymbolRouting(state.symbol)
        : { type: "stock", query: state.symbol };

      const bars = await fetchFinalBars(route, tf);

      if (Array.isArray(bars) && bars.length) {
        state.crtHtfCache.set(cacheKey, bars);
        if (typeof requestRedraw === "function") requestRedraw();
      }
      return bars || [];
    } catch (err) {
      console.warn(`CRT fetch ${tf}:`, err);
      return [];
    } finally {
      state.crtHtfPending.delete(cacheKey);
    }
  }

  // 1. Detección de Rangos CRT vigentes
  function analyzeCrtRangesForTf(bars, tf, count, cfg) {
    if (!Array.isArray(bars) || bars.length < 2) return [];
    const results = [];
    const tfSec = getTfDurationSec(tf);
    const total = bars.length;

    for (let i = total - 2; i >= 1 && results.length < count; i--) {
      const rangeBar = bars[i];
      const nextBar = bars[i + 1];
      if (!rangeBar || rangeBar.high <= rangeBar.low) continue;

      const crh = rangeBar.high;
      const crl = rangeBar.low;
      const eq = (crh + crl) * 0.5;

      if (cfg.invalidateOnClose !== false) {
        let brokenByClose = false;
        for (let j = i + 1; j <= total - 2; j++) {
          if (bars[j].close > crh || bars[j].close < crl) {
            brokenByClose = true;
            break;
          }
        }
        if (brokenByClose) continue;
      }

      const sweptHigh = nextBar && nextBar.high > crh && nextBar.close <= crh;
      const sweptLow = nextBar && nextBar.low < crl && nextBar.close >= crl;
      const isValidSweep = sweptHigh || sweptLow;

      if (cfg.onlySweepSetups && !isValidSweep) continue;

      results.push({
        tf,
        tfLabel: tf === "4h" ? "H4" : tf,
        startTime: rangeBar.time,
        endTime: rangeBar.time + tfSec,
        crh,
        crl,
        eq,
        isValidSweep,
        sweepType: sweptHigh ? "BEAR_SWEEP" : (sweptLow ? "BULL_SWEEP" : null),
        sweepTime: sweptHigh || sweptLow ? nextBar.time : null,
        sweepPrice: sweptHigh ? nextBar.high : (sweptLow ? nextBar.low : null)
      });
    }

    return results.reverse();
  }

  // 2. Detección de Key Levels desde el cuerpo de velas en puntos de interés (Swing Body High / Low)
  function analyzeBodyKeyLevelsForTf(bars, tf, cfg) {
    if (!Array.isArray(bars) || bars.length < 5) return [];

    const swingN = Math.max(1, Math.min(5, cfg.klSwingStrength || 2));
    const lookback = Math.max(15, cfg.klLookbackBars || 60);
    const total = bars.length;
    const startIdx = Math.max(swingN, total - 1 - lookback);
    const endIdx = total - 1 - swingN; // Solo velas cerradas confirmadas como pivot

    const activeLevels = [];
    const invalidatedLevels = [];

    for (let i = endIdx; i >= startIdx; i--) {
      const b = bars[i];
      if (!b) continue;

      const bodyHigh = Math.max(b.open, b.close);
      const bodyLow = Math.min(b.open, b.close);

      // Verificar si es Swing High de cuerpo
      let isSwingBodyHigh = true;
      for (let k = 1; k <= swingN; k++) {
        const prevB = bars[i - k];
        const nextB = bars[i + k];
        if (!prevB || !nextB ||
            Math.max(prevB.open, prevB.close) >= bodyHigh ||
            Math.max(nextB.open, nextB.close) > bodyHigh) {
          isSwingBodyHigh = false;
          break;
        }
      }

      // Verificar si es Swing Low de cuerpo
      let isSwingBodyLow = true;
      for (let k = 1; k <= swingN; k++) {
        const prevB = bars[i - k];
        const nextB = bars[i + k];
        if (!prevB || !nextB ||
            Math.min(prevB.open, prevB.close) <= bodyLow ||
            Math.min(nextB.open, nextB.close) < bodyLow) {
          isSwingBodyLow = false;
          break;
        }
      }

      const candidates = [];
      if (isSwingBodyHigh) candidates.push({ price: bodyHigh, side: "HIGH" });
      if (isSwingBodyLow) candidates.push({ price: bodyLow, side: "LOW" });

      candidates.forEach(cand => {
        // Buscar la primera vela posterior (desde i + swingN hasta la actual) donde el precio choca/cruza el nivel
        let crossTime = null;
        for (let j = i + 1; j < total; j++) {
          const checkBar = bars[j];
          // Ignoramos la vela inmediatamente contigua si comparte exactamente el open/close origen
          if (j === i + 1) {
            if (cand.side === "HIGH" && checkBar.high > cand.price) {
              crossTime = checkBar.time;
              break;
            }
            if (cand.side === "LOW" && checkBar.low < cand.price) {
              crossTime = checkBar.time;
              break;
            }
            continue;
          }

          if (checkBar.low <= cand.price && checkBar.high >= cand.price) {
            crossTime = checkBar.time;
            break;
          }
        }

        const item = {
          tf,
          tfLabel: tf === "4h" ? "H4" : tf,
          price: cand.price,
          side: cand.side,
          startTime: b.time,
          crossTime,
          isInvalidated: crossTime !== null
        };

        if (item.isInvalidated) {
          if (cfg.klShowInvalidated !== false && invalidatedLevels.length < (cfg.klMaxInvalidatedPerTf || 4)) {
            invalidatedLevels.push(item);
          }
        } else if (activeLevels.length < (cfg.klMaxActivePerTf || 4)) {
          activeLevels.push(item);
        }
      });

      if (
        activeLevels.length >= (cfg.klMaxActivePerTf || 4) &&
        (cfg.klShowInvalidated === false || invalidatedLevels.length >= (cfg.klMaxInvalidatedPerTf || 4))
      ) {
        break;
      }
    }

    return [...activeLevels, ...invalidatedLevels];
  }

  function renderCrtIndicator(plotRightX, canvasHeight) {
    const crt = getActiveCrt();
    if (!crt || !Array.isArray(state.candles) || !state.candles.length) return;

    const cfg = { ...DEFAULT_CRT_CFG, ...crt };
    const mainSeries = typeof getActiveMainSeries === "function" ? getActiveMainSeries() : null;
    if (!mainSeries || typeof mainSeries.priceToCoordinate !== "function") return;

    const activeSpecs = [];
    if (cfg.enable4h !== false) {
      activeSpecs.push({ tf: "4h", count: Math.max(1, cfg.lookback4h || 1), color: cfg.color4h || "#29b6f6" });
    }
    if (cfg.enable1D !== false) {
      activeSpecs.push({ tf: "1D", count: Math.max(1, cfg.lookback1D || 1), color: cfg.color1D || "#ff9800" });
    }
    if (cfg.enable1W !== false) {
      activeSpecs.push({ tf: "1W", count: Math.max(1, cfg.lookback1W || 1), color: cfg.color1W || "#ab47bc" });
    }

    if (!activeSpecs.length) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, plotRightX, canvasHeight);
    ctx.clip();

    const firstVisibleTime = state.candles[0].time;
    const lastVisibleTime = state.candles[state.candles.length - 1].time;

    activeSpecs.forEach(spec => {
      const bars = state.timeframe === spec.tf
        ? state.candles
        : state.crtHtfCache.get(`${state.symbol}_${spec.tf}`);

      if (!bars || !bars.length) {
        ensureCrtHtfBars(spec.tf);
        return;
      }

      const baseCol = spec.color;

      // A. Renderizar Rangos CRT (CRH / CRL / 50% EQ)
      if (cfg.showCrtRanges !== false) {
        const ranges = analyzeCrtRangesForTf(bars, spec.tf, spec.count, cfg);
        ranges.forEach(r => {
          const yCrh = mainSeries.priceToCoordinate(r.crh);
          const yCrl = mainSeries.priceToCoordinate(r.crl);
          const yEq = mainSeries.priceToCoordinate(r.eq);
          if (yCrh === null || yCrl === null) return;

          const effectiveStart = Math.max(r.startTime, firstVisibleTime);
          const xStart = chartPointToX({ time: effectiveStart, futureBars: 0 });
          if (xStart === null || xStart >= plotRightX) return;

          const drawLeft = Math.max(0, xStart);
          const boxW = Math.max(12, plotRightX - drawLeft);
          const boxTop = Math.min(yCrh, yCrl);
          const boxH = Math.max(2, Math.abs(yCrl - yCrh));

          if (cfg.showBox !== false) {
            ctx.fillStyle = hexToRgba(baseCol, cfg.boxOpacity ?? 0.07);
            ctx.fillRect(drawLeft, boxTop, boxW, boxH);
          }

          ctx.strokeStyle = hexToRgba(baseCol, 0.75);
          ctx.lineWidth = 1.2;
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(drawLeft, yCrh);
          ctx.lineTo(plotRightX, yCrh);
          ctx.moveTo(drawLeft, yCrl);
          ctx.lineTo(plotRightX, yCrl);
          ctx.stroke();

          if (cfg.showEquilibrium !== false && yEq !== null) {
            ctx.strokeStyle = hexToRgba(baseCol, 0.55);
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(drawLeft, yEq);
            ctx.lineTo(plotRightX, yEq);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          if (cfg.showSweepMarkers !== false && r.isValidSweep && r.sweepTime) {
            const xSweep = chartPointToX({ time: Math.max(r.sweepTime, firstVisibleTime), futureBars: 0 });
            const ySweep = mainSeries.priceToCoordinate(r.sweepPrice);
            if (xSweep !== null && ySweep !== null) {
              const isBear = r.sweepType === "BEAR_SWEEP";
              const swCol = isBear ? "#f23645" : "#089981";
              ctx.fillStyle = swCol;
              ctx.beginPath();
              ctx.arc(xSweep, ySweep, 3.8, 0, Math.PI * 2);
              ctx.fill();

              ctx.font = "bold 9px monospace";
              ctx.fillText(
                `${r.tfLabel} SWEEP`,
                Math.min(plotRightX - 65, xSweep + 6),
                isBear ? ySweep - 5 : ySweep + 12
              );
            }
          }

          if (cfg.showLabels !== false) {
            ctx.font = "bold 9.5px sans-serif";
            ctx.fillStyle = hexToRgba(baseCol, 0.85);
            const lblX = Math.max(6, plotRightX - 75);
            ctx.fillText(`${r.tfLabel} CRH`, lblX, yCrh - 3);
            ctx.fillText(`${r.tfLabel} CRL`, lblX, yCrl + 10);
          }
        });
      }

      // B. Renderizar Key Levels desde el cuerpo de la vela (Activos continuos vs Invalidados punteados)
      if (cfg.showKeyLevels !== false) {
        const keyLevels = analyzeBodyKeyLevelsForTf(bars, spec.tf, cfg);
        keyLevels.forEach(kl => {
          const yKl = mainSeries.priceToCoordinate(kl.price);
          if (yKl === null) return;

          // Si se invalidó antes del rango visible del gráfico, no hace falta dibujarlo
          if (kl.isInvalidated && kl.crossTime < firstVisibleTime) return;

          const effectiveStart = Math.max(kl.startTime, firstVisibleTime);
          const xStart = chartPointToX({ time: effectiveStart, futureBars: 0 });
          if (xStart === null || xStart >= plotRightX) return;

          let xEnd = plotRightX;
          if (kl.isInvalidated) {
            const crossTimeClamped = Math.min(kl.crossTime, lastVisibleTime);
            const xCross = chartPointToX({ time: crossTimeClamped, futureBars: 0 });
            if (xCross === null) return;
            xEnd = Math.max(xStart + 6, Math.min(plotRightX, xCross));
          }

          const drawLeft = Math.max(0, xStart);
          if (xEnd <= drawLeft) return;

          ctx.save();
          if (kl.isInvalidated) {
            // Nivel ya cruzado por el precio: línea punteada hasta la vela de cruce
            ctx.strokeStyle = hexToRgba(baseCol, 0.58);
            ctx.lineWidth = 1.25;
            ctx.setLineDash([4, 4]);
          } else {
            // Nivel virgen/activo: línea sólida hasta el borde derecho
            ctx.strokeStyle = baseCol;
            ctx.lineWidth = 1.65;
            ctx.setLineDash([]);
          }

          ctx.beginPath();
          ctx.moveTo(drawLeft, yKl);
          ctx.lineTo(xEnd, yKl);
          ctx.stroke();
          ctx.setLineDash([]);

          // Punto de origen en el cuerpo de la vela
          if (kl.startTime >= firstVisibleTime) {
            ctx.fillStyle = kl.isInvalidated ? hexToRgba(baseCol, 0.65) : baseCol;
            ctx.beginPath();
            ctx.arc(drawLeft, yKl, 2.8, 0, Math.PI * 2);
            ctx.fill();
          }

          // Marca de cruce en la vela donde se invalidó
          if (kl.isInvalidated && xEnd < plotRightX) {
            ctx.strokeStyle = hexToRgba(baseCol, 0.75);
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(xEnd - 3, yKl - 3);
            ctx.lineTo(xEnd + 3, yKl + 3);
            ctx.moveTo(xEnd - 3, yKl + 3);
            ctx.lineTo(xEnd + 3, yKl - 3);
            ctx.stroke();
          }

          // Etiqueta "🔑 H4 / 1D / 1W"
          if (cfg.showLabels !== false) {
            const tag = cfg.showPriceInLabel
              ? `🔑 ${kl.tfLabel} (${kl.price.toFixed(2)})`
              : `🔑 ${kl.tfLabel}`;
            ctx.font = "bold 10px sans-serif";
            ctx.fillStyle = kl.isInvalidated ? hexToRgba(baseCol, 0.65) : baseCol;

            const textWidth = ctx.measureText(tag).width;
            const labelX = kl.isInvalidated
              ? Math.max(drawLeft + 4, xEnd - textWidth - 6)
              : Math.max(6, plotRightX - textWidth - 8);

            ctx.fillText(tag, labelX, kl.side === "HIGH" ? yKl - 4 : yKl + 11);
          }
          ctx.restore();
        });
      }
    });

    ctx.restore();
  }

  function openCrtModal(ind) {
    const cfg = { ...DEFAULT_CRT_CFG, ...ind };
    const body = document.getElementById("objModalBody");
    const modal = document.getElementById("objSettingsModal");
    if (!body || !modal) return;

    document.getElementById("objModalTitle").textContent = "Configurar CRT y Key Levels (Cuerpo de Vela)";
    body.innerHTML = `
      <p class="modal-note">Traza Key Levels desde el cuerpo de velas en puntos de giro (H4, 1D, 1W). Si el precio ya los cruzó, se frenan en esa vela y quedan punteados.</p>
      <div class="menu-title">Temporalidades Activas</div>
      <label class="checkbox-row"><input type="checkbox" id="crtEn4h" ${cfg.enable4h !== false ? "checked" : ""} /> Activar H4 (4 Horas)</label>
      <label>Color H4 ${renderDualColorInput("crtCol4h", cfg.color4h || "#29b6f6")}</label>
      <label class="checkbox-row"><input type="checkbox" id="crtEn1D" ${cfg.enable1D !== false ? "checked" : ""} /> Activar Diario (1D)</label>
      <label>Color 1D ${renderDualColorInput("crtCol1D", cfg.color1D || "#ff9800")}</label>
      <label class="checkbox-row"><input type="checkbox" id="crtEn1W" ${cfg.enable1W !== false ? "checked" : ""} /> Activar Semanal (1W)</label>
      <label>Color 1W ${renderDualColorInput("crtCol1W", cfg.color1W || "#ab47bc")}</label>
      <hr />
      <div class="menu-title">Key Levels de Cuerpo (🔑)</div>
      <label class="checkbox-row"><input type="checkbox" id="crtShowKl" ${cfg.showKeyLevels !== false ? "checked" : ""} /> Mostrar Key Levels de cuerpo de vela</label>
      <label class="checkbox-row"><input type="checkbox" id="crtKlInv" ${cfg.klShowInvalidated !== false ? "checked" : ""} /> Mostrar Key Levels invalidados (punteados hasta el cruce)</label>
      <label>Fuerza del Swing (velas izq/der) <input type="number" id="crtKlSwing" min="1" max="5" value="${cfg.klSwingStrength || 2}" /></label>
      <label>Máx. Key Levels activos por TF <input type="number" id="crtKlMaxAct" min="1" max="10" value="${cfg.klMaxActivePerTf || 4}" /></label>
      <label>Máx. Key Levels invalidados por TF <input type="number" id="crtKlMaxInv" min="1" max="10" value="${cfg.klMaxInvalidatedPerTf || 4}" /></label>
      <hr />
      <div class="menu-title">Rangos CRT (CRH / CRL / 50%)</div>
      <label class="checkbox-row"><input type="checkbox" id="crtShowRanges" ${cfg.showCrtRanges !== false ? "checked" : ""} /> Mostrar Rangos CRT vigentes</label>
      <label class="checkbox-row"><input type="checkbox" id="crtInvClose" ${cfg.invalidateOnClose !== false ? "checked" : ""} /> Invalidar CRT si una vela cierra fuera de CRH/CRL</label>
      <label class="checkbox-row"><input type="checkbox" id="crtOnlySweep" ${cfg.onlySweepSetups ? "checked" : ""} /> Mostrar solo CRT con Sweep confirmado</label>
      <label class="checkbox-row"><input type="checkbox" id="crtShowEq" ${cfg.showEquilibrium !== false ? "checked" : ""} /> Mostrar 50% Equilibrium (EQ)</label>
      <label class="checkbox-row"><input type="checkbox" id="crtShowSweep" ${cfg.showSweepMarkers !== false ? "checked" : ""} /> Marcar puntos de Sweep</label>
      <label class="checkbox-row"><input type="checkbox" id="crtShowBox" ${cfg.showBox !== false ? "checked" : ""} /> Sombrear caja CRT</label>
      <hr />
      <label class="checkbox-row"><input type="checkbox" id="crtLabels" ${cfg.showLabels !== false ? "checked" : ""} /> Mostrar etiquetas (🔑 H4 / 1D / 1W)</label>
      <label class="checkbox-row"><input type="checkbox" id="crtPriceLbl" ${cfg.showPriceInLabel ? "checked" : ""} /> Incluir precio en la etiqueta</label>
      ${renderTimeframeVisibilityHtml(cfg.visibleTimeframes, "crtTfVis")}
    `;

    if (typeof wireDualColorInputs === "function") wireDualColorInputs(body);
    if (typeof wireTimeframeVisibilityControls === "function") wireTimeframeVisibilityControls(body, "crtTfVis");
    modal.classList.remove("hidden");

    document.getElementById("btnSaveObjModal").onclick = () => {
      ind.enable4h = document.getElementById("crtEn4h").checked;
      ind.color4h = readDualColorValue("crtCol4h", "#29b6f6");
      ind.enable1D = document.getElementById("crtEn1D").checked;
      ind.color1D = readDualColorValue("crtCol1D", "#ff9800");
      ind.enable1W = document.getElementById("crtEn1W").checked;
      ind.color1W = readDualColorValue("crtCol1W", "#ab47bc");

      ind.showKeyLevels = document.getElementById("crtShowKl").checked;
      ind.klShowInvalidated = document.getElementById("crtKlInv").checked;
      ind.klSwingStrength = Math.max(1, Math.min(5, parseInt(document.getElementById("crtKlSwing").value, 10) || 2));
      ind.klMaxActivePerTf = Math.max(1, Math.min(10, parseInt(document.getElementById("crtKlMaxAct").value, 10) || 4));
      ind.klMaxInvalidatedPerTf = Math.max(1, Math.min(10, parseInt(document.getElementById("crtKlMaxInv").value, 10) || 4));

      ind.showCrtRanges = document.getElementById("crtShowRanges").checked;
      ind.invalidateOnClose = document.getElementById("crtInvClose").checked;
      ind.onlySweepSetups = document.getElementById("crtOnlySweep").checked;
      ind.showEquilibrium = document.getElementById("crtShowEq").checked;
      ind.showSweepMarkers = document.getElementById("crtShowSweep").checked;
      ind.showBox = document.getElementById("crtShowBox").checked;
      ind.showLabels = document.getElementById("crtLabels").checked;
      ind.showPriceInLabel = document.getElementById("crtPriceLbl").checked;
      ind.visibleTimeframes = readTimeframeVisibility(body, "crtTfVis");

      if (typeof syncIndicatorSeries === "function") syncIndicatorSeries();
      if (typeof scheduleCloudSave === "function") scheduleCloudSave();
      modal.classList.add("hidden");
    };
  }

  if (typeof window.syncIndicatorSeries === "function") {
    const origSyncIndCrt = window.syncIndicatorSeries;
    window.syncIndicatorSeries = function () {
      origSyncIndCrt();
      const container = document.getElementById("activeIndicatorsHud");
      const prof = typeof getCurrentProfile === "function" ? getCurrentProfile() : null;
      if (!container || !prof || !Array.isArray(prof.indicators)) return;

      prof.indicators.forEach(ind => {
        if (ind.type === "CRT") {
          const activeList = [];
          if (ind.enable4h !== false) activeList.push("H4");
          if (ind.enable1D !== false) activeList.push("1D");
          if (ind.enable1W !== false) activeList.push("1W");

          const badge = document.createElement("div");
          badge.className = "ind-badge";
          badge.innerHTML = `
            <span class="ind-color-dot" style="background:${ind.color1D || "#ff9800"}"></span>
            <span style="opacity:${ind.visible === false ? 0.45 : 1}">CRT (${activeList.join(" · ") || "Off"})</span>
            <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
            <button class="edit-ind" title="Configurar CRT">⚙</button>
            <button class="del" title="Eliminar CRT">✕</button>
          `;
          badge.querySelector(".toggle-vis").onclick = () => {
            ind.visible = ind.visible === false;
            syncIndicatorSeries();
            if (typeof scheduleCloudSave === "function") scheduleCloudSave();
          };
          badge.querySelector(".edit-ind").onclick = () => openCrtModal(ind);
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
    const origRenderOverlayCrt = window.renderOverlay;
    window.renderOverlay = function () {
      origRenderOverlayCrt();
      const rect = overlayCanvas.getBoundingClientRect();
      const plotRightX = typeof chart.paneSize === "function"
        ? chart.paneSize().width
        : (rect.width - (chart.priceScale("right").width() || 62));
      renderCrtIndicator(plotRightX, rect.height);
    };
  }

  if (typeof window.loadChartData === "function") {
    const origLoadChartDataCrt = window.loadChartData;
    window.loadChartData = async function (resetZoom = true) {
      await origLoadChartDataCrt(resetZoom);
      if (getActiveCrt()) {
        CRT_ALLOWED_TFS.forEach(tf => ensureCrtHtfBars(tf));
      }
    };
  }

  document.addEventListener("click", ev => {
    const btn = ev.target && ev.target.closest ? ev.target.closest("#btnAddCrtInd") : null;
    if (!btn) return;
    ev.preventDefault();
    ev.stopPropagation();

    const prof = getCurrentProfile();
    let crt = prof.indicators.find(i => i.type === "CRT");
    if (!crt) {
      crt = { id: "ind_crt", type: "CRT", visible: true, ...JSON.parse(JSON.stringify(DEFAULT_CRT_CFG)) };
      prof.indicators.push(crt);
    } else {
      crt.visible = true;
    }
    syncIndicatorSeries();
    scheduleCloudSave();
    document.getElementById("indicatorsMenu")?.classList.add("hidden");
  });

  if (typeof syncIndicatorSeries === "function") syncIndicatorSeries();
})();