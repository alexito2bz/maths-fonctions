/* ==========================================================================
   Laboratoire graphique interactif — Droites, Paraboles (3 formes), Économie
   ========================================================================== */

(function (global) {
  'use strict';

  var M = global.MathUtils;
  var C = global.GraphCanvas.COLORS;

  var currentMode = 'linear';

  function renderLab(container, mode) {
    currentMode = mode || currentMode;
    if (currentMode === 'linear') renderLinearLab(container);
    else if (currentMode === 'quadratic') renderQuadraticLab(container);
    else renderEconomyLab(container);
  }

  function renderLinearLab(container) {
    var st = { p: 1.5, h: -1, showPerp: false, showPar: false, px: 2, py: 2 };

    container.innerHTML =
      '<div class="lab-controls-card">' +
      '<h2>Droite <span class="math">y = px + h</span></h2>' +
      '<div class="slider-group">' +
      '<div class="slider-header"><label for="lab-p">Pente <span class="math">p</span></label><span class="slider-value" id="lab-p-val">1,5</span></div>' +
      '<input id="lab-p" class="slider-input" type="range" min="-4" max="4" step="0.25" value="1.5" />' +
      '</div>' +
      '<div class="slider-group">' +
      '<div class="slider-header"><label for="lab-h">Ordonnée à l’origine <span class="math">h</span></label><span class="slider-value" id="lab-h-val">-1</span></div>' +
      '<input id="lab-h" class="slider-input" type="range" min="-5" max="5" step="0.5" value="-1" />' +
      '</div>' +
      '<div class="slider-group">' +
      '<label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;font-size:0.9rem;">' +
      '<input type="checkbox" id="lab-show-par" /> Afficher une parallèle passant par P(2 ; 2)' +
      '</label>' +
      '<label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;font-size:0.9rem;margin-top:0.4rem;">' +
      '<input type="checkbox" id="lab-show-perp" /> Afficher une perpendiculaire passant par P(2 ; 2)' +
      '</label>' +
      '</div>' +
      '<div class="lab-readout" id="lab-linear-readout"></div>' +
      '</div>' +
      '<div class="lab-canvas-card">' +
      '<div id="lab-canvas-host"></div>' +
      '</div>';

    var host = container.querySelector('#lab-canvas-host');
    var readout = container.querySelector('#lab-linear-readout');
    var pSlider = container.querySelector('#lab-p');
    var hSlider = container.querySelector('#lab-h');
    var pVal = container.querySelector('#lab-p-val');
    var hVal = container.querySelector('#lab-h-val');
    var cbPar = container.querySelector('#lab-show-par');
    var cbPerp = container.querySelector('#lab-show-perp');

    var graph = global.GraphCanvas.createGraph(host, {
      width: 620,
      height: 440,
      xMin: -7,
      xMax: 7,
      yMin: -6,
      yMax: 6,
      xStep: 1,
      yStep: 1,
      subGrid: 2,
      xLabel: 'x',
      yLabel: 'y'
    });

    function update() {
      pVal.textContent = M.formatNumberFR(st.p, 2);
      hVal.textContent = M.formatNumberFR(st.h, 2);

      var curves = [{ type: 'linear', p: st.p, h: st.h, color: C.blue, lineWidth: 2.8 }];
      var points = [{ x: 0, y: st.h, color: C.red, label: 'Oy (0 ; ' + M.formatNumberFR(st.h) + ')' }];
      var oxText = 'Aucune (droite horizontale)';
      if (Math.abs(st.p) > 1e-6) {
        var x0 = -st.h / st.p;
        oxText = M.pointHtml(x0, 0);
        if (x0 >= -7 && x0 <= 7) {
          points.push({ x: x0, y: 0, color: C.green, label: 'Ox (' + M.formatNumberFR(x0) + ' ; 0)', dy: 18, dx: -10 });
        }
      }

      var extraRows = '';
      if (st.showPar) {
        var hPar = st.py - st.p * st.px;
        curves.push({ type: 'linear', p: st.p, h: hPar, color: C.green, dashed: true, lineWidth: 2.2 });
        points.push({ x: st.px, y: st.py, color: C.green, label: 'P(2 ; 2)' });
        extraRows += '<div class="readout-row"><span>Parallèle (même pente)</span><strong>' + M.formatLinearHtml(st.p, hPar) + '</strong></div>';
      }
      if (st.showPerp) {
        if (Math.abs(st.p) < 1e-6) {
          curves.push({ type: 'vertical', x: st.px, color: C.plum, dashed: true, lineWidth: 2.2 });
          extraRows += '<div class="readout-row"><span>Perpendiculaire</span><strong><span class="math">x = 2</span></strong></div>';
        } else {
          var pPerp = -1 / st.p;
          var hPerp = st.py - pPerp * st.px;
          curves.push({ type: 'linear', p: pPerp, h: hPerp, color: C.plum, dashed: true, lineWidth: 2.2 });
          extraRows += '<div class="readout-row"><span>Perpendiculaire (−1/p)</span><strong>' + M.formatLinearHtml(pPerp, hPerp) + '</strong></div>';
        }
        points.push({ x: st.px, y: st.py, color: C.plum, label: 'P(2 ; 2)' });
      }

      var tri = Math.abs(st.p) > 1e-6 ? { x1: 0, y1: st.h, x2: 2, y2: st.h + 2 * st.p } : null;
      graph.updateConfig({ curves: curves, points: points, slopeTriangle: tri });

      var typeLabel = Math.abs(st.p) < 1e-6 ? 'Droite horizontale (constante)' : Math.abs(st.h) < 1e-6 ? 'Fonction linéaire (passe par O)' : 'Fonction affine';
      readout.innerHTML =
        '<div class="readout-row"><span>Équation</span><strong>' + M.formatLinearHtml(st.p, st.h) + '</strong></div>' +
        '<div class="readout-row"><span>Type</span><strong>' + typeLabel + '</strong></div>' +
        '<div class="readout-row"><span>Pente en pourcent</span><strong>' + M.formatNumberFR(st.p * 100, 0) + ' %</strong></div>' +
        '<div class="readout-row"><span>Intersection avec O<sub>y</sub></span><strong>' + M.pointHtml(0, st.h) + '</strong></div>' +
        '<div class="readout-row"><span>Intersection avec O<sub>x</sub></span><strong>' + oxText + '</strong></div>' +
        extraRows;
    }

    pSlider.addEventListener('input', function () { st.p = parseFloat(pSlider.value); update(); });
    hSlider.addEventListener('input', function () { st.h = parseFloat(hSlider.value); update(); });
    cbPar.addEventListener('change', function () { st.showPar = cbPar.checked; update(); });
    cbPerp.addEventListener('change', function () { st.showPerp = cbPerp.checked; update(); });
    update();
  }

  function renderQuadraticLab(container) {
    var st = { a: 0.5, xs: 1, ys: -2 };

    container.innerHTML =
      '<div class="lab-controls-card">' +
      '<h2>Parabole &amp; ses 3 formes</h2>' +
      '<div class="slider-group">' +
      '<div class="slider-header"><label for="lab-a">Coefficient <span class="math">a</span> (convexité &amp; courbure)</label><span class="slider-value" id="lab-a-val">0,5</span></div>' +
      '<input id="lab-a" class="slider-input ch6" type="range" min="-3" max="3" step="0.25" value="0.5" />' +
      '</div>' +
      '<div class="slider-group">' +
      '<div class="slider-header"><label for="lab-xs">Abscisse du sommet <span class="math">x<sub>S</sub></span></label><span class="slider-value" id="lab-xs-val">1</span></div>' +
      '<input id="lab-xs" class="slider-input ch6" type="range" min="-4" max="4" step="0.5" value="1" />' +
      '</div>' +
      '<div class="slider-group">' +
      '<div class="slider-header"><label for="lab-ys">Ordonnée du sommet <span class="math">y<sub>S</sub></span></label><span class="slider-value" id="lab-ys-val">-2</span></div>' +
      '<input id="lab-ys" class="slider-input ch6" type="range" min="-5" max="5" step="0.5" value="-2" />' +
      '</div>' +
      '<div class="lab-readout" id="lab-quad-readout"></div>' +
      '</div>' +
      '<div class="lab-canvas-card">' +
      '<div id="lab-canvas-host"></div>' +
      '</div>';

    var host = container.querySelector('#lab-canvas-host');
    var readout = container.querySelector('#lab-quad-readout');
    var aS = container.querySelector('#lab-a');
    var xsS = container.querySelector('#lab-xs');
    var ysS = container.querySelector('#lab-ys');
    var aV = container.querySelector('#lab-a-val');
    var xsV = container.querySelector('#lab-xs-val');
    var ysV = container.querySelector('#lab-ys-val');

    var graph = global.GraphCanvas.createGraph(host, {
      width: 620,
      height: 440,
      xMin: -7,
      xMax: 7,
      yMin: -6,
      yMax: 8,
      xStep: 1,
      yStep: 1,
      subGrid: 2,
      xLabel: 'x',
      yLabel: 'y'
    });

    function update() {
      aV.textContent = M.formatNumberFR(st.a, 2);
      xsV.textContent = M.formatNumberFR(st.xs, 2);
      ysV.textContent = M.formatNumberFR(st.ys, 2);

      if (Math.abs(st.a) < 1e-6) {
        graph.updateConfig({
          curves: [{ type: 'linear', p: 0, h: st.ys, color: C.red }],
          points: [],
          symmetryAxis: null
        });
        readout.innerHTML =
          '<div class="readout-row"><span>Attention : a = 0</span><strong>Ce n’est plus une parabole mais une droite horizontale !</strong></div>';
        return;
      }

      var b = -2 * st.a * st.xs;
      var c = st.a * st.xs * st.xs + st.ys;
      var points = [
        { x: st.xs, y: st.ys, color: C.red, label: 'S(' + M.formatNumberFR(st.xs) + ' ; ' + M.formatNumberFR(st.ys) + ')', dx: -26, dy: st.a > 0 ? 18 : -10 },
        { x: 0, y: c, color: C.plum, label: 'Oy(0 ; ' + M.formatNumberFR(c) + ')', dx: -76, dy: 4 }
      ];

      var radicand = -st.ys / st.a;
      var factoredHtml = '<em>Impossible dans ℝ (aucun zéro)</em>';
      var zerosText = 'Aucune';
      if (radicand > 1e-9) {
        var r = Math.sqrt(radicand);
        var x1 = st.xs - r;
        var x2 = st.xs + r;
        factoredHtml = M.formatQuadFactoredHtml(st.a, x1, x2);
        zerosText = M.pointHtml(x1, 0) + ' et ' + M.pointHtml(x2, 0);
        points.push({ x: x1, y: 0, color: C.green, label: 'x₁=' + M.formatNumberFR(x1), dx: -44, dy: -8 });
        points.push({ x: x2, y: 0, color: C.green, label: 'x₂=' + M.formatNumberFR(x2), dx: 8, dy: -8 });
      } else if (Math.abs(radicand) <= 1e-9) {
        factoredHtml = M.formatQuadStandardHtml(st.a, st.xs, 0);
        zerosText = M.pointHtml(st.xs, 0) + ' (racine double)';
      }

      graph.updateConfig({
        curves: [{ type: 'quad', a: st.a, b: b, c: c, color: C.blue, lineWidth: 2.8 }],
        points: points,
        symmetryAxis: { x: st.xs, color: '#94a3b8' }
      });

      var mood = st.a > 0 ? 'Convexe (« elle sourit ») — Minimum' : 'Concave (« pas contente ») — Maximum';
      readout.innerHTML =
        '<div class="readout-row"><span>Forme standard</span><strong>' + M.formatQuadStandardHtml(st.a, st.xs, st.ys) + '</strong></div>' +
        '<div class="readout-row"><span>Forme polynomiale</span><strong>' + M.formatQuadPolyHtml(st.a, b, c, 'y') + '</strong></div>' +
        '<div class="readout-row"><span>Forme factorisée</span><strong>' + factoredHtml + '</strong></div>' +
        '<div class="readout-row"><span>Convexité</span><strong>' + mood + '</strong></div>' +
        '<div class="readout-row"><span>Intersections O<sub>x</sub></span><strong>' + zerosText + '</strong></div>' +
        '<div class="readout-row"><span>Intersection O<sub>y</sub></span><strong>' + M.pointHtml(0, c) + '</strong></div>';
    }

    aS.addEventListener('input', function () { st.a = parseFloat(aS.value); update(); });
    xsS.addEventListener('input', function () { st.xs = parseFloat(xsS.value); update(); });
    ysS.addEventListener('input', function () { st.ys = parseFloat(ysS.value); update(); });
    update();
  }

  function renderEconomyLab(container) {
    // Exemple du vendeur de roses (page 109-111) manipulable en direct !
    var st = { cf: 20, cv: 2, pv: 6 };

    container.innerHTML =
      '<div class="lab-controls-card">' +
      '<h2>Point mort (seuil de rentabilité)</h2>' +
      '<p class="field-hint" style="margin-bottom:1rem;">Inspiré de l’exemple du vendeur de roses (Ch. 5.10). Ajuste les frais fixes, le coût variable et le prix de vente.</p>' +
      '<div class="slider-group">' +
      '<div class="slider-header"><label for="lab-cf">Frais fixes (CHF)</label><span class="slider-value" id="lab-cf-val">20</span></div>' +
      '<input id="lab-cf" class="slider-input" type="range" min="5" max="60" step="5" value="20" />' +
      '</div>' +
      '<div class="slider-group">' +
      '<div class="slider-header"><label for="lab-cv">Coût variable par unité (CHF)</label><span class="slider-value" id="lab-cv-val">2</span></div>' +
      '<input id="lab-cv" class="slider-input" type="range" min="1" max="8" step="0.5" value="2" />' +
      '</div>' +
      '<div class="slider-group">' +
      '<div class="slider-header"><label for="lab-pv">Prix de vente par unité (CHF)</label><span class="slider-value" id="lab-pv-val">6</span></div>' +
      '<input id="lab-pv" class="slider-input" type="range" min="2" max="12" step="0.5" value="6" />' +
      '</div>' +
      '<div class="lab-readout" id="lab-eco-readout"></div>' +
      '</div>' +
      '<div class="lab-canvas-card">' +
      '<div id="lab-canvas-host"></div>' +
      '</div>';

    var host = container.querySelector('#lab-canvas-host');
    var readout = container.querySelector('#lab-eco-readout');
    var cfS = container.querySelector('#lab-cf');
    var cvS = container.querySelector('#lab-cv');
    var pvS = container.querySelector('#lab-pv');

    var graph = global.GraphCanvas.createGraph(host, {
      width: 620,
      height: 440,
      xMin: 0,
      xMax: 20,
      yMin: 0,
      yMax: 120,
      xStep: 2,
      yStep: 20,
      subGrid: 2,
      xLabel: 'x (unités)',
      yLabel: 'CHF'
    });

    function update() {
      container.querySelector('#lab-cf-val').textContent = M.formatNumberFR(st.cf);
      container.querySelector('#lab-cv-val').textContent = M.formatNumberFR(st.cv);
      container.querySelector('#lab-pv-val').textContent = M.formatNumberFR(st.pv);

      var curves = [
        { type: 'linear', p: st.cv, h: st.cf, color: C.green, lineWidth: 2.6, label: 'C(x)', labelPos: { x: 17, y: st.cv * 17 + st.cf + 4 } },
        { type: 'linear', p: st.pv, h: 0, color: C.plum, lineWidth: 2.6, label: 'R(x)', labelPos: { x: 14, y: Math.min(112, st.pv * 14 + 5) } }
      ];
      var zones = [];
      var points = [];
      var pmHtml = '';

      if (st.pv <= st.cv) {
        pmHtml = '<span style="color:var(--error);">Impossible (prix de vente ≤ coût variable)</span>';
        zones.push({
          fnTop: function (x) { return st.cv * x + st.cf; },
          fnBottom: function (x) { return st.pv * x; },
          xStart: 0,
          xEnd: 20,
          fill: 'rgba(220,38,38,0.12)',
          label: 'Zone de perte',
          labelPos: { x: 10, y: 40 },
          labelColor: '#b91c1c'
        });
      } else {
        var xPm = st.cf / (st.pv - st.cv);
        var yPm = st.pv * xPm;
        pmHtml = M.pointHtml(xPm, yPm) + ' (soit ' + M.formatNumberFR(xPm, 2) + ' unités)';
        points.push({ x: xPm, y: yPm, color: C.red, label: 'Point mort (' + M.formatNumberFR(xPm, 1) + ' ; ' + M.formatNumberFR(yPm, 1) + ')', dx: -115, dy: -12 });
        zones.push({
          fnTop: function (x) { return st.cv * x + st.cf; },
          fnBottom: function (x) { return st.pv * x; },
          xStart: 0,
          xEnd: Math.min(20, xPm),
          fill: 'rgba(220,38,38,0.12)',
          label: 'Perte',
          labelPos: { x: Math.min(16, xPm * 0.4), y: st.cf * 0.7 },
          labelColor: '#b91c1c'
        });
        if (xPm < 20) {
          zones.push({
            fnTop: function (x) { return st.pv * x; },
            fnBottom: function (x) { return st.cv * x + st.cf; },
            xStart: xPm,
            xEnd: 20,
            fill: 'rgba(21,128,61,0.14)',
            label: 'Bénéfice',
            labelPos: { x: (xPm + 20) / 2, y: Math.min(105, (st.pv + st.cv) * ((xPm + 20) / 4) + st.cf / 2) },
            labelColor: '#15803d'
          });
        }
      }

      graph.updateConfig({ curves: curves, zones: zones, points: points });

      readout.innerHTML =
        '<div class="readout-row"><span>Coûts C(x)</span><strong>' + M.formatLinearHtml(st.cv, st.cf, 'C(x)') + '</strong></div>' +
        '<div class="readout-row"><span>Revenu R(x)</span><strong>' + M.formatLinearHtml(st.pv, 0, 'R(x)') + '</strong></div>' +
        '<div class="readout-row"><span>Bénéfice B(x)</span><strong>' + M.formatLinearHtml(st.pv - st.cv, -st.cf, 'B(x)') + '</strong></div>' +
        '<div class="readout-row"><span>Point mort</span><strong>' + pmHtml + '</strong></div>';
    }

    cfS.addEventListener('input', function () { st.cf = parseFloat(cfS.value); update(); });
    cvS.addEventListener('input', function () { st.cv = parseFloat(cvS.value); update(); });
    pvS.addEventListener('input', function () { st.pv = parseFloat(pvS.value); update(); });
    update();
  }

  global.LabView = {
    render: renderLab
  };
})(window);
