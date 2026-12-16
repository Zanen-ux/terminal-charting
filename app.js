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
  showNakedPoc: false,          // POC vírgenes: POC de sesiones cerradas que el precio no volvió a tocar
  nakedPocColor: "#f23645",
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
  showNakedPoc: false,
  nakedPocColor: "#ff9800",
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
    githubToken: localStorage.getItem("tv_github_token") || "",
    finnhubKey: localStorage.getItem("tv_finnhub_key") || "",
    fmpKey: localStorage.getItem("tv_fmp_key") || ""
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
  if (routeType === "ratio") routeType = resolveSymbolRouting(state.symbol || "").sessionType || "stock";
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
  const s = rawSym.toUpperCase().replace(/\s+/g, "");
  // Cociente entre dos activos ("SPY/QQQ", "BTCUSDT/QQQ"): cada pata se resuelve por separado.
  const ratio = parseRatioSymbol(s);
  if (ratio) {
    const legs = [resolveSymbolRouting(ratio[0]), resolveSymbolRouting(ratio[1])];
    return {
      type: "ratio", query: `${ratio[0]}/${ratio[1]}`, legs,
      sessionType: legs.every(l => l.type === "crypto") ? "crypto" : "stock",
      label: `Cociente · ${legs[0].query} ÷ ${legs[1].query}`
    };
  }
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
// 180 y no 200: deja margen si la misma clave está abierta en otra pestaña o dispositivo
// (y si igual se pasa, el 429 se reintenta solo).
const ALPACA_MAX_PER_MIN = 180;
const ALPACA_MAX_RETRIES = 4;
const ALPACA_BG_MAX_PER_MIN = 110;   // tope para prioridad 2 (precarga); el resto queda libre
const ALPACA_STALE = "__alpaca_stale__";

// Segundos hasta que se libere cupo (0 si hay cupo ahora). Para avisar en pantalla.
function alpacaWaitSeconds() {
  const now = Date.now();
  if (alpacaRate.backoffUntil > now) return Math.ceil((alpacaRate.backoffUntil - now) / 1000);
  const recent = alpacaQueue.stamps.filter(t => now - t < 60000);
  if (recent.length < ALPACA_MAX_PER_MIN) return 0;
  return Math.ceil((60000 - (now - recent[0])) / 1000);
}
const alpacaQueue = { items: [], active: 0, stamps: [], timer: null, seq: 0 };

