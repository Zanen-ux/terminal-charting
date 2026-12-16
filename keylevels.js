// ============================================================================
// NIVELES CLAVE DE SESIÓN — se descarga solo si el perfil tiene el indicador.
// Día anterior (máx./mín./cierre), apertura del día, overnight (acciones),
// Initial Balance, apertura semanal y mensual, semana y mes anteriores.
// Los datos salen de getSessionStats() (app.js, sección 22f).
// Al modificar este archivo, subir su versión en LAZY_MODULES (app.js).
// ============================================================================
(function () {
  "use strict";
  if (window.KeyLevels) return;

  const DEFAULT_KL_CFG = {
    showPrevDay: true,      // PDH / PDL
    showPrevClose: false,   // PDC
    showDayOpen: true,      // DO
    showOvernight: true,    // ONH / ONL (solo acciones)
    showIB: false,          // IBH / IBL
    showWeekOpen: true,     // WO
    showPrevWeek: true,     // PWH / PWL
    showMonthOpen: false,   // MO
    showPrevMonth: false,   // PMH / PML
    showPrices: true,
    colorDay: "#d1d4dc",
    colorOn: "#ab47bc",
    colorIb: "#63b3ed",
    colorOpen: "#ff9800",
    colorWeek: "#26a69a",
    colorMonth: "#ef5350",
    visibleTimeframes: [...ALL_TIMEFRAMES]
  };

  function getInd() {
    const prof = getCurrentProfile();
    return prof && Array.isArray(prof.indicators) ? prof.indicators.find(i => i.type === "KEY_LEVELS") : null;
  }
  function cfgOf(ind) { return { ...DEFAULT_KL_CFG, ...(ind || {}) }; }
  function isActive(ind) { return ind && ind.visible !== false && isVisibleInTimeframe(ind); }
  const ok = v => typeof v === "number" && isFinite(v);

  function buildLevels(st, cfg) {
    const out = [];
    const cur = st.current;
    const lastSec = state.candles.length ? state.candles[state.candles.length - 1].time : 0;
    const dayStart = (cur && (cur.preStart && st.type === "stock" ? cur.preStart : cur.startSec)) || (cur && cur.startSec) || lastSec;
    const add = (price, label, color, dash, fromSec, width = 1) => {
      if (ok(price)) out.push({ price, label, color, dash, fromSec: fromSec || dayStart, width });
    };
    const pd = st.prevDay;
    if (cfg.showPrevDay && pd) {
      add(pd.high, "PDH", cfg.colorDay, [6, 4], dayStart, 1.2);
      add(pd.low, "PDL", cfg.colorDay, [6, 4], dayStart, 1.2);
    }
    if (cfg.showPrevClose && pd) add(pd.close, "PDC", cfg.colorDay, [2, 3], dayStart);
    if (cfg.showDayOpen && cur && cur.open !== null) add(cur.open, "DO", cfg.colorOpen, [], cur.startSec);
    if (cfg.showOvernight && st.type === "stock" && cur) {
      add(cur.onH, "ONH", cfg.colorOn, [4, 3], dayStart);
      add(cur.onL, "ONL", cfg.colorOn, [4, 3], dayStart);
    }
    if (cfg.showIB && cur && ok(cur.ibH) && cur.ibH > -Infinity) {
      add(cur.ibH, "IBH", cfg.colorIb, [3, 3], cur.startSec);
      add(cur.ibL, "IBL", cfg.colorIb, [3, 3], cur.startSec);
    }
    if (cfg.showWeekOpen && st.week) add(st.week.open, "WO", cfg.colorOpen, [8, 3], st.week.startSec, 1.2);
    if (cfg.showPrevWeek && st.prevWeek) {
      add(st.prevWeek.high, "PWH", cfg.colorWeek, [8, 4], st.week ? st.week.startSec : dayStart, 1.3);
      add(st.prevWeek.low, "PWL", cfg.colorWeek, [8, 4], st.week ? st.week.startSec : dayStart, 1.3);
    }
    if (cfg.showMonthOpen && st.month) add(st.month.open, "MO", cfg.colorOpen, [10, 3], st.month.startSec, 1.4);
    if (cfg.showPrevMonth && st.prevMonth) {
      add(st.prevMonth.high, "PMH", cfg.colorMonth, [10, 4], st.month ? st.month.startSec : dayStart, 1.4);
      add(st.prevMonth.low, "PML", cfg.colorMonth, [10, 4], st.month ? st.month.startSec : dayStart, 1.4);
    }
    return out;
  }

  // ------------------------------------------------------------- overlay
  function render(plotRightX, height) {
    const ind = getInd();
    if (!isActive(ind)) return;
    const cfg = cfgOf(ind);
    const st = getSessionStats();
    if (!st) return;
    const series = getActiveMainSeries();
    const levels = buildLevels(st, cfg)
      .map(l => ({ ...l, y: series.priceToCoordinate(l.price) }))
      .filter(l => l.y !== null && l.y > -20 && l.y < height + 20);
    if (!levels.length) return;

    ctx.save();
    levels.forEach(l => {
      let x0 = chartPointToX({ time: l.fromSec, futureBars: 0 });
      if (x0 === null || x0 < 0) x0 = 0;
      if (x0 >= plotRightX) return;
      ctx.strokeStyle = hexToRgba(l.color, 0.85);
      ctx.lineWidth = l.width;
      ctx.setLineDash(l.dash);
      ctx.beginPath(); ctx.moveTo(x0, l.y); ctx.lineTo(plotRightX, l.y); ctx.stroke();
    });
    ctx.setLineDash([]);

    // Etiquetas a la derecha; las que caen a menos de 12 px se unen ("PDH · ONH").
    const sorted = levels.slice().sort((a, b) => a.y - b.y);
    const groups = [];
    sorted.forEach(l => {
      const g = groups[groups.length - 1];
      if (g && Math.abs(l.y - g.y) < 12) { g.items.push(l); }
      else groups.push({ y: l.y, items: [l] });
    });
    ctx.font = "10px sans-serif";
    ctx.textBaseline = "middle";
    groups.forEach(g => {
      const txt = g.items.map(l => l.label).join(" · ") +
        (cfg.showPrices ? `  ${fmtLevelPrice(g.items[0].price)}` : "");
      const w = ctx.measureText(txt).width + 10;
      const x = plotRightX - w - 6;
      const col = g.items[0].color;
      ctx.fillStyle = "rgba(16,20,29,0.85)";
      ctx.fillRect(x, g.y - 7, w, 14);
      ctx.strokeStyle = hexToRgba(col, 0.8);
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, g.y - 6.5, w - 1, 13);
      ctx.fillStyle = col;
      ctx.fillText(txt, x + 5, g.y + 0.5);
    });
    ctx.textBaseline = "alphabetic";
    ctx.restore();
  }

  // ---------------------------------------------------------------- HUD
  function hudBadge(container, prof) {
    const ind = prof.indicators.find(i => i.type === "KEY_LEVELS");
    if (!ind) return;
    const cfg = cfgOf(ind);
    const parts = [];
    if (cfg.showPrevDay || cfg.showPrevClose || cfg.showDayOpen) parts.push("Día");
    if (cfg.showOvernight) parts.push("ON");
    if (cfg.showIB) parts.push("IB");
    if (cfg.showWeekOpen || cfg.showPrevWeek) parts.push("Sem.");
    if (cfg.showMonthOpen || cfg.showPrevMonth) parts.push("Mes");
    const loading = !sessionStatsState.stats && sessionStatsState.loading ? " · cargando…" : "";
    const badge = document.createElement("div");
    badge.className = "ind-badge";
    badge.innerHTML = `
      <span class="ind-color-dot" style="background:${cfg.colorOpen}"></span>
      <span style="opacity:${ind.visible === false ? 0.45 : 1}">Niveles clave (${parts.join(" · ") || "ninguno"})${loading}</span>
      <button class="toggle-vis" title="Mostrar / Ocultar">${ind.visible === false ? "🚫" : "👁"}</button>
      <button class="edit-ind" title="Configurar niveles clave">⚙</button>
      <button class="del" title="Eliminar niveles clave">✕</button>
    `;
    badge.querySelector(".toggle-vis").onclick = () => {
      ind.visible = ind.visible === false;
      scheduleCloudSave();
      syncIndicatorSeries();
    };
    badge.querySelector(".edit-ind").onclick = () => openModal(ind);
    badge.querySelector(".del").onclick = () => {
      prof.indicators = prof.indicators.filter(i => i.id !== ind.id);
      scheduleCloudSave();
      syncIndicatorSeries();
    };
    container.appendChild(badge);
  }

  // --------------------------------------------------------------- modal
  function openModal(ind) {
    const cfg = cfgOf(ind);
    const body = document.getElementById("objModalBody");
    const modal = document.getElementById("objSettingsModal");
    document.getElementById("objModalTitle").textContent = "Configurar Niveles clave de sesión";
    const chk = (id, key, text) => `<label class="checkbox-row"><input type="checkbox" id="${id}" ${cfg[key] ? "checked" : ""} /> ${text}</label>`;
    body.innerHTML = `
      <p class="modal-note">Acciones: día = sesión regular de Nueva York (09:30–16:00); overnight = post-market anterior + pre-market; IB = 09:30–10:30. Cripto: día UTC (00:00) e IB = primera hora UTC.</p>
      <div class="menu-title">Día</div>
      ${chk("klPd", "showPrevDay", "Máximo y mínimo del día anterior (PDH / PDL)")}
      ${chk("klPdc", "showPrevClose", "Cierre del día anterior (PDC)")}
      ${chk("klDo", "showDayOpen", "Apertura del día (DO)")}
      ${chk("klOn", "showOvernight", "Máximo y mínimo overnight (ONH / ONL) · solo acciones")}
      ${chk("klIb", "showIB", "Initial Balance (IBH / IBL)")}
      <div class="menu-title">Semana y mes</div>
      ${chk("klWo", "showWeekOpen", "Apertura semanal (WO)")}
      ${chk("klPw", "showPrevWeek", "Máximo y mínimo de la semana anterior (PWH / PWL)")}
      ${chk("klMo", "showMonthOpen", "Apertura mensual (MO)")}
      ${chk("klPm", "showPrevMonth", "Máximo y mínimo del mes anterior (PMH / PML)")}
      <hr />
      ${chk("klPrices", "showPrices", "Mostrar el precio en las etiquetas")}
      <label>Color día anterior ${renderDualColorInput("klColDay", cfg.colorDay)}</label>
      <label>Color aperturas (DO / WO / MO) ${renderDualColorInput("klColOpen", cfg.colorOpen)}</label>
      <label>Color overnight ${renderDualColorInput("klColOn", cfg.colorOn)}</label>
      <label>Color Initial Balance ${renderDualColorInput("klColIb", cfg.colorIb)}</label>
      <label>Color semana anterior ${renderDualColorInput("klColWeek", cfg.colorWeek)}</label>
      <label>Color mes anterior ${renderDualColorInput("klColMonth", cfg.colorMonth)}</label>
      ${renderTimeframeVisibilityHtml(cfg.visibleTimeframes, "klTfVis")}
    `;
    wireDualColorInputs(body);
    wireTimeframeVisibilityControls(body, "klTfVis");
    modal.classList.remove("hidden");
    document.getElementById("btnSaveObjModal").onclick = () => {
      const val = id => document.getElementById(id).checked;
      ind.showPrevDay = val("klPd");
      ind.showPrevClose = val("klPdc");
      ind.showDayOpen = val("klDo");
      ind.showOvernight = val("klOn");
      ind.showIB = val("klIb");
      ind.showWeekOpen = val("klWo");
      ind.showPrevWeek = val("klPw");
      ind.showMonthOpen = val("klMo");
      ind.showPrevMonth = val("klPm");
      ind.showPrices = val("klPrices");
      ind.colorDay = readDualColorValue("klColDay", DEFAULT_KL_CFG.colorDay);
      ind.colorOpen = readDualColorValue("klColOpen", DEFAULT_KL_CFG.colorOpen);
      ind.colorOn = readDualColorValue("klColOn", DEFAULT_KL_CFG.colorOn);
      ind.colorIb = readDualColorValue("klColIb", DEFAULT_KL_CFG.colorIb);
      ind.colorWeek = readDualColorValue("klColWeek", DEFAULT_KL_CFG.colorWeek);
      ind.colorMonth = readDualColorValue("klColMonth", DEFAULT_KL_CFG.colorMonth);
      ind.visibleTimeframes = readTimeframeVisibility(body, "klTfVis");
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
    requestRedraw();
  };

  const origRender = window.renderOverlay;
  window.renderOverlay = function () {
    origRender.apply(this, arguments);
    if (!getInd()) return;
    const rect = overlayCanvas.getBoundingClientRect();
    const plotRightX = typeof chart.paneSize === "function" ? chart.paneSize().width : rect.width - 62;
    try { render(plotRightX, rect.height); } catch (err) { console.warn("Niveles clave:", err); }
  };

  // Cuando llegan los datos, se actualiza la etiqueta "cargando…" del HUD.
  document.addEventListener("sessionstats", () => { if (getInd()) syncIndicatorSeries(); });

  function add() {
    const prof = getCurrentProfile();
    let ind = prof.indicators.find(i => i.type === "KEY_LEVELS");
    if (!ind) {
      ind = { id: "ind_key_levels", type: "KEY_LEVELS", visible: true, ...JSON.parse(JSON.stringify(DEFAULT_KL_CFG)) };
      prof.indicators.push(ind);
    } else ind.visible = true;
    scheduleCloudSave();
    syncIndicatorSeries();
    getSessionStats();
  }

  window.KeyLevels = { add, _test: { buildLevels } };
  syncIndicatorSeries();
})();
