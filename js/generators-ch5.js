/* ==========================================================================
   Générateurs d'exercices — Chapitre 5 : Fonctions du premier degré (5.1 à 5.11)
   ========================================================================== */

(function (global) {
  'use strict';

  var M = global.MathUtils;
  var C = global.GraphCanvas.COLORS;

  var TOPICS_CH5 = [
    {
      code: '5.1',
      title: 'Tracer une droite (forme explicite / implicite)',
      short: 'Tracer une droite',
      generate: genPlotLinear
    },
    {
      code: '5.2',
      title: 'Calculer la pente d’une droite',
      short: 'Calculer la pente',
      generate: genSlope
    },
    {
      code: '5.3',
      title: 'Tracer avec un point et la pente',
      short: 'Point et pente',
      generate: genPlotFromPointAndSlope
    },
    {
      code: '5.4',
      title: 'Retrouver l’expression fonctionnelle y = px + h',
      short: 'Équation d’une droite',
      generate: genFindEquation
    },
    {
      code: '5.5',
      title: 'Droites horizontales et verticales',
      short: 'Horizontale & verticale',
      generate: genHorizontalVertical
    },
    {
      code: '5.6',
      title: 'Droites parallèles',
      short: 'Droites parallèles',
      generate: genParallel
    },
    {
      code: '5.7',
      title: 'Droites perpendiculaires',
      short: 'Droites perpendiculaires',
      generate: genPerpendicular
    },
    {
      code: '5.8',
      title: 'Intersection de deux droites',
      short: 'Intersection de droites',
      generate: genIntersectionLines
    },
    {
      code: '5.9',
      title: 'Intersections d’une droite avec les axes Ox et Oy',
      short: 'Intersections avec axes',
      generate: genAxisIntersections
    },
    {
      code: '5.10',
      title: 'Problèmes appliqués du premier degré',
      short: 'Problèmes appliqués',
      generate: genAppliedLinear
    },
    {
      code: '5.11',
      title: 'Économie : point mort / seuil de rentabilité',
      short: 'Économie (point mort)',
      generate: genBreakEven
    }
  ];

  // 5.1 — Tracer une droite sur le repère interactif
  function genPlotLinear(level) {
    var slopes = level === 'approfondi' ? [-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, -2 / 3, 2 / 3] : [-2, -1, -0.5, 0.5, 1, 2, 3];
    var p = M.pick(slopes);
    var h = M.randInt(-3, 3);
    var implicit = level === 'approfondi' && Math.random() < 0.45 && Math.abs(p * 2 - Math.round(p * 2)) < 1e-9;

    var eqDisplay = M.formatLinearHtml(p, h, '<span class="math-var">y</span>');
    var transformStep = '';
    if (implicit) {
      // ax + by = c avec b = 2 -> y = -(a/2)x + c/2
      var bCoef = 2;
      var aCoef = Math.round(-p * bCoef);
      var cCoef = Math.round(h * bCoef);
      eqDisplay =
        '<span class="math">' +
        M.signedTermHtml(aCoef, '<span class="math-var">x</span>', true) +
        M.signedTermHtml(bCoef, '<span class="math-var">y</span>', false) +
        ' = ' +
        M.valHtml(cCoef) +
        '</span>';
      transformStep =
        'On met d’abord l’équation sous forme explicite <span class="math">y = px + h</span> : ' +
        M.formatLinearHtml(p, h, '<span class="math-var">y</span>') +
        '.';
    }

    // Choisir un 2e point entier sur le repère pour la correction
    var fP = M.floatToFrac(p, 6) || { n: p, d: 1 };
    var x2 = fP.d;
    var y2 = h + fP.n;
    if (Math.abs(y2) > 6) {
      x2 = -fP.d;
      y2 = h - fP.n;
    }

    var steps = [];
    if (transformStep) steps.push(transformStep);
    steps.push('L’ordonnée à l’origine vaut <span class="math">h = ' + M.valHtml(h) + '</span>, donc la droite passe par ' + M.pointHtml(0, h) + '.');
    steps.push(
      'La pente vaut <span class="math">p = ' +
        M.valHtml(p) +
        '</span> : depuis ' +
        M.pointHtml(0, h) +
        ', on avance de <span class="math">Δx = ' +
        M.valHtml(x2) +
        '</span> et on se déplace verticalement de <span class="math">Δy = ' +
        M.valHtml(y2 - h) +
        '</span> pour atteindre ' +
        M.pointHtml(x2, y2) +
        '.'
    );

    return {
      chapter: 'ch5',
      objectiveCode: '5.1',
      objectiveTitle: 'Représenter le graphe d’une fonction du premier degré',
      title: 'Tracer la droite sur le repère',
      promptHtml:
        '<p>Représente graphiquement la droite d’équation :</p>' +
        '<div class="math-display">' +
        eqDisplay +
        '</div>' +
        '<p>Clique sur <strong>deux points</strong> du quadrillage appartenant à cette droite.</p>',
      inputType: 'graph-line',
      graph: {
        xMin: -6,
        xMax: 6,
        yMin: -6,
        yMax: 6,
        xStep: 1,
        yStep: 1,
        subGrid: 2,
        xLabel: 'x',
        yLabel: 'y',
        interactive: { mode: 'line-2pts', snap: 1 }
      },
      graphCheck: function (pts) {
        if (pts.length !== 2) return false;
        return (
          Math.abs(pts[0].y - (p * pts[0].x + h)) < 1e-6 &&
          Math.abs(pts[1].y - (p * pts[1].x + h)) < 1e-6
        );
      },
      solutionOverlay: {
        curves: [{ type: 'linear', p: p, h: h, color: C.blue, dashed: true, lineWidth: 2.5 }],
        points: [
          { x: 0, y: h, color: C.red, label: '(0 ; ' + M.formatNumberFR(h) + ')' },
          { x: x2, y: y2, color: C.blue, label: '(' + M.formatNumberFR(x2) + ' ; ' + M.formatNumberFR(y2) + ')' }
        ],
        slopeTriangle: { x1: 0, y1: h, x2: x2, y2: y2 },
        lock: true
      },
      hintHtml:
        'Commence par exprimer l’équation sous la forme <span class="math">y = px + h</span>. Place l’ordonnée à l’origine <span class="math">(0 ; h)</span>, puis utilise la pente <span class="math">p = Δy / Δx</span> (ou un tableau de valeurs).',
      solutionStepsHtml: steps
    };
  }

  // 5.2 — Calculer la pente d'une droite
  function genSlope(level) {
    var mode = level === 'approfondi' ? M.pick(['points', 'graph', 'implicit']) : M.pick(['points', 'graph']);

    if (mode === 'implicit') {
      var a = M.randNonZero(-6, 6);
      var b = M.pick([-4, -3, -2, 2, 3, 4]);
      var c = M.randInt(-10, 10);
      var p = -a / b;
      var fP = M.simplifyFrac(-a, b);
      var eqHtml =
        '<span class="math">' +
        M.signedTermHtml(a, '<span class="math-var">x</span>', true) +
        M.signedTermHtml(b, '<span class="math-var">y</span>', false) +
        ' = ' +
        M.valHtml(c) +
        '</span>';

      return {
        chapter: 'ch5',
        objectiveCode: '5.2',
        objectiveTitle: 'Calculer la pente d’une droite',
        title: 'Pente à partir d’une équation implicite',
        promptHtml:
          '<p>Détermine la pente <span class="math">p</span> de la droite d’équation :</p>' +
          '<div class="math-display">' +
          eqHtml +
          '</div>',
        inputType: 'fields',
        keypad: true,
        fields: [
          {
            id: 'p',
            label: 'Pente p',
            placeholder: 'Ex : -3/2 ou -1,5',
            check: function (v) {
              return M.areNumbersClose(M.parseNumber(v), p, 0.01);
            },
            expectedText: M.fracHtml(fP.n, fP.d)
          }
        ],
        hintHtml: 'Isole <span class="math">y</span> pour obtenir la forme explicite <span class="math">y = px + h</span>. Le coefficient devant <span class="math">x</span> est la pente <span class="math">p</span>.',
        solutionStepsHtml: [
          'On isole <span class="math">y</span> : ' +
            '<span class="math">' +
            M.signedTermHtml(b, '<span class="math-var">y</span>', true) +
            ' = ' +
            M.signedTermHtml(-a, '<span class="math-var">x</span>', true) +
            M.signedTermHtml(c, '', false) +
            '</span>.',
          'On divise par <span class="math">' +
            M.valHtml(b) +
            '</span> : ' +
            M.formatLinearHtml(p, c / b) +
            '.',
          'La pente vaut donc <span class="math">p = ' + M.fracHtml(fP.n, fP.d) + '</span>.'
        ]
      };
    }

    if (mode === 'graph') {
      var dx = M.pick([1, 2, 3, 4]);
      var dy = M.randNonZero(-4, 4);
      var fP = M.simplifyFrac(dy, dx);
      var p = fP.n / fP.d;
      var x1 = M.randInt(-3, 0);
      var y1 = M.randInt(-2, 2);
      var x2 = x1 + fP.d;
      var y2 = y1 + fP.n;
      if (Math.abs(x2) > 5 || Math.abs(y2) > 5) {
        x1 = -fP.d;
        y1 = -Math.sign(fP.n);
        x2 = 0;
        y2 = y1 + fP.n;
      }
      var h = y1 - p * x1;

      return {
        chapter: 'ch5',
        objectiveCode: '5.2',
        objectiveTitle: 'Calculer la pente d’une droite',
        title: 'Lire la pente sur un graphique',
        promptHtml:
          '<p>Détermine la pente <span class="math">p</span> de la droite représentée ci-dessous en « comptant les carrés » entre deux points précis de la grille.</p>',
        graph: {
          xMin: -6,
          xMax: 6,
          yMin: -6,
          yMax: 6,
          xStep: 1,
          yStep: 1,
          subGrid: 2,
          xLabel: 'x',
          yLabel: 'y',
          curves: [{ type: 'linear', p: p, h: h, color: C.blue }],
          points: [
            { x: x1, y: y1, color: C.blue, radius: 4.5 },
            { x: x2, y: y2, color: C.blue, radius: 4.5 }
          ]
        },
        solutionOverlay: {
          slopeTriangle: { x1: x1, y1: y1, x2: x2, y2: y2 }
        },
        inputType: 'fields',
        keypad: true,
        fields: [
          {
            id: 'p',
            label: 'Pente p',
            placeholder: 'Ex : -3/2',
            check: function (v) {
              return M.areNumbersClose(M.parseNumber(v), p, 0.01);
            },
            expectedText: M.fracHtml(fP.n, fP.d)
          }
        ],
        hintHtml: 'Choisis deux points à coordonnées entières sur la droite et calcule <span class="math">p = Δy / Δx</span>.',
        solutionStepsHtml: [
          'La droite passe par ' + M.pointHtml(x1, y1) + ' et ' + M.pointHtml(x2, y2) + '.',
          'On lit <span class="math">Δx = ' + M.valHtml(x2 - x1) + '</span> et <span class="math">Δy = ' + M.valHtml(y2 - y1) + '</span>.',
          'Donc <span class="math">p = ' + M.fracHtml(y2 - y1, x2 - x1) + '</span>.'
        ]
      };
    }

    // Mode 2 points
    var x1 = M.randInt(-6, 4);
    var dx = M.randNonZero(-5, 6);
    var x2 = x1 + dx;
    var y1 = M.randInt(-8, 8);
    var y2 = M.randInt(-8, 8);
    var fP = M.simplifyFrac(y2 - y1, x2 - x1);
    var p = fP.n / fP.d;

    return {
      chapter: 'ch5',
      objectiveCode: '5.2',
      objectiveTitle: 'Calculer la pente d’une droite',
      title: 'Pente à partir de deux points',
      promptHtml:
        '<p>Calcule la pente <span class="math">p</span> de la droite passant par les points ' +
        M.pointHtml(x1, y1, 'A') +
        ' et ' +
        M.pointHtml(x2, y2, 'B') +
        '.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'p',
          label: 'Pente p',
          placeholder: 'Ex : -3/5 ou -0,6',
          check: function (v) {
            return M.areNumbersClose(M.parseNumber(v), p, 0.01);
          },
          expectedText: M.fracHtml(fP.n, fP.d)
        }
      ],
      hintHtml: 'Applique le théorème du chapitre 5.3 : <span class="math">p = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>)</span>.',
      solutionStepsHtml: [
        '<span class="math">p = Δy / Δx = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>)</span>',
        '<span class="math">p = (' +
          M.valHtml(y2) +
          ' − (' +
          M.valHtml(y1) +
          ')) / (' +
          M.valHtml(x2) +
          ' − (' +
          M.valHtml(x1) +
          ')) = ' +
          M.valHtml(y2 - y1) +
          ' / ' +
          M.valHtml(x2 - x1) +
          ' = ' +
          M.fracHtml(fP.n, fP.d) +
          '</span>.'
      ]
    };
  }

  // 5.3 — Tracer à partir d'un point f(x0) = y0 et d'une pente p (type Ex. 5.3)
  function genPlotFromPointAndSlope(level) {
    var fracSlopes = [
      { n: -2, d: 1 },
      { n: 2, d: 1 },
      { n: 3, d: 2 },
      { n: -3, d: 2 },
      { n: 1, d: 2 },
      { n: -1, d: 2 },
      { n: -2, d: 3 },
      { n: 2, d: 3 },
      { n: 0, d: 1 }
    ];
    var fP = M.pick(fracSlopes);
    var p = fP.n / fP.d;
    var x0 = M.randInt(-2, 2);
    var y0 = M.randInt(-2, 2);
    var x1 = x0 + fP.d;
    var y1 = y0 + fP.n;
    if (Math.abs(x1) > 5 || Math.abs(y1) > 5) {
      x1 = x0 - fP.d;
      y1 = y0 - fP.n;
    }
    var h = y0 - p * x0;

    return {
      chapter: 'ch5',
      objectiveCode: '5.3',
      objectiveTitle: 'Tracer une droite avec un point et sa pente',
      title: 'Représenter la fonction affine f',
      promptHtml:
        '<p>Trace le graphe de la fonction affine <span class="math">f</span> sachant que ' +
        '<span class="math">f(' +
        M.valHtml(x0) +
        ') = ' +
        M.valHtml(y0) +
        '</span> et que la pente du graphe vaut <span class="math">p = ' +
        M.fracHtml(fP.n, fP.d) +
        '</span>.</p>' +
        '<p>Clique sur <strong>deux points</strong> de la droite sur le repère.</p>',
      inputType: 'graph-line',
      graph: {
        xMin: -6,
        xMax: 6,
        yMin: -6,
        yMax: 6,
        xStep: 1,
        yStep: 1,
        subGrid: 2,
        xLabel: 'x',
        yLabel: 'y',
        interactive: { mode: 'line-2pts', snap: 1 }
      },
      graphCheck: function (pts) {
        if (pts.length !== 2) return false;
        return (
          Math.abs(pts[0].y - (p * pts[0].x + h)) < 1e-6 &&
          Math.abs(pts[1].y - (p * pts[1].x + h)) < 1e-6
        );
      },
      solutionOverlay: {
        curves: [{ type: 'linear', p: p, h: h, color: C.blue, dashed: true }],
        points: [
          { x: x0, y: y0, color: C.red, label: '(' + M.formatNumberFR(x0) + ' ; ' + M.formatNumberFR(y0) + ')' },
          { x: x1, y: y1, color: C.blue, label: '(' + M.formatNumberFR(x1) + ' ; ' + M.formatNumberFR(y1) + ')' }
        ],
        slopeTriangle: fP.n !== 0 ? { x1: x0, y1: y0, x2: x1, y2: y1 } : null,
        lock: true
      },
      hintHtml:
        '<span class="math">f(' +
        M.valHtml(x0) +
        ') = ' +
        M.valHtml(y0) +
        '</span> donne un premier point ' +
        M.pointHtml(x0, y0) +
        '. Utilise ensuite la pente <span class="math">p = Δy / Δx</span> pour placer un second point.',
      solutionStepsHtml: [
        'Le premier point donné est ' + M.pointHtml(x0, y0) + '.',
        fP.n === 0
          ? 'La pente vaut 0 : la droite est horizontale d’équation <span class="math">y = ' + M.valHtml(y0) + '</span>.'
          : 'Avec <span class="math">p = ' +
            M.fracHtml(fP.n, fP.d) +
            '</span>, on se déplace de <span class="math">Δx = ' +
            M.valHtml(x1 - x0) +
            '</span> et <span class="math">Δy = ' +
            M.valHtml(y1 - y0) +
            '</span> pour obtenir ' +
            M.pointHtml(x1, y1) +
            '.',
        'L’équation explicite est ' + M.formatLinearHtml(p, h) + '.'
      ]
    };
  }

  // 5.4 — Retrouver l'expression fonctionnelle y = px + h
  function genFindEquation(level) {
    var mode = M.pick(['graph', 'pointSlope', 'twoPoints']);

    if (mode === 'graph') {
      var fP = M.pick([
        { n: 2, d: 1 },
        { n: -1, d: 1 },
        { n: 3, d: 2 },
        { n: -2, d: 3 },
        { n: 3, d: 5 },
        { n: -3, d: 4 },
        { n: 1, d: 2 }
      ]);
      var p = fP.n / fP.d;
      var h = M.randInt(-3, 3);
      var x2 = fP.d;
      var y2 = h + fP.n;
      if (Math.abs(y2) > 5) {
        x2 = -fP.d;
        y2 = h - fP.n;
      }

      return {
        chapter: 'ch5',
        objectiveCode: '5.4',
        objectiveTitle: 'Retrouver l’expression fonctionnelle d’une droite',
        title: 'Expression fonctionnelle depuis le graphique',
        promptHtml:
          '<p>Détermine l’expression fonctionnelle <span class="math">f(x) = px + h</span> de la droite représentée ci-dessous.</p>',
        graph: {
          xMin: -6,
          xMax: 6,
          yMin: -6,
          yMax: 6,
          xStep: 1,
          yStep: 1,
          subGrid: 2,
          xLabel: 'x',
          yLabel: 'y',
          curves: [{ type: 'linear', p: p, h: h, color: C.red }],
          points: [
            { x: 0, y: h, color: C.red, radius: 4 },
            { x: x2, y: y2, color: C.red, radius: 4 }
          ]
        },
        solutionOverlay: { slopeTriangle: { x1: 0, y1: h, x2: x2, y2: y2 } },
        inputType: 'fields',
        keypad: true,
        fields: [
          {
            id: 'eq',
            label: 'Expression fonctionnelle',
            placeholder: 'Ex : y = 2x - 3 ou 2x - 3',
            check: function (v) {
              return M.checkFunctionEquivalent(v, function (x) {
                return p * x + h;
              });
            },
            expectedText: M.formatLinearHtml(p, h, '<span class="math-var">f</span>(<span class="math-var">x</span>)')
          }
        ],
        hintHtml: 'Lis d’abord l’ordonnée à l’origine <span class="math">h</span> sur l’axe <span class="math">O<sub>y</sub></span>, puis compte les carrés pour trouver la pente <span class="math">p = Δy / Δx</span>.',
        solutionStepsHtml: [
          'La droite coupe l’axe <span class="math">O<sub>y</sub></span> en ' + M.pointHtml(0, h) + ', donc <span class="math">h = ' + M.valHtml(h) + '</span>.',
          'Entre ' + M.pointHtml(0, h) + ' et ' + M.pointHtml(x2, y2) + ', on a <span class="math">p = Δy / Δx = ' + M.fracHtml(fP.n, fP.d) + '</span>.',
          'Expression fonctionnelle : ' + M.formatLinearHtml(p, h, '<span class="math-var">f</span>(<span class="math-var">x</span>)') + '.'
        ]
      };
    }

    if (mode === 'pointSlope') {
      var p = level === 'approfondi' ? M.pick([-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, -2 / 3]) : M.randNonZero(-4, 4);
      var xA = M.randInt(-5, 6);
      var yA = M.randInt(-6, 8);
      var h = yA - p * xA;

      return {
        chapter: 'ch5',
        objectiveCode: '5.4',
        objectiveTitle: 'Retrouver l’expression fonctionnelle d’une droite',
        title: 'Équation à partir de la pente et d’un point',
        promptHtml:
          '<p>Détermine l’expression fonctionnelle de la droite de pente <span class="math">p = ' +
          M.valHtml(p) +
          '</span> passant par le point ' +
          M.pointHtml(xA, yA, 'A') +
          '.</p>',
        inputType: 'fields',
        keypad: true,
        fields: [
          {
            id: 'eq',
            label: 'Équation de la droite',
            placeholder: 'Ex : y = -3x + 19',
            check: function (v) {
              return M.checkFunctionEquivalent(v, function (x) {
                return p * x + h;
              });
            },
            expectedText: M.formatLinearHtml(p, h)
          }
        ],
        hintHtml: 'Remplace <span class="math">p</span>, <span class="math">x</span> et <span class="math">y</span> dans <span class="math">y = px + h</span> pour résoudre l’équation en <span class="math">h</span>.',
        solutionStepsHtml: [
          'L’équation est de la forme <span class="math">y = ' + M.valHtml(p) + 'x + h</span>.',
          'Comme ' + M.pointHtml(xA, yA, 'A') + ' appartient à la droite : <span class="math">' + M.valHtml(yA) + ' = ' + M.valHtml(p) + ' · (' + M.valHtml(xA) + ') + h</span>.',
          'On obtient <span class="math">h = ' + M.valHtml(yA) + ' − (' + M.valHtml(p * xA) + ') = ' + M.valHtml(h) + '</span>.',
          'Donc ' + M.formatLinearHtml(p, h) + '.'
        ]
      };
    }

    // Mode 2 points (type Ex. 5.5)
    var dx = level === 'approfondi' ? M.pick([2, 3, 4, 5, 6]) : M.pick([1, 2, 3, 4]);
    var dy = M.randNonZero(-6, 6);
    var fP = M.simplifyFrac(dy, dx);
    var p = fP.n / fP.d;
    var x1 = M.randInt(-5, 2);
    var y1 = M.randInt(-6, 6);
    var x2 = x1 + dx;
    var y2 = y1 + dy;
    var h = y1 - p * x1;

    return {
      chapter: 'ch5',
      objectiveCode: '5.4',
      objectiveTitle: 'Retrouver l’expression fonctionnelle d’une droite',
      title: 'Équation passant par deux points',
      promptHtml:
        '<p>Détermine l’expression fonctionnelle de la droite passant par ' +
        M.pointHtml(x1, y1, 'A') +
        ' et ' +
        M.pointHtml(x2, y2, 'B') +
        '.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'eq',
          label: 'Équation de la droite',
          placeholder: 'Ex : y = 3/4x - 6',
          check: function (v) {
            return M.checkFunctionEquivalent(v, function (x) {
              return p * x + h;
            });
          },
          expectedText: M.formatLinearHtml(p, h)
        }
      ],
      hintHtml: 'Calcule d’abord la pente <span class="math">p = (y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>)</span>, puis trouve <span class="math">h</span> avec l’un des deux points.',
      solutionStepsHtml: [
        'Calcul de la pente : <span class="math">p = (' + M.valHtml(y2) + ' − (' + M.valHtml(y1) + ')) / (' + M.valHtml(x2) + ' − (' + M.valHtml(x1) + ')) = ' + M.fracHtml(fP.n, fP.d) + '</span>.',
        'Substitution du point ' + M.pointHtml(x1, y1, 'A') + ' dans <span class="math">y = px + h</span> : <span class="math">' + M.valHtml(y1) + ' = ' + M.fracHtml(fP.n, fP.d) + ' · (' + M.valHtml(x1) + ') + h</span>.',
        'On trouve <span class="math">h = ' + M.valHtml(h) + '</span>.',
        'L’équation est donc ' + M.formatLinearHtml(p, h) + '.'
      ]
    };
  }

  // 5.5 — Droites horizontales et verticales
  function genHorizontalVertical() {
    var isVertical = Math.random() < 0.5;
    var val = M.randNonZero(-4, 4);
    var eqStr = isVertical
      ? '<span class="math">x = ' + M.valHtml(val) + '</span>'
      : '<span class="math">y = ' + M.valHtml(val) + '</span>';

    return {
      chapter: 'ch5',
      objectiveCode: '5.5',
      objectiveTitle: 'Représenter une droite horizontale ou verticale',
      title: isVertical ? 'Tracer une droite verticale' : 'Tracer une droite horizontale',
      promptHtml:
        '<p>Représente graphiquement la droite particulière d’équation :</p>' +
        '<div class="math-display">' +
        eqStr +
        '</div>' +
        '<p>Clique sur <strong>deux points</strong> appartenant à cette droite.</p>',
      inputType: 'graph-line',
      graph: {
        xMin: -6,
        xMax: 6,
        yMin: -6,
        yMax: 6,
        xStep: 1,
        yStep: 1,
        subGrid: 2,
        xLabel: 'x',
        yLabel: 'y',
        interactive: { mode: 'line-2pts', snap: 1 }
      },
      graphCheck: function (pts) {
        if (pts.length !== 2) return false;
        if (isVertical) {
          return Math.abs(pts[0].x - val) < 1e-6 && Math.abs(pts[1].x - val) < 1e-6 && Math.abs(pts[0].y - pts[1].y) > 1e-6;
        }
        return Math.abs(pts[0].y - val) < 1e-6 && Math.abs(pts[1].y - val) < 1e-6 && Math.abs(pts[0].x - pts[1].x) > 1e-6;
      },
      solutionOverlay: {
        curves: [
          isVertical
            ? { type: 'vertical', x: val, color: C.blue, dashed: true }
            : { type: 'linear', p: 0, h: val, color: C.red, dashed: true }
        ],
        lock: true
      },
      hintHtml: isVertical
        ? 'Une équation <span class="math">x = n</span> signifie que tous les points ont la même abscisse <span class="math">x = ' + M.valHtml(val) + '</span> (droite verticale, pente infinie).'
        : 'Une équation <span class="math">y = h</span> signifie que tous les points ont la même ordonnée <span class="math">y = ' + M.valHtml(val) + '</span> (droite horizontale, pente 0).',
      solutionStepsHtml: isVertical
        ? [
            'Tous les points de cette droite ont pour abscisse <span class="math">x = ' + M.valHtml(val) + '</span>, par exemple ' + M.pointHtml(val, 0) + ' et ' + M.pointHtml(val, 3) + '.',
            'C’est une droite <strong>verticale</strong> de pente infinie.'
          ]
        : [
            'Tous les points de cette droite ont pour ordonnée <span class="math">y = ' + M.valHtml(val) + '</span>, par exemple ' + M.pointHtml(0, val) + ' et ' + M.pointHtml(3, val) + '.',
            'C’est une droite <strong>horizontale</strong> de pente <span class="math">p = 0</span>.'
          ]
    };
  }

  // 5.6 — Droites parallèles
  function genParallel(level) {
    var p = level === 'approfondi' ? M.pick([-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, 2 / 3]) : M.pick([-3, -2, -1, 1, 2, 3, 0.5]);
    var hGiven = M.randInt(-5, 5);
    var xP = M.randInt(-4, 6);
    var yP = M.randInt(-6, 6);
    var hNew = yP - p * xP;

    var implicit = level === 'approfondi' && Math.abs(p * 2 - Math.round(p * 2)) < 1e-9;
    var givenHtml = M.formatLinearHtml(p, hGiven);
    if (implicit) {
      var bC = 2;
      var aC = Math.round(-p * bC);
      var cC = Math.round(hGiven * bC);
      givenHtml =
        '<span class="math">' +
        M.signedTermHtml(aC, '<span class="math-var">x</span>', true) +
        M.signedTermHtml(bC, '<span class="math-var">y</span>', false) +
        ' = ' +
        M.valHtml(cC) +
        '</span>';
    }

    return {
      chapter: 'ch5',
      objectiveCode: '5.6',
      objectiveTitle: 'Déterminer l’équation d’une droite parallèle',
      title: 'Parallèle passant par un point donné',
      promptHtml:
        '<p>Détermine l’équation de la droite <strong>parallèle</strong> à ' +
        givenHtml +
        ' passant par le point ' +
        M.pointHtml(xP, yP, 'P') +
        '.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'eq',
          label: 'Équation de la parallèle',
          placeholder: 'Ex : y = 2x - 5',
          check: function (v) {
            return M.checkFunctionEquivalent(v, function (x) {
              return p * x + hNew;
            });
          },
          expectedText: M.formatLinearHtml(p, hNew)
        }
      ],
      hintHtml: 'Deux droites sont parallèles si et seulement si elles ont exactement la <strong>même pente</strong> <span class="math">p</span>.',
      solutionStepsHtml: [
        'La droite donnée a pour pente <span class="math">p = ' + M.valHtml(p) + '</span>' + (implicit ? ' (en isolant <span class="math">y</span> : ' + M.formatLinearHtml(p, hGiven) + ').' : '.'),
        'La parallèle a donc la même pente : <span class="math">y = ' + M.valHtml(p) + 'x + h</span>.',
        'Elle passe par ' + M.pointHtml(xP, yP, 'P') + ' : <span class="math">' + M.valHtml(yP) + ' = ' + M.valHtml(p) + ' · (' + M.valHtml(xP) + ') + h ⇒ h = ' + M.valHtml(hNew) + '</span>.',
        'Équation cherchée : ' + M.formatLinearHtml(p, hNew) + '.'
      ]
    };
  }

  // 5.7 — Droites perpendiculaires
  function genPerpendicular(level) {
    var pairs = [
      { p1: 2, p2: -0.5 },
      { p1: -2, p2: 0.5 },
      { p1: 3, p2: -1 / 3 },
      { p1: -3, p2: 1 / 3 },
      { p1: -1.5, p2: 2 / 3 },
      { p1: 1.5, p2: -2 / 3 },
      { p1: 0.5, p2: -2 },
      { p1: -0.5, p2: 2 }
    ];
    var pair = M.pick(pairs);
    var p1 = pair.p1;
    var p2 = pair.p2;
    var hGiven = M.randInt(-4, 4);
    var xP = M.pick([-6, -3, -2, 0, 2, 3, 4, 6]);
    var yP = M.randInt(-5, 5);
    var hNew = yP - p2 * xP;

    var implicit = level === 'approfondi' && Math.abs(p1 * 2 - Math.round(p1 * 2)) < 1e-9;
    var givenHtml = M.formatLinearHtml(p1, hGiven);
    if (implicit) {
      var bC = 2;
      var aC = Math.round(-p1 * bC);
      var cC = Math.round(hGiven * bC);
      givenHtml =
        '<span class="math">' +
        M.signedTermHtml(aC, '<span class="math-var">x</span>', true) +
        M.signedTermHtml(bC, '<span class="math-var">y</span>', false) +
        ' = ' +
        M.valHtml(cC) +
        '</span>';
    }

    return {
      chapter: 'ch5',
      objectiveCode: '5.7',
      objectiveTitle: 'Déterminer l’équation d’une droite perpendiculaire',
      title: 'Perpendiculaire passant par un point donné',
      promptHtml:
        '<p>Détermine l’équation de la droite <strong>perpendiculaire</strong> à ' +
        givenHtml +
        ' passant par le point ' +
        M.pointHtml(xP, yP, 'P') +
        '.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'eq',
          label: 'Équation de la perpendiculaire',
          placeholder: 'Ex : y = 2/3x - 7',
          check: function (v) {
            return M.checkFunctionEquivalent(v, function (x) {
              return p2 * x + hNew;
            });
          },
          expectedText: M.formatLinearHtml(p2, hNew)
        }
      ],
      hintHtml: 'Pour une droite perpendiculaire, on utilise « l’opposé de l’inverse » : <span class="math">p<sub>2</sub> = −1 / p<sub>1</sub></span> (soit <span class="math">p<sub>1</sub> · p<sub>2</sub> = −1</span>).',
      solutionStepsHtml: [
        'La pente de la droite donnée vaut <span class="math">p<sub>1</sub> = ' + M.valHtml(p1) + '</span>.',
        'La pente de la perpendiculaire est l’opposé de l’inverse : <span class="math">p<sub>2</sub> = −1 / (' + M.valHtml(p1) + ') = ' + M.valHtml(p2) + '</span>.',
        'En remplaçant ' + M.pointHtml(xP, yP, 'P') + ' dans <span class="math">y = p<sub>2</sub>x + h</span> : <span class="math">' + M.valHtml(yP) + ' = ' + M.valHtml(p2) + ' · (' + M.valHtml(xP) + ') + h ⇒ h = ' + M.valHtml(hNew) + '</span>.',
        'Équation cherchée : ' + M.formatLinearHtml(p2, hNew) + '.'
      ]
    };
  }

  // 5.8 — Intersection de deux droites
  function genIntersectionLines(level) {
    // 15% de chance de cas particulier (parallèles ou confondues) comme Ex. 5.12 g, h
    if (Math.random() < 0.16) {
      var p = M.randNonZero(-3, 3);
      var h1 = M.randInt(-4, 4);
      var same = Math.random() < 0.5;
      var h2 = same ? h1 : h1 + M.randNonZero(-4, 4);
      var correctId = same ? 'inf' : 'none';

      return {
        chapter: 'ch5',
        objectiveCode: '5.8',
        objectiveTitle: 'Calculer le point d’intersection de deux droites',
        title: 'Cas particulier d’intersection',
        promptHtml:
          '<p>Que peut-on dire de l’intersection des deux fonctions suivantes ?</p>' +
          '<div class="math-display">' +
          M.formatLinearHtml(p, h1, '<span class="math-var">f</span>(<span class="math-var">x</span>)') +
          ' &nbsp; et &nbsp; ' +
          M.formatLinearHtml(p, h2, '<span class="math-var">g</span>(<span class="math-var">x</span>)') +
          '</div>',
        inputType: 'choices',
        choices: [
          { id: 'one', labelHtml: 'Un seul point d’intersection', isCorrect: false },
          { id: 'none', labelHtml: 'Pas d’intersection (droites parallèles distinctes)', isCorrect: correctId === 'none' },
          { id: 'inf', labelHtml: 'Infinité d’intersections (droites confondues)', isCorrect: correctId === 'inf' }
        ],
        hintHtml: 'Compare les pentes <span class="math">p</span> et les ordonnées à l’origine <span class="math">h</span> des deux droites.',
        solutionStepsHtml: same
          ? ['Les deux droites ont exactement la même équation : elles sont confondues, donc il y a une <strong>infinité d’intersections</strong>.']
          : [
              'Les deux droites ont la même pente <span class="math">p = ' + M.valHtml(p) + '</span> mais des ordonnées à l’origine différentes (<span class="math">' + M.valHtml(h1) + ' ≠ ' + M.valHtml(h2) + '</span>).',
              'Elles sont strictement parallèles : il n’y a <strong>pas d’intersection</strong>.'
            ]
      };
    }

    // Intersection unique avec coordonnées propres
    var xi = M.randInt(-4, 4);
    var yi = M.randInt(-4, 4);
    var p1 = M.pick([-2, -1, 1, 2, 3, 0.5]);
    var p2 = p1;
    while (Math.abs(p2 - p1) < 0.1) {
      p2 = M.pick([-3, -2, -1, -0.5, 0.5, 1, 2]);
    }
    var h1 = yi - p1 * xi;
    var h2 = yi - p2 * xi;

    return {
      chapter: 'ch5',
      objectiveCode: '5.8',
      objectiveTitle: 'Calculer le point d’intersection de deux droites',
      title: 'Intersection de f et g',
      promptHtml:
        '<p>Détermine les coordonnées du point d’intersection <span class="math">I(x ; y)</span> des deux droites :</p>' +
        '<div class="math-display">' +
        M.formatLinearHtml(p1, h1, '<span class="math-var">f</span>(<span class="math-var">x</span>)') +
        ' &nbsp; et &nbsp; ' +
        M.formatLinearHtml(p2, h2, '<span class="math-var">g</span>(<span class="math-var">x</span>)') +
        '</div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'pt',
          label: 'Point d’intersection I(x ; y)',
          placeholder: 'Ex : (2 ; -1)',
          check: function (v) {
            return M.arePointsClose(M.parsePoint(v), { x: xi, y: yi }, 0.02);
          },
          expectedText: M.pointHtml(xi, yi, 'I')
        }
      ],
      postGraph: {
        xMin: Math.min(-5, xi - 3),
        xMax: Math.max(5, xi + 3),
        yMin: Math.min(-5, yi - 3),
        yMax: Math.max(5, yi + 3),
        xStep: 1,
        yStep: 1,
        subGrid: 1,
        xLabel: 'x',
        yLabel: 'y',
        curves: [
          { type: 'linear', p: p1, h: h1, color: C.blue },
          { type: 'linear', p: p2, h: h2, color: C.red }
        ],
        points: [{ x: xi, y: yi, color: C.green, label: 'I(' + M.formatNumberFR(xi) + ' ; ' + M.formatNumberFR(yi) + ')' }]
      },
      hintHtml: 'Résous le système en posant <span class="math">f(x) = g(x)</span> pour trouver <span class="math">x</span>, puis remplace <span class="math">x</span> dans l’une des deux équations pour obtenir <span class="math">y</span>.',
      solutionStepsHtml: [
        'On pose <span class="math">f(x) = g(x)</span> : ' + M.formatLinearHtml(p1, h1, '') + ' = ' + M.formatLinearHtml(p2, h2, '') + '.',
        'On regroupe les <span class="math">x</span> : <span class="math">' + M.valHtml(p1 - p2) + 'x = ' + M.valHtml(h2 - h1) + ' ⇒ x = ' + M.valHtml(xi) + '</span>.',
        'On calcule <span class="math">y = f(' + M.valHtml(xi) + ') = ' + M.valHtml(p1) + ' · (' + M.valHtml(xi) + ') + (' + M.valHtml(h1) + ') = ' + M.valHtml(yi) + '</span>.',
        'Le point d’intersection est donc ' + M.pointHtml(xi, yi, 'I') + '.'
      ]
    };
  }

  // 5.9 — Intersections avec les axes Ox et Oy
  function genAxisIntersections(level) {
    var p = level === 'approfondi' ? M.pick([-1.5, -2 / 3, 2 / 3, 1.5, -2, 3, -4]) : M.pick([-2, -1, 1, 2, 0.5, -0.5]);
    var h = M.randNonZero(-6, 6);
    var x0 = -h / p;

    return {
      chapter: 'ch5',
      objectiveCode: '5.9',
      objectiveTitle: 'Calculer les intersections d’une droite avec les axes',
      title: 'Intersections avec Ox et Oy',
      promptHtml:
        '<p>Détermine les coordonnées des points d’intersection de la droite suivante avec l’axe <span class="math">O<sub>x</sub></span> et avec l’axe <span class="math">O<sub>y</sub></span> :</p>' +
        '<div class="math-display">' +
        M.formatLinearHtml(p, h) +
        '</div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'ox',
          label: 'Intersection avec Ox (y = 0)',
          placeholder: 'Ex : (8/3 ; 0)',
          check: function (v) {
            return M.arePointsClose(M.parsePoint(v), { x: x0, y: 0 }, 0.02);
          },
          expectedText: M.pointHtml(x0, 0)
        },
        {
          id: 'oy',
          label: 'Intersection avec Oy (x = 0)',
          placeholder: 'Ex : (0 ; -4)',
          check: function (v) {
            return M.arePointsClose(M.parsePoint(v), { x: 0, y: h }, 0.02);
          },
          expectedText: M.pointHtml(0, h)
        }
      ],
      hintHtml: 'Pour l’axe <span class="math">O<sub>x</sub></span>, pose <span class="math">y = 0</span> et résous pour <span class="math">x</span>. Pour l’axe <span class="math">O<sub>y</sub></span>, pose <span class="math">x = 0</span>.',
      solutionStepsHtml: [
        '<strong>Axe O<sub>x</sub></strong> : on pose <span class="math">y = 0</span> ⇒ <span class="math">' + M.formatLinearHtml(p, h, '0') + ' ⇒ x = ' + M.valHtml(x0) + '</span>. Point : ' + M.pointHtml(x0, 0) + '.',
        '<strong>Axe O<sub>y</sub></strong> : on pose <span class="math">x = 0</span> ⇒ <span class="math">y = ' + M.valHtml(h) + '</span>. Point : ' + M.pointHtml(0, h) + '.'
      ]
    };
  }

  // 5.10 — Problèmes appliqués du premier degré (tarifs, réservoir, barème)
  function genAppliedLinear() {
    var scenario = M.pick(['tarifs', 'reservoir', 'reparateur']);

    if (scenario === 'tarifs') {
      var p1 = M.pick([8, 10, 12, 15]);
      var p2 = p1 - M.pick([3, 4, 5]);
      var nCross = M.pick([6, 8, 10, 12, 15, 20]);
      var abo = (p1 - p2) * nCross;
      var priceCross = p1 * nCross;

      return {
        chapter: 'ch5',
        objectiveCode: '5.10',
        objectiveTitle: 'Résoudre un problème impliquant des fonctions du premier degré',
        title: 'Comparaison de deux tarifs',
        promptHtml:
          '<p>Un cinéma propose deux formules à ses clients :</p>' +
          '<ul>' +
          '<li><strong>Option A</strong> : ' + p1 + ' francs par entrée (sans abonnement).</li>' +
          '<li><strong>Option B</strong> : une carte annuelle à ' + abo + ' francs, puis ' + p2 + ' francs par entrée.</li>' +
          '</ul>' +
          '<p>Soit <span class="math">x</span> le nombre d’entrées dans l’année. Exprime les deux tarifs puis détermine pour combien d’entrées les deux options coûtent exactement le même prix.</p>',
        inputType: 'fields',
        keypad: true,
        fields: [
          {
            id: 'fa',
            label: 'Prix Option A : A(x)',
            placeholder: 'Ex : 10x',
            check: function (v) {
              return M.checkFunctionEquivalent(v, function (x) {
                return p1 * x;
              });
            },
            expectedText: M.formatLinearHtml(p1, 0, '<span class="math-var">A</span>(<span class="math-var">x</span>)')
          },
          {
            id: 'fb',
            label: 'Prix Option B : B(x)',
            placeholder: 'Ex : 5x + 60',
            check: function (v) {
              return M.checkFunctionEquivalent(v, function (x) {
                return p2 * x + abo;
              });
            },
            expectedText: M.formatLinearHtml(p2, abo, '<span class="math-var">B</span>(<span class="math-var">x</span>)')
          },
          {
            id: 'nx',
            label: 'Nombre d’entrées pour le même prix',
            placeholder: 'Ex : 12',
            check: function (v) {
              return M.areNumbersClose(M.parseNumber(v), nCross, 0.01);
            },
            expectedText: nCross + ' entrées (' + priceCross + ' francs)'
          }
        ],
        hintHtml: 'Écris <span class="math">A(x)</span> (fonction linéaire) et <span class="math">B(x)</span> (fonction affine), puis résous <span class="math">A(x) = B(x)</span>.',
        solutionStepsHtml: [
          'Option A : ' + M.formatLinearHtml(p1, 0, 'A(x)') + ' et Option B : ' + M.formatLinearHtml(p2, abo, 'B(x)') + '.',
          'Égalité des tarifs : <span class="math">' + p1 + 'x = ' + p2 + 'x + ' + abo + ' ⇒ ' + (p1 - p2) + 'x = ' + abo + ' ⇒ x = ' + nCross + '</span>.',
          'Pour <strong>' + nCross + ' entrées</strong>, les deux options coûtent ' + priceCross + ' francs. Au-delà, l’option B devient plus avantageuse.'
        ]
      };
    }

    if (scenario === 'reservoir') {
      var consoPer100 = M.pick([5, 6, 8, 10]); // L / 100 km
      var p = -consoPer100 / 100;
      var cap = M.pick([48, 50, 60, 72]);
      var d1 = 100;
      var d2 = 300;
      var l1 = cap + p * d1;
      var l2 = cap + p * d2;
      var dMax = -cap / p;

      return {
        chapter: 'ch5',
        objectiveCode: '5.10',
        objectiveTitle: 'Résoudre un problème impliquant des fonctions du premier degré',
        title: 'Consommation d’un réservoir (type Ex. 5.26)',
        promptHtml:
          '<p>Une voiture part avec le réservoir plein et roule à vitesse constante. Après <strong>' +
          d1 +
          ' km</strong>, il reste <strong>' +
          M.formatNumberFR(l1) +
          ' litres</strong> d’essence ; après <strong>' +
          d2 +
          ' km</strong>, il reste <strong>' +
          M.formatNumberFR(l2) +
          ' litres</strong>.</p>' +
          '<p>Détermine la capacité initiale du réservoir et la distance maximale qu’on peut parcourir avec un plein.</p>',
        inputType: 'fields',
        fields: [
          {
            id: 'cap',
            label: 'Capacité du réservoir (en litres)',
            placeholder: 'Ex : 60',
            check: function (v) {
              return M.areNumbersClose(M.parseNumber(v), cap, 0.05);
            },
            expectedText: M.formatNumberFR(cap) + ' litres'
          },
          {
            id: 'dmax',
            label: 'Distance maximale (en km)',
            placeholder: 'Ex : 600',
            check: function (v) {
              return M.areNumbersClose(M.parseNumber(v), dMax, 0.5);
            },
            expectedText: M.formatNumberFR(dMax) + ' km'
          }
        ],
        hintHtml: 'Considère les points <span class="math">(' + d1 + ' ; ' + M.formatNumberFR(l1) + ')</span> et <span class="math">(' + d2 + ' ; ' + M.formatNumberFR(l2) + ')</span>. La capacité est l’ordonnée à l’origine <span class="math">h</span>, et la distance max correspond à <span class="math">f(x) = 0</span>.',
        solutionStepsHtml: [
          'Pente : <span class="math">p = (' + M.formatNumberFR(l2) + ' − ' + M.formatNumberFR(l1) + ') / (' + d2 + ' − ' + d1 + ') = ' + M.formatNumberFR(p, 2) + '</span> L/km (soit ' + consoPer100 + ' L aux 100 km).',
          'Capacité (ordonnée à l’origine) : <span class="math">' + M.formatNumberFR(l1) + ' = ' + M.formatNumberFR(p, 2) + ' · ' + d1 + ' + h ⇒ h = ' + cap + ' litres</span>.',
          'Distance maximale (<span class="math">y = 0</span>) : <span class="math">' + M.formatNumberFR(p, 2) + 'x + ' + cap + ' = 0 ⇒ x = ' + M.formatNumberFR(dMax) + ' km</span>.'
        ]
      };
    }

    // Réparateur (type Ex. 5.25)
    var fixe = M.pick([25, 30, 40, 50]);
    var tarif = M.pick([60, 70, 80, 90]);
    var heures = M.pick([2.5, 3, 3.5, 4.5]);
    var total = fixe + tarif * heures;

    return {
      chapter: 'ch5',
      objectiveCode: '5.10',
      objectiveTitle: 'Résoudre un problème impliquant des fonctions du premier degré',
      title: 'Tarif horaire d’un technicien',
      promptHtml:
        '<p>Un technicien facture un montant forfaitaire de déplacement de <strong>' +
        fixe +
        ' francs</strong> plus un tarif horaire constant. Pour une intervention de <strong>' +
        M.formatNumberFR(heures) +
        ' heures</strong>, la facture s’élève à <strong>' +
        M.formatNumberFR(total) +
        ' francs</strong>.</p>' +
        '<p>Quel est son tarif horaire ?</p>',
      inputType: 'fields',
      fields: [
        {
          id: 'tarif',
          label: 'Tarif horaire (en francs/heure)',
          placeholder: 'Ex : 80',
          check: function (v) {
            return M.areNumbersClose(M.parseNumber(v), tarif, 0.05);
          },
          expectedText: tarif + ' francs/heure'
        }
      ],
      hintHtml: 'Modélise le prix par <span class="math">y = p · x + ' + fixe + '</span>, où <span class="math">p</span> est le tarif horaire et <span class="math">x</span> la durée.',
      solutionStepsHtml: [
        'On a <span class="math">' + M.formatNumberFR(total) + ' = p · ' + M.formatNumberFR(heures) + ' + ' + fixe + '</span>.',
        'Donc <span class="math">' + M.formatNumberFR(total - fixe) + ' = ' + M.formatNumberFR(heures) + 'p ⇒ p = ' + tarif + ' francs/heure</span>.'
      ]
    };
  }

  // 5.11 — Économie : point mort / seuil de rentabilité
  function genBreakEven() {
    var cv = M.pick([2, 3, 4, 5, 6]);
    var pv = cv + M.pick([3, 4, 5, 6, 8]);
    var xPm = M.pick([15, 20, 25, 30, 40, 50]);
    var cf = (pv - cv) * xPm;
    var yPm = pv * xPm;

    var xMax = Math.ceil(xPm * 1.6 / 10) * 10;
    var yMax = Math.ceil(pv * xMax * 1.05 / 50) * 50;

    return {
      chapter: 'ch5',
      objectiveCode: '5.11',
      objectiveTitle: 'Résoudre un problème d’économie (point mort)',
      title: 'Calcul du seuil de rentabilité',
      promptHtml:
        '<p>Un artisan fabrique des objets artisanaux. Ses frais fixes journaliers s’élèvent à <strong>' +
        M.formatNumberFR(cf) +
        ' francs</strong> et le coût variable de fabrication est de <strong>' +
        cv +
        ' francs</strong> par objet. Il vend chaque objet <strong>' +
        pv +
        ' francs</strong>.</p>' +
        '<p>Détermine les expressions des coûts <span class="math">C(x)</span> et du revenu <span class="math">R(x)</span>, puis calcule le <strong>seuil de rentabilité (point mort)</strong>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'cx',
          label: 'Coûts C(x)',
          placeholder: 'Ex : 4x + 120',
          check: function (v) {
            return M.checkFunctionEquivalent(v, function (x) {
              return cv * x + cf;
            });
          },
          expectedText: M.formatLinearHtml(cv, cf, 'C(x)')
        },
        {
          id: 'rx',
          label: 'Revenu R(x)',
          placeholder: 'Ex : 10x',
          check: function (v) {
            return M.checkFunctionEquivalent(v, function (x) {
              return pv * x;
            });
          },
          expectedText: M.formatLinearHtml(pv, 0, 'R(x)')
        },
        {
          id: 'xpm',
          label: 'Seuil de rentabilité (nombre d’objets)',
          placeholder: 'Ex : 20',
          check: function (v) {
            return M.areNumbersClose(M.parseNumber(v), xPm, 0.01);
          },
          expectedText: xPm + ' objets (point mort (' + xPm + ' ; ' + M.formatNumberFR(yPm) + '))'
        }
      ],
      postGraph: {
        xMin: 0,
        xMax: xMax,
        yMin: 0,
        yMax: yMax,
        xStep: Math.max(5, Math.round(xMax / 8)),
        yStep: Math.max(20, Math.round(yMax / 6)),
        subGrid: 1,
        xLabel: 'x (objets)',
        yLabel: 'CHF',
        zones: [
          {
            fnTop: function (x) { return cv * x + cf; },
            fnBottom: function (x) { return pv * x; },
            xStart: 0,
            xEnd: xPm,
            fill: 'rgba(220, 38, 38, 0.12)',
            label: 'Perte',
            labelPos: { x: xPm * 0.35, y: cf * 0.72 },
            labelColor: '#b91c1c'
          },
          {
            fnTop: function (x) { return pv * x; },
            fnBottom: function (x) { return cv * x + cf; },
            xStart: xPm,
            xEnd: xMax,
            fill: 'rgba(21, 128, 61, 0.14)',
            label: 'Bénéfice',
            labelPos: { x: xPm + (xMax - xPm) * 0.6, y: (pv + cv) * (xPm + (xMax - xPm) * 0.6) * 0.5 + cf * 0.45 },
            labelColor: '#15803d'
          }
        ],
        curves: [
          { type: 'linear', p: cv, h: cf, color: C.green },
          { type: 'linear', p: pv, h: 0, color: C.plum }
        ],
        points: [{ x: xPm, y: yPm, color: C.red, label: 'Point mort (' + xPm + ' ; ' + M.formatNumberFR(yPm) + ')' }]
      },
      hintHtml: 'Le point mort correspond à l’intersection de la droite des coûts <span class="math">C(x)</span> et du revenu <span class="math">R(x)</span> : pose <span class="math">C(x) = R(x)</span>.',
      solutionStepsHtml: [
        'Coûts : ' + M.formatLinearHtml(cv, cf, 'C(x)') + ' et Revenu : ' + M.formatLinearHtml(pv, 0, 'R(x)') + '.',
        'Seuil de rentabilité (<span class="math">C(x) = R(x)</span>) : <span class="math">' + cv + 'x + ' + cf + ' = ' + pv + 'x ⇒ ' + cf + ' = ' + (pv - cv) + 'x ⇒ x = ' + xPm + '</span>.',
        'L’artisan atteint le point mort à <strong>' + xPm + ' objets</strong> (pour un chiffre d’affaires de ' + M.formatNumberFR(yPm) + ' francs). Au-delà, il réalise un bénéfice.'
      ]
    };
  }

  global.GeneratorsCh5 = {
    topics: TOPICS_CH5
  };
})(window);
