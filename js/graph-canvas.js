/* ==========================================================================
   Repère cartésien sur papier millimétré — Statique & Interactif (Canvas HiDPI)
   ========================================================================== */

(function (global) {
  'use strict';

  var COLORS = {
    paper: '#ffffff',
    gridMinor: '#eceae3',
    gridMajor: '#d5d1c6',
    axis: '#1f2937',
    label: '#4b5563',
    blue: '#1d4ed8',
    red: '#dc2626',
    green: '#15803d',
    plum: '#7e22ce',
    amber: '#d97706',
    user: '#0f766e'
  };

  /**
   * Crée un graphique dans un conteneur DOM.
   * config = {
   *   width: 520, height: 420,
   *   xMin: -6, xMax: 6, yMin: -6, yMax: 6,
   *   xStep: 1, yStep: 1, subGrid: 2,
   *   xLabel: 'x', yLabel: 'y',
   *   curves: [ { type: 'linear', p, h, color, label, dashed } | { type: 'vertical', x, color, label } | { type: 'quad', a, b, c, color, label, dashed } ],
   *   zones: [ { fnTop, fnBottom, xStart, xEnd, fill, label } ],
   *   points: [ { x, y, color, label, hollow } ],
   *   slopeTriangle: { x1, y1, x2, y2, color },
   *   symmetryAxis: { x, color },
   *   interactive: null | { mode: 'line-2pts' | 'parabola-vertex-pt', snap: 0.5 | 1, onChange(pts) }
   * }
   */
  function createGraph(container, config) {
    var cfg = Object.assign(
      {
        width: 520,
        height: 400,
        xMin: -6,
        xMax: 6,
        yMin: -6,
        yMax: 6,
        xStep: 1,
        yStep: 1,
        subGrid: 2,
        xLabel: '',
        yLabel: '',
        curves: [],
        zones: [],
        points: [],
        slopeTriangle: null,
        symmetryAxis: null,
        interactive: null
      },
      config || {}
    );

    container.innerHTML = '';

    var wrap = document.createElement('div');
    wrap.className = 'graph-canvas-wrap' + (cfg.interactive ? ' is-interactive' : '');

    var canvas = document.createElement('canvas');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = cfg.width * dpr;
    canvas.height = cfg.height * dpr;
    canvas.style.aspectRatio = cfg.width + ' / ' + cfg.height;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', cfg.ariaLabel || 'Repère cartésien gradué');
    wrap.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    var pad = { left: 42, right: 24, top: 24, bottom: 34 };
    var plotW = cfg.width - pad.left - pad.right;
    var plotH = cfg.height - pad.top - pad.bottom;

    function toPxX(x) {
      return pad.left + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * plotW;
    }

    function toPxY(y) {
      return pad.top + ((cfg.yMax - y) / (cfg.yMax - cfg.yMin)) * plotH;
    }

    function fromPxX(px) {
      return cfg.xMin + ((px - pad.left) / plotW) * (cfg.xMax - cfg.xMin);
    }

    function fromPxY(py) {
      return cfg.yMax - ((py - pad.top) / plotH) * (cfg.yMax - cfg.yMin);
    }

    var state = {
      userPoints: [],
      hoverPoint: null,
      locked: false,
      overlayCurves: [],
      overlayPoints: [],
      overlayTriangle: null
    };

    function snapVal(val, step) {
      return Math.round(val / step) * step;
    }

    function drawArrow(x1, y1, x2, y2) {
      var headlen = 8;
      var angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headlen * Math.cos(angle - Math.PI / 6), y2 - headlen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - headlen * Math.cos(angle + Math.PI / 6), y2 - headlen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
    }

    function evalCurve(c, x) {
      if (c.type === 'linear') return c.p * x + c.h;
      if (c.type === 'quad') return c.a * x * x + c.b * x + c.c;
      if (typeof c.fn === 'function') return c.fn(x);
      return NaN;
    }

    function drawCurve(c) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad.left, pad.top, plotW, plotH);
      ctx.clip();

      ctx.strokeStyle = c.color || COLORS.blue;
      ctx.lineWidth = c.lineWidth || 2.4;
      if (c.dashed) ctx.setLineDash([7, 5]);

      if (c.type === 'vertical') {
        var vx = toPxX(c.x);
        ctx.beginPath();
        ctx.moveTo(vx, pad.top);
        ctx.lineTo(vx, pad.top + plotH);
        ctx.stroke();
      } else {
        var steps = 280;
        var dx = (cfg.xMax - cfg.xMin) / steps;
        var started = false;
        ctx.beginPath();
        for (var i = 0; i <= steps; i++) {
          var x = cfg.xMin + i * dx;
          var y = evalCurve(c, x);
          if (!Number.isFinite(y) || y < cfg.yMin - (cfg.yMax - cfg.yMin) * 2 || y > cfg.yMax + (cfg.yMax - cfg.yMin) * 2) {
            started = false;
            continue;
          }
          var px = toPxX(x);
          var py = toPxY(y);
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }
      ctx.restore();

      // Étiquette de la courbe
      if (c.label && c.labelPos) {
        ctx.save();
        ctx.font = 'italic 600 13px "Cambria Math", Georgia, serif';
        ctx.fillStyle = c.color || COLORS.blue;
        ctx.fillText(c.label, toPxX(c.labelPos.x), toPxY(c.labelPos.y));
        ctx.restore();
      }
    }

    function drawZone(z) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad.left, pad.top, plotW, plotH);
      ctx.clip();

      var x0 = Math.max(cfg.xMin, z.xStart);
      var x1 = Math.min(cfg.xMax, z.xEnd);
      if (x1 <= x0) {
        ctx.restore();
        return;
      }
      var steps = 80;
      var dx = (x1 - x0) / steps;
      ctx.beginPath();
      for (var i = 0; i <= steps; i++) {
        var x = x0 + i * dx;
        var y = z.fnTop(x);
        if (i === 0) ctx.moveTo(toPxX(x), toPxY(y));
        else ctx.lineTo(toPxX(x), toPxY(y));
      }
      for (var j = steps; j >= 0; j--) {
        var xb = x0 + j * dx;
        var yb = z.fnBottom(xb);
        ctx.lineTo(toPxX(xb), toPxY(yb));
      }
      ctx.closePath();
      ctx.fillStyle = z.fill || 'rgba(29, 78, 216, 0.12)';
      ctx.fill();

      if (z.label && z.labelPos) {
        ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillStyle = z.labelColor || COLORS.axis;
        ctx.textAlign = 'center';
        ctx.fillText(z.label, toPxX(z.labelPos.x), toPxY(z.labelPos.y));
      }
      ctx.restore();
    }

    function drawPoint(pt) {
      var px = toPxX(pt.x);
      var py = toPxY(pt.y);
      if (px < pad.left - 4 || px > pad.left + plotW + 4 || py < pad.top - 4 || py > pad.top + plotH + 4) {
        return;
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, pt.radius || 5, 0, Math.PI * 2);
      if (pt.hollow) {
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = pt.color || COLORS.axis;
        ctx.stroke();
      } else {
        ctx.fillStyle = pt.color || COLORS.axis;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }

      if (pt.label) {
        ctx.font = '600 12px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        var ox = pt.dx !== undefined ? pt.dx : 8;
        var oy = pt.dy !== undefined ? pt.dy : -8;
        var textW = ctx.measureText(pt.label).width;
        // Éviter de sortir du cadre
        if (px + ox + textW > cfg.width - 8) ox = -textW - 10;
        if (px + ox < pad.left + 2) ox = 8;
        if (py + oy < 18) oy = 18;
        if (py + oy > cfg.height - 8) oy = -10;
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        ctx.fillRect(px + ox - 3, py + oy - 11, textW + 6, 15);
        ctx.fillStyle = pt.color || COLORS.axis;
        ctx.fillText(pt.label, px + ox, py + oy);
      }
      ctx.restore();
    }

    function drawSlopeTriangle(tri) {
      if (!tri) return;
      ctx.save();
      var x1 = toPxX(tri.x1);
      var y1 = toPxY(tri.y1);
      var x2 = toPxX(tri.x2);
      var y2 = toPxY(tri.y2);

      // Segment horizontal Δx
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y1);
      ctx.stroke();

      // Segment vertical Δy
      ctx.strokeStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(x2, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.font = '700 12px -apple-system, sans-serif';
      var dxVal = tri.x2 - tri.x1;
      var dyVal = tri.y2 - tri.y1;
      ctx.fillStyle = '#1d4ed8';
      ctx.textAlign = 'center';
      ctx.fillText(
        'Δx = ' + (dxVal > 0 ? '+' : '') + MathUtils.formatNumberFR(dxVal, 2),
        (x1 + x2) / 2,
        y1 + (dyVal >= 0 ? 15 : -7)
      );
      ctx.fillStyle = '#dc2626';
      ctx.textAlign = dxVal >= 0 ? 'left' : 'right';
      ctx.fillText(
        'Δy = ' + (dyVal > 0 ? '+' : '') + MathUtils.formatNumberFR(dyVal, 2),
        x2 + (dxVal >= 0 ? 6 : -6),
        (y1 + y2) / 2 + 4
      );
      ctx.restore();
    }

    function render() {
      ctx.save();
      ctx.scale(dpr, dpr);

      // Fond blanc papier
      ctx.fillStyle = COLORS.paper;
      ctx.fillRect(0, 0, cfg.width, cfg.height);

      // Sous-grille fine
      if (cfg.subGrid > 1) {
        var subX = cfg.xStep / cfg.subGrid;
        var subY = cfg.yStep / cfg.subGrid;
        ctx.strokeStyle = COLORS.gridMinor;
        ctx.lineWidth = 0.8;
        for (var gx = Math.ceil(cfg.xMin / subX) * subX; gx <= cfg.xMax + 1e-9; gx += subX) {
          var px = toPxX(gx);
          ctx.beginPath();
          ctx.moveTo(px, pad.top);
          ctx.lineTo(px, pad.top + plotH);
          ctx.stroke();
        }
        for (var gy = Math.ceil(cfg.yMin / subY) * subY; gy <= cfg.yMax + 1e-9; gy += subY) {
          var py = toPxY(gy);
          ctx.beginPath();
          ctx.moveTo(pad.left, py);
          ctx.lineTo(pad.left + plotW, py);
          ctx.stroke();
        }
      }

      // Grille principale
      ctx.strokeStyle = COLORS.gridMajor;
      ctx.lineWidth = 1;
      for (var mx = Math.ceil(cfg.xMin / cfg.xStep) * cfg.xStep; mx <= cfg.xMax + 1e-9; mx += cfg.xStep) {
        var mpx = toPxX(mx);
        ctx.beginPath();
        ctx.moveTo(mpx, pad.top);
        ctx.lineTo(mpx, pad.top + plotH);
        ctx.stroke();
      }
      for (var my = Math.ceil(cfg.yMin / cfg.yStep) * cfg.yStep; my <= cfg.yMax + 1e-9; my += cfg.yStep) {
        var mpy = toPxY(my);
        ctx.beginPath();
        ctx.moveTo(pad.left, mpy);
        ctx.lineTo(pad.left + plotW, mpy);
        ctx.stroke();
      }

      // Zones ombrées (ex: perte / bénéfice)
      (cfg.zones || []).forEach(drawZone);

      // Axes Ox et Oy
      var oxY = cfg.yMin <= 0 && cfg.yMax >= 0 ? toPxY(0) : pad.top + plotH;
      var oyX = cfg.xMin <= 0 && cfg.xMax >= 0 ? toPxX(0) : pad.left;

      ctx.strokeStyle = COLORS.axis;
      ctx.fillStyle = COLORS.axis;
      ctx.lineWidth = 1.6;
      drawArrow(pad.left - 4, oxY, pad.left + plotW + 10, oxY);
      drawArrow(oyX, pad.top + plotH + 4, oyX, pad.top - 10);

      // Graduations numériques
      ctx.font = '11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = COLORS.label;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (var lx = Math.ceil(cfg.xMin / cfg.xStep) * cfg.xStep; lx <= cfg.xMax + 1e-9; lx += cfg.xStep) {
        if (Math.abs(lx) < 1e-9 && cfg.xMin < 0 && cfg.yMin < 0) continue;
        var lpx = toPxX(lx);
        ctx.beginPath();
        ctx.moveTo(lpx, oxY - 3);
        ctx.lineTo(lpx, oxY + 3);
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillText(MathUtils.formatNumberFR(lx, 1), lpx, Math.min(oxY + 6, cfg.height - 14));
      }

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (var ly = Math.ceil(cfg.yMin / cfg.yStep) * cfg.yStep; ly <= cfg.yMax + 1e-9; ly += cfg.yStep) {
        if (Math.abs(ly) < 1e-9 && cfg.xMin < 0 && cfg.yMin < 0) continue;
        var lpy = toPxY(ly);
        ctx.beginPath();
        ctx.moveTo(oyX - 3, lpy);
        ctx.lineTo(oyX + 3, lpy);
        ctx.strokeStyle = COLORS.axis;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillText(MathUtils.formatNumberFR(ly, 1), Math.max(oyX - 7, 36), lpy);
      }

      // Étiquettes des axes
      ctx.font = 'italic 600 12px "Cambria Math", Georgia, serif';
      ctx.fillStyle = COLORS.axis;
      if (cfg.xLabel) {
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText(cfg.xLabel, pad.left + plotW + 8, oxY - 8);
      }
      if (cfg.yLabel) {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(cfg.yLabel, oyX + 10, pad.top - 10);
      }

      // Axe de symétrie optionnel
      if (cfg.symmetryAxis) {
        ctx.save();
        ctx.strokeStyle = cfg.symmetryAxis.color || '#94a3b8';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 4]);
        var sx = toPxX(cfg.symmetryAxis.x);
        ctx.beginPath();
        ctx.moveTo(sx, pad.top);
        ctx.lineTo(sx, pad.top + plotH);
        ctx.stroke();
        ctx.restore();
      }

      // Courbes statiques
      (cfg.curves || []).forEach(drawCurve);

      // Prévisualisation interactive de l'utilisateur
      if (cfg.interactive && state.userPoints.length > 0) {
        if (cfg.interactive.mode === 'line-2pts' && state.userPoints.length === 2) {
          var p1 = state.userPoints[0];
          var p2 = state.userPoints[1];
          if (Math.abs(p2.x - p1.x) < 1e-9) {
            drawCurve({ type: 'vertical', x: p1.x, color: COLORS.user, lineWidth: 2.8 });
          } else {
            var slope = (p2.y - p1.y) / (p2.x - p1.x);
            var intercept = p1.y - slope * p1.x;
            drawCurve({ type: 'linear', p: slope, h: intercept, color: COLORS.user, lineWidth: 2.8 });
          }
        } else if (cfg.interactive.mode === 'parabola-vertex-pt' && state.userPoints.length === 2) {
          var sPt = state.userPoints[0];
          var oPt = state.userPoints[1];
          var dxp = oPt.x - sPt.x;
          if (Math.abs(dxp) > 1e-9) {
            var aVal = (oPt.y - sPt.y) / (dxp * dxp);
            var bVal = -2 * aVal * sPt.x;
            var cVal = aVal * sPt.x * sPt.x + sPt.y;
            drawCurve({ type: 'quad', a: aVal, b: bVal, c: cVal, color: COLORS.user, lineWidth: 2.8 });
          }
        }
      }

      // Courbes de correction (overlay)
      state.overlayCurves.forEach(drawCurve);

      // Triangle de pente
      drawSlopeTriangle(state.overlayTriangle || cfg.slopeTriangle);

      // Points statiques & correction
      (cfg.points || []).forEach(drawPoint);
      state.overlayPoints.forEach(drawPoint);

      // Points placés par l'utilisateur (masquer leurs étiquettes si la correction est superposée)
      if (cfg.interactive) {
        state.userPoints.forEach(function (pt, idx) {
          var showLbl = !state.locked || state.overlayPoints.length === 0;
          var lbl = !showLbl
            ? ''
            : cfg.interactive.mode === 'parabola-vertex-pt'
            ? idx === 0
              ? 'S(' + MathUtils.formatNumberFR(pt.x, 1) + ' ; ' + MathUtils.formatNumberFR(pt.y, 1) + ')'
              : 'A(' + MathUtils.formatNumberFR(pt.x, 1) + ' ; ' + MathUtils.formatNumberFR(pt.y, 1) + ')'
            : 'P' + (idx + 1) + '(' + MathUtils.formatNumberFR(pt.x, 1) + ' ; ' + MathUtils.formatNumberFR(pt.y, 1) + ')';
          drawPoint({ x: pt.x, y: pt.y, color: COLORS.user, label: lbl, radius: 6 });
        });

        // Curseur de survol magnétique
        if (state.hoverPoint && !state.locked && state.userPoints.length < 2) {
          drawPoint({
            x: state.hoverPoint.x,
            y: state.hoverPoint.y,
            color: COLORS.user,
            hollow: true,
            radius: 6,
            label: '(' + MathUtils.formatNumberFR(state.hoverPoint.x, 1) + ' ; ' + MathUtils.formatNumberFR(state.hoverPoint.y, 1) + ')'
          });
        }
      }

      ctx.restore();
    }

    function getEventCoords(e) {
      var rect = canvas.getBoundingClientRect();
      var clientX = e.touches ? e.touches[0].clientX : e.clientX;
      var clientY = e.touches ? e.touches[0].clientY : e.clientY;
      var scaleX = cfg.width / rect.width;
      var scaleY = cfg.height / rect.height;
      var px = (clientX - rect.left) * scaleX;
      var py = (clientY - rect.top) * scaleY;
      var snap = (cfg.interactive && cfg.interactive.snap) || 1;
      var x = snapVal(fromPxX(px), snap);
      var y = snapVal(fromPxY(py), snap);
      x = Math.max(cfg.xMin, Math.min(cfg.xMax, x));
      y = Math.max(cfg.yMin, Math.min(cfg.yMax, y));
      return { x: Number(x.toFixed(4)), y: Number(y.toFixed(4)) };
    }

    if (cfg.interactive) {
      canvas.addEventListener('mousemove', function (e) {
        if (state.locked) return;
        state.hoverPoint = getEventCoords(e);
        render();
      });

      canvas.addEventListener('mouseleave', function () {
        state.hoverPoint = null;
        render();
      });

      canvas.addEventListener('click', function (e) {
        if (state.locked) return;
        var pt = getEventCoords(e);
        // Si déjà 2 points, on recommence avec le nouveau point
        if (state.userPoints.length >= 2) {
          state.userPoints = [pt];
        } else if (
          state.userPoints.length === 1 &&
          Math.abs(state.userPoints[0].x - pt.x) < 1e-9 &&
          Math.abs(state.userPoints[0].y - pt.y) < 1e-9
        ) {
          return; // Ignorer clic sur le même point
        } else {
          state.userPoints.push(pt);
        }
        render();
        if (typeof cfg.interactive.onChange === 'function') {
          cfg.interactive.onChange(state.userPoints.slice());
        }
      });
    }

    container.appendChild(wrap);
    render();

    return {
      render: render,
      getUserPoints: function () {
        return state.userPoints.slice();
      },
      clearUserPoints: function () {
        state.userPoints = [];
        state.locked = false;
        render();
        if (cfg.interactive && typeof cfg.interactive.onChange === 'function') {
          cfg.interactive.onChange([]);
        }
      },
      setOverlay: function (overlay) {
        state.overlayCurves = (overlay && overlay.curves) || [];
        state.overlayPoints = (overlay && overlay.points) || [];
        state.overlayTriangle = (overlay && overlay.slopeTriangle) || null;
        if (overlay && overlay.lock) state.locked = true;
        render();
      },
      updateConfig: function (nextCfg) {
        Object.assign(cfg, nextCfg);
        render();
      }
    };
  }

  global.GraphCanvas = {
    createGraph: createGraph,
    COLORS: COLORS
  };
})(window);