function alpacaPriorityFor(url) {
  try {
    const r = resolveSymbolRouting(state.symbol || "");
    const qs = r.type === "ratio" ? r.legs.map(l => l.query) : [r.query];
    if (qs.some(q => q && url.includes(`/stocks/${encodeURIComponent(q)}/`))) return 0;
    // Opciones (GEX / Movimiento esperado) del ticker abierto: van primero, antes
    // que el relleno de los perfiles; las de un ticker que ya se dejó, al fondo.
    if (url.includes("/options/")) {
      const mine = qs.some(q => q && (url.includes(`/options/snapshots/${encodeURIComponent(q)}?`) || url.includes(`underlying_symbols=${encodeURIComponent(q)}&`)));
      return mine ? 0 : 2;
    }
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
    // Pedido de un ticker que ya se dejó: se descarta sin gastar cupo.
    if (it.opts && typeof it.opts.isStale === "function" && it.opts.isStale()) {
      it.reject(new Error(ALPACA_STALE));
      continue;
    }
    alpacaQueue.stamps.push(now);
    alpacaQueue.active++;
    const { isStale: _ignored, ...fetchOpts } = it.opts || {};
    fetch(it.url, fetchOpts)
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

  if (route.type === "ratio") {
    const sym = state.symbol;
    const hasStock = route.legs.some(l => l.type === "stock");
    state.sipRefreshTimer = setInterval(() => refreshRatioLive(sym), hasStock ? 30000 : 10000);
    return;
  }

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
  if (route.type === "ratio") return fetchRatioBars(route, tf);
  return route.type === "crypto"
    ? fetchCryptoBars(route.query, tf)
    : fetchAlpacaHybridBars(route.query, tf).then(bars => cleanBadTicks(bars, route.query, tf));
}

// ---------------------------------------------------------------------------
// COCIENTES ("SPY/QQQ", "BTCUSDT/ETHUSDT", "BTCUSDT/QQQ")
// Se descargan las dos patas con las funciones normales (con su caché) y se
// dividen vela a vela. Si las dos son del mismo tipo se usan todas las horas;
// si se mezcla cripto con acciones, la grilla es la de la acción y la cripto
// toma su última vela conocida en cada horario.
// ---------------------------------------------------------------------------
function parseRatioSymbol(s) {
  const m = /^([A-Z0-9.\-!]{1,15})\/([A-Z0-9.\-!]{1,15})$/.exec(s);
  return m && m[1] !== m[2] ? [m[1], m[2]] : null;
}

function divideBarSeries(a, b, grid) {
  const out = [];
  let ia = -1, ib = -1;
  const asOf = (arr, idx, t) => { while (idx + 1 < arr.length && arr[idx + 1].time <= t) idx++; return idx; };
  for (const t of grid) {
    ia = asOf(a, ia, t);
    ib = asOf(b, ib, t);
    if (ia < 0 || ib < 0) continue;
    const A = a[ia], B = b[ib];
    // Una pata "vieja" (sin vela en este horario) aporta solo su cierre.
    const pa = A.time === t ? A : { open: A.close, high: A.close, low: A.close, close: A.close };
    const pb = B.time === t ? B : { open: B.close, high: B.close, low: B.close, close: B.close };
    if (!(pb.open > 0 && pb.high > 0 && pb.low > 0 && pb.close > 0)) continue;
    const o = pa.open / pb.open, c = pa.close / pb.close;
    const h = pa.high / pb.high, l = pa.low / pb.low;
    out.push({ time: t, open: o, close: c, high: Math.max(o, c, h, l), low: Math.min(o, c, h, l), volume: 0 });
  }
  return out;
}

async function fetchRatioBars(route, tf) {
  const [la, lb] = route.legs;
  const [a, b] = await Promise.all([fetchFinalBars(la, tf), fetchFinalBars(lb, tf)]);
  if (!a.length || !b.length) throw new Error(`Sin velas para ${!a.length ? la.query : lb.query}`);
  let grid;
  if (la.type === lb.type) {
    grid = [...new Set([...a, ...b].map(x => x.time))].sort((x, y) => x - y);
  } else {
    grid = (la.type === "stock" ? a : b).map(x => x.time);
  }
  return divideBarSeries(a, b, grid);
}

// En vivo: se vuelven a pedir las dos patas (descarga incremental) y se
// actualizan solo las últimas velas, sin reiniciar el gráfico.
async function refreshRatioLive(sym) {
  if (state.symbol !== sym || document.hidden || state.activeLoads) return;
  const route = resolveSymbolRouting(sym);
  try {
    const bars = await fetchFinalBars(route, state.timeframe);
    if (state.symbol !== sym || !bars.length || !state.candles.length) return;
    BarStore.put(getViewCacheKey(route, state.timeframe), bars.slice());
    const last = state.candles[state.candles.length - 1];
    const idx = bars.findIndex(x => x.time === last.time);
    if (idx >= 0 && bars.length - idx <= 3) bars.slice(idx).forEach(upsertLiveBar);
    else applyBarsToChart(bars, { preserveView: true });
  } catch (err) {
    console.warn("Cociente en vivo:", err);
  }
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
  const needsAlpaca = route.type === "stock" || (route.type === "ratio" && route.legs.some(l => l.type === "stock"));
  if (needsAlpaca && !state.apis.alpacaKey) return Promise.resolve();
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
  if (route.type === "ratio") return []; // un cociente no tiene volumen: sin perfiles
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
  if (route.type === "ratio") return;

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
  if (route.type === "ratio") return [];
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

function fmtLevelPrice(p) {
  const a = Math.abs(p);
  if (a >= 1) return p.toFixed(2);
  if (a >= 0.01) return p.toFixed(4);
  return a > 0 ? Number(p.toPrecision(4)).toString() : "0";
}

// POC vírgenes (naked POC): para cada sesión cerrada, busca si alguna vela posterior
// tocó su POC. Devuelve un array paralelo a `profiles` con true si sigue virgen.
// Memorizado por velas + POCs: solo se recalcula cuando cambia algo.
const nakedPocMemo = new Map();
function findNakedPocs(kind, profiles) {
  const candles = state.candles;
  const last = candles[candles.length - 1];
  const sig = `${candles.length}|${last ? last.time + ":" + last.high + ":" + last.low : ""}|` +
    profiles.map(p => `${p.lastCandleTime}:${p.pocPrice}`).join(",");
  const memoKey = `${kind}|${state.symbol}|${state.timeframe}`;
  const hit = nakedPocMemo.get(memoKey);
  if (hit && hit.sig === sig) return hit.result;

  const result = profiles.map((p, idx) => {
    if (idx === profiles.length - 1) return false; // la sesión en curso todavía forma su POC
    // Primera vela posterior a la sesión (búsqueda binaria).
    let lo = 0, hi = candles.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (candles[mid].time <= p.lastCandleTime) lo = mid + 1; else hi = mid;
    }
    if (lo >= candles.length) return false;
    for (let i = lo; i < candles.length; i++) {
      if (candles[i].low <= p.pocPrice && candles[i].high >= p.pocPrice) return false;
    }
    return true;
  });
  nakedPocMemo.set(memoKey, { sig, result });
  return result;
}

// Se dibujan aparte del perfil: un nPOC de una sesión que ya salió de la pantalla
// por la izquierda igual se ve, desde el borde izquierdo.
function drawNakedPocs(mainSeries, profiles, naked, plotRightX, color) {
  profiles.forEach((p, idx) => {
    if (!naked[idx]) return;
    const next = profiles[idx + 1];
    let xFrom = next ? chartPointToX({ time: next.firstCandleTime, futureBars: 0 }) : null;
    if (xFrom === null || xFrom < 0) xFrom = 0;
    drawNakedPocLine(mainSeries, p.pocPrice, xFrom, plotRightX, color);
  });
}

function drawNakedPocLine(mainSeries, price, xFrom, plotRightX, color) {
  const y = mainSeries.priceToCoordinate(price);
  if (y === null || xFrom >= plotRightX) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([6, 4]);
  ctx.beginPath(); ctx.moveTo(xFrom, y); ctx.lineTo(plotRightX, y); ctx.stroke();
  ctx.setLineDash([]);
  const txt = `nPOC ${fmtLevelPrice(price)}`;
  ctx.font = "10px sans-serif";
  const w = ctx.measureText(txt).width + 8;
  const x = plotRightX - w - 4;
  ctx.fillStyle = hexToRgba(color, 0.9);
  ctx.fillRect(x, y - 8, w, 15);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(txt, x + 4, y + 3);
}

function renderSessionIndicators(plotRightX, canvasHeight) {
  const prof = getCurrentProfile();
  const mainSeries = getActiveMainSeries();
  const tfSec = getTimeframeSeconds(state.timeframe);

  const svpInd = prof.indicators.find(i => i.type === "SVP" && i.visible !== false && isVisibleInTimeframe(i));
  if (svpInd) {
    const profiles = computeSessionVolumeProfiles(svpInd);
    const svpNaked = svpInd.showNakedPoc ? findNakedPocs("svp", profiles) : null;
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
    if (svpNaked) drawNakedPocs(mainSeries, profiles, svpNaked, plotRightX, svpInd.nakedPocColor || DEFAULT_SVP_CONFIG.nakedPocColor);
  }

  const tpoInd = prof.indicators.find(i => i.type === "TPO" && i.visible !== false && isVisibleInTimeframe(i));
  if (tpoInd) {
    const profiles = computeTpoMarketProfiles(tpoInd);
    const tpoNaked = tpoInd.showNakedPoc ? findNakedPocs("tpo", profiles) : null;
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
    if (tpoNaked) drawNakedPocs(mainSeries, profiles, tpoNaked, plotRightX, tpoInd.nakedPocColor || DEFAULT_TPO_CONFIG.nakedPocColor);
  }
}

// Color de un nivel de Fibonacci: el elegido por el usuario, o el de siempre
// (0.5 y 0.618 en naranja, el resto en el color base).
function fibLevelColor(d, lvl) {
  const custom = d.levelColors && d.levelColors[String(lvl)];
  if (custom) return custom;
  return (lvl === 0.5 || lvl === 0.618) ? "#f6ad55" : (d.color || "#63b3ed");
}

// Texto sobre una línea (horizontal, rayo o tendencia). d.textH: left | center | right;
// d.textV: above | middle | below. En "middle" el texto corta la línea con un fondo.
function drawLineText(d, xa, ya, xb, yb) {
  const txt = (d.text || "").trim();
  if (!txt) return;
  const h = d.textH || "right";
  const v = d.textV || "above";
  const size = Math.max(9, Math.min(28, d.textSize || 12));
  const col = d.textColor || d.color || "#d1d4dc";
  const pad = 6;
  const len = Math.hypot(xb - xa, yb - ya);
  if (len < 4) return;
  // Ángulo de la línea, siempre legible (nunca boca abajo).
  let ang = Math.atan2(yb - ya, xb - xa);
  let ax = xa, ay = ya, bx = xb, by = yb;
  if (ang > Math.PI / 2 || ang < -Math.PI / 2) {
    ang += Math.PI;
    [ax, ay, bx, by] = [xb, yb, xa, ya];
  }
  const t = h === "left" ? 0 : h === "center" ? 0.5 : 1;
  const px = ax + (bx - ax) * t;
  const py = ay + (by - ay) * t;

  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(ang);
  ctx.font = `600 ${size}px -apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, sans-serif`;
  ctx.textAlign = h === "left" ? "left" : h === "center" ? "center" : "right";
  const offX = h === "left" ? pad : h === "right" ? -pad : 0;
  if (v === "middle") {
    const w = ctx.measureText(txt).width;
    const boxX = h === "left" ? offX - 4 : h === "right" ? offX - w - 4 : -w / 2 - 4;
    ctx.fillStyle = document.documentElement.style.getPropertyValue("--bg-main") || DEFAULT_THEME.bgMain;
    ctx.fillRect(boxX, -size * 0.65, w + 8, size * 1.3);
    ctx.textBaseline = "middle";
    ctx.fillStyle = col;
    ctx.fillText(txt, offX, 0.5);
  } else {
    ctx.textBaseline = v === "above" ? "bottom" : "top";
    ctx.fillStyle = col;
    ctx.fillText(txt, offX, v === "above" ? -4 : 4);
  }
  ctx.restore();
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
    // Un dibujo bloqueado no muestra manijas (no se puede arrastrar).
    const isSel = d.id === state.selectedDrawingId && !d.locked;
    const style = d.lineStyle || (d.dashed ? "dashed" : "solid");

    if (d.type === "hline") {
      const y = mainSeries.priceToCoordinate(d.price);
      if (y === null) return;
      ctx.strokeStyle = d.color || "#4299e1";
      ctx.lineWidth = d.lineWidth || 1.4;
      ctx.setLineDash(getCanvasLineDash(style));
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(plotRightX, y); ctx.stroke();
      ctx.setLineDash([]);
      drawLineText(d, 0, y, plotRightX, y);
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
      drawLineText(d, xStart, y, plotRightX, y);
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
      if (!d.preview) drawLineText(d, x1, y1, x2, y2);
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
      if (!d.noBorder || isSel) {
        // Sin borde: solo el área. Si está seleccionado se marca el contorno punteado para ubicarlo.
        ctx.strokeStyle = d.noBorder ? hexToRgba(baseColor, 0.7) : baseColor;
        ctx.lineWidth = d.noBorder ? 1 : (d.lineWidth || 1.2);
        ctx.setLineDash(d.noBorder ? [3, 3] : getCanvasLineDash(style));
        ctx.strokeRect(left, top, w, h);
        ctx.setLineDash([]);
      }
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
        const col = fibLevelColor(d, lvl);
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
  if (!d || d.locked) return null;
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
  updateLockUi(d);
  bar.classList.remove("hidden");
  requestRedraw();
}

// Candado: un dibujo bloqueado no se mueve, no se edita, no se borra (ni con Supr,
// ni con "Borrar todos", ni con Deshacer) hasta desbloquearlo.
function updateLockUi(d) {
  const locked = Boolean(d && d.locked);
  const lockBtn = document.getElementById("btnLockSelectedObj");
  lockBtn.textContent = locked ? "🔒" : "🔓";
  lockBtn.classList.toggle("active", locked);
  lockBtn.title = locked ? "Desbloquear dibujo" : "Bloquear: no se puede mover, editar ni borrar";
  ["btnEditSelectedObj", "btnDeleteSelectedObj"].forEach(id => {
    document.getElementById(id).disabled = locked;
  });
  const presetSel = document.getElementById("selQuickPreset");
  if (presetSel) presetSel.disabled = locked;
}

document.getElementById("btnLockSelectedObj").addEventListener("click", () => {
  const d = getCurrentDrawings().find(item => item.id === state.selectedDrawingId);
  if (!d) return;
  d.locked = !d.locked;
  updateLockUi(d);
  scheduleCloudSave();
  requestRedraw();
});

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

// ---------------------------------------------------------------------------
// SOPORTE TÁCTIL (celular / tablet)
// El dedo es menos preciso que el mouse: la selección busca alrededor del toque,
// y al tocar una manija de un dibujo seleccionado se arrastra el dibujo en vez
// de mover el gráfico. Las manijas de los sub-paneles también responden al dedo.
// ---------------------------------------------------------------------------
let lastTouchAt = 0;
const TOUCH_OFFSETS = [[0, 0], [0, -8], [0, 8], [-8, 0], [8, 0], [0, -16], [0, 16], [-14, -10], [14, -10], [-14, 10], [14, 10], [-20, 0], [20, 0]];
function isRecentTouch() { return Date.now() - lastTouchAt < 900; }
function fuzzyTouchHit(fn, x, y) {
  for (const [dx, dy] of TOUCH_OFFSETS) {
    const hit = fn(x + dx, y + dy);
    if (hit) return hit;
  }
  return null;
}
function fireMouse(target, type, t) {
  target.dispatchEvent(new MouseEvent(type, { clientX: t.clientX, clientY: t.clientY, button: 0, buttons: type === "mouseup" ? 0 : 1, bubbles: true, cancelable: true }));
}

chartContainer.addEventListener("touchstart", e => {
  lastTouchAt = Date.now();
  if (e.touches.length !== 1 || state.activeTool !== "cursor" || !state.selectedDrawingId) return;
  const t = e.touches[0];
  const rect = chartContainer.getBoundingClientRect();
  const hit = fuzzyTouchHit(findHandleAt, t.clientX - rect.left, t.clientY - rect.top);
  if (!hit) return; // sin manija: el dedo mueve el gráfico como siempre
  e.preventDefault();
  e.stopPropagation();
  state.draggingState = hit;
  chart.applyOptions({ handleScroll: false, handleScale: false });
}, { capture: true, passive: false });

window.addEventListener("touchmove", e => {
  if (!state.draggingState || e.touches.length !== 1) return;
  e.preventDefault();
  e.stopPropagation();
  fireMouse(window, "mousemove", e.touches[0]);
}, { capture: true, passive: false });

window.addEventListener("touchend", e => {
  if (!state.draggingState) return;
  e.stopPropagation();
  fireMouse(window, "mouseup", e.changedTouches[0]);
}, { capture: true });

// Manijas de CVD / Derivados / Cluster: el dedo genera los mismos eventos que el mouse.
document.querySelectorAll(".cvd-resizer").forEach(handle => {
  let active = false;
  handle.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;
    active = true;
    e.preventDefault();
    fireMouse(handle, "mousedown", e.touches[0]);
  }, { passive: false });
  window.addEventListener("touchmove", e => {
    if (!active) return;
    e.preventDefault();
    fireMouse(window, "mousemove", e.touches[0]);
  }, { passive: false });
  const end = e => {
    if (!active) return;
    active = false;
    fireMouse(window, "mouseup", e.changedTouches[0]);
  };
  window.addEventListener("touchend", end);
  window.addEventListener("touchcancel", end);
});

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
    const hit = isRecentTouch()
      ? fuzzyTouchHit(hitTestDrawing, param.point.x, param.point.y)
      : hitTestDrawing(param.point.x, param.point.y);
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
    <label class="checkbox-row"><input type="checkbox" id="svpNaked" ${c.showNakedPoc ? "checked" : ""} /> Marcar POC vírgenes (naked POC: el precio no volvió a tocarlos)</label>
    <label>Color POC vírgenes ${renderDualColorInput("svpNakedCol", c.nakedPocColor)}</label>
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
    ind.showNakedPoc = document.getElementById("svpNaked").checked;
    ind.nakedPocColor = readDualColorValue("svpNakedCol", DEFAULT_SVP_CONFIG.nakedPocColor);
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
    <label class="checkbox-row"><input type="checkbox" id="tpoNaked" ${c.showNakedPoc ? "checked" : ""} /> Marcar POC vírgenes (naked POC: el precio no volvió a tocarlos)</label>
    <label>Color POC vírgenes ${renderDualColorInput("tpoNakedCol", c.nakedPocColor)}</label>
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
    ind.showNakedPoc = document.getElementById("tpoNaked").checked;
    ind.nakedPocColor = readDualColorValue("tpoNakedCol", DEFAULT_TPO_CONFIG.nakedPocColor);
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

