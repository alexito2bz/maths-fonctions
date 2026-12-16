/* ==========================================================================
   Générateurs d'exercices — Chapitre 6 : Fonctions du deuxième degré (6.1 à 6.7)
   ========================================================================== */

(function (global) {
  'use strict';

  var M = global.MathUtils;
  var C = global.GraphCanvas.COLORS;

  var TOPICS_CH6 = [
    {
      code: '6.1',
      title: 'Tracer une parabole & appartenance d’un point',
      short: 'Graphe d’une parabole',
      generate: genParabolaGraphOrPoint
    },
    {
      code: '6.2',
      title: 'Intersections d’une parabole avec les axes Ox et Oy',
      short: 'Intersections avec axes',
      generate: genQuadAxisIntersections
    },
    {
      code: '6.3',
      title: 'Sommet S(xS ; yS) et nature (min / max)',
      short: 'Sommet & extremum',
      generate: genVertexAndNature
    },
    {
      code: '6.4',
      title: 'Retrouver l’équation d’une parabole (3 formes)',
      short: 'Retrouver l’équation',
      generate: genFindParabolaEq
    },
    {
      code: '6.5',
      title: 'Intersection parabole–droite ou parabole–parabole',
      short: 'Intersections (2e degré)',
      generate: genQuadIntersection
    },
    {
      code: '6.6',
      title: 'Problèmes d’optimisation du deuxième degré',
      short: 'Optimisation',
      generate: genOptimization
    },
    {
      code: '6.7',
      title: 'Économie : demande, revenu & bénéfice maximal',
      short: 'Économie (2e degré)',
      generate: genQuadEconomy
    }
  ];

  // 6.1 — Tracer une parabole (sommet + 1 point) ou vérifier l'appartenance d'un point (Ex. 6.1, 6.2)
  function genParabolaGraphOrPoint(level) {
    if (Math.random() < 0.35) {
      // Type Exercice 6.2 : appartenance d'un point sans graphe
      var a = M.pick([-2, -1, 1, 2]);
      var b = M.randInt(-6, 6);
      var c = M.randInt(-6, 6);
      var xP = M.randInt(-3, 4);
      var yReal = a * xP * xP + b * xP + c;
      var isOn = Math.random() < 0.5;
      var yShown = isOn ? yReal : yReal + M.randNonZero(-3, 3);

      return {
        chapter: 'ch6',
        objectiveCode: '6.1',
        objectiveTitle: 'Étudier le graphe d’une fonction du deuxième degré',
        title: 'Appartenance d’un point à une parabole',
        promptHtml:
          '<p>Sans tracer le graphe, le point ' +
          M.pointHtml(xP, yShown, 'P') +
          ' appartient-il au graphe de la fonction :</p>' +
          '<div class="math-display ch6">' +
          M.formatQuadPolyHtml(a, b, c) +
          '</div>',
        inputType: 'choices',
        choices: [
          { id: 'yes', labelHtml: 'Oui, le point P est sur la parabole', isCorrect: isOn },
          { id: 'no', labelHtml: 'Non, le point P n’est pas sur la parabole', isCorrect: !isOn }
        ],
        hintHtml: 'Remplace <span class="math">x</span> par <span class="math">' + M.valHtml(xP) + '</span> dans <span class="math">f(x)</span> et compare le résultat avec <span class="math">y = ' + M.valHtml(yShown) + '</span>.',
        solutionStepsHtml: [
          'On calcule <span class="math">f(' + M.valHtml(xP) + ') = ' + M.valHtml(a) + ' · (' + M.valHtml(xP) + ')<sup>2</sup> + (' + M.valHtml(b) + ') · (' + M.valHtml(xP) + ') + (' + M.valHtml(c) + ') = ' + M.valHtml(yReal) + '</span>.',
          isOn
            ? 'Comme <span class="math">f(' + M.valHtml(xP) + ') = ' + M.valHtml(yShown) + '</span>, la réponse est <strong>Oui</strong>.'
            : 'Comme <span class="math">f(' + M.valHtml(xP) + ') = ' + M.valHtml(yReal) + ' ≠ ' + M.valHtml(yShown) + '</span>, la réponse est <strong>Non</strong>.'
        ]
      };
    }

    // Tracé interactif d'une parabole : placer le sommet S puis un 2e point A
    var a = M.pick([-2, -1, -0.5, 0.5, 1, 2]);
    var xs = M.randInt(-2, 2);
    var ys = a > 0 ? M.randInt(-4, 0) : M.randInt(0, 4);
    var b = -2 * a * xs;
    var c = a * xs * xs + ys;
    var showPoly = level === 'approfondi' || Math.random() < 0.55;
    var eqHtml = showPoly ? M.formatQuadPolyHtml(a, b, c) : M.formatQuadStandardHtml(a, xs, ys, 'f(x)');

    var dxSample = Math.abs(a) === 0.5 ? 2 : 1;
    var sampleX = xs + dxSample;
    var sampleY = a * dxSample * dxSample + ys;

    return {
      chapter: 'ch6',
      objectiveCode: '6.1',
      objectiveTitle: 'Représenter le graphe d’une fonction du deuxième degré',
      title: 'Tracer la parabole sur le repère',
      promptHtml:
        '<p>Représente graphiquement la parabole d’équation :</p>' +
        '<div class="math-display ch6">' +
        eqHtml +
        '</div>' +
        '<p>Clique d’abord sur le <strong>sommet S</strong>, puis sur un <strong>autre point A</strong> de la parabole.</p>',
      inputType: 'graph-parabola',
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
        interactive: { mode: 'parabola-vertex-pt', snap: 1 }
      },
      graphCheck: function (pts) {
        if (pts.length !== 2) return false;
        var s = pts[0];
        var p = pts[1];
        var vertexOk = Math.abs(s.x - xs) < 1e-6 && Math.abs(s.y - ys) < 1e-6;
        var ptOk = Math.abs(p.x - xs) > 1e-6 && Math.abs(p.y - (a * p.x * p.x + b * p.x + c)) < 1e-6;
        return vertexOk && ptOk;
      },
      solutionOverlay: {
        curves: [{ type: 'quad', a: a, b: b, c: c, color: C.red, dashed: true }],
        points: [
          { x: xs, y: ys, color: C.red, label: 'S(' + M.formatNumberFR(xs) + ' ; ' + M.formatNumberFR(ys) + ')' },
          { x: sampleX, y: sampleY, color: C.blue, label: '(' + M.formatNumberFR(sampleX) + ' ; ' + M.formatNumberFR(sampleY) + ')' }
        ],
        lock: true
      },
      hintHtml:
        'Commence par trouver le sommet <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span>' +
        (showPoly ? ' avec <span class="math">x<sub>S</sub> = −b / (2a)</span> et <span class="math">y<sub>S</sub> = f(x<sub>S</sub>)</span>' : ' directement dans la forme standard') +
        ', puis calcule un second point (par exemple l’intersection avec <span class="math">O<sub>y</sub></span> ou <span class="math">x = x<sub>S</sub> + ' +
        dxSample +
        '</span>).',
      solutionStepsHtml: [
        'Sommet : ' +
          (showPoly
            ? '<span class="math">x<sub>S</sub> = −(' + M.valHtml(b) + ') / (2 · ' + M.valHtml(a) + ') = ' + M.valHtml(xs) + '</span> et <span class="math">y<sub>S</sub> = f(' + M.valHtml(xs) + ') = ' + M.valHtml(ys) + '</span>'
            : 'lecture directe sur la forme standard') +
          ', donc ' +
          M.pointHtml(xs, ys, 'S') +
          '.',
        'Deuxième point : pour <span class="math">x = ' + M.valHtml(sampleX) + '</span>, on a <span class="math">f(' + M.valHtml(sampleX) + ') = ' + M.valHtml(sampleY) + '</span>, d’où ' + M.pointHtml(sampleX, sampleY) + '.',
        'Comme <span class="math">a = ' + M.valHtml(a) + (a > 0 ? ' &gt; 0</span>, la parabole est <strong>convexe</strong> (« elle sourit »).' : ' &lt; 0</span>, la parabole est <strong>concave</strong> (« elle n’est pas contente »).')
      ]
    };
  }

  // 6.2 — Intersections d'une parabole avec les axes Ox et Oy
  function genQuadAxisIntersections(level) {
    var form = M.pick(['poly', 'factored', 'standard', 'noRoots']);
    var a, b, c, x1, x2, eqHtml, oyVal, expectedOx, steps;

    if (form === 'noRoots') {
      a = M.pick([-2, -1, 1, 2]);
      var xs = M.randInt(-3, 3);
      var ys = a > 0 ? M.randInt(1, 5) : M.randInt(-5, -1);
      b = -2 * a * xs;
      c = a * xs * xs + ys;
      eqHtml = level === 'approfondi' ? M.formatQuadPolyHtml(a, b, c) : M.formatQuadStandardHtml(a, xs, ys);
      oyVal = c;
      expectedOx = [];
      steps = [
        '<strong>Axe O<sub>y</sub></strong> (<span class="math">x = 0</span>) : <span class="math">y = ' + M.valHtml(oyVal) + '</span> ⇒ ' + M.pointHtml(0, oyVal) + '.',
        '<strong>Axe O<sub>x</sub></strong> (<span class="math">y = 0</span>) : le sommet est en <span class="math">y<sub>S</sub> = ' + M.valHtml(ys) + '</span> et <span class="math">a ' + (a > 0 ? '&gt; 0' : '&lt; 0') + '</span> (ou <span class="math">Δ &lt; 0</span>), donc la parabole ne coupe jamais l’axe <span class="math">O<sub>x</sub></span> : <strong>aucune intersection</strong>.'
      ];
    } else if (form === 'factored') {
      a = M.pick([-2, -1, -0.5, 1, 2, 3]);
      x1 = M.randInt(-5, 1);
      x2 = x1 + M.randInt(1, 6);
      b = -a * (x1 + x2);
      c = a * x1 * x2;
      eqHtml = M.formatQuadFactoredHtml(a, x1, x2, 'f(x)');
      oyVal = c;
      expectedOx = [
        { x: x1, y: 0 },
        { x: x2, y: 0 }
      ];
      steps = [
        '<strong>Axe O<sub>x</sub></strong> : la forme est factorisée, on lit directement les zéros <span class="math">x<sub>1</sub> = ' + M.valHtml(x1) + '</span> et <span class="math">x<sub>2</sub> = ' + M.valHtml(x2) + '</span> ⇒ ' + M.pointHtml(x1, 0) + ' et ' + M.pointHtml(x2, 0) + '.',
        '<strong>Axe O<sub>y</sub></strong> (<span class="math">x = 0</span>) : <span class="math">f(0) = ' + M.valHtml(a) + ' · (' + M.valHtml(-x1) + ') · (' + M.valHtml(-x2) + ') = ' + M.valHtml(oyVal) + '</span> ⇒ ' + M.pointHtml(0, oyVal) + '.'
      ];
    } else if (form === 'standard') {
      a = M.pick([-2, -1, 1, 2]);
      var xsS = M.randInt(-3, 3);
      var k = M.pick([1, 2, 3]);
      var ysS = -a * k * k;
      x1 = xsS - k;
      x2 = xsS + k;
      b = -2 * a * xsS;
      c = a * xsS * xsS + ysS;
      eqHtml = M.formatQuadStandardHtml(a, xsS, ysS, 'f(x)');
      oyVal = c;
      expectedOx = [
        { x: x1, y: 0 },
        { x: x2, y: 0 }
      ];
      steps = [
        '<strong>Axe O<sub>x</sub></strong> : on résout <span class="math">' + M.formatQuadStandardHtml(a, xsS, ysS, '0') + '</span> ⇒ <span class="math">(x − (' + M.valHtml(xsS) + '))<sup>2</sup> = ' + k * k + '</span> ⇒ <span class="math">x<sub>1</sub> = ' + M.valHtml(x1) + '</span> et <span class="math">x<sub>2</sub> = ' + M.valHtml(x2) + '</span>.',
        '<strong>Axe O<sub>y</sub></strong> (<span class="math">x = 0</span>) : <span class="math">f(0) = ' + M.valHtml(oyVal) + '</span> ⇒ ' + M.pointHtml(0, oyVal) + '.'
      ];
    } else {
      a = M.pick([-2, -1, 1, 2]);
      x1 = M.randInt(-4, 1);
      x2 = x1 + M.randInt(1, 5);
      b = -a * (x1 + x2);
      c = a * x1 * x2;
      eqHtml = M.formatQuadPolyHtml(a, b, c);
      oyVal = c;
      expectedOx = [
        { x: x1, y: 0 },
        { x: x2, y: 0 }
      ];
      steps = [
        '<strong>Axe O<sub>y</sub></strong> : sous forme polynomiale, <span class="math">c = ' + M.valHtml(oyVal) + '</span> donne directement ' + M.pointHtml(0, oyVal) + '.',
        '<strong>Axe O<sub>x</sub></strong> : on résout <span class="math">f(x) = 0</span> (par factorisation ou <span class="math">Δ</span>) : ' + M.formatQuadFactoredHtml(a, x1, x2, '0') + ' ⇒ ' + M.pointHtml(x1, 0) + ' et ' + M.pointHtml(x2, 0) + '.'
      ];
    }

    var oxExpectedStr =
      expectedOx.length === 0
        ? 'Aucune intersection'
        : expectedOx.map(function (pt) { return M.pointHtml(pt.x, pt.y); }).join(' et ');

    return {
      chapter: 'ch6',
      objectiveCode: '6.2',
      objectiveTitle: 'Calculer les intersections d’une parabole avec les axes',
      title: 'Intersections avec Ox et Oy',
      promptHtml:
        '<p>Détermine les coordonnées des intersections avec les axes <span class="math">O<sub>x</sub></span> et <span class="math">O<sub>y</sub></span> de la parabole :</p>' +
        '<div class="math-display ch6">' +
        eqHtml +
        '</div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'ox',
          label: 'Intersection(s) avec Ox (écris « aucune » si impossible)',
          placeholder: 'Ex : (-3 ; 0) (2 ; 0) ou aucune',
          check: function (v) {
            var parsed = M.parsePointList(v);
            return M.arePointSetsClose(parsed, expectedOx, 0.03);
          },
          expectedText: oxExpectedStr
        },
        {
          id: 'oy',
          label: 'Intersection avec Oy',
          placeholder: 'Ex : (0 ; -6)',
          check: function (v) {
            return M.arePointsClose(M.parsePoint(v), { x: 0, y: oyVal }, 0.03);
          },
          expectedText: M.pointHtml(0, oyVal)
        }
      ],
      hintHtml: 'Pour <span class="math">O<sub>x</sub></span>, résous <span class="math">f(x) = 0</span> (il peut y avoir 2, 1 ou 0 solutions). Pour <span class="math">O<sub>y</sub></span>, calcule <span class="math">f(0)</span>.',
      solutionStepsHtml: steps
    };
  }

  // 6.3 — Coordonnées du sommet et nature (minimum / maximum)
  function genVertexAndNature(level) {
    var form = M.pick(['standard', 'factored', 'poly']);
    var a, xs, ys, eqHtml, methodStep;

    if (form === 'standard') {
      a = M.pick([-3, -2, -0.5, 1, 2, 4, 5]);
      xs = M.randInt(-6, 6);
      ys = M.randInt(-8, 8);
      eqHtml = M.formatQuadStandardHtml(a, xs, ys);
      methodStep = 'La parabole est sous <strong>forme standard</strong> <span class="math">a(x − x<sub>S</sub>)<sup>2</sup> + y<sub>S</sub></span> : on lit directement ' + M.pointHtml(xs, ys, 'S') + '.';
    } else if (form === 'factored') {
      a = M.pick([-2, -1, -0.5, 1, 2, 3]);
      var x1 = M.randInt(-5, 2);
      var x2 = x1 + M.pick(level === 'approfondi' ? [1, 3, 5, 4, 6] : [2, 4, 6]);
      xs = (x1 + x2) / 2;
      ys = a * (xs - x1) * (xs - x2);
      eqHtml = M.formatQuadFactoredHtml(a, x1, x2);
      methodStep =
        'Sous <strong>forme factorisée</strong>, les zéros sont <span class="math">x<sub>1</sub> = ' +
        M.valHtml(x1) +
        '</span> et <span class="math">x<sub>2</sub> = ' +
        M.valHtml(x2) +
        '</span>. Donc <span class="math">x<sub>S</sub> = (' +
        M.valHtml(x1) +
        ' + ' +
        M.valHtml(x2) +
        ') / 2 = ' +
        M.valHtml(xs) +
        '</span>, puis <span class="math">y<sub>S</sub> = f(' +
        M.valHtml(xs) +
        ') = ' +
        M.valHtml(ys) +
        '</span>.';
    } else {
      a = M.pick([-2, -1, 1, 2, 3]);
      xs = level === 'approfondi' ? M.pick([-2.5, -1.5, -0.5, 0.5, 1.5, 2.5, -2, 1, 3]) : M.randInt(-4, 4);
      var b = -2 * a * xs;
      var c = M.randInt(-6, 6);
      ys = a * xs * xs + b * xs + c;
      eqHtml = M.formatQuadPolyHtml(a, b, c, 'y');
      methodStep =
        'Sous <strong>forme polynomiale</strong> : <span class="math">x<sub>S</sub> = −b / (2a) = −(' +
        M.valHtml(b) +
        ') / (2 · ' +
        M.valHtml(a) +
        ') = ' +
        M.valHtml(xs) +
        '</span> et <span class="math">y<sub>S</sub> = f(' +
        M.valHtml(xs) +
        ') = ' +
        M.valHtml(ys) +
        '</span>.';
    }

    var nature = a > 0 ? 'minimum' : 'maximum';

    return {
      chapter: 'ch6',
      objectiveCode: '6.3',
      objectiveTitle: 'Calculer le sommet d’une parabole et sa nature',
      title: 'Sommet S(xS ; yS) et minimum / maximum',
      promptHtml:
        '<p>Détermine les coordonnées du sommet <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span> de la parabole suivante et précise s’il s’agit d’un <strong>minimum</strong> ou d’un <strong>maximum</strong> :</p>' +
        '<div class="math-display ch6">' +
        eqHtml +
        '</div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'vertex',
          label: 'Coordonnées du sommet S(xS ; yS)',
          placeholder: 'Ex : (1/2 ; -25/4)',
          check: function (v) {
            return M.arePointsClose(M.parsePoint(v), { x: xs, y: ys }, 0.02);
          },
          expectedText: M.pointHtml(xs, ys, 'S')
        },
        {
          id: 'nature',
          label: 'Nature du sommet (« minimum » ou « maximum »)',
          placeholder: 'minimum ou maximum',
          check: function (v) {
            var s = v.trim().toLowerCase();
            return nature === 'minimum' ? /^min/.test(s) : /^max/.test(s);
          },
          expectedText: nature
        }
      ],
      hintHtml:
        'Identifie d’abord la forme (polynomiale, standard ou factorisée) pour choisir la formule la plus rapide. Rappelle-toi : si <span class="math">a &gt; 0</span>, la parabole « sourit » (minimum) ; si <span class="math">a &lt; 0</span>, elle est concave (maximum).',
      solutionStepsHtml: [
        methodStep,
        'Comme <span class="math">a = ' + M.valHtml(a) + (a > 0 ? ' &gt; 0</span>, la parabole est convexe : le sommet ' + M.pointHtml(xs, ys, 'S') + ' est un <strong>minimum</strong>.' : ' &lt; 0</span>, la parabole est concave : le sommet ' + M.pointHtml(xs, ys, 'S') + ' est un <strong>maximum</strong>.')
      ]
    };
  }

  // 6.4 — Retrouver l'équation d'une parabole (depuis zéros+pt, sommet+pt, ou graphique)
  function genFindParabolaEq(level) {
    var mode = M.pick(['zeros', 'vertex', 'graph']);

    if (mode === 'zeros') {
      var x1 = M.randInt(-4, 0);
      var x2 = M.randInt(1, 5);
      var a = M.pick([-2, -1, -0.5, 0.5, 1, 2, 1 / 3]);
      var xA = x1;
      while (xA === x1 || xA === x2) xA = M.randInt(-3, 4);
      var yA = a * (xA - x1) * (xA - x2);
      // S'assurer d'un yA propre
      if (!M.floatToFrac(yA, 6)) {
        a = 2;
        yA = a * (xA - x1) * (xA - x2);
      }

      return {
        chapter: 'ch6',
        objectiveCode: '6.4',
        objectiveTitle: 'Déterminer l’équation d’une parabole',
        title: 'Parabole à partir des zéros et d’un point',
        promptHtml:
          '<p>Détermine l’expression fonctionnelle de la fonction du deuxième degré <span class="math">f</span> qui coupe l’axe <span class="math">O<sub>x</sub></span> en <span class="math">x = ' +
          M.valHtml(x1) +
          '</span> et <span class="math">x = ' +
          M.valHtml(x2) +
          '</span> et passe par le point ' +
          M.pointHtml(xA, yA, 'A') +
          '.</p>' +
          '<p class="field-hint">Tu peux répondre sous forme factorisée, standard ou polynomiale — toute expression équivalente est acceptée.</p>',
        inputType: 'fields',
        keypad: true,
        fields: [
          {
            id: 'eq',
            label: 'Expression fonctionnelle f(x)',
            placeholder: 'Ex : -2(x - 5)(x + 2)',
            check: function (v) {
              return M.checkFunctionEquivalent(v, function (x) {
                return a * (x - x1) * (x - x2);
              });
            },
            expectedText: M.formatQuadFactoredHtml(a, x1, x2, 'f(x)')
          }
        ],
        hintHtml: 'Comme on connaît les deux zéros <span class="math">x<sub>1</sub></span> et <span class="math">x<sub>2</sub></span>, utilise la forme factorisée <span class="math">y = a(x − x<sub>1</sub>)(x − x<sub>2</sub>)</span> puis remplace les coordonnées de <span class="math">A</span> pour trouver <span class="math">a</span>.',
        solutionStepsHtml: [
          'Forme factorisée : ' + M.formatQuadFactoredHtml(1, x1, x2, 'y = a·').replace('y = a· = ', 'y = a') + '.',
          'Avec ' + M.pointHtml(xA, yA, 'A') + ' : <span class="math">' + M.valHtml(yA) + ' = a(' + M.valHtml(xA - x1) + ')(' + M.valHtml(xA - x2) + ') = ' + M.valHtml((xA - x1) * (xA - x2)) + 'a</span>.',
          'On en déduit <span class="math">a = ' + M.valHtml(a) + '</span>, d’où ' + M.formatQuadFactoredHtml(a, x1, x2, 'f(x)') + '.'
        ]
      };
    }

    if (mode === 'vertex') {
      var xs = M.randInt(-5, 5);
      var ys = M.randInt(-6, 6);
      var dx = M.pick([1, 2, 3]);
      var a = M.pick([-2, -1, -0.5, 0.5, 1, 2]);
      var xA = xs + dx;
      var yA = a * dx * dx + ys;

      return {
        chapter: 'ch6',
        objectiveCode: '6.4',
        objectiveTitle: 'Déterminer l’équation d’une parabole',
        title: 'Parabole à partir du sommet et d’un point',
        promptHtml:
          '<p>Détermine l’expression fonctionnelle de la fonction du deuxième degré <span class="math">f</span> de sommet ' +
          M.pointHtml(xs, ys, 'S') +
          ' passant par le point ' +
          M.pointHtml(xA, yA, 'A') +
          '.</p>',
        inputType: 'fields',
        keypad: true,
        fields: [
          {
            id: 'eq',
            label: 'Expression fonctionnelle f(x)',
            placeholder: 'Ex : 2(x + 3)^2 - 5',
            check: function (v) {
              return M.checkFunctionEquivalent(v, function (x) {
                return a * (x - xs) * (x - xs) + ys;
              });
            },
            expectedText: M.formatQuadStandardHtml(a, xs, ys, 'f(x)')
          }
        ],
        hintHtml: 'Comme on connaît le sommet <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span>, utilise la forme standard <span class="math">y = a(x − x<sub>S</sub>)<sup>2</sup> + y<sub>S</sub></span> puis remplace <span class="math">A</span> pour trouver <span class="math">a</span>.',
        solutionStepsHtml: [
          'Forme standard : <span class="math">y = a(x − (' + M.valHtml(xs) + '))<sup>2</sup> + (' + M.valHtml(ys) + ')</span>.',
          'Avec ' + M.pointHtml(xA, yA, 'A') + ' : <span class="math">' + M.valHtml(yA) + ' = a · (' + dx + ')<sup>2</sup> + (' + M.valHtml(ys) + ') ⇒ ' + M.valHtml(yA - ys) + ' = ' + dx * dx + 'a ⇒ a = ' + M.valHtml(a) + '</span>.',
          'Donc ' + M.formatQuadStandardHtml(a, xs, ys, 'f(x)') + '.'
        ]
      };
    }

    // Mode graphique (type Ex. 6.8)
    var aG = M.pick([-1, -0.5, 0.5, 1, 2]);
    var xsG = M.randInt(-2, 2);
    var ysG = aG > 0 ? M.randInt(-4, 1) : M.randInt(-1, 4);
    var bG = -2 * aG * xsG;
    var cG = aG * xsG * xsG + ysG;
    var dxG = Math.abs(aG) === 0.5 ? 2 : 1;
    var pX = xsG + dxG;
    var pY = aG * dxG * dxG + ysG;

    return {
      chapter: 'ch6',
      objectiveCode: '6.4',
      objectiveTitle: 'Déterminer l’équation d’une parabole',
      title: 'Lire l’équation d’une parabole sur son graphe',
      promptHtml:
        '<p>Détermine l’expression fonctionnelle <span class="math">f(x)</span> de la parabole représentée ci-dessous (sous forme standard, factorisée ou polynomiale).</p>',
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
        curves: [{ type: 'quad', a: aG, b: bG, c: cG, color: C.plum }],
        points: [
          { x: xsG, y: ysG, color: C.plum, label: 'S' },
          { x: pX, y: pY, color: C.plum, radius: 4 }
        ]
      },
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'eq',
          label: 'Expression fonctionnelle f(x)',
          placeholder: 'Ex : 0,5(x - 1)^2 - 3',
          check: function (v) {
            return M.checkFunctionEquivalent(v, function (x) {
              return aG * (x - xsG) * (x - xsG) + ysG;
            });
          },
          expectedText: M.formatQuadStandardHtml(aG, xsG, ysG, 'f(x)')
        }
      ],
      hintHtml: 'Repère le sommet <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span> et un autre point précis sur la grille, puis utilise la forme standard <span class="math">a(x − x<sub>S</sub>)<sup>2</sup> + y<sub>S</sub></span>.',
      solutionStepsHtml: [
        'On lit le sommet ' + M.pointHtml(xsG, ysG, 'S') + ' et un point ' + M.pointHtml(pX, pY) + '.',
        'Dans <span class="math">y = a(x − x<sub>S</sub>)<sup>2</sup> + y<sub>S</sub></span> : <span class="math">' + M.valHtml(pY) + ' = a(' + M.valHtml(pX - xsG) + ')<sup>2</sup> + (' + M.valHtml(ysG) + ') ⇒ a = ' + M.valHtml(aG) + '</span>.',
        'Équation : ' + M.formatQuadStandardHtml(aG, xsG, ysG, 'f(x)') + ' (ou ' + M.formatQuadPolyHtml(aG, bG, cG) + ').'
      ]
    };
  }

  // 6.5 — Intersection parabole–droite ou parabole–parabole
  function genQuadIntersection(level) {
    var kind = M.pick(['line-2', 'line-1', 'line-0', 'parabola']);

    if (kind === 'parabola') {
      // P1 - P2 = (x - x1)(x - x2)
      var x1 = M.randInt(-4, 0);
      var x2 = M.randInt(1, 4);
      var a1 = 1;
      var b1 = M.randInt(-2, 4);
      var c1 = M.randInt(-3, 3);
      // P2 - P1 = x^2 - (x1+x2)x + x1*x2 => a2 = 2
      var a2 = 2;
      var b2 = b1 - (x1 + x2);
      var c2 = c1 + x1 * x2;
      var y1 = a1 * x1 * x1 + b1 * x1 + c1;
      var y2 = a1 * x2 * x2 + b1 * x2 + c1;

      return {
        chapter: 'ch6',
        objectiveCode: '6.5',
        objectiveTitle: 'Calculer l’intersection de deux fonctions (2e degré)',
        title: 'Intersection de deux paraboles',
        promptHtml:
          '<p>Détermine les coordonnées des points d’intersection des deux paraboles :</p>' +
          '<div class="math-display ch6">' +
          M.formatQuadPolyHtml(a1, b1, c1, 'P<sub>1</sub> : y') +
          '<br/>' +
          M.formatQuadPolyHtml(a2, b2, c2, 'P<sub>2</sub> : y') +
          '</div>',
        inputType: 'fields',
        keypad: true,
        fields: [
          {
            id: 'pts',
            label: 'Points d’intersection',
            placeholder: 'Ex : (-3 ; 4) (1 ; 2)',
            check: function (v) {
              return M.arePointSetsClose(
                M.parsePointList(v),
                [
                  { x: x1, y: y1 },
                  { x: x2, y: y2 }
                ],
                0.03
              );
            },
            expectedText: M.pointHtml(x1, y1, 'I<sub>1</sub>') + ' et ' + M.pointHtml(x2, y2, 'I<sub>2</sub>')
          }
        ],
        hintHtml: 'Pose <span class="math">P<sub>1</sub>(x) = P<sub>2</sub>(x)</span>, ramène tout d’un côté pour obtenir une équation du 2<sup>e</sup> degré <span class="math">= 0</span>, puis calcule les ordonnées <span class="math">y</span>.',
        solutionStepsHtml: [
          'On pose <span class="math">P<sub>2</sub>(x) − P<sub>1</sub>(x) = 0</span> ⇒ ' + M.formatQuadPolyHtml(1, -(x1 + x2), x1 * x2, '0') + '.',
          'Factorisation : ' + M.formatQuadFactoredHtml(1, x1, x2, '0') + ' ⇒ <span class="math">x<sub>1</sub> = ' + x1 + '</span> et <span class="math">x<sub>2</sub> = ' + x2 + '</span>.',
          'On remplace dans <span class="math">P<sub>1</sub></span> : <span class="math">y<sub>1</sub> = ' + y1 + '</span> et <span class="math">y<sub>2</sub> = ' + y2 + '</span>.',
          'Points d’intersection : ' + M.pointHtml(x1, y1, 'I<sub>1</sub>') + ' et ' + M.pointHtml(x2, y2, 'I<sub>2</sub>') + '.'
        ]
      };
    }

    // Intersection parabole et droite
    var m = M.randInt(-2, 3);
    var h = M.randInt(-3, 4);
    var a, b, c, expectedPts, solveStep;

    if (kind === 'line-0') {
      a = 1;
      b = m + M.randInt(-2, 2);
      // (a)x^2 + (b-m)x + (c-h) = 0 sans solution => c-h > (b-m)^2 / 4
      var diffB = b - m;
      c = h + Math.ceil((diffB * diffB) / 4) + M.randInt(1, 3);
      expectedPts = [];
      solveStep = 'Le discriminant <span class="math">Δ = ' + (diffB * diffB - 4 * (c - h)) + ' &lt; 0</span> : il n’y a <strong>aucun point d’intersection</strong>.';
    } else if (kind === 'line-1') {
      var xt = M.randInt(-3, 3);
      var yt = m * xt + h;
      a = 1;
      // (x - xt)^2 = x^2 - 2xt*x + xt^2 => P(x) = (x - xt)^2 + mx + h
      b = -2 * xt + m;
      c = xt * xt + h;
      expectedPts = [{ x: xt, y: yt }];
      solveStep = 'L’équation devient <span class="math">(x − (' + xt + '))<sup>2</sup> = 0</span> (<span class="math">Δ = 0</span>) : une unique solution <span class="math">x = ' + xt + '</span>, d’où le point tangent ' + M.pointHtml(xt, yt, 'I') + '.';
    } else {
      var x1L = M.randInt(-4, 0);
      var x2L = M.randInt(1, 4);
      a = 1;
      b = -(x1L + x2L) + m;
      c = x1L * x2L + h;
      var y1L = m * x1L + h;
      var y2L = m * x2L + h;
      expectedPts = [
        { x: x1L, y: y1L },
        { x: x2L, y: y2L }
      ];
      solveStep = 'Factorisation : ' + M.formatQuadFactoredHtml(1, x1L, x2L, '0') + ' ⇒ <span class="math">x<sub>1</sub> = ' + x1L + '</span>, <span class="math">x<sub>2</sub> = ' + x2L + '</span>. En remplaçant dans la droite : ' + M.pointHtml(x1L, y1L, 'I<sub>1</sub>') + ' et ' + M.pointHtml(x2L, y2L, 'I<sub>2</sub>') + '.';
    }

    var expectedLabel =
      expectedPts.length === 0
        ? 'Pas d’intersection'
        : expectedPts.map(function (pt) { return M.pointHtml(pt.x, pt.y); }).join(' et ');

    return {
      chapter: 'ch6',
      objectiveCode: '6.5',
      objectiveTitle: 'Calculer l’intersection d’une parabole et d’une droite',
      title: 'Intersection parabole et droite',
      promptHtml:
        '<p>Détermine les coordonnées du (ou des) éventuel(s) point(s) d’intersection entre la parabole <span class="math">P</span> et la droite <span class="math">d</span> :</p>' +
        '<div class="math-display ch6">' +
        M.formatQuadPolyHtml(a, b, c, 'P : y') +
        '<br/>' +
        M.formatLinearHtml(m, h, 'd : y') +
        '</div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'pts',
          label: 'Point(s) d’intersection (écris « aucun » s’il n’y en a pas)',
          placeholder: 'Ex : (-2 ; 3) (1 ; 6) ou aucun',
          check: function (v) {
            return M.arePointSetsClose(M.parsePointList(v), expectedPts, 0.03);
          },
          expectedText: expectedLabel
        }
      ],
      postGraph: {
        xMin: -6,
        xMax: 6,
        yMin: -8,
        yMax: 12,
        xStep: 1,
        yStep: 2,
        subGrid: 1,
        xLabel: 'x',
        yLabel: 'y',
        curves: [
          { type: 'quad', a: a, b: b, c: c, color: C.blue },
          { type: 'linear', p: m, h: h, color: C.red }
        ],
        points: expectedPts.map(function (pt) {
          return { x: pt.x, y: pt.y, color: C.green, label: '(' + M.formatNumberFR(pt.x) + ' ; ' + M.formatNumberFR(pt.y) + ')' };
        })
      },
      hintHtml: 'Substitue <span class="math">y</span> en posant <span class="math">P(x) = d(x)</span>, puis résous l’équation du 2<sup>e</sup> degré obtenue.',
      solutionStepsHtml: [
        'Substitution : ' + M.formatQuadPolyHtml(a, b, c, '') + ' = ' + M.formatLinearHtml(m, h, '') + ' ⇒ ' + M.formatQuadPolyHtml(a, b - m, c - h, '0') + '.',
        solveStep
      ]
    };
  }

  // 6.6 — Optimisation du deuxième degré (enclos, loyers/spectateurs, distance verticale max)
  function genOptimization() {
    var scenario = M.pick(['enclos', 'loyer', 'spectateurs']);

    if (scenario === 'enclos') {
      var L = M.pick([60, 80, 100, 120, 160, 200]);
      // 2x + y = L => A(x) = x(L - 2x) = -2x^2 + Lx => xs = L/4, y = L/2, Amax = L^2 / 8
      var xs = L / 4;
      var yOpt = L / 2;
      var areaMax = xs * yOpt;

      return {
        chapter: 'ch6',
        objectiveCode: '6.6',
        objectiveTitle: 'Résoudre un problème d’optimisation (2e degré)',
        title: 'Enclos rectangulaire d’aire maximale',
        promptHtml:
          '<p>On dispose de <strong>' +
          L +
          ' mètres</strong> de barrières pour construire un enclos rectangulaire adossé le long d’un mur rectiligne (le mur forme un des deux grands côtés ; on pose donc deux côtés de longueur <span class="math">x</span> et un côté parallèle au mur de longueur <span class="math">y</span>).</p>' +
          '<p>Détermine les dimensions <span class="math">x</span> et <span class="math">y</span> qui maximisent l’aire, ainsi que cette aire maximale.</p>',
        inputType: 'fields',
        fields: [
          {
            id: 'x',
            label: 'Côté x (perpendiculaire au mur, en m)',
            placeholder: 'Ex : 25',
            check: function (v) { return M.areNumbersClose(M.parseNumber(v), xs, 0.05); },
            expectedText: M.formatNumberFR(xs) + ' m'
          },
          {
            id: 'y',
            label: 'Côté y (parallèle au mur, en m)',
            placeholder: 'Ex : 50',
            check: function (v) { return M.areNumbersClose(M.parseNumber(v), yOpt, 0.05); },
            expectedText: M.formatNumberFR(yOpt) + ' m'
          },
          {
            id: 'area',
            label: 'Aire maximale (en m²)',
            placeholder: 'Ex : 1250',
            check: function (v) { return M.areNumbersClose(M.parseNumber(v), areaMax, 0.1); },
            expectedText: M.formatNumberFR(areaMax) + ' m²'
          }
        ],
        hintHtml: 'Écris la contrainte <span class="math">2x + y = ' + L + '</span> pour exprimer <span class="math">y</span> en fonction de <span class="math">x</span>, puis maximise <span class="math">A(x) = x · y</span> grâce au sommet de la parabole.',
        solutionStepsHtml: [
          'Contrainte : <span class="math">2x + y = ' + L + ' ⇒ y = ' + L + ' − 2x</span>.',
          'Fonction aire : <span class="math">A(x) = x(' + L + ' − 2x) = −2x<sup>2</sup> + ' + L + 'x</span>.',
          'Abscisse du sommet (maximum car <span class="math">a = −2 &lt; 0</span>) : <span class="math">x<sub>S</sub> = −' + L + ' / (2 · (−2)) = ' + xs + ' m</span>.',
          'Alors <span class="math">y = ' + L + ' − 2 · ' + xs + ' = ' + yOpt + ' m</span> et l’aire maximale vaut <span class="math">' + xs + ' · ' + yOpt + ' = ' + M.formatNumberFR(areaMax) + ' m²</span>.'
        ]
      };
    }

    if (scenario === 'loyer') {
      var nInit = M.pick([120, 160, 180, 200]);
      var pInit = M.pick([400, 600, 800, 1000]);
      var dp = M.pick([20, 50, 100]);
      var dn = M.pick([4, 5, 10]);
      // R(x) = (pInit + dp*x)(nInit - dn*x) = -dp*dn*x^2 + (dp*nInit - dn*pInit)*x + pInit*nInit
      var a = -dp * dn;
      var b = dp * nInit - dn * pInit;
      var xs = -b / (2 * a);
      var bestRent = pInit + dp * xs;
      var bestRev = bestRent * (nInit - dn * xs);

      return {
        chapter: 'ch6',
        objectiveCode: '6.6',
        objectiveTitle: 'Résoudre un problème d’optimisation (2e degré)',
        title: 'Optimisation de loyers (type Ex. 6.21)',
        promptHtml:
          '<p>Une régie immobilière possède <strong>' +
          nInit +
          ' appartements</strong>, tous occupés lorsque le loyer est de <strong>' +
          M.formatNumberFR(pInit) +
          ' francs</strong> par mois. Elle estime qu’à chaque augmentation de loyer de <strong>' +
          dp +
          ' francs</strong>, <strong>' +
          dn +
          ' appartements</strong> sont libérés.</p>' +
          '<p>Quel loyer mensuel doit-elle fixer pour obtenir un <strong>revenu maximal</strong> ?</p>',
        inputType: 'fields',
        fields: [
          {
            id: 'rent',
            label: 'Loyer optimal (en francs)',
            placeholder: 'Ex : 1300',
            check: function (v) { return M.areNumbersClose(M.parseNumber(v), bestRent, 0.5); },
            expectedText: M.formatNumberFR(bestRent) + ' francs (revenu max : ' + M.formatNumberFR(bestRev) + ' francs)'
          }
        ],
        hintHtml: 'Pose <span class="math">x</span> le nombre d’augmentations de ' + dp + ' francs. Le revenu vaut <span class="math">R(x) = (' + pInit + ' + ' + dp + 'x)(' + nInit + ' − ' + dn + 'x)</span>.',
        solutionStepsHtml: [
          'En posant <span class="math">x</span> le nombre d’augmentations : <span class="math">R(x) = (' + pInit + ' + ' + dp + 'x)(' + nInit + ' − ' + dn + 'x) = ' + a + 'x<sup>2</sup> + ' + b + 'x + ' + M.formatNumberFR(pInit * nInit) + '</span>.',
          'Sommet : <span class="math">x<sub>S</sub> = −b / (2a) = ' + M.formatNumberFR(xs, 2) + '</span> augmentations.',
          'Loyer optimal : <span class="math">' + pInit + ' + ' + dp + ' · ' + M.formatNumberFR(xs, 2) + ' = ' + M.formatNumberFR(bestRent) + ' francs</span> (revenu maximal de ' + M.formatNumberFR(bestRev) + ' francs).'
        ]
      };
    }

    // Spectateurs (type Ex. 6.22)
    var p0 = M.pick([30, 40, 50]);
    var dnS = M.pick([100, 200, 250]);
    var shift = M.pick([4, 5, 6, 8, 10]); // x_S = shift
    // R(x) = (p0 + x)(q0 - dnS*x), xs = (q0 - dnS*p0)/(2*dnS) = shift => q0 = dnS*(p0 + 2*shift)
    var q0 = dnS * (p0 + 2 * shift);
    var pOpt = p0 + shift;

    return {
      chapter: 'ch6',
      objectiveCode: '6.6',
      objectiveTitle: 'Résoudre un problème d’optimisation (2e degré)',
      title: 'Recette maximale d’un stade (type Ex. 6.22)',
      promptHtml:
        '<p>Lorsque le billet d’entrée pour un concert coûte <strong>' +
        p0 +
        ' francs</strong>, la salle attire <strong>' +
        M.formatNumberFR(q0) +
        ' spectateurs</strong>. Chaque augmentation de <strong>1 franc</strong> fait perdre <strong>' +
        dnS +
        ' spectateurs</strong>.</p>' +
        '<p>Quel prix d’entrée faut-il fixer pour maximiser la recette ?</p>',
      inputType: 'fields',
      fields: [
        {
          id: 'price',
          label: 'Prix d’entrée optimal (en francs)',
          placeholder: 'Ex : 45',
          check: function (v) { return M.areNumbersClose(M.parseNumber(v), pOpt, 0.1); },
          expectedText: pOpt + ' francs'
        }
      ],
      hintHtml: 'Pose <span class="math">x</span> l’augmentation du prix en francs : <span class="math">R(x) = (' + p0 + ' + x)(' + M.formatNumberFR(q0) + ' − ' + dnS + 'x)</span>.',
      solutionStepsHtml: [
        'Recette : <span class="math">R(x) = (' + p0 + ' + x)(' + M.formatNumberFR(q0) + ' − ' + dnS + 'x)</span>.',
        'Les zéros sont <span class="math">x<sub>1</sub> = −' + p0 + '</span> et <span class="math">x<sub>2</sub> = ' + q0 / dnS + '</span>, d’où <span class="math">x<sub>S</sub> = (−' + p0 + ' + ' + q0 / dnS + ') / 2 = ' + shift + '</span>.',
        'Prix d’entrée optimal : <span class="math">' + p0 + ' + ' + shift + ' = ' + pOpt + ' francs</span>.'
      ]
    };
  }

  // 6.7 — Application à l'économie (demande x = m - np, R(p), C(p), B(p))
  function genQuadEconomy() {
    // Construire un problème avec des racines entières propres pour B(p) = 0 !
    // B(p) = -n(p - r1)(p - r2)
    // Par ailleurs R(p) = p(m - np) = -np^2 + mp et C(p) = cf + cv(m - np) = -n*cv*p + (cf + cv*m)
    // Donc B(p) = -np^2 + (m + n*cv)p - (cf + cv*m)
    // En identifiant : r1 + r2 = m/n + cv  et  r1 * r2 = cf/n + cv*m/n
    var n = M.pick([10, 15, 20, 25, 30, 50]);
    var pMaxRevZero = M.pick([30, 36, 40, 50, 60]); // m / n
    var m = n * pMaxRevZero;
    var cv = M.pick([6, 8, 10, 12]);
    // Somme des racines de B(p) : S = pMaxRevZero + cv (toujours pair car les deux sont pairs!)
    var sumR = pMaxRevZero + cv;
    var pBestProfit = sumR / 2;
    var halfSpan = M.pick([6, 8, 10, 12]);
    var r1 = pBestProfit - halfSpan;
    var r2 = pBestProfit + halfSpan;
    // cf/n = r1*r2 - cv*pMaxRevZero ; vérifier cf > 0
    while (r1 * r2 <= cv * pMaxRevZero) {
      halfSpan -= 2;
      r1 = pBestProfit - halfSpan;
      r2 = pBestProfit + halfSpan;
    }
    var cf = n * (r1 * r2 - cv * pMaxRevZero);
    var pBestRev = pMaxRevZero / 2;
    var maxRev = pBestRev * (m - n * pBestRev);
    var maxProfit = n * halfSpan * halfSpan;

    var bQuadA = -n;
    var bQuadB = m + n * cv;
    var bQuadC = -(cf + cv * m);
    var cLineP = -n * cv;
    var cLineH = cf + cv * m;

    return {
      chapter: 'ch6',
      objectiveCode: '6.7',
      objectiveTitle: 'Résoudre un problème d’économie (2e degré)',
      title: 'Revenu maximal & bénéfice maximal selon le prix',
      promptHtml:
        '<p>Une entreprise commercialise un nouvel objet. Une étude de marché montre que la demande <span class="math">x</span> en fonction du prix de vente <span class="math">p</span> est donnée par :</p>' +
        '<div class="math-display ch6"><span class="math">x = ' +
        M.formatNumberFR(m) +
        ' − ' +
        n +
        'p</span></div>' +
        '<p>Les frais fixes s’élèvent à <strong>' +
        M.formatNumberFR(cf) +
        ' francs</strong> et les frais variables à <strong>' +
        cv +
        ' francs</strong> par objet.</p>' +
        '<p>Détermine le prix qui maximise le revenu, le prix qui maximise le bénéfice et le montant du bénéfice maximal.</p>',
      inputType: 'fields',
      fields: [
        {
          id: 'prev',
          label: 'Prix pour un revenu maximal (en francs)',
          placeholder: 'Ex : 20',
          check: function (v) { return M.areNumbersClose(M.parseNumber(v), pBestRev, 0.05); },
          expectedText: pBestRev + ' francs (revenu max : ' + M.formatNumberFR(maxRev) + ' fr.)'
        },
        {
          id: 'pprof',
          label: 'Prix pour un bénéfice maximal (en francs)',
          placeholder: 'Ex : 24',
          check: function (v) { return M.areNumbersClose(M.parseNumber(v), pBestProfit, 0.05); },
          expectedText: pBestProfit + ' francs (seuils de rentabilité : ' + r1 + ' fr. et ' + r2 + ' fr.)'
        },
        {
          id: 'maxprof',
          label: 'Montant du bénéfice maximal (en francs)',
          placeholder: 'Ex : 1280',
          check: function (v) { return M.areNumbersClose(M.parseNumber(v), maxProfit, 1); },
          expectedText: M.formatNumberFR(maxProfit) + ' francs'
        }
      ],
      postGraph: {
        xMin: 0,
        xMax: pMaxRevZero + 4,
        yMin: -Math.round(maxRev * 0.15),
        yMax: Math.round(maxRev * 1.1),
        xStep: Math.max(2, Math.round(pMaxRevZero / 8)),
        yStep: Math.max(500, Math.round(maxRev / 5 / 500) * 500),
        subGrid: 1,
        xLabel: 'prix p',
        yLabel: 'CHF',
        curves: [
          { type: 'quad', a: -n, b: m, c: 0, color: C.blue },
          { type: 'linear', p: cLineP, h: cLineH, color: C.red },
          { type: 'quad', a: bQuadA, b: bQuadB, c: bQuadC, color: C.green }
        ],
        points: [
          { x: pBestRev, y: maxRev, color: C.blue, label: 'R max (' + pBestRev + ')' },
          { x: pBestProfit, y: maxProfit, color: C.green, label: 'B max (' + pBestProfit + ')' },
          { x: r1, y: 0, color: C.plum, label: 'p1=' + r1 },
          { x: r2, y: 0, color: C.plum, label: 'p2=' + r2 }
        ]
      },
      hintHtml:
        'Exprime <span class="math">R(p) = p · x</span>, <span class="math">C(p) = ' +
        M.formatNumberFR(cf) +
        ' + ' +
        cv +
        'x</span> puis <span class="math">B(p) = R(p) − C(p)</span>. Calcule ensuite le sommet de <span class="math">R(p)</span> et celui de <span class="math">B(p)</span>.',
      solutionStepsHtml: [
        'Revenu : ' + M.formatQuadPolyHtml(-n, m, 0, 'R(p)', 'p') + '. Sommet en <span class="math">p = ' + pBestRev + ' francs</span> (revenu max : ' + M.formatNumberFR(maxRev) + ' fr.).',
        'Coûts : <span class="math">C(p) = ' + M.formatNumberFR(cf) + ' + ' + cv + '(' + M.formatNumberFR(m) + ' − ' + n + 'p) = ' + M.formatNumberFR(cLineP) + 'p + ' + M.formatNumberFR(cLineH) + '</span>.',
        'Bénéfice : ' + M.formatQuadPolyHtml(bQuadA, bQuadB, bQuadC, 'B(p)', 'p') + '.',
        'Sommet de <span class="math">B(p)</span> : <span class="math">p<sub>S</sub> = −' + M.formatNumberFR(bQuadB) + ' / (2 · (−' + n + ')) = ' + pBestProfit + ' francs</span>.',
        'Bénéfice maximal : <span class="math">B(' + pBestProfit + ') = ' + M.formatNumberFR(maxProfit) + ' francs</span> (seuils de rentabilité : <span class="math">p<sub>1</sub> = ' + r1 + '</span> et <span class="math">p<sub>2</sub> = ' + r2 + '</span>).'
      ]
    };
  }

  global.GeneratorsCh6 = {
    topics: TOPICS_CH6
  };
})(window);
