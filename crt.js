// ============================================================================
// CRT (Candle Range Theory + Key Levels). Se descarga solo si el perfil tiene el
// indicador CRT o al agregarlo desde el menú (ver loadCrtModule en app.js).
// Al modificar este archivo, subir CRT_SCRIPT_VERSION en app.js.
// ============================================================================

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

  // El botón "+ CRT" del menú lo atiende app.js (loadCrtModule), que llama a esta función.
  function addCrtIndicator() {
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
  }

  window.CrtModule = { add: addCrtIndicator };

  if (typeof syncIndicatorSeries === "function") syncIndicatorSeries();
})();