// Sección "Texto" del modal de líneas (horizontal, rayo y tendencia).
function escapeAttr(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function renderLineTextSectionHtml(d) {
  const h = d.textH || "right", v = d.textV || "above";
  const opt = (val, cur, label) => `<option value="${val}" ${val === cur ? "selected" : ""}>${label}</option>`;
  return `
    <hr />
    <div class="menu-title">Texto</div>
    <label>Texto a mostrar <input type="text" id="edText" maxlength="80" placeholder="Ej: Soporte semanal" value="${escapeAttr(d.text)}" /></label>
    <div class="fib-custom-row">
      <label style="flex:1">Posición horizontal
        <select id="edTextH">${opt("left", h, "Izquierda")}${opt("center", h, "Centro")}${opt("right", h, "Derecha")}</select>
      </label>
      <label style="flex:1">Posición vertical
        <select id="edTextV">${opt("above", v, "Arriba de la línea")}${opt("middle", v, "En el medio (sobre la línea)")}${opt("below", v, "Debajo de la línea")}</select>
      </label>
    </div>
    <div class="fib-custom-row">
      <label style="flex:1">Color del texto ${renderDualColorInput("edTextColor", d.textColor || d.color || "#d1d4dc")}</label>
      <label style="width:90px">Tamaño <input type="number" id="edTextSize" min="9" max="28" step="1" value="${d.textSize || 12}" /></label>
    </div>
  `;
}
// Estilo del texto (va también en los presets); el texto en sí se lee aparte.
function readLineTextStyle(fallbackColor) {
  return {
    textH: document.getElementById("edTextH").value,
    textV: document.getElementById("edTextV").value,
    textColor: readDualColorValue("edTextColor", fallbackColor),
    textSize: Math.max(9, Math.min(28, parseInt(document.getElementById("edTextSize").value, 10) || 12))
  };
}

function deleteSelectedDrawing() {
  if (!state.selectedDrawingId) return;
  const sel = getCurrentDrawings().find(item => item.id === state.selectedDrawingId);
  if (sel && sel.locked) { setStatus("Dibujo bloqueado: desbloquealo con el candado para borrarlo", "warn"); return; }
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
      ${renderLineTextSectionHtml(d)}
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;
    const readStyle = () => ({
      color: readDualColorValue("edColor", "#4299e1"),
      lineStyle: document.getElementById("edLineStyle").value,
      lineWidth: parseFloat(document.getElementById("edWidth").value) || 1.4,
      ...readLineTextStyle(readDualColorValue("edColor", "#4299e1"))
    });
    wirePresets(readStyle, data => { Object.assign(d, data); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      d.price = parseFloat(document.getElementById("edPrice").value);
      d.text = document.getElementById("edText").value.trim();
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
      ${renderLineTextSectionHtml(d)}
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;
    const readStyle = () => ({
      color: readDualColorValue("edColor", "#4299e1"),
      lineStyle: document.getElementById("edLineStyle").value,
      lineWidth: parseFloat(document.getElementById("edWidth").value) || 1.4,
      ...readLineTextStyle(readDualColorValue("edColor", "#4299e1"))
    });
    wirePresets(readStyle, data => { Object.assign(d, data); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      d.pt.price = parseFloat(document.getElementById("edPrice").value);
      d.text = document.getElementById("edText").value.trim();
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
      ${d.type === "rect" ? `
        <label class="checkbox-row"><input type="checkbox" id="edShowBorder" ${d.noBorder ? "" : "checked"} /> Mostrar borde (desmarcado: solo el área sombreada)</label>
        <label>Opacidad relleno (0.05 - 1) <input type="number" step="0.05" min="0.05" max="1" id="edOpacity" value="${d.opacity ?? 0.16}" /></label>` : renderLineTextSectionHtml(d)}
      ${renderTimeframeVisibilityHtml(d.visibleTimeframes, "edTfVis")}
    `;
    const readForm = () => ({
      color: readDualColorValue("edColor", "#2962ff"),
      lineStyle: document.getElementById("edLineStyle").value,
      lineWidth: parseFloat(document.getElementById("edWidth").value) || 1.4,
      ...(d.type === "rect"
        ? {
            opacity: Math.max(0.05, Math.min(1, parseFloat(document.getElementById("edOpacity").value) || 0.16)),
            noBorder: !document.getElementById("edShowBorder").checked
          }
        : readLineTextStyle(readDualColorValue("edColor", "#63b3ed")))
    });
    wirePresets(readForm, data => { Object.assign(d, data); closeObjModal(); });
    document.getElementById("btnSaveObjModal").onclick = () => {
      if (d.type === "trendline") d.text = document.getElementById("edText").value.trim();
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

    // Cada nivel tiene su color. Los que no se tocaron siguen el color base.
    const levelColors = { ...(d.levelColors || {}) };
    const fibRowHtml = (l, checked) => `
      <div class="fib-level-row">
        <input type="color" class="fib-col" data-lvl="${l}" value="${fibLevelColor({ ...d, levelColors }, l)}" title="Color del nivel ${l}" />
        <label class="checkbox-row"><input type="checkbox" class="fib-chk" value="${l}" ${checked ? "checked" : ""} /> ${l}</label>
      </div>`;
    const renderFibBoxes = (lvlList) => lvlList.map(l => fibRowHtml(l, current.has(l))).join("");

    body.innerHTML += `
      <label>Color base ${renderDualColorInput("edColor", d.color || "#63b3ed")}</label>
      <label>Formato de trazado ${renderLineStyleSelect("edLineStyle", d.lineStyle || "solid")}</label>
      <label>Grosor de línea <input type="number" step="0.5" min="1" max="5" id="edWidth" value="${d.lineWidth || 1.2}" /></label>
      <label class="checkbox-row"><input type="checkbox" id="edLogScale" ${d.logScale !== false ? "checked" : ""} /> Calcular niveles en escala logarítmica</label>
      <label class="checkbox-row"><input type="checkbox" id="edExt" ${d.extendRight ? "checked" : ""} /> Extender líneas a la derecha</label>
      <div class="menu-title" style="display:flex;justify-content:space-between;align-items:center;">
        <span>Niveles activos (tocá el cuadrito de color para cambiarlo)</span>
        <button type="button" id="btnResetFibColors" class="btn-secondary" style="padding:2px 8px;font-size:11px;">Restablecer colores</button>
      </div>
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
        body.querySelector("#fibGridContainer").insertAdjacentHTML("beforeend", fibRowHtml(val, true));
      }
      body.querySelector("#inpCustomFibLvl").value = "";
    };

    // Al cambiar un color se marca como personalizado; "Restablecer" vuelve todos al color base.
    body.querySelector("#fibGridContainer").addEventListener("input", e => {
      if (e.target.classList.contains("fib-col")) levelColors[e.target.dataset.lvl] = e.target.value;
    });
    body.querySelector("#btnResetFibColors").onclick = () => {
      Object.keys(levelColors).forEach(k => delete levelColors[k]);
      const base = readDualColorValue("edColor", "#63b3ed");
      body.querySelectorAll(".fib-col").forEach(inp => {
        inp.value = fibLevelColor({ color: base, levelColors: {} }, parseFloat(inp.dataset.lvl));
      });
    };

    const readForm = () => {
      const chosen = [...body.querySelectorAll(".fib-chk:checked")].map(el => parseFloat(el.value));
      return {
        levelColors: { ...levelColors },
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

  // Cociente "A/B": se ofrece tal cual (y, si alguna pata es una cripto
  // conocida escrita sin USDT, también la versión con USDT).
  if (qUp.includes("/")) {
    const legs = parseRatioSymbol(qUp.replace(/\s+/g, ""));
    if (!legs) {
      return [{ symbol: qUp, name: "Escribí dos símbolos separados por /, por ejemplo SPY/QQQ", cat: "Cocientes", tag: "RATIO", exchange: "—", color: "#805ad5", invalid: true }];
    }
    const isCryptoBase = l => !l.endsWith("USDT") && SYMBOL_CATALOG.some(s => s.symbol === `${l}USDT`);
    const options = [legs];
    if (legs.some(isCryptoBase)) options.unshift(legs.map(l => isCryptoBase(l) ? `${l}USDT` : l));
    return options.map(([a, b]) => ({
      symbol: `${a}/${b}`, name: `Cociente: ${a} dividido ${b}`, cat: "Cocientes", tag: "RATIO", exchange: "COCIENTE", color: "#805ad5"
    }));
  }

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
    : all.filter(item => item.cat === tvActiveCategory || item.cat === "Cocientes");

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
      if (item.invalid) return;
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
    const val = e.target.value.toUpperCase().replace(/\s+/g, "");
    if (val.includes("/") && !parseRatioSymbol(val)) { setStatus("Cociente inválido: usá dos símbolos separados por /, por ejemplo SPY/QQQ", "warn"); return; }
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
    if (r.type === "ratio") return; // los cocientes no tienen cotización propia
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
// 21b. FICHA DEL SÍMBOLO EN PANTALLA (debajo de la watchlist, estilo TradingView)
// Precio en vivo (última vela del gráfico), variación del día, estado del mercado,
// pre/post-market, volumen del día vs. promedio de 30 días y última noticia.
// Datos: Binance (cripto) y Alpaca (acciones: snapshot IEX + SIP demorado,
// velas diarias y noticias). Se renuevan cada 60 s; el precio, cada segundo.
// ============================================================================
const SYM_DETAIL_REFRESH_MS = 60000;
const symDetail = { sym: null, data: null, loading: false, at: 0, token: 0 };
const symNameCache = JSON.parse(localStorage.getItem("tv_sym_names") || "{}");

function fmtPriceDetail(p) {
  if (p === null || p === undefined || !isFinite(p)) return "--";
  const a = Math.abs(p);
  const dec = a >= 1000 ? 2 : a >= 1 ? 2 : a >= 0.01 ? 4 : 8;
  return p.toLocaleString("es-AR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
function fmtVolDetail(v) {
  if (!v || !isFinite(v)) return "--";
  const a = Math.abs(v);
  if (a >= 1e9) return `${(v / 1e9).toFixed(2)} B`;
  if (a >= 1e6) return `${(v / 1e6).toFixed(2)} M`;
  if (a >= 1e3) return `${(v / 1e3).toFixed(2)} K`;
  return v.toFixed(0);
}
function fmtAgo(iso) {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (mins < 60) return `hace ${mins} min`;
  const h = Math.round(mins / 60);
  if (h < 48) return `hace ${h} h`;
  return `hace ${Math.round(h / 24)} días`;
}
function escapeHtmlText(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Estado del mercado de acciones según la hora de Nueva York.
function getStockSessionInfo() {
  const ny = getNyLocalParts(Math.floor(Date.now() / 1000));
  const mins = ny.hour * 60 + ny.minute;
  const wd = new Date(Date.UTC(ny.year, ny.month - 1, ny.day)).getUTCDay();
  if (wd === 0 || wd === 6) return { key: "closed", label: "Mercado cerrado", ext: "POST" };
  if (mins >= 240 && mins < 570) return { key: "pre", label: "Pre-market", ext: "PRE" };
  if (mins >= 570 && mins < 960) return { key: "open", label: "Mercado abierto", ext: "" };
  if (mins >= 960 && mins < 1200) return { key: "post", label: "After-hours", ext: "POST" };
  return { key: "closed", label: "Mercado cerrado", ext: mins < 240 ? "PRE" : "POST" };
}

async function getSymbolMeta(sym, route) {
  const cat = SYMBOL_CATALOG.find(s => s.symbol === sym) || SYMBOL_CATALOG.find(s => s.symbol === route.query);
  if (cat) return { name: cat.name, exchange: cat.exchange, tag: cat.tag, color: cat.color };
  if (route.type === "crypto") {
    const base = route.query.replace(/USDT$/, "");
    return { name: `${base} / TetherUS`, exchange: "BINANCE", tag: "CRYPTO" };
  }
  if (symNameCache[route.query]) return symNameCache[route.query];
  if (!state.apis.alpacaKey) return { name: route.query, exchange: "US", tag: "STOCK" };
  try {
    const headers = { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
    const res = await alpacaFetch(`https://paper-api.alpaca.markets/v2/assets/${encodeURIComponent(route.query)}`, { headers }, 2);
    if (res.ok) {
      const a = await res.json();
      const meta = { name: a.name || route.query, exchange: a.exchange || "US", tag: /ETF/i.test(a.name || "") ? "ETF" : "STOCK" };
      symNameCache[route.query] = meta;
      localStorage.setItem("tv_sym_names", JSON.stringify(symNameCache));
      return meta;
    }
  } catch {}
  return { name: route.query, exchange: "US", tag: "STOCK" };
}

async function fetchCryptoDetail(route) {
  const [tRes, kRes] = await Promise.all([
    fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${route.query}`),
    fetch(`https://api.binance.com/api/v3/klines?symbol=${route.query}&interval=1d&limit=31`)
  ]);
  if (!tRes.ok) throw new Error("ticker");
  const t = await tRes.json();
  const k = kRes.ok ? await kRes.json() : [];
  const past = k.slice(0, -1).map(r => Number(r[5]));
  return {
    type: "crypto",
    last: Number(t.lastPrice),
    refClose: Number(t.lastPrice) - Number(t.priceChange), // precio de hace 24 h
    dayHigh: Number(t.highPrice), dayLow: Number(t.lowPrice),
    volume: Number(t.volume),
    avgVol: past.length ? past.reduce((s, v) => s + v, 0) / past.length : null,
    session: { key: "open", label: "Mercado abierto 24/7", ext: "" },
    news: null
  };
}

async function fetchStockDetail(route) {
  if (!state.apis.alpacaKey) throw new Error("Faltan API Keys de Alpaca");
  const headers = { "APCA-API-KEY-ID": state.apis.alpacaKey, "APCA-API-SECRET-KEY": state.apis.alpacaSecret };
  const q = encodeURIComponent(route.query);
  // Si el usuario ya cambió de ticker, lo que siga en la fila se descarta.
  const isStale = () => symDetail.sym !== state.symbol || resolveSymbolRouting(state.symbol || "").query !== route.query;
  const snap = feed => alpacaFetch(`https://data.alpaca.markets/v2/stocks/${q}/snapshot?feed=${feed}`, { headers, isStale }, 1)
    .then(r => (r.ok ? r.json() : null)).catch(() => null);
  // Velas diarias SIP hasta hace 16 min (el plan gratis no permite SIP más reciente).
  const end = new Date(Date.now() - 16 * 60000).toISOString();
  const start = new Date(Date.now() - 60 * 86400000).toISOString();
  const barsP = alpacaFetch(`https://data.alpaca.markets/v2/stocks/${q}/bars?timeframe=1Day&start=${start}&end=${end}&limit=60&feed=sip&adjustment=split`, { headers, isStale }, 2)
    .then(r => (r.ok ? r.json() : null)).catch(() => null);
  const newsP = alpacaFetch(`https://data.alpaca.markets/v1beta1/news?symbols=${q}&limit=1&sort=desc`, { headers, isStale }, 2)
    .then(r => (r.ok ? r.json() : null)).catch(() => null);
  const [si, ss, bars, news] = await Promise.all([snap("iex"), snap("delayed_sip"), barsP, newsP]);
  const daily = (ss && ss.prevDailyBar && ss.dailyBar) ? ss : si;
  if (!daily || !daily.prevDailyBar || !daily.dailyBar) throw new Error("Sin datos de Alpaca");

  const session = getStockSessionInfo();
  const trades = [si && si.latestTrade, ss && ss.latestTrade].filter(t => t && t.p && t.t);
  trades.sort((a, b) => new Date(b.t) - new Date(a.t));
  const latest = trades.length ? trades[0].p : daily.dailyBar.c;

  // Fuera del horario regular el precio principal es el último cierre regular y aparte
  // se muestra el pre/post-market. Durante la sesión, el último precio.
  const regClose = daily.dailyBar.c;
  const isRegular = session.key === "open";
  const dayBars = (bars && bars.bars) || [];
  // Volumen promedio: últimas 30 sesiones completas (sin la de hoy).
  const todayKey = new Date().toISOString().slice(0, 10);
  const done = dayBars.filter(b => b.t.slice(0, 10) !== todayKey).slice(-30);
  const avgVol = done.length ? done.reduce((s, b) => s + b.v, 0) / done.length : null;
  const n = news && news.news && news.news[0];

  return {
    type: "stock",
    last: isRegular ? latest : regClose,
    refClose: daily.prevDailyBar.c,
    regClose,
    extPrice: isRegular ? null : latest,
    dayHigh: daily.dailyBar.h, dayLow: daily.dailyBar.l,
    volume: (ss && ss.dailyBar && ss.dailyBar.v) || daily.dailyBar.v,
    avgVol,
    session,
    news: n ? { headline: n.headline, url: n.url, source: n.source, at: n.created_at } : null
  };
}

async function refreshSymbolDetail(force = false) {
  const sym = state.symbol;
  if (!force && symDetail.sym === sym && Date.now() - symDetail.at < SYM_DETAIL_REFRESH_MS) return;
  const token = ++symDetail.token;
  const route = resolveSymbolRouting(sym);
  if (symDetail.sym !== sym) { symDetail.data = null; symDetail.error = ""; }
  symDetail.sym = sym;
  symDetail.at = Date.now();
  symDetail.loading = true;
  renderSymbolDetail();
  if (route.type === "ratio") {
    // El cociente se calcula con las velas del gráfico: no hace falta pedir nada.
    symDetail.meta = { name: `${route.legs[0].query} ÷ ${route.legs[1].query}`, exchange: "COCIENTE", tag: "RATIO", color: "#805ad5" };
    symDetail.data = { type: "ratio" };
    symDetail.loading = false;
    renderSymbolDetail();
    return;
  }
  try {
    const [meta, data] = await Promise.all([
      getSymbolMeta(sym, route),
      route.type === "crypto" ? fetchCryptoDetail(route) : fetchStockDetail(route)
    ]);
    if (token !== symDetail.token) return;
    symDetail.meta = meta;
    symDetail.data = data;
    symDetail.error = "";
  } catch (err) {
    if (token !== symDetail.token) return;
    symDetail.meta = symDetail.meta || await getSymbolMeta(sym, route).catch(() => null);
    symDetail.error = err && err.message ? err.message : "Sin datos";
  }
  symDetail.loading = false;
  renderSymbolDetail();
}

// Precio en vivo: la última vela del gráfico (cripto y sesión regular) o el
// pre/post-market (acciones fuera de horario).
function liveDetailPrice(d) {
  const c = state.candles && state.candles[state.candles.length - 1];
  const live = c && symDetail.sym === state.symbol ? c.close : null;
  if (!live) return { main: d.last, ext: d.extPrice };
  if (d.type === "crypto" || d.session.key === "open") return { main: live, ext: null };
  return { main: d.last, ext: live };
}

// Ficha de un cociente: valor actual, variación y rango de las últimas 24 h
// (calculados con las velas del gráfico).
function ratioDetailHtml(route) {
  const bars = symDetail.sym === state.symbol ? state.candles : [];
  if (!bars.length) return `<div class="sd-msg">Cargando…</div>`;
  const last = bars[bars.length - 1];
  const from = last.time - 86400;
  let ref = bars[0];
  let hi = -Infinity, lo = Infinity;
  for (let i = bars.length - 1; i >= 0; i--) {
    const b = bars[i];
    if (b.time <= from) { ref = b; break; }
    hi = Math.max(hi, b.high);
    lo = Math.min(lo, b.low);
  }
  if (!isFinite(hi)) { hi = last.high; lo = last.low; }
  const daily = ["1D", "1W", "1M", "1Y"].includes(state.timeframe);
  const chg = last.close - ref.close;
  const pct = ref.close ? (chg / ref.close) * 100 : 0;
  const cls = chg > 0 ? "pos" : chg < 0 ? "neg" : "flat";
  const sign = chg > 0 ? "+" : "";
  const fmt = v => v.toLocaleString("es-AR", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
  return `
    <div class="sd-price-row"><span class="sd-price ${cls}">${fmt(last.close)}</span></div>
    <div class="sd-chg ${cls}">${sign}${fmt(chg)} &nbsp;${sign}${pct.toFixed(2)}% <span class="sd-muted">${daily ? "vs. vela anterior" : "en 24 h"}</span></div>
    <div class="sd-range"><span>Mín. ${fmt(daily ? last.low : lo)}</span><span>${daily ? "Rango de la vela" : "Rango 24 h"}</span><span>Máx. ${fmt(daily ? last.high : hi)}</span></div>
    <div class="sd-msg">Sube cuando ${escapeHtmlText(route.legs[0].query)} rinde mejor que ${escapeHtmlText(route.legs[1].query)}.</div>`;
}

function renderSymbolDetail() {
  const body = document.getElementById("symDetailBody");
  if (!body) return;
  const sym = symDetail.sym || state.symbol;
  const route = resolveSymbolRouting(sym);
  const meta = symDetail.meta || {};
  const d = symDetail.data;
  const initials = route.query.replace(/USDT$/, "").slice(0, 2);
  const logoBg = meta.color || (route.type === "crypto" ? "#f0b90b" : "#2962ff");

  const head = `
    <div class="sd-head">
      <span class="sd-logo" style="background:${logoBg}">${escapeHtmlText(initials)}</span>
      <span class="sd-sym">${escapeHtmlText(sym)}</span>
    </div>
    <div class="sd-name">${escapeHtmlText(meta.name || route.query)} · ${escapeHtmlText(meta.exchange || (route.type === "crypto" ? "BINANCE" : "US"))}</div>
    <div class="sd-type">${route.type === "ratio" ? "Cociente entre dos activos" : route.type === "crypto" ? "Spot · Cripto" : (meta.tag === "ETF" ? "Fondo · ETF" : "Acción")}${route.type !== "ratio" && route.query !== sym ? ` · datos de ${escapeHtmlText(route.query)}` : ""}</div>`;

  if (!d) {
    body.innerHTML = head + `<div class="sd-msg">${symDetail.loading ? "Cargando…" : escapeHtmlText(symDetail.error || "Sin datos")}</div>`;
    return;
  }
  if (d.type === "ratio") {
    body.innerHTML = head + ratioDetailHtml(route);
    return;
  }

  const { main, ext } = liveDetailPrice(d);
  const chg = main - d.refClose;
  const pct = d.refClose ? (chg / d.refClose) * 100 : 0;
  const cls = chg > 0 ? "pos" : chg < 0 ? "neg" : "flat";
  const sign = chg > 0 ? "+" : "";
  const quote = route.type === "crypto" ? "USDT" : "USD";

  let extHtml = "";
  if (d.type === "stock" && d.session.ext && ext && d.regClose) {
    const eChg = ext - d.regClose;
    const ePct = (eChg / d.regClose) * 100;
    const eCls = eChg > 0 ? "pos" : eChg < 0 ? "neg" : "flat";
    const eSign = eChg > 0 ? "+" : "";
    extHtml = `
      <div class="sd-ext">
        <span class="sd-ext-tag ${d.session.ext === "PRE" ? "pre" : "post"}">${d.session.ext === "PRE" ? "☀ Pre-market" : "☾ After-hours"}</span>
        <span class="sd-ext-price">${fmtPriceDetail(ext)}</span>
        <span class="sd-chg ${eCls}">${eSign}${fmtPriceDetail(eChg)} ${eSign}${ePct.toFixed(2)}%</span>
      </div>`;
  }

  const volRatio = d.avgVol ? Math.min(1, d.volume / (Math.max(d.volume, d.avgVol) || 1)) : 0;
  const avgRatio = d.avgVol ? Math.min(1, d.avgVol / (Math.max(d.volume, d.avgVol) || 1)) : 0;
  const statusCls = d.session.key === "open" ? "open" : d.session.key === "closed" ? "closed" : "ext";

  const newsHtml = d.news ? `
    <a class="sd-news" href="${escapeAttr(d.news.url)}" target="_blank" rel="noopener noreferrer">
      <div class="sd-news-top"><b>Noticias</b> · ${fmtAgo(d.news.at)}${d.news.source ? ` · ${escapeHtmlText(d.news.source)}` : ""}</div>
      <div class="sd-news-title">${escapeHtmlText(d.news.headline)}</div>
    </a>` : "";

  body.innerHTML = head + `
    <div class="sd-price-row">
      <span class="sd-price ${cls}">${fmtPriceDetail(main)}</span><span class="sd-quote">${quote}</span>
    </div>
    <div class="sd-chg ${cls}">${sign}${fmtPriceDetail(chg)} &nbsp;${sign}${pct.toFixed(2)}%${d.type === "stock" && d.session.key !== "open" ? ` <span class="sd-muted">al cierre</span>` : ""}</div>
    <div class="sd-status ${statusCls}"><span class="sd-dot"></span>${d.session.label}</div>
    ${extHtml}
    <div class="sd-range">
      <span>Mín. ${fmtPriceDetail(d.dayLow)}</span><span>Rango del día</span><span>Máx. ${fmtPriceDetail(d.dayHigh)}</span>
    </div>
    <div class="sd-vol">
      <div class="sd-vol-labels">
        <span>Volumen<br><b>${fmtVolDetail(d.volume)}</b></span>
        <span style="text-align:right">Volumen medio (30 días)<br><b>${fmtVolDetail(d.avgVol)}</b></span>
      </div>
      <div class="sd-vol-bars">
        <span class="sd-vol-bar today" style="width:${(volRatio * 100).toFixed(1)}%"></span>
        <span class="sd-vol-bar avg" style="width:${(avgRatio * 100).toFixed(1)}%"></span>
      </div>
    </div>
    ${route.type === "stock" && window.Earnings ? window.Earnings.detailHtml(route.query, main) : ""}
    ${newsHtml}`;
}

(function setupSymbolDetail() {
  const section = document.getElementById("symDetail");
  const btn = document.getElementById("btnToggleSymDetail");
  const apply = collapsed => {
    section.classList.toggle("collapsed", collapsed);
    btn.textContent = collapsed ? "▴" : "▾";
    btn.title = collapsed ? "Mostrar la ficha del símbolo" : "Ocultar la ficha del símbolo";
  };
  apply(localStorage.getItem("tv_sym_detail_collapsed") === "1");
  btn.addEventListener("click", () => {
    const c = !section.classList.contains("collapsed");
    apply(c);
    localStorage.setItem("tv_sym_detail_collapsed", c ? "1" : "0");
  });
  // Cambio de símbolo: al instante. Datos: cada 60 s. Precio en vivo: cada segundo.
  let lastSym = null, lastClose = null;
  setInterval(() => {
    if (document.hidden) return;
    if (state.symbol !== lastSym) {
      lastSym = state.symbol;
      refreshSymbolDetail(true);
      return;
    }
    refreshSymbolDetail();
    const c = state.candles && state.candles[state.candles.length - 1];
    if (symDetail.data && c && c.close !== lastClose && !section.classList.contains("collapsed")) {
      lastClose = c.close;
      renderSymbolDetail();
    }
  }, 1000);
})();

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
  // Deshace el último dibujo que no esté bloqueado.
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i].locked) continue;
    arr.splice(i, 1);
    selectDrawing(null);
    scheduleCloudSave();
    return;
  }
});

document.getElementById("btnClearDraws").addEventListener("click", () => {
  const arr = getCurrentDrawings();
  const lockedCount = arr.filter(d => d.locked).length;
  const msg = lockedCount
    ? `¿Borrar los dibujos de ${state.symbol}? Se conservan ${lockedCount} bloqueado(s).`
    : `¿Borrar todos los dibujos de ${state.symbol}?`;
  if (!confirm(msg)) return;
  const prof = getCurrentProfile();
  prof.drawings[getDrawingKey()] = arr.filter(d => d.locked);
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

// ---------------------------------------------------------------------------
// LISTA DE SÍMBOLOS PLEGABLE + LEYENDA DE INDICADORES PLEGABLE (+ modo celular)
// En escritorio el panel se oculta/muestra y la preferencia queda guardada.
// En celular es un panel deslizable que arranca cerrado y se cierra al elegir.
// ---------------------------------------------------------------------------
const mobileLayoutQuery = window.matchMedia("(max-width: 768px), (pointer: coarse) and (max-height: 500px)");
const isMobileLayout = () => mobileLayoutQuery.matches;

function setWatchlistVisible(show) {
  if (isMobileLayout()) {
    document.body.classList.toggle("wl-open", show);
  } else {
    document.body.classList.toggle("wl-hidden", !show);
    localStorage.setItem("tv_wl_hidden", show ? "0" : "1");
  }
}
function isWatchlistVisible() {
  return isMobileLayout() ? document.body.classList.contains("wl-open") : !document.body.classList.contains("wl-hidden");
}
document.body.classList.toggle("wl-hidden", localStorage.getItem("tv_wl_hidden") === "1");
document.getElementById("btnToggleWatchlist").addEventListener("click", () => setWatchlistVisible(!isWatchlistVisible()));
document.getElementById("btnCloseWatchlist").addEventListener("click", () => setWatchlistVisible(false));
document.getElementById("wlBackdrop").addEventListener("click", () => setWatchlistVisible(false));
// En celular, al tocar un símbolo de la lista se cierra el panel para ver el gráfico.
document.querySelector(".watchlist-panel").addEventListener("click", e => {
  if (isMobileLayout() && e.target.closest(".wl-row") && !e.target.closest(".wl-del")) {
    setTimeout(() => setWatchlistVisible(false), 120);
  }
});
mobileLayoutQuery.addEventListener("change", () => document.body.classList.remove("wl-open"));

// Service worker (sw.js): necesario para que Chrome ofrezca "Instalar app".
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(err => console.warn("Service worker:", err));
  });
}

(function setupHudIndicatorToggle() {
  const hud = document.querySelector(".chart-hud");
  const list = document.getElementById("activeIndicatorsHud");
  const btn = document.getElementById("btnToggleHudInd");
  const countEl = document.getElementById("hudIndCount");
  const stored = localStorage.getItem("tv_hud_ind_collapsed");
  // En celular arranca plegada para no tapar el gráfico (salvo que el usuario la haya abierto antes).
  const collapsed = stored === null ? isMobileLayout() : stored === "1";
  const apply = c => {
    hud.classList.toggle("hud-ind-collapsed", c);
    btn.firstChild.textContent = c ? "▸ " : "▾ ";
    btn.title = c ? "Mostrar la lista de indicadores" : "Ocultar la lista de indicadores";
  };
  apply(collapsed);
  btn.addEventListener("click", () => {
    const c = !hud.classList.contains("hud-ind-collapsed");
    apply(c);
    localStorage.setItem("tv_hud_ind_collapsed", c ? "1" : "0");
  });
  const updateCount = () => {
    const n = list.children.length;
    countEl.textContent = n ? `${n} ind.` : "";
    btn.style.display = n ? "" : "none";
  };
  new MutationObserver(updateCount).observe(list, { childList: true });
  updateCount();
})();

// El gráfico se ajusta solo a cualquier cambio de espacio: panel lateral, rotación
// del celular, barra del navegador que aparece/desaparece, sub-paneles.
(function setupChartAutoResize() {
  let raf = 0;
  const fit = () => {
    raf = 0;
    const r = chartContainer.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      chart.resize(Math.floor(r.width), Math.floor(r.height));
      resizeCanvas();
    }
  };
  if (window.ResizeObserver) {
    new ResizeObserver(() => { if (!raf) raf = requestAnimationFrame(fit); }).observe(chartContainer);
  }
  window.addEventListener("orientationchange", () => setTimeout(fit, 250));
})();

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
  document.getElementById("inpFinnhubKey").value = state.apis.finnhubKey;
  document.getElementById("inpFmpKey").value = state.apis.fmpKey;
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
  const prevFinnhub = state.apis.finnhubKey, prevFmp = state.apis.fmpKey;
  state.apis.finnhubKey = document.getElementById("inpFinnhubKey").value.trim();
  state.apis.fmpKey = document.getElementById("inpFmpKey").value.trim();
  localStorage.setItem("tv_finnhub_key", state.apis.finnhubKey);
  localStorage.setItem("tv_fmp_key", state.apis.fmpKey);
  if (state.apis.finnhubKey !== prevFinnhub || state.apis.fmpKey !== prevFmp) {
    loadLazyModule("earnings").then(m => m && m.reset && m.reset()).catch(() => {});
  }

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
// 22c. MÓDULOS BAJO DEMANDA — cada indicador pesado vive en su propio archivo y
// solo se descarga si el perfil activo lo usa o al agregarlo desde el menú.
// Al modificar uno de esos archivos, cambiar su `version` en esta tabla
// (y subir el ?v= de app.js en index.html para que los navegadores lo noten).
// ============================================================================
var LAZY_MODULES = {
  gex:       { file: "gex.js",       global: "Gex",       version: "2026-12-16-gexfix2", types: ["GEX", "EXPECTED_MOVE"] },
  crt:       { file: "crt.js",       global: "CrtModule", version: "2026-12-16",  types: ["CRT"] },
  keyLevels: { file: "keylevels.js", global: "KeyLevels", version: "2026-12-16",  types: ["KEY_LEVELS"] },
  derivs:    { file: "derivs.js",    global: "Derivs",    version: "2026-12-16c",  types: ["DERIVS"] },
  // Earnings ("E" en el gráfico, analistas, calendario): se carga si hay clave de Finnhub o FMP.
  earnings:  { file: "earnings.js",  global: "Earnings",  version: "2026-12-16b",  types: [] },
  insiders:  { file: "insiders.js",  global: "Insiders",  version: "2026-12-16b",  types: [] }
};
setTimeout(() => {
  if (state.apis.finnhubKey || state.apis.fmpKey) loadLazyModule("earnings").catch(err => console.warn(err));
  // Marcas «I» de insiders en el gráfico (activadas salvo que se apaguen en el panel).
  if (localStorage.getItem("tv_ins_markers") !== "off") loadLazyModule("insiders").catch(err => console.warn(err));
}, 1800);
document.getElementById("btnOpenInsiders")?.addEventListener("click", async () => {
  try { const mod = await loadLazyModule("insiders"); mod.open(); }
  catch (err) { setStatus(`Insiders/Fondos: ${err.message}`, "warn"); }
});
document.getElementById("btnOpenEarnings")?.addEventListener("click", async () => {
  try {
    const mod = await loadLazyModule("earnings");
    mod.openCalendar();
  } catch (err) {
    setStatus(`Earnings: ${err.message}`, "warn");
  }
});
var GEX_SCRIPT_VERSION = LAZY_MODULES.gex.version;   // compatibilidad con notas anteriores

function loadLazyModule(name) {
  const m = LAZY_MODULES[name];
  if (window[m.global]) return Promise.resolve(window[m.global]);
  if (!m.promise) {
    m.promise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `${m.file}?v=${m.version}`;
      s.onload = () => window[m.global] ? resolve(window[m.global]) : reject(new Error(`${m.file} no se inicializó`));
      s.onerror = () => { m.promise = null; reject(new Error(`No se pudo cargar ${m.file}`)); };
      document.head.appendChild(s);
    });
  }
  return m.promise;
}

function loadGexModule() { return loadLazyModule("gex"); }
function loadCrtModule() { return loadLazyModule("crt"); }

// Descarga los módulos bajo demanda que use el perfil activo (GEX, CRT, niveles...).
function ensureGexModule() {
  const prof = getCurrentProfile();
  if (!prof || !Array.isArray(prof.indicators)) return;
  Object.keys(LAZY_MODULES).forEach(name => {
    const m = LAZY_MODULES[name];
    if (!window[m.global] && prof.indicators.some(i => m.types.includes(i.type))) {
      loadLazyModule(name).catch(err => console.warn(err));
    }
  });
}

// Botones del menú de indicadores: [id del botón, módulo, función del módulo].
[
  ["btnAddGexInd", "gex", "add"],
  ["btnAddExpectedMoveInd", "gex", "addExpectedMove"],
  ["btnAddCrtInd", "crt", "add"],
  ["btnAddKeyLevelsInd", "keyLevels", "add"],
  ["btnAddDerivsInd", "derivs", "add"]
].forEach(([btnId, name, fn]) => {
  document.getElementById(btnId)?.addEventListener("click", async () => {
    document.getElementById("indicatorsMenu")?.classList.add("hidden");
    try {
      const mod = await loadLazyModule(name);
      mod[fn]();
    } catch (err) {
      console.error(err);
      setStatus(err.message, "error");
    }
  });
});

// ============================================================================
// 22f. ESTADÍSTICAS POR SESIÓN (para Niveles clave y Movimiento esperado)
// Agrupa velas de 30 min en días, semanas y meses:
//   · Acciones: día = sesión regular de Nueva York (09:30–16:00); overnight =
//     post-market del día anterior + pre-market; IB = primera hora (09:30–10:30).
//   · Cripto: día UTC (00:00); IB = primera hora UTC; sin overnight.
// Se descarga con fetchFinalBars (caché IndexedDB + incremental) y se renueva cada 2 min.
// ============================================================================
var sessionStatsState = { key: "", at: 0, loading: null, stats: null };

function getSessionStats() {
  const route = resolveSymbolRouting(state.symbol || "");
  const key = `${route.type}|${route.query}`;
  if (sessionStatsState.key !== key) {
    sessionStatsState.key = key;
    sessionStatsState.stats = null;
    sessionStatsState.at = 0;
  }
  const stale = Date.now() - sessionStatsState.at > 2 * 60 * 1000;
  const needsAlpaca = route.type === "stock" || (route.type === "ratio" && route.sessionType === "stock");
  if (stale && !sessionStatsState.loading && !(needsAlpaca && !state.apis.alpacaKey)) {
    sessionStatsState.loading = fetchFinalBars(route, "30m")
      .then(bars => {
        if (sessionStatsState.key !== key) return;
        sessionStatsState.stats = buildSessionStats(bars, route.sessionType || route.type);
        sessionStatsState.at = Date.now();
        requestRedraw();
        document.dispatchEvent(new CustomEvent("sessionstats"));
      })
      .catch(err => {
        console.warn("Estadísticas de sesión:", err);
        sessionStatsState.at = Date.now() - 90 * 1000; // reintenta en ~30 s
      })
      .finally(() => { sessionStatsState.loading = null; });
  }
  return sessionStatsState.stats;
}

function buildSessionStats(bars, type) {
  const isStock = type === "stock";
  const days = new Map();
  const dayOf = key => {
    let d = days.get(key);
    if (!d) {
      d = { key, open: null, high: -Infinity, low: Infinity, close: null, startSec: null,
            ibH: -Infinity, ibL: Infinity, preH: -Infinity, preL: Infinity, postH: -Infinity, postL: Infinity, preStart: null };
      days.set(key, d);
    }
    return d;
  };

  (bars || []).forEach(b => {
    let key, mins;
    if (isStock) {
      const p = getNyLocalParts(b.time);
      key = `${p.year}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
      mins = p.hour * 60 + p.minute;
    } else {
      const dt = new Date(b.time * 1000);
      key = dt.toISOString().slice(0, 10);
      mins = dt.getUTCHours() * 60 + dt.getUTCMinutes();
    }
    const d = dayOf(key);
    const inMain = isStock ? (mins >= 570 && mins < 960) : true;
    if (inMain) {
      if (d.open === null) { d.open = b.open; d.startSec = b.time; }
      if (b.high > d.high) d.high = b.high;
      if (b.low < d.low) d.low = b.low;
      d.close = b.close;
      const ibEnd = isStock ? 630 : 60;
      if (mins < ibEnd) {
        if (b.high > d.ibH) d.ibH = b.high;
        if (b.low < d.ibL) d.ibL = b.low;
      }
    } else if (mins < 570) {
      if (d.preStart === null) d.preStart = b.time;
      if (b.high > d.preH) d.preH = b.high;
      if (b.low < d.preL) d.preL = b.low;
    } else {
      if (b.high > d.postH) d.postH = b.high;
      if (b.low < d.postL) d.postL = b.low;
    }
  });

  const list = [...days.values()].sort((a, b) => (a.key < b.key ? -1 : 1));
  // Overnight de cada día = post-market del día anterior + pre-market propio.
  for (let i = 0; i < list.length; i++) {
    const d = list[i], prev = list[i - 1];
    const h = Math.max(d.preH, prev ? prev.postH : -Infinity);
    const l = Math.min(d.preL, prev ? prev.postL : Infinity);
    d.onH = isFinite(h) ? h : null;
    d.onL = isFinite(l) ? l : null;
  }
  const full = list.filter(d => d.open !== null);

  // Semanas (lunes) y meses a partir de los días con sesión principal.
  const group = keyFn => {
    const m = new Map();
    full.forEach(d => {
      const k = keyFn(d.key);
      let g = m.get(k);
      if (!g) { g = { key: k, open: d.open, high: d.high, low: d.low, close: d.close, startSec: d.startSec, firstDay: d.key }; m.set(k, g); }
      else {
        if (d.high > g.high) g.high = d.high;
        if (d.low < g.low) g.low = d.low;
        g.close = d.close;
      }
    });
    return [...m.values()];
  };
  const weekKey = k => {
    const [y, mo, da] = k.split("-").map(Number);
    const t = Date.UTC(y, mo - 1, da);
    const dow = (new Date(t).getUTCDay() + 6) % 7; // lunes = 0
    return new Date(t - dow * 86400000).toISOString().slice(0, 10);
  };
  const weeks = group(weekKey);
  const months = group(k => k.slice(0, 7));

  // Día en curso: el último con datos (en pre-market es "hoy" aunque no tenga sesión regular).
  const current = list[list.length - 1] || null;
  const prevFull = current && current.open !== null ? full[full.length - 2] : full[full.length - 1];
  // La semana / el mes anterior solo valen si hay uno más viejo (si no, podría estar cortado).
  return {
    type, days: list, full, weeks, months, current,
    prevDay: prevFull || null,
    week: weeks[weeks.length - 1] || null,
    prevWeek: weeks.length >= 3 ? weeks[weeks.length - 2] : null,
    month: months[months.length - 1] || null,
    prevMonth: months.length >= 3 ? months[months.length - 2] : null
  };
}

// ============================================================================
// 23. ARRANQUE DE LA TERMINAL
// ============================================================================
(async function init() {
  applyProfileTheme();
  updateAlertsBadge();
  resizeCanvas();
  startRenderLoop();
  renderWatchlist();
  // Esperar a que index.html termine de ejecutar los demás scripts (orderflow.js:
  // CVD, Footprint, Big Trades, Cluster) para que se instalen antes de la primera carga.
  if (document.readyState === "loading") {
    await new Promise(r => document.addEventListener("DOMContentLoaded", r, { once: true }));
  }
  syncIndicatorSeries();
  // CRT y GEX (si el perfil los usa) se descargan en paralelo con las velas.
  ensureGexModule();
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

