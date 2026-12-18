/* ==========================================================================
   Chapitre 6 complet — Tous les exercices 6.1 à 6.31 + variantes dynamiques
   ========================================================================== */

(function (global) {
  'use strict';

  var M = global.MathUtils;
  var C = global.GraphCanvas.COLORS;

  /* ------------------------------------------------------------------------
     Helpers pour créer les cartes de tracé ou d'étude de parabole
     ------------------------------------------------------------------------ */

  function makePlotParabolaPart(label, a, b, c, snap) {
    snap = snap || 1;
    var xs = -b / (2 * a);
    var ys = a * xs * xs + b * xs + c;
    var dxSample = Math.abs(a) < 0.75 ? 2 : 1;
    var sx = xs + dxSample;
    var sy = a * sx * sx + b * sx + c;
    return {
      label: label,
      promptHtml:
        '<p>Représente graphiquement la fonction du deuxième degré :</p>' +
        '<div class="math-display ch6">' +
        M.formatQuadPolyHtml(a, b, c) +
        '</div>' +
        '<p>Clique d’abord sur le <strong>sommet S</strong>, puis sur un <strong>autre point A</strong> de la parabole' +
        (snap === 0.5 ? ' (grille aimantée au demi-carré 0,5).' : '.') +
        '</p>',
      inputType: 'graph-parabola',
      graph: {
        xMin: -6,
        xMax: 6,
        yMin: -7,
        yMax: 7,
        xStep: 1,
        yStep: 1,
        subGrid: 2,
        xLabel: 'x',
        yLabel: 'y',
        interactive: { mode: 'parabola-vertex-pt', snap: snap }
      },
      graphCheck: function (pts) {
        if (pts.length !== 2) return false;
        var s = pts[0];
        var p = pts[1];
        var vOk = Math.abs(s.x - xs) < 1e-6 && Math.abs(s.y - ys) < 1e-6;
        var pOk = Math.abs(p.x - xs) > 1e-6 && Math.abs(p.y - (a * p.x * p.x + b * p.x + c)) < 1e-5;
        return vOk && pOk;
      },
      solutionOverlay: {
        curves: [{ type: 'quad', a: a, b: b, c: c, color: C.red, dashed: true }],
        points: [
          { x: xs, y: ys, color: C.red, label: 'S(' + M.formatNumberFR(xs) + ' ; ' + M.formatNumberFR(ys) + ')', dx: -26, dy: a > 0 ? 18 : -10 },
          { x: sx, y: sy, color: C.blue, label: '(' + M.formatNumberFR(sx) + ' ; ' + M.formatNumberFR(sy) + ')' }
        ],
        lock: true
      },
      hintHtml:
        'Calcule d’abord le sommet <span class="math">x<sub>S</sub> = −b/(2a)</span> et <span class="math">y<sub>S</sub> = f(x<sub>S</sub>)</span>, puis un second point (par exemple <span class="math">(0 ; c)</span>).',
      solutionStepsHtml: [
        'Sommet : <span class="math">x<sub>S</sub> = ' + M.valHtml(xs) + '</span> et <span class="math">y<sub>S</sub> = ' + M.valHtml(ys) + '</span> ⇒ ' + M.pointHtml(xs, ys, 'S') + '.',
        'Ordonnée à l’origine : ' + M.pointHtml(0, c) + '. Autre point : ' + M.pointHtml(sx, sy) + '.',
        'Comme <span class="math">a = ' + M.valHtml(a) + (a > 0 ? ' &gt; 0</span>, la parabole est convexe (« elle sourit »).' : ' &lt; 0</span>, elle est concave (« pas contente »).')
      ]
    };
  }

  function makeFullAxisVertexPart(label, a, b, c) {
    var xs = -b / (2 * a);
    var ys = a * xs * xs + b * xs + c;
    var delta = b * b - 4 * a * c;
    var oxPts = [];
    if (delta > 1e-9) {
      var r = Math.sqrt(delta);
      var x1 = (-b - r) / (2 * a);
      var x2 = (-b + r) / (2 * a);
      oxPts = [
        { x: Math.min(x1, x2), y: 0 },
        { x: Math.max(x1, x2), y: 0 }
      ];
    } else if (Math.abs(delta) <= 1e-9) {
      oxPts = [{ x: xs, y: 0 }];
    }
    var nature = a > 0 ? 'minimum' : 'maximum';
    var oxStr = oxPts.length === 0 ? 'Aucune intersection' : oxPts.map(function (p) { return M.pointHtml(p.x, 0); }).join(' et ');

    return {
      label: label,
      promptHtml:
        '<p>Détermine les intersections avec les axes <span class="math">O<sub>x</sub></span> et <span class="math">O<sub>y</sub></span>, les coordonnées du sommet <span class="math">S</span> et précise s’il s’agit d’un <strong>maximum</strong> ou d’un <strong>minimum</strong> :</p>' +
        '<div class="math-display ch6">' +
        M.formatQuadPolyHtml(a, b, c) +
        '</div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'ox',
          label: 'Intersection(s) avec Ox (ou « aucune »)',
          placeholder: 'Ex : (-1 ; 0) (3 ; 0) ou aucune',
          check: function (v) { return M.arePointSetsClose(M.parsePointList(v), oxPts, 0.03); },
          expectedText: oxStr
        },
        {
          id: 'oy',
          label: 'Intersection avec Oy',
          placeholder: 'Ex : (0 ; -3)',
          check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: 0, y: c }, 0.03); },
          expectedText: M.pointHtml(0, c)
        },
        {
          id: 's',
          label: 'Sommet S(xS ; yS)',
          placeholder: 'Ex : (1 ; -4)',
          check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: xs, y: ys }, 0.03); },
          expectedText: M.pointHtml(xs, ys, 'S')
        },
        {
          id: 'nat',
          label: 'Nature (minimum / maximum)',
          placeholder: 'minimum ou maximum',
          check: function (v) { return nature === 'minimum' ? /^min/i.test(v.trim()) : /^max/i.test(v.trim()); },
          expectedText: nature
        }
      ],
      hintHtml: 'Pour <span class="math">O<sub>x</sub></span>, calcule <span class="math">Δ = b<sup>2</sup> − 4ac</span>. Pour <span class="math">O<sub>y</sub></span>, lis <span class="math">(0 ; c)</span>. Pour le sommet, <span class="math">x<sub>S</sub> = −b/(2a)</span>.',
      solutionStepsHtml: [
        'Axe <span class="math">O<sub>x</sub></span> (<span class="math">f(x) = 0</span>) : <span class="math">Δ = ' + M.valHtml(delta) + '</span> ⇒ ' + oxStr + '.',
        'Axe <span class="math">O<sub>y</sub></span> (<span class="math">x = 0</span>) : ' + M.pointHtml(0, c) + '.',
        'Sommet : <span class="math">x<sub>S</sub> = −(' + M.valHtml(b) + ') / (2 · ' + M.valHtml(a) + ') = ' + M.valHtml(xs) + '</span>, <span class="math">y<sub>S</sub> = ' + M.valHtml(ys) + '</span> ⇒ ' + M.pointHtml(xs, ys, 'S') + ', <strong>' + nature + '</strong> (car <span class="math">a ' + (a > 0 ? '&gt; 0' : '&lt; 0') + '</span>).'
      ]
    };
  }

  function makeVertexBatchPart(label, items) {
    // items: [{ name, eqHtml, xs, ys, a }]
    var promptLines = items
      .map(function (it) {
        return '<li><strong>' + it.name + ')</strong> ' + it.eqHtml + '</li>';
      })
      .join('');
    var fields = [];
    items.forEach(function (it, idx) {
      var nat = it.a > 0 ? 'minimum' : 'maximum';
      fields.push({
        id: 's' + idx,
        label: it.name + ') Sommet S(xS ; yS)',
        placeholder: 'Ex : (4 ; -3)',
        check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: it.xs, y: it.ys }, 0.03); },
        expectedText: M.pointHtml(it.xs, it.ys, 'S')
      });
      fields.push({
        id: 'n' + idx,
        label: it.name + ') Min ou Max ?',
        placeholder: 'min ou max',
        check: function (v) { return nat === 'minimum' ? /^min/i.test(v.trim()) : /^max/i.test(v.trim()); },
        expectedText: nat
      });
    });
    return {
      label: label,
      promptHtml:
        '<p>Détermine les coordonnées du sommet et sa nature (minimum ou maximum) pour chacune des paraboles :</p>' +
        '<ul style="list-style:none;padding-left:0;display:grid;gap:0.4rem;">' + promptLines + '</ul>',
      inputType: 'fields',
      keypad: true,
      fields: fields,
      hintHtml: 'Forme standard <span class="math">a(x−x<sub>S</sub>)<sup>2</sup>+y<sub>S</sub></span> → lecture directe. Forme factorisée → <span class="math">x<sub>S</sub>=(x<sub>1</sub>+x<sub>2</sub>)/2</span>. Forme <span class="math">ax<sup>2</sup>+c</span> → <span class="math">S(0 ; c)</span>.',
      solutionStepsHtml: items.map(function (it) {
        return '<strong>' + it.name + ')</strong> ' + it.eqHtml + ' → ' + M.pointHtml(it.xs, it.ys, 'S') + ', <strong>' + (it.a > 0 ? 'minimum' : 'maximum') + '</strong>.';
      })
    };
  }

  function makeAxesOnlyPart(label, eqHtml, oxPts, oyY, explanation) {
    var oxStr = oxPts.length === 0 ? 'Aucune intersection' : oxPts.map(function (p) { return M.pointHtml(p.x, 0); }).join(' et ');
    return {
      label: label,
      promptHtml:
        '<p>Détermine les coordonnées des intersections avec les axes <span class="math">O<sub>x</sub></span> et <span class="math">O<sub>y</sub></span> :</p>' +
        '<div class="math-display ch6">' + eqHtml + '</div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'ox',
          label: 'Intersection(s) avec Ox (ou « aucune »)',
          placeholder: 'Ex : (3 ; 0) (4 ; 0) ou aucune',
          check: function (v) { return M.arePointSetsClose(M.parsePointList(v), oxPts, 0.03); },
          expectedText: oxStr
        },
        {
          id: 'oy',
          label: 'Intersection avec Oy',
          placeholder: 'Ex : (0 ; 24)',
          check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: 0, y: oyY }, 0.03); },
          expectedText: M.pointHtml(0, oyY)
        }
      ],
      hintHtml: 'Pour <span class="math">O<sub>x</sub></span>, pose <span class="math">y = 0</span>. Pour <span class="math">O<sub>y</sub></span>, remplace <span class="math">x</span> par <span class="math">0</span>.',
      solutionStepsHtml: explanation
    };
  }

  /* ------------------------------------------------------------------------
     Les 31 exercices complets du Chapitre 6 (6.1 à 6.31)
     ------------------------------------------------------------------------ */

  var COURSE_CH6 = [
    // ==================== Ex. 6.1 ====================
    {
      id: 'ex-6-1',
      num: 'Ex. 6.1',
      chapter: 'ch6',
      objectiveCode: '6.1',
      title: 'Représenter graphiquement 4 paraboles (a à d)',
      subParts: [
        makePlotParabolaPart('a) x² − 4x', 1, -4, 0, 1),
        makePlotParabolaPart('b) −x² + 4', -1, 0, 4, 1),
        makePlotParabolaPart('c) 2x² − 4x − 2', 2, -4, -2, 1),
        makePlotParabolaPart('d) −½x² − x − 4', -0.5, -1, -4, 0.5)
      ],
      makeVariant: function () {
        var a = M.pick([-2, -1, -0.5, 0.5, 1, 2]);
        var xs = M.randInt(-2, 2);
        var ys = a > 0 ? M.randInt(-4, 0) : M.randInt(0, 4);
        var b = -2 * a * xs;
        var c = a * xs * xs + ys;
        return Object.assign(
          { id: 'ex-6-1-var', num: 'Ex. 6.1 (Variante)', chapter: 'ch6', objectiveCode: '6.1', title: 'Tracer une nouvelle parabole' },
          makePlotParabolaPart('Variante', a, b, c, 1)
        );
      }
    },

    // ==================== Ex. 6.2 ====================
    {
      id: 'ex-6-2',
      num: 'Ex. 6.2',
      chapter: 'ch6',
      objectiveCode: '6.1',
      title: 'Appartenance d’un point sans graphe',
      promptHtml:
        '<p>Réponds aux questions suivantes <strong>sans tracer le graphe</strong> :</p>' +
        '<p>a) Le point <span class="math">P(1 ; 6)</span> est-il sur le graphe de <span class="math">f(x) = x<sup>2</sup> + 8x − 3</span> ?<br/>' +
        'b) Le point <span class="math">P(2 ; 7)</span> est-il sur le graphe de <span class="math">f(x) = x<sup>2</sup> + 8x − 11</span> ?<br/>' +
        'c) Le point <span class="math">P</span> d’abscisse <span class="math">x = 3</span> est sur le graphe de <span class="math">f(x) = x<sup>2</sup> − 7x + 3</span>. Détermine son ordonnée <span class="math">y</span>.</p>',
      inputType: 'fields',
      fields: [
        { id: 'a', label: 'a) P(1 ; 6) sur le graphe ? (oui / non)', placeholder: 'oui ou non', check: function (v) { return /^oui/i.test(v.trim()); }, expectedText: 'Oui (car f(1) = 6)' },
        { id: 'b', label: 'b) P(2 ; 7) sur le graphe ? (oui / non)', placeholder: 'oui ou non', check: function (v) { return /^non/i.test(v.trim()); }, expectedText: 'Non (car f(2) = 9 ≠ 7)' },
        { id: 'c', label: 'c) Ordonnée y pour x = 3', placeholder: 'Ex : -9', check: function (v) { return M.areNumbersClose(M.parseNumber(v), -9, 0.01); }, expectedText: 'y = −9' }
      ],
      hintHtml: 'Un point <span class="math">P(x ; y)</span> appartient au graphe de <span class="math">f</span> si et seulement si <span class="math">f(x) = y</span>.',
      solutionStepsHtml: [
        'a) <span class="math">f(1) = 1<sup>2</sup> + 8·1 − 3 = 6</span> → <strong>Oui</strong>.',
        'b) <span class="math">f(2) = 2<sup>2</sup> + 8·2 − 11 = 9 ≠ 7</span> → <strong>Non</strong>.',
        'c) <span class="math">y = f(3) = 3<sup>2</sup> − 7·3 + 3 = 9 − 21 + 3 = −9</span>.'
      ],
      makeVariant: function () {
        var b1 = M.randInt(2, 7), c1 = M.randInt(-6, 4), x1 = M.randInt(1, 3);
        var y1Real = x1 * x1 + b1 * x1 + c1;
        var isOn1 = Math.random() < 0.5;
        var y1Show = isOn1 ? y1Real : y1Real + M.randNonZero(-3, 3);

        var b2 = M.randInt(-6, 6), c2 = M.randInt(-6, 6), x2 = M.randInt(-2, 4);
        var y2Real = 2 * x2 * x2 + b2 * x2 + c2;
        return {
          id: 'ex-6-2-var',
          num: 'Ex. 6.2 (Variante)',
          chapter: 'ch6',
          objectiveCode: '6.1',
          title: 'Appartenance & ordonnée (variante)',
          promptHtml:
            '<p>a) Le point ' + M.pointHtml(x1, y1Show, 'P') + ' appartient-il au graphe de ' + M.formatQuadPolyHtml(1, b1, c1) + ' ?<br/>' +
            'b) Le point <span class="math">Q</span> d’abscisse <span class="math">x = ' + x2 + '</span> appartient au graphe de ' + M.formatQuadPolyHtml(2, b2, c2, 'g(x)') + '. Quelle est son ordonnée <span class="math">y</span> ?</p>',
          inputType: 'fields',
          fields: [
            { id: 'a', label: 'a) P sur le graphe ? (oui / non)', placeholder: 'oui ou non', check: function (v) { return isOn1 ? /^oui/i.test(v.trim()) : /^non/i.test(v.trim()); }, expectedText: (isOn1 ? 'Oui' : 'Non') + ' (f(' + x1 + ') = ' + y1Real + ')' },
            { id: 'b', label: 'b) Ordonnée y de Q', placeholder: 'Ex : -5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), y2Real, 0.01); }, expectedText: 'y = ' + M.valHtml(y2Real) }
          ],
          hintHtml: 'Remplace simplement la valeur de <span class="math">x</span> dans l’expression fonctionnelle.',
          solutionStepsHtml: [
            'a) <span class="math">f(' + x1 + ') = ' + y1Real + '</span> ' + (isOn1 ? '= ' + y1Show + ' → <strong>Oui</strong>.' : '≠ ' + y1Show + ' → <strong>Non</strong>.'),
            'b) <span class="math">g(' + x2 + ') = 2(' + x2 + ')<sup>2</sup> + (' + b2 + ')(' + x2 + ') + (' + c2 + ') = ' + y2Real + '</span>.'
          ]
        };
      }
    },

    // ==================== Ex. 6.3 ====================
    {
      id: 'ex-6-3',
      num: 'Ex. 6.3',
      chapter: 'ch6',
      objectiveCode: '6.2',
      title: 'Intersections avec les axes, sommet et extremum (a à d)',
      subParts: [
        makeFullAxisVertexPart('a) x² − 2x − 3', 1, -2, -3),
        makeFullAxisVertexPart('b) −x² + 5x', -1, 5, 0),
        makeFullAxisVertexPart('c) 3x² + 3', 3, 0, 3),
        makeFullAxisVertexPart('d) −2x² + 5x − 4', -2, 5, -4)
      ],
      makeVariant: function () {
        var hasRoots = Math.random() < 0.7;
        var a = M.pick([-2, -1, 1, 2]);
        var b, c;
        if (hasRoots) {
          var r1 = M.randInt(-4, 1);
          var r2 = r1 + M.randInt(1, 5);
          b = -a * (r1 + r2);
          c = a * r1 * r2;
        } else {
          var xs = M.randInt(-2, 2);
          var ys = a > 0 ? M.randInt(1, 4) : M.randInt(-4, -1);
          b = -2 * a * xs;
          c = a * xs * xs + ys;
        }
        return Object.assign(
          { id: 'ex-6-3-var', num: 'Ex. 6.3 (Variante)', chapter: 'ch6', objectiveCode: '6.2', title: 'Axes, sommet & extremum (variante)' },
          makeFullAxisVertexPart('Variante', a, b, c)
        );
      }
    },

    // ==================== Ex. 6.4 ====================
    {
      id: 'ex-6-4',
      num: 'Ex. 6.4',
      chapter: 'ch6',
      objectiveCode: '6.3',
      title: 'Le plongeur et la piscine',
      promptHtml:
        '<p>Un plongeur saute d’un plongeoir (à 1 m du bord gauche) et suit la trajectoire (en m) <span class="math">f(x) = −1,25(x<sup>2</sup> − 4)</span> (surface = axe <span class="math">O<sub>x</sub></span>).</p>' +
        '<p>Une fois dans l’eau, il suit <span class="math">g(x) = 0,6x<sup>2</sup> − 4,8x + 7,2</span> et passe à 1 m du fond de la piscine au plus bas.</p>' +
        '<p>Détermine la hauteur du plongeon, la distance au bord à l’entrée dans l’eau, la longueur et la profondeur de la piscine.</p>',
      inputType: 'fields',
      fields: [
        { id: 'a', label: 'a) Hauteur du plongeon (m)', placeholder: 'Ex : 5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 5, 0.05); }, expectedText: '5 m' },
        { id: 'b', label: 'b) Distance au bord à l’entrée (m)', placeholder: 'Ex : 3', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 3, 0.05); }, expectedText: '3 m' },
        { id: 'c', label: 'c) Longueur de la piscine (m)', placeholder: 'Ex : 7', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 7, 0.05); }, expectedText: '7 m' },
        { id: 'd', label: 'd) Profondeur de la piscine (m)', placeholder: 'Ex : 3,4', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 3.4, 0.05); }, expectedText: '3,4 m' }
      ],
      hintHtml: 'Le bord gauche de la piscine est en <span class="math">x = −1</span> (1 m avant l’axe <span class="math">O<sub>y</sub></span>) et le fond se trouve 1 m plus bas que le sommet de <span class="math">g</span>.',
      solutionStepsHtml: [
        'a) Hauteur : <span class="math">f(0) = 5 m</span>.',
        'b) Entrée dans l’eau (<span class="math">f(x) = 0, x &gt; 0</span>) : <span class="math">x = 2</span> → distance au bord gauche = <span class="math">1 + 2 = 3 m</span>.',
        'c) Zéros de <span class="math">g(x) = 0,6(x − 2)(x − 6)</span> : sortie en <span class="math">x = 6</span> → longueur = <span class="math">6 − (−1) = 7 m</span>.',
        'd) Sommet de <span class="math">g</span> en <span class="math">x = 4</span> : <span class="math">g(4) = −2,4 m</span> → profondeur = <span class="math">2,4 + 1 = 3,4 m</span>.'
      ],
      makeVariant: function () {
        var rEnter = M.pick([2, 3]);
        var hDive = M.pick([3, 4, 6]);
        var aAir = -hDive / (rEnter * rEnter);
        var rExit = rEnter + M.pick([4, 6]);
        var aWater = M.pick([0.5, 0.25]);
        var bWater = -aWater * (rEnter + rExit);
        var cWater = aWater * rEnter * rExit;
        var xsW = (rEnter + rExit) / 2;
        var minDepth = Math.abs(aWater * (xsW - rEnter) * (xsW - rExit));
        var marginLeft = 1;
        var marginBottom = 1;
        var distBoard = marginLeft + rEnter;
        var poolLen = marginLeft + rExit;
        var poolDepth = minDepth + marginBottom;
        return {
          id: 'ex-6-4-var',
          num: 'Ex. 6.4 (Variante)',
          chapter: 'ch6',
          objectiveCode: '6.3',
          title: 'Le plongeur et la piscine (variante)',
          promptHtml:
            '<p>Un plongeur saute depuis un plongeoir situé à <strong>1 m du bord gauche</strong> et suit dans l’air ' +
            M.formatQuadPolyHtml(aAir, 0, hDive, 'f(x)') +
            ' (en mètres). Sous l’eau, il suit ' +
            M.formatQuadPolyHtml(aWater, bWater, cWater, 'g(x)') +
            ' en passant à <strong>1 m du fond</strong> au point le plus bas.</p>',
          inputType: 'fields',
          fields: [
            { id: 'a', label: 'a) Hauteur du plongeon (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), hDive, 0.05); }, expectedText: M.formatNumberFR(hDive) + ' m' },
            { id: 'b', label: 'b) Distance au bord à l’entrée (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), distBoard, 0.05); }, expectedText: M.formatNumberFR(distBoard) + ' m' },
            { id: 'c', label: 'c) Longueur de la piscine (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), poolLen, 0.05); }, expectedText: M.formatNumberFR(poolLen) + ' m' },
            { id: 'd', label: 'd) Profondeur de la piscine (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), poolDepth, 0.05); }, expectedText: M.formatNumberFR(poolDepth) + ' m' }
          ],
          hintHtml: 'Trouve <span class="math">f(0)</span>, le zéro positif de <span class="math">f</span>, les zéros de <span class="math">g</span>, et le sommet de <span class="math">g</span> (sans oublier les marges de 1 m !).',
          solutionStepsHtml: [
            'a) <span class="math">f(0) = ' + M.formatNumberFR(hDive) + ' m</span>.',
            'b) Entrée en <span class="math">x = ' + rEnter + '</span> ⇒ distance au bord = <span class="math">' + distBoard + ' m</span>.',
            'c) Zéros de <span class="math">g</span> : <span class="math">' + rEnter + '</span> et <span class="math">' + rExit + '</span> ⇒ longueur = <span class="math">' + poolLen + ' m</span>.',
            'd) Sommet de <span class="math">g</span> en <span class="math">x = ' + xsW + '</span> : <span class="math">g(' + xsW + ') = −' + M.formatNumberFR(minDepth) + ' m</span> ⇒ profondeur = <span class="math">' + M.formatNumberFR(poolDepth) + ' m</span>.'
          ]
        };
      }
    },

    // ==================== Ex. 6.5 ====================
    {
      id: 'ex-6-5',
      num: 'Ex. 6.5',
      chapter: 'ch6',
      objectiveCode: '6.3',
      title: 'Sommet & extremum de 12 paraboles (a à l)',
      subParts: [
        makeVertexBatchPart('a) à d)', [
          { name: 'a', eqHtml: M.formatQuadStandardHtml(5, 4, -3), xs: 4, ys: -3, a: 5 },
          { name: 'b', eqHtml: M.formatQuadStandardHtml(1, 1, 2), xs: 1, ys: 2, a: 1 },
          { name: 'c', eqHtml: M.formatQuadStandardHtml(4, 2, 0), xs: 2, ys: 0, a: 4 },
          { name: 'd', eqHtml: M.formatQuadStandardHtml(-2, -3, 0), xs: -3, ys: 0, a: -2 }
        ]),
        makeVertexBatchPart('e) à h)', [
          { name: 'e', eqHtml: M.formatQuadFactoredHtml(1, 1, -1), xs: 0, ys: -1, a: 1 },
          { name: 'f', eqHtml: M.formatQuadFactoredHtml(5, 4, -3), xs: 0.5, ys: -245 / 4, a: 5 },
          { name: 'g', eqHtml: M.formatQuadFactoredHtml(-2, -3, 4), xs: 0.5, ys: 49 / 2, a: -2 },
          { name: 'h', eqHtml: M.formatQuadStandardHtml(-0.5, 10, 0), xs: 10, ys: 0, a: -0.5 }
        ]),
        makeVertexBatchPart('i) à l)', [
          { name: 'i', eqHtml: M.formatQuadFactoredHtml(-0.5, 0, 10), xs: 5, ys: 12.5, a: -0.5 },
          { name: 'j', eqHtml: M.formatQuadFactoredHtml(3, 0, -5), xs: -2.5, ys: -75 / 4, a: 3 },
          { name: 'k', eqHtml: M.formatQuadPolyHtml(4, 0, -5, 'y'), xs: 0, ys: -5, a: 4 },
          { name: 'l', eqHtml: M.formatQuadPolyHtml(3, 0, 7, 'y'), xs: 0, ys: 7, a: 3 }
        ])
      ],
      makeVariant: function () {
        var a1 = M.pick([-3, -2, 2, 4]), xs1 = M.randInt(-5, 5), ys1 = M.randInt(-6, 6);
        var a2 = M.pick([-2, -0.5, 1, 3]), r1 = M.randInt(-4, 1), r2 = r1 + M.randInt(2, 6);
        var xs2 = (r1 + r2) / 2, ys2 = a2 * (xs2 - r1) * (xs2 - r2);
        var a3 = M.pick([-4, -1, 2, 5]), c3 = M.randNonZero(-8, 8);
        return Object.assign(
          { id: 'ex-6-5-var', num: 'Ex. 6.5 (Variante)', chapter: 'ch6', objectiveCode: '6.3', title: 'Sommets sous les 3 formes (variante)' },
          makeVertexBatchPart('Variante', [
            { name: 'a', eqHtml: M.formatQuadStandardHtml(a1, xs1, ys1), xs: xs1, ys: ys1, a: a1 },
            { name: 'b', eqHtml: M.formatQuadFactoredHtml(a2, r1, r2), xs: xs2, ys: ys2, a: a2 },
            { name: 'c', eqHtml: M.formatQuadPolyHtml(a3, 0, c3, 'y'), xs: 0, ys: c3, a: a3 }
          ])
        );
      }
    },

    // ==================== Ex. 6.6 ====================
    {
      id: 'ex-6-6',
      num: 'Ex. 6.6',
      chapter: 'ch6',
      objectiveCode: '6.2',
      title: 'Intersections avec les axes (formes factorisée & standard)',
      subParts: [
        makeAxesOnlyPart('a)', M.formatQuadFactoredHtml(2, 3, 4), [{ x: 3, y: 0 }, { x: 4, y: 0 }], 24, [
          'Zéros directs : <span class="math">(3 ; 0)</span> et <span class="math">(4 ; 0)</span>.',
          'Pour <span class="math">x = 0</span> : <span class="math">y = 2(−3)(−4) = 24</span> ⇒ <span class="math">(0 ; 24)</span>.'
        ]),
        makeAxesOnlyPart('b)', M.formatQuadStandardHtml(2, 1, -8), [{ x: -1, y: 0 }, { x: 3, y: 0 }], -6, [
          '<span class="math">2(x − 1)<sup>2</sup> − 8 = 0 ⇒ (x − 1)<sup>2</sup> = 4 ⇒ x = −1</span> ou <span class="math">x = 3</span>.',
          'Pour <span class="math">x = 0</span> : <span class="math">y = 2(1) − 8 = −6</span> ⇒ <span class="math">(0 ; −6)</span>.'
        ]),
        makeAxesOnlyPart('c)', M.formatQuadFactoredHtml(-1 / 3, 5, -3), [{ x: 5, y: 0 }, { x: -3, y: 0 }], 5, [
          'Zéros directs : <span class="math">(5 ; 0)</span> et <span class="math">(−3 ; 0)</span>.',
          'Pour <span class="math">x = 0</span> : <span class="math">y = −1/3 · (−5) · 3 = 5</span> ⇒ <span class="math">(0 ; 5)</span>.'
        ]),
        makeAxesOnlyPart('d)', M.formatQuadStandardHtml(-3, -2, -6), [], -18, [
          '<span class="math">−3(x + 2)<sup>2</sup> − 6 = 0 ⇒ (x + 2)<sup>2</sup> = −2</span> : impossible dans ℝ (aucune intersection avec <span class="math">O<sub>x</sub></span>).',
          'Pour <span class="math">x = 0</span> : <span class="math">y = −3(4) − 6 = −18</span> ⇒ <span class="math">(0 ; −18)</span>.'
        ])
      ],
      makeVariant: function () {
        var a = M.pick([-2, -1, 1, 2]);
        var xs = M.randInt(-3, 3);
        var k = M.pick([1, 2, 3]);
        var hasR = Math.random() < 0.7;
        var ys = hasR ? -a * k * k : (a > 0 ? M.randInt(2, 6) : M.randInt(-6, -2));
        var ox = hasR ? [{ x: xs - k, y: 0 }, { x: xs + k, y: 0 }] : [];
        var oy = a * xs * xs + ys;
        return Object.assign(
          { id: 'ex-6-6-var', num: 'Ex. 6.6 (Variante)', chapter: 'ch6', objectiveCode: '6.2', title: 'Intersections forme standard (variante)' },
          makeAxesOnlyPart('Variante', M.formatQuadStandardHtml(a, xs, ys), ox, oy, [
            hasR
              ? '<span class="math">(x − (' + xs + '))<sup>2</sup> = ' + k * k + ' ⇒ x<sub>1</sub> = ' + (xs - k) + ', x<sub>2</sub> = ' + (xs + k) + '</span>.'
              : 'Le carré devrait être négatif : aucune intersection avec <span class="math">O<sub>x</sub></span>.',
            'Axe <span class="math">O<sub>y</sub></span> : <span class="math">y = ' + M.valHtml(oy) + '</span> ⇒ ' + M.pointHtml(0, oy) + '.'
          ])
        );
      }
    },

    // ==================== Ex. 6.7 ====================
    {
      id: 'ex-6-7',
      num: 'Ex. 6.7',
      chapter: 'ch6',
      objectiveCode: '6.1',
      title: 'Étude complète de f(x) = ½x² + ½x − 6',
      promptHtml:
        '<p>Soit la fonction :</p><div class="math-display ch6">' + M.formatQuadPolyHtml(0.5, 0.5, -6) + '</div>' +
        '<p>a) Détermine par calcul les coordonnées des intersections avec les axes <span class="math">O<sub>x</sub></span> et <span class="math">O<sub>y</sub></span>.<br/>' +
        'b) Détermine les coordonnées du sommet de la parabole.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'ox', label: 'a1) Intersections avec Ox', placeholder: 'Ex : (-4 ; 0) (3 ; 0)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: -4, y: 0 }, { x: 3, y: 0 }], 0.03); }, expectedText: '(−4 ; 0) et (3 ; 0)' },
        { id: 'oy', label: 'a2) Intersection avec Oy', placeholder: 'Ex : (0 ; -6)', check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: 0, y: -6 }, 0.02); }, expectedText: '(0 ; −6)' },
        { id: 's', label: 'b) Sommet S(xS ; yS)', placeholder: 'Ex : (-1/2 ; -49/8)', check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: -0.5, y: -49 / 8 }, 0.03); }, expectedText: 'S(−1/2 ; −49/8) = S(−0,5 ; −6,125)' }
      ],
      postGraph: {
        xMin: -6, xMax: 6, yMin: -7, yMax: 7, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
        curves: [{ type: 'quad', a: 0.5, b: 0.5, c: -6, color: C.blue }],
        points: [
          { x: -4, y: 0, color: C.green, label: '(-4 ; 0)', dx: -46, dy: -8 },
          { x: 3, y: 0, color: C.green, label: '(3 ; 0)', dx: 8, dy: -8 },
          { x: 0, y: -6, color: C.plum, label: '(0 ; -6)', dx: 8, dy: 4 },
          { x: -0.5, y: -6.125, color: C.red, label: 'S(-0,5 ; -6,125)', dx: -108, dy: 4 }
        ]
      },
      hintHtml: 'Pour résoudre <span class="math">½x<sup>2</sup> + ½x − 6 = 0</span>, multiplie toute l’équation par 2 : <span class="math">x<sup>2</sup> + x − 12 = 0</span> !',
      solutionStepsHtml: [
        'Axe <span class="math">O<sub>x</sub></span> : <span class="math">x<sup>2</sup> + x − 12 = 0 ⇔ (x + 4)(x − 3) = 0</span> ⇒ <span class="math">(−4 ; 0)</span> et <span class="math">(3 ; 0)</span>.',
        'Axe <span class="math">O<sub>y</sub></span> : <span class="math">f(0) = −6</span> ⇒ <span class="math">(0 ; −6)</span>.',
        'Sommet : <span class="math">x<sub>S</sub> = (−4 + 3)/2 = −1/2</span> et <span class="math">y<sub>S</sub> = f(−1/2) = −49/8 = −6,125</span>.'
      ],
      makeVariant: function () {
        var r1 = M.randInt(-5, -1), r2 = M.randInt(1, 5);
        var a = M.pick([-0.5, 0.5]);
        var b = -a * (r1 + r2), c = a * r1 * r2;
        return Object.assign(
          { id: 'ex-6-7-var', num: 'Ex. 6.7 (Variante)', chapter: 'ch6', objectiveCode: '6.1', title: 'Étude complète avec a = ±½ (variante)' },
          makeFullAxisVertexPart('Variante', a, b, c)
        );
      }
    },

    // ==================== Ex. 6.8 ====================
    {
      id: 'ex-6-8',
      num: 'Ex. 6.8',
      chapter: 'ch6',
      objectiveCode: '6.4',
      title: 'Retrouver 5 paraboles à partir du graphique',
      promptHtml:
        '<p>Trouve l’expression fonctionnelle des cinq paraboles <span class="math">f, g, h, i, j</span> (graphique page 136). Toute forme équivalente est acceptée.</p>',
      graph: {
        xMin: -7, xMax: 10, yMin: -7, yMax: 7, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
        curves: [
          { type: 'quad', a: -0.5, b: 5.5, c: -14, color: C.green, label: 'f', labelPos: { x: 8.8, y: -4.5 } },
          { type: 'quad', a: -2, b: 0, c: -2, color: C.blue, label: 'g', labelPos: { x: -2.1, y: -5.8 } },
          { type: 'quad', a: 0.5, b: 4, c: 10, color: C.red, label: 'h', labelPos: { x: -1.6, y: 5.8 } },
          { type: 'quad', a: 1, b: -3, c: 0, color: C.plum, label: 'i', labelPos: { x: 4.3, y: 5.5 } },
          { type: 'quad', a: -1 / 3, b: -10 / 3, c: -34 / 3, color: '#d946ef', label: 'j', labelPos: { x: -3.4, y: -3.4 } }
        ]
      },
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'f', label: 'f(x) (verte)', placeholder: 'Ex : -1/2(x - 4)(x - 7)', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return -0.5 * (x - 4) * (x - 7); }); }, expectedText: M.formatQuadFactoredHtml(-0.5, 4, 7, 'f(x)') },
        { id: 'g', label: 'g(x) (bleue)', placeholder: 'Ex : -2x^2 - 2', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return -2 * x * x - 2; }); }, expectedText: M.formatQuadPolyHtml(-2, 0, -2, 'g(x)') },
        { id: 'h', label: 'h(x) (rouge)', placeholder: 'Ex : 1/2(x + 4)^2 + 2', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 0.5 * (x + 4) * (x + 4) + 2; }); }, expectedText: M.formatQuadStandardHtml(0.5, -4, 2, 'h(x)') },
        { id: 'i', label: 'i(x) (violette)', placeholder: 'Ex : x(x - 3)', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return x * (x - 3); }); }, expectedText: M.formatQuadFactoredHtml(1, 0, 3, 'i(x)') },
        { id: 'j', label: 'j(x) (magenta)', placeholder: 'Ex : -1/3(x + 5)^2 - 3', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return (-1 / 3) * (x + 5) * (x + 5) - 3; }); }, expectedText: M.formatQuadStandardHtml(-1 / 3, -5, -3, 'j(x)') }
      ],
      hintHtml: 'Utilise la forme factorisée pour <span class="math">f, i</span> (zéros entiers) et la forme standard pour <span class="math">g, h, j</span> (sommets entiers).',
      solutionStepsHtml: [
        '<strong>f</strong> : <span class="math">−1/2(x − 4)(x − 7)</span>.',
        '<strong>g</strong> : <span class="math">−2x<sup>2</sup> − 2</span>.',
        '<strong>h</strong> : <span class="math">1/2(x + 4)<sup>2</sup> + 2</span>.',
        '<strong>i</strong> : <span class="math">x(x − 3)</span>.',
        '<strong>j</strong> : <span class="math">−1/3(x + 5)<sup>2</sup> − 3</span>.'
      ],
      makeVariant: function () {
        var fA = M.pick([-1, -0.5, 0.5, 1]), fXs = M.randInt(-4, -2), fYs = fA > 0 ? M.randInt(-4, 1) : M.randInt(0, 4);
        var gA = M.pick([-1, 1, 2]), gXs = M.randInt(1, 4), gYs = gA > 0 ? M.randInt(-4, 0) : M.randInt(1, 4);
        var fDx = Math.abs(fA) === 0.5 ? 2 : 1;
        var gDx = 1;
        return {
          id: 'ex-6-8-var',
          num: 'Ex. 6.8 (Variante)',
          chapter: 'ch6',
          objectiveCode: '6.4',
          title: 'Retrouver 2 nouvelles paraboles sur le graphe',
          promptHtml: '<p>Détermine l’expression fonctionnelle des deux paraboles <span class="math">f</span> (bleue) et <span class="math">g</span> (rouge).</p>',
          graph: {
            xMin: -7, xMax: 7, yMin: -6, yMax: 6, xStep: 1, yStep: 1, subGrid: 2, xLabel: 'x', yLabel: 'y',
            curves: [
              { type: 'quad', a: fA, b: -2 * fA * fXs, c: fA * fXs * fXs + fYs, color: C.blue },
              { type: 'quad', a: gA, b: -2 * gA * gXs, c: gA * gXs * gXs + gYs, color: C.red }
            ],
            points: [
              { x: fXs, y: fYs, color: C.blue, label: 'Sf' },
              { x: fXs + fDx, y: fA * fDx * fDx + fYs, color: C.blue, radius: 4 },
              { x: gXs, y: gYs, color: C.red, label: 'Sg' },
              { x: gXs + gDx, y: gA * gDx * gDx + gYs, color: C.red, radius: 4 }
            ]
          },
          inputType: 'fields',
          keypad: true,
          fields: [
            { id: 'f', label: 'f(x) (bleue)', placeholder: 'Ex : (x + 3)^2 - 2', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return fA * (x - fXs) * (x - fXs) + fYs; }); }, expectedText: M.formatQuadStandardHtml(fA, fXs, fYs, 'f(x)') },
            { id: 'g', label: 'g(x) (rouge)', placeholder: 'Ex : -(x - 2)^2 + 3', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return gA * (x - gXs) * (x - gXs) + gYs; }); }, expectedText: M.formatQuadStandardHtml(gA, gXs, gYs, 'g(x)') }
          ],
          hintHtml: 'Lis chaque sommet <span class="math">S</span> puis utilise le second point marqué pour calculer <span class="math">a</span> dans la forme standard.',
          solutionStepsHtml: [
            '<strong>f (bleue)</strong> : sommet ' + M.pointHtml(fXs, fYs) + ' et point ' + M.pointHtml(fXs + fDx, fA * fDx * fDx + fYs) + ' ⇒ ' + M.formatQuadStandardHtml(fA, fXs, fYs, 'f(x)') + '.',
            '<strong>g (rouge)</strong> : sommet ' + M.pointHtml(gXs, gYs) + ' et point ' + M.pointHtml(gXs + gDx, gA * gDx * gDx + gYs) + ' ⇒ ' + M.formatQuadStandardHtml(gA, gXs, gYs, 'g(x)') + '.'
          ]
        };
      }
    },

    // ==================== Ex. 6.9 ====================
    {
      id: 'ex-6-9',
      num: 'Ex. 6.9',
      chapter: 'ch6',
      objectiveCode: '6.4',
      title: 'Parabole par deux zéros et un point',
      promptHtml:
        '<p>Détermine l’expression fonctionnelle de la fonction du deuxième degré <span class="math">f</span> intersectant l’axe <span class="math">O<sub>x</sub></span> en <span class="math">x = 5</span> et <span class="math">x = −2</span> et passant par le point <span class="math">A(1 ; 24)</span>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'eq', label: 'f(x)', placeholder: 'Ex : -2(x - 5)(x + 2)', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return -2 * (x - 5) * (x + 2); }); }, expectedText: M.formatQuadFactoredHtml(-2, 5, -2, 'f(x)') }
      ],
      hintHtml: 'Pose <span class="math">f(x) = a(x − 5)(x + 2)</span> et remplace <span class="math">x = 1, y = 24</span>.',
      solutionStepsHtml: [
        '<span class="math">24 = a(1 − 5)(1 + 2) = a(−4)(3) = −12a ⇒ a = −2</span>.',
        'Donc <span class="math">f(x) = −2(x − 5)(x + 2)</span>.'
      ],
      makeVariant: function () {
        var r1 = M.randInt(-5, -1), r2 = M.randInt(2, 6), a = M.pick([-3, -2, -0.5, 0.5, 2, 3]);
        var xA = M.randInt(0, 1);
        var yA = a * (xA - r1) * (xA - r2);
        return {
          id: 'ex-6-9-var', num: 'Ex. 6.9 (Variante)', chapter: 'ch6', objectiveCode: '6.4', title: 'Parabole par deux zéros et un point (variante)',
          promptHtml: '<p>Détermine <span class="math">f(x)</span> intersectant <span class="math">O<sub>x</sub></span> en <span class="math">x = ' + r1 + '</span> et <span class="math">x = ' + r2 + '</span> et passant par ' + M.pointHtml(xA, yA, 'A') + '.</p>',
          inputType: 'fields', keypad: true,
          fields: [{ id: 'eq', label: 'f(x)', placeholder: 'Forme factorisée ou polynomiale', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return a * (x - r1) * (x - r2); }); }, expectedText: M.formatQuadFactoredHtml(a, r1, r2, 'f(x)') }],
          hintHtml: 'Utilise la forme factorisée <span class="math">a(x − x<sub>1</sub>)(x − x<sub>2</sub>)</span>.',
          solutionStepsHtml: [
            '<span class="math">' + M.valHtml(yA) + ' = a(' + (xA - r1) + ')(' + (xA - r2) + ') ⇒ a = ' + M.valHtml(a) + '</span>.',
            M.formatQuadFactoredHtml(a, r1, r2, 'f(x)') + '.'
          ]
        };
      }
    },

    // ==================== Ex. 6.10 ====================
    {
      id: 'ex-6-10',
      num: 'Ex. 6.10',
      chapter: 'ch6',
      objectiveCode: '6.4',
      title: 'Parabole par son sommet et un point',
      promptHtml:
        '<p>Détermine l’expression fonctionnelle de la fonction du deuxième degré <span class="math">f</span> de sommet <span class="math">S(−7 ; −8)</span> passant par le point <span class="math">A(−3 ; 7)</span>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'eq', label: 'f(x)', placeholder: 'Ex : 15/16(x + 7)^2 - 8', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return (15 / 16) * (x + 7) * (x + 7) - 8; }); }, expectedText: M.formatQuadStandardHtml(15 / 16, -7, -8, 'f(x)') }
      ],
      hintHtml: 'Pose la forme standard <span class="math">f(x) = a(x + 7)<sup>2</sup> − 8</span> et remplace <span class="math">A(−3 ; 7)</span>.',
      solutionStepsHtml: [
        '<span class="math">7 = a(−3 + 7)<sup>2</sup> − 8 ⇒ 15 = 16a ⇒ a = 15/16</span>.',
        'Donc ' + M.formatQuadStandardHtml(15 / 16, -7, -8, 'f(x)') + '.'
      ],
      makeVariant: function () {
        var xs = M.randInt(-6, 6), ys = M.randInt(-8, 8), dx = M.pick([2, 3, 4]), dy = M.randNonZero(-9, 9);
        var xA = xs + dx, yA = ys + dy;
        var a = dy / (dx * dx);
        return {
          id: 'ex-6-10-var', num: 'Ex. 6.10 (Variante)', chapter: 'ch6', objectiveCode: '6.4', title: 'Parabole par sommet et point (variante)',
          promptHtml: '<p>Détermine <span class="math">f(x)</span> de sommet ' + M.pointHtml(xs, ys, 'S') + ' passant par ' + M.pointHtml(xA, yA, 'A') + '.</p>',
          inputType: 'fields', keypad: true,
          fields: [{ id: 'eq', label: 'f(x)', placeholder: 'Ex : 3/4(x - 2)^2 + 1', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return a * (x - xs) * (x - xs) + ys; }); }, expectedText: M.formatQuadStandardHtml(a, xs, ys, 'f(x)') }],
          hintHtml: 'Pose <span class="math">y = a(x − x<sub>S</sub>)<sup>2</sup> + y<sub>S</sub></span> puis trouve <span class="math">a</span> avec <span class="math">A</span>.',
          solutionStepsHtml: [
            '<span class="math">' + yA + ' = a(' + dx + ')<sup>2</sup> + (' + ys + ') ⇒ ' + dy + ' = ' + dx * dx + 'a ⇒ a = ' + M.fracHtml(dy, dx * dx) + '</span>.',
            M.formatQuadStandardHtml(a, xs, ys, 'f(x)') + '.'
          ]
        };
      }
    },

    // ==================== Ex. 6.11 ====================
    {
      id: 'ex-6-11',
      num: 'Ex. 6.11',
      chapter: 'ch6',
      objectiveCode: '6.4',
      title: 'Le tunnel parabolique et le camion',
      promptHtml:
        '<p>Un tunnel a une forme parabolique de <strong>4 m de diamètre</strong> et d’une <strong>hauteur de 3 m</strong>. Un camion mesurant <strong>1,8 m de large</strong> souhaite traverser ce tunnel. Quelle doit être sa hauteur maximale ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'hmax', label: 'Hauteur maximale du camion (m)', placeholder: 'Ex : 2,39', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 2.3925, 0.02); }, expectedText: '2,39 m (2,3925 m)' }
      ],
      hintHtml: 'Place le sommet en <span class="math">S(0 ; 3)</span> et la base en <span class="math">(±2 ; 0)</span>, puis calcule <span class="math">f(0,9)</span>.',
      solutionStepsHtml: [
        '<span class="math">y = ax<sup>2</sup> + 3</span> avec <span class="math">(2 ; 0)</span> ⇒ <span class="math">a = −3/4 = −0,75</span>.',
        'Demi-largeur du camion : <span class="math">x = 0,9 m</span> ⇒ <span class="math">f(0,9) = −0,75 · 0,81 + 3 = 2,3925 ≈ 2,39 m</span>.'
      ],
      makeVariant: function () {
        var diam = M.pick([6, 8, 10]);
        var R = diam / 2;
        var H = M.pick([4, 4.5, 5, 6]);
        var w = M.pick([2, 2.4, 2.6, 3]);
        var a = -H / (R * R);
        var hMax = a * (w / 2) * (w / 2) + H;
        return {
          id: 'ex-6-11-var', num: 'Ex. 6.11 (Variante)', chapter: 'ch6', objectiveCode: '6.4', title: 'Tunnel parabolique (variante)',
          promptHtml: '<p>Un tunnel parabolique mesure <strong>' + diam + ' m de large</strong> à sa base et <strong>' + M.formatNumberFR(H) + ' m de haut</strong> au centre. Quelle hauteur maximale peut avoir un véhicule de <strong>' + M.formatNumberFR(w) + ' m de large</strong> passant au centre ?</p>',
          inputType: 'fields',
          fields: [{ id: 'hmax', label: 'Hauteur maximale (m, arrondie à 0,01)', placeholder: 'Ex : 3,52', check: function (v) { return M.areNumbersClose(M.parseNumber(v), hMax, 0.03); }, expectedText: M.formatNumberFR(hMax, 2) + ' m' }],
          hintHtml: 'Pose <span class="math">S(0 ; ' + M.formatNumberFR(H) + ')</span> et <span class="math">(' + R + ' ; 0)</span>, puis calcule <span class="math">f(' + M.formatNumberFR(w / 2) + ')</span>.',
          solutionStepsHtml: [
            '<span class="math">a = −' + M.formatNumberFR(H) + ' / ' + R * R + ' = ' + M.formatNumberFR(a, 4) + '</span>.',
            'Pour <span class="math">x = ' + M.formatNumberFR(w / 2) + '</span> : <span class="math">f(' + M.formatNumberFR(w / 2) + ') ≈ ' + M.formatNumberFR(hMax, 2) + ' m</span>.'
          ]
        };
      }
    },

    // ==================== Ex. 6.12 ====================
    {
      id: 'ex-6-12',
      num: 'Ex. 6.12',
      chapter: 'ch6',
      objectiveCode: '6.5',
      title: 'Intersection parabole et droite (a, b, c)',
      subParts: [
        {
          label: 'a) 2 points',
          promptHtml: '<p>Détermine le(s) point(s) d’intersection entre :</p><div class="math-display ch6">P : y = x<sup>2</sup> + 7x − 5 &nbsp; et &nbsp; d : y = 4x + 5</div>',
          inputType: 'fields', keypad: true,
          fields: [{ id: 'pts', label: 'Point(s) d’intersection', placeholder: 'Ex : (2 ; 13) (-5 ; -15)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: 2, y: 13 }, { x: -5, y: -15 }], 0.03); }, expectedText: 'I₁(2 ; 13) et I₂(−5 ; −15)' }],
          hintHtml: 'Pose <span class="math">x<sup>2</sup> + 7x − 5 = 4x + 5</span>.',
          solutionStepsHtml: ['<span class="math">x<sup>2</sup> + 3x − 10 = 0 ⇔ (x + 5)(x − 2) = 0</span>.', 'Avec <span class="math">y = 4x + 5</span> : <span class="math">(2 ; 13)</span> et <span class="math">(−5 ; −15)</span>.']
        },
        {
          label: 'b) 1 point (tangente)',
          promptHtml: '<p>Détermine le(s) point(s) d’intersection entre :</p><div class="math-display ch6">P : y = 4x<sup>2</sup> − x + 2 &nbsp; et &nbsp; d : y = 3x + 1</div>',
          inputType: 'fields', keypad: true,
          fields: [{ id: 'pts', label: 'Point(s) d’intersection', placeholder: 'Ex : (1/2 ; 5/2)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: 0.5, y: 2.5 }], 0.03); }, expectedText: 'I(1/2 ; 5/2)' }],
          hintHtml: 'Ramène tout à gauche : tu devrais reconnaître une identité remarquable !',
          solutionStepsHtml: ['<span class="math">4x<sup>2</sup> − 4x + 1 = 0 ⇔ (2x − 1)<sup>2</sup> = 0 ⇒ x = 1/2</span>.', '<span class="math">y = 3(1/2) + 1 = 5/2</span> ⇒ <span class="math">I(1/2 ; 5/2)</span>.']
        },
        {
          label: 'c) Aucun point',
          promptHtml: '<p>Détermine le(s) point(s) d’intersection entre :</p><div class="math-display ch6">P : y = 7x<sup>2</sup> + 3x + 2 &nbsp; et &nbsp; d : y = x − 2</div>',
          inputType: 'fields', keypad: true,
          fields: [{ id: 'pts', label: 'Point(s) d’intersection (ou « aucun »)', placeholder: 'Ex : aucun', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [], 0.03); }, expectedText: 'Pas d’intersection' }],
          hintHtml: 'Calcule le discriminant <span class="math">Δ</span> de <span class="math">7x<sup>2</sup> + 2x + 4 = 0</span>.',
          solutionStepsHtml: ['<span class="math">7x<sup>2</sup> + 2x + 4 = 0</span> : <span class="math">Δ = 4 − 112 = −108 &lt; 0</span> ⇒ <strong>Pas d’intersection</strong>.']
        }
      ],
      makeVariant: function () {
        var gen = global.GeneratorsCh6.topics.find(function (t) { return t.code === '6.5'; });
        return Object.assign({ id: 'ex-6-12-var', num: 'Ex. 6.12 (Variante)' }, gen.generate('approfondi'));
      }
    },

    // ==================== Ex. 6.13 ====================
    {
      id: 'ex-6-13',
      num: 'Ex. 6.13',
      chapter: 'ch6',
      objectiveCode: '6.5',
      title: 'Intersection de deux paraboles',
      promptHtml:
        '<p>Détermine les coordonnées du (ou des) point(s) d’intersection des paraboles :</p>' +
        '<div class="math-display ch6">P<sub>1</sub> : y = x<sup>2</sup> + 5x − 2<br/>P<sub>2</sub> : y = 2x<sup>2</sup> + 11x − 9</div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'pts', label: 'Points d’intersection', placeholder: 'Ex : (-7 ; 12) (1 ; 4)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: -7, y: 12 }, { x: 1, y: 4 }], 0.03); }, expectedText: 'I₁(−7 ; 12) et I₂(1 ; 4)' }
      ],
      hintHtml: 'Pose <span class="math">2x<sup>2</sup> + 11x − 9 = x<sup>2</sup> + 5x − 2</span>.',
      solutionStepsHtml: [
        '<span class="math">x<sup>2</sup> + 6x − 7 = 0 ⇔ (x + 7)(x − 1) = 0 ⇒ x<sub>1</sub> = −7, x<sub>2</sub> = 1</span>.',
        'Dans <span class="math">P<sub>1</sub></span> : <span class="math">y<sub>1</sub> = 49 − 35 − 2 = 12</span> et <span class="math">y<sub>2</sub> = 1 + 5 − 2 = 4</span> ⇒ <span class="math">(−7 ; 12)</span> et <span class="math">(1 ; 4)</span>.'
      ],
      makeVariant: function () {
        var r1 = M.randInt(-5, -1), r2 = M.randInt(1, 4), b1 = M.randInt(-2, 4), c1 = M.randInt(-3, 3);
        var b2 = b1 - (r1 + r2), c2 = c1 + r1 * r2;
        var y1 = r1 * r1 + b1 * r1 + c1, y2 = r2 * r2 + b1 * r2 + c1;
        return {
          id: 'ex-6-13-var', num: 'Ex. 6.13 (Variante)', chapter: 'ch6', objectiveCode: '6.5', title: 'Intersection de deux paraboles (variante)',
          promptHtml: '<p>Trouve les points d’intersection de :</p><div class="math-display ch6">' + M.formatQuadPolyHtml(1, b1, c1, 'P<sub>1</sub> : y') + '<br/>' + M.formatQuadPolyHtml(2, b2, c2, 'P<sub>2</sub> : y') + '</div>',
          inputType: 'fields', keypad: true,
          fields: [{ id: 'pts', label: 'Points d’intersection', placeholder: 'Ex : (-3 ; 2) (2 ; 7)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: r1, y: y1 }, { x: r2, y: y2 }], 0.03); }, expectedText: M.pointHtml(r1, y1, 'I₁') + ' et ' + M.pointHtml(r2, y2, 'I₂') }],
          hintHtml: 'Résous <span class="math">P<sub>2</sub>(x) − P<sub>1</sub>(x) = 0</span>.',
          solutionStepsHtml: [
            '<span class="math">P<sub>2</sub> − P<sub>1</sub> = 0 ⇔ (x − (' + r1 + '))(x − (' + r2 + ')) = 0</span>.',
            'Points : ' + M.pointHtml(r1, y1, 'I₁') + ' et ' + M.pointHtml(r2, y2, 'I₂') + '.'
          ]
        };
      }
    },

    // ==================== Ex. 6.14 ====================
    {
      id: 'ex-6-14',
      num: 'Ex. 6.14',
      chapter: 'ch6',
      objectiveCode: '6.5',
      title: 'Équations & intersections depuis le graphique (P et d)',
      promptHtml:
        '<p>Sur le graphe ci-dessous, la parabole <span class="math">P</span> a pour sommet <span class="math">S(2 ; −1)</span> et passe par <span class="math">B(3 ; 2)</span>. La droite <span class="math">d</span> passe par <span class="math">A(0 ; 1)</span> et <span class="math">B(3 ; 2)</span>.</p>' +
        '<p>a) Trouve l’équation de <span class="math">P</span> et de <span class="math">d</span>.<br/>b) Calcule les points d’intersection entre <span class="math">P</span> et <span class="math">d</span>.</p>',
      graph: {
        xMin: -1, xMax: 6, yMin: -2, yMax: 8, xStep: 1, yStep: 1, subGrid: 2, xLabel: 'x', yLabel: 'y',
        curves: [
          { type: 'quad', a: 3, b: -12, c: 11, color: C.red, label: 'P', labelPos: { x: 4.1, y: 7.2 } },
          { type: 'linear', p: 1 / 3, h: 1, color: C.green, label: 'd', labelPos: { x: 5.1, y: 2.3 } }
        ],
        points: [
          { x: 2, y: -1, color: C.red, label: 'S(2 ; -1)', dx: 8, dy: 12 },
          { x: 0, y: 1, color: C.axis, label: 'A(0 ; 1)', dx: 8, dy: 14 },
          { x: 3, y: 2, color: C.axis, label: 'B(3 ; 2)', dx: 8, dy: 14 }
        ]
      },
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'p', label: 'a1) Équation de la parabole P', placeholder: 'Ex : 3(x - 2)^2 - 1', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 3 * (x - 2) * (x - 2) - 1; }); }, expectedText: 'y = 3(x − 2)² − 1' },
        { id: 'd', label: 'a2) Équation de la droite d', placeholder: 'Ex : 1/3x + 1', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return (1 / 3) * x + 1; }); }, expectedText: M.formatLinearHtml(1 / 3, 1) },
        { id: 'pts', label: 'b) Points d’intersection', placeholder: 'Ex : (10/9 ; 37/27) (3 ; 2)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: 10 / 9, y: 37 / 27 }, { x: 3, y: 2 }], 0.03); }, expectedText: 'I₁(10/9 ; 37/27) et I₂(3 ; 2)' }
      ],
      hintHtml: 'Tu connais déjà un point d’intersection (<span class="math">B(3 ; 2)</span>) ! Cela te permet de factoriser facilement après avoir posé <span class="math">P(x) = d(x)</span>.',
      solutionStepsHtml: [
        'a) <span class="math">P : 2 = a(3 − 2)<sup>2</sup> − 1 ⇒ a = 3</span> ⇒ <span class="math">y = 3(x − 2)<sup>2</sup> − 1</span>. Droite <span class="math">d</span> : pente <span class="math">(2 − 1)/(3 − 0) = 1/3</span> ⇒ <span class="math">y = 1/3 x + 1</span>.',
        'b) <span class="math">3x<sup>2</sup> − 12x + 11 = 1/3 x + 1 ⇒ 9x<sup>2</sup> − 37x + 30 = 0 ⇒ (9x − 10)(x − 3) = 0</span>.',
        'Intersections : <span class="math">I<sub>1</sub>(10/9 ; 37/27)</span> et <span class="math">I<sub>2</sub>(3 ; 2)</span>.'
      ],
      makeVariant: function () {
        var xs = M.pick([1, 2]), ys = M.pick([-2, -1]), a = M.pick([1, 2]);
        var xB = xs + 1, yB = a + ys;
        var hD = M.pick([0, 1, 2]);
        var mD = (yB - hD) / xB;
        // a(x-xs)^2 + ys = mD*x + hD -> roots xB and xOther (by Vieta: xB + xOther = (2*a*xs + mD)/a)
        var xOther = (2 * a * xs + mD) / a - xB;
        var yOther = mD * xOther + hD;
        return {
          id: 'ex-6-14-var', num: 'Ex. 6.14 (Variante)', chapter: 'ch6', objectiveCode: '6.5', title: 'Équations & intersections (variante)',
          promptHtml: '<p>La parabole <span class="math">P</span> a pour sommet ' + M.pointHtml(xs, ys, 'S') + ' et passe par ' + M.pointHtml(xB, yB, 'B') + '. La droite <span class="math">d</span> passe par ' + M.pointHtml(0, hD, 'A') + ' et ' + M.pointHtml(xB, yB, 'B') + '.</p>',
          graph: {
            xMin: -2, xMax: 6, yMin: -3, yMax: 7, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
            curves: [
              { type: 'quad', a: a, b: -2 * a * xs, c: a * xs * xs + ys, color: C.red },
              { type: 'linear', p: mD, h: hD, color: C.green }
            ],
            points: [
              { x: xs, y: ys, color: C.red, label: 'S(' + xs + ' ; ' + ys + ')', dx: 8, dy: 14 },
              { x: 0, y: hD, color: C.axis, label: 'A(0 ; ' + hD + ')' },
              { x: xB, y: yB, color: C.axis, label: 'B(' + xB + ' ; ' + yB + ')' }
            ]
          },
          inputType: 'fields', keypad: true,
          fields: [
            { id: 'p', label: 'a1) Parabole P', placeholder: 'Forme standard', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return a * (x - xs) * (x - xs) + ys; }); }, expectedText: M.formatQuadStandardHtml(a, xs, ys) },
            { id: 'd', label: 'a2) Droite d', placeholder: 'y = px + h', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return mD * x + hD; }); }, expectedText: M.formatLinearHtml(mD, hD) },
            { id: 'pts', label: 'b) Points d’intersection', placeholder: 'Les 2 points', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: xOther, y: yOther }, { x: xB, y: yB }], 0.04); }, expectedText: M.pointHtml(xOther, yOther, 'I₁') + ' et ' + M.pointHtml(xB, yB, 'I₂') }
          ],
          hintHtml: 'Trouve <span class="math">a</span> avec <span class="math">B</span>, la pente de <span class="math">d</span> avec <span class="math">A</span> et <span class="math">B</span>, puis résous <span class="math">P(x) = d(x)</span>.',
          solutionStepsHtml: [
            'a) ' + M.formatQuadStandardHtml(a, xs, ys, 'P : y') + ' et ' + M.formatLinearHtml(mD, hD, 'd : y') + '.',
            'b) Intersections : ' + M.pointHtml(xOther, yOther) + ' et ' + M.pointHtml(xB, yB) + '.'
          ]
        };
      }
    },

    // ==================== Ex. 6.15 ====================
    {
      id: 'ex-6-15',
      num: 'Ex. 6.15',
      chapter: 'ch6',
      objectiveCode: '6.5',
      title: 'Le canard et le crocodile',
      promptHtml:
        '<p>Un canard plonge selon <span class="math">y = 1/3(x − 7)<sup>2</sup> − 5</span> (surface = axe <span class="math">O<sub>x</sub></span>, <span class="math">O</span> = berge). Un crocodile s’élance en ligne droite selon <span class="math">y = −2x + 18</span> et l’attrape pendant sa remontée.</p>' +
        '<p>a) Distance initiale à la berge <span class="math">O</span> ?<br/>b) Profondeur maximale ?<br/>c) Distance horizontale <span class="math">a</span> entre le plongeon initial et le point de capture ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'a', label: 'a) Distance initiale à la berge (m)', placeholder: 'Ex : 3,13', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 7 - Math.sqrt(15), 0.05); }, expectedText: '3,13 m (7 − √15)' },
        { id: 'b', label: 'b) Profondeur maximale (m)', placeholder: 'Ex : 5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 5, 0.02); }, expectedText: '5 m' },
        { id: 'c', label: 'c) Distance horizontale a (m)', placeholder: 'Ex : 6,87', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 10 - (7 - Math.sqrt(15)), 0.06); }, expectedText: '6,87 m' }
      ],
      hintHtml: 'a) Plus petite racine de <span class="math">y = 0</span>. b) Sommet. c) Intersection avec <span class="math">y = −2x + 18</span> pour <span class="math">x &gt; 7</span>.',
      solutionStepsHtml: [
        'a) <span class="math">1/3(x − 7)<sup>2</sup> = 5 ⇒ x = 7 − √15 ≈ 3,13 m</span>.',
        'b) Sommet <span class="math">S(7 ; −5)</span> ⇒ profondeur maximale : <strong>5 m</strong>.',
        'c) <span class="math">1/3(x − 7)<sup>2</sup> − 5 = −2x + 18 ⇒ x<sup>2</sup> − 8x − 20 = 0 ⇒ x = 10</span> (car <span class="math">x &gt; 7</span>). Distance <span class="math">a = 10 − 3,13 = 6,87 m</span>.'
      ],
      makeVariant: function () {
        var xs = M.pick([6, 8]);
        var depth = M.pick([4, 6]);
        var a = 0.5;
        var xInit = xs - Math.sqrt(depth / a);
        var xMeet = xs + 2;
        var yMeet = a * 4 - depth; // < 0
        var mCroco = -2;
        var hCroco = yMeet - mCroco * xMeet;
        var distA = xMeet - xInit;
        return {
          id: 'ex-6-15-var', num: 'Ex. 6.15 (Variante)', chapter: 'ch6', objectiveCode: '6.5', title: 'Le canard et le crocodile (variante)',
          promptHtml:
            '<p>Un canard plonge selon ' + M.formatQuadStandardHtml(a, xs, -depth) + ' et un crocodile fonce en remontant selon ' + M.formatLinearHtml(mCroco, hCroco) + '.</p>' +
            '<p>a) Distance initiale à la berge <span class="math">O</span> ? b) Profondeur maximale ? c) Distance horizontale <span class="math">a</span> jusqu’à la capture (lors de la remontée <span class="math">x &gt; ' + xs + '</span>) ?</p>',
          inputType: 'fields',
          fields: [
            { id: 'a', label: 'a) Distance initiale (m)', placeholder: 'Ex : 3,17', check: function (v) { return M.areNumbersClose(M.parseNumber(v), xInit, 0.05); }, expectedText: M.formatNumberFR(xInit, 2) + ' m' },
            { id: 'b', label: 'b) Profondeur maximale (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), depth, 0.02); }, expectedText: depth + ' m' },
            { id: 'c', label: 'c) Distance horizontale a (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), distA, 0.06); }, expectedText: M.formatNumberFR(distA, 2) + ' m' }
          ],
          hintHtml: 'Trouve le premier zéro de la parabole, lis le sommet, puis résous l’intersection parabole–droite pour <span class="math">x &gt; ' + xs + '</span>.',
          solutionStepsHtml: [
            'a) <span class="math">0,5(x − ' + xs + ')<sup>2</sup> = ' + depth + ' ⇒ x = ' + xs + ' − √' + (2 * depth) + ' ≈ ' + M.formatNumberFR(xInit, 2) + ' m</span>.',
            'b) Sommet en <span class="math">y<sub>S</sub> = −' + depth + '</span> ⇒ profondeur <strong>' + depth + ' m</strong>.',
            'c) Capture lors de la remontée en <span class="math">x = ' + xMeet + '</span> ⇒ <span class="math">a ≈ ' + M.formatNumberFR(distA, 2) + ' m</span>.'
          ]
        };
      }
    },

    // ==================== Ex. 6.16 (Examen 2005) ====================
    {
      id: 'ex-6-16',
      num: 'Ex. 6.16 (Examen)',
      chapter: 'ch6',
      objectiveCode: '6.3',
      title: 'Examen 2005 : étude complète & nombre de solutions',
      promptHtml:
        '<p>La parabole <span class="math">P</span> est donnée par :</p><div class="math-display ch6">y = −2x<sup>2</sup> − 4x + 6</div>' +
        '<p>a) Détermine le sommet et les intersections avec les axes.<br/>' +
        'b) Combien de solutions possède chaque équation : <span class="math">f(x) = 100</span>, <span class="math">f(x) = −100</span>, <span class="math">f(x) = 8</span> et <span class="math">f(x) = x</span> ?</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 's', label: 'Sommet S(xS ; yS)', placeholder: 'Ex : (-1 ; 8)', check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: -1, y: 8 }, 0.02); }, expectedText: 'S(−1 ; 8)' },
        { id: 'ox', label: 'Intersections avec Ox', placeholder: 'Ex : (-3 ; 0) (1 ; 0)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: -3, y: 0 }, { x: 1, y: 0 }], 0.02); }, expectedText: '(−3 ; 0) et (1 ; 0)' },
        { id: 'oy', label: 'Intersection avec Oy', placeholder: 'Ex : (0 ; 6)', check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: 0, y: 6 }, 0.02); }, expectedText: '(0 ; 6)' },
        { id: 'n1', label: 'Nb solutions f(x) = 100', placeholder: '0, 1 ou 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 0, 0.01); }, expectedText: '0 solution' },
        { id: 'n2', label: 'Nb solutions f(x) = −100', placeholder: '0, 1 ou 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 2, 0.01); }, expectedText: '2 solutions' },
        { id: 'n3', label: 'Nb solutions f(x) = 8', placeholder: '0, 1 ou 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 1, 0.01); }, expectedText: '1 solution' },
        { id: 'n4', label: 'Nb solutions f(x) = x', placeholder: '0, 1 ou 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 2, 0.01); }, expectedText: '2 solutions' }
      ],
      postGraph: {
        xMin: -5, xMax: 4, yMin: -4, yMax: 10, xStep: 1, yStep: 2, subGrid: 1, xLabel: 'x', yLabel: 'y',
        curves: [
          { type: 'quad', a: -2, b: -4, c: 6, color: C.red },
          { type: 'linear', p: 0, h: 8, color: C.blue, dashed: true },
          { type: 'linear', p: 1, h: 0, color: C.green, dashed: true }
        ],
        points: [{ x: -1, y: 8, color: C.red, label: 'S(-1 ; 8)', dx: -26, dy: -10 }]
      },
      hintHtml: 'La parabole est concave et culmine en <span class="math">y = 8</span> : au-dessus de 8 → 0 solution ; à 8 → 1 ; en dessous → 2. Pour <span class="math">f(x) = x</span>, visualise la droite <span class="math">y = x</span> qui passe par <span class="math">(0 ; 0)</span> à l’intérieur de la parabole !',
      solutionStepsHtml: [
        'a) <span class="math">S(−1 ; 8)</span>, <span class="math">O<sub>x</sub> : (−3 ; 0), (1 ; 0)</span>, <span class="math">O<sub>y</sub> : (0 ; 6)</span>.',
        'b) <span class="math">y = 100 &gt; 8</span> → <strong>0 solution</strong> ; <span class="math">y = −100 &lt; 8</span> → <strong>2 solutions</strong> ; <span class="math">y = 8</span> (sommet) → <strong>1 solution</strong> ; <span class="math">y = x</span> coupe deux fois la parabole → <strong>2 solutions</strong>.'
      ],
      makeVariant: function () {
        var a = M.pick([-2, -1, 1, 2]);
        var xs = M.randInt(-2, 2), k = M.pick([1, 2]);
        var ys = -a * k * k;
        var b = -2 * a * xs, c = a * xs * xs + ys;
        var r1 = xs - k, r2 = xs + k;
        var high = ys + 20, low = ys - 20;
        var nbHigh = a > 0 ? 2 : 0;
        var nbLow = a > 0 ? 0 : 2;
        return {
          id: 'ex-6-16-var', num: 'Ex. 6.16 (Variante Examen)', chapter: 'ch6', objectiveCode: '6.3', title: 'Étude complète & nombre de solutions (variante)',
          promptHtml: '<p>Soit la parabole :</p><div class="math-display ch6">' + M.formatQuadPolyHtml(a, b, c, 'y') + '</div><p>Détermine le sommet, les zéros et le nombre de solutions des équations <span class="math">f(x) = ' + high + '</span>, <span class="math">f(x) = ' + ys + '</span> et <span class="math">f(x) = ' + low + '</span>.</p>',
          inputType: 'fields', keypad: true,
          fields: [
            { id: 's', label: 'Sommet S', placeholder: '(xS ; yS)', check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: xs, y: ys }, 0.02); }, expectedText: M.pointHtml(xs, ys, 'S') },
            { id: 'ox', label: 'Intersections Ox', placeholder: '(x1 ; 0) (x2 ; 0)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: r1, y: 0 }, { x: r2, y: 0 }], 0.02); }, expectedText: M.pointHtml(r1, 0) + ' et ' + M.pointHtml(r2, 0) },
            { id: 'nh', label: 'Nb solutions f(x) = ' + high, placeholder: '0, 1 ou 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), nbHigh, 0.01); }, expectedText: nbHigh + ' solution(s)' },
            { id: 'nm', label: 'Nb solutions f(x) = ' + ys, placeholder: '0, 1 ou 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 1, 0.01); }, expectedText: '1 solution' },
            { id: 'nl', label: 'Nb solutions f(x) = ' + low, placeholder: '0, 1 ou 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), nbLow, 0.01); }, expectedText: nbLow + ' solution(s)' }
          ],
          hintHtml: 'Compare chaque niveau horizontal à l’ordonnée du sommet <span class="math">y<sub>S</sub></span> en tenant compte du signe de <span class="math">a</span>.',
          solutionStepsHtml: [
            'Sommet ' + M.pointHtml(xs, ys, 'S') + ', zéros ' + M.pointHtml(r1, 0) + ' et ' + M.pointHtml(r2, 0) + '.',
            'Solutions : <span class="math">' + high + '</span> → ' + nbHigh + ', <span class="math">' + ys + '</span> → 1, <span class="math">' + low + '</span> → ' + nbLow + '.'
          ]
        };
      }
    },

    // ==================== Ex. 6.17 ====================
    {
      id: 'ex-6-17',
      num: 'Ex. 6.17',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Rectangle d’aire maximale à périmètre fixé',
      promptHtml: '<p>Parmi tous les rectangles de <strong>périmètre 10</strong>, quel est celui dont l’aire est la plus grande ? Quelle est cette aire ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'c', label: 'Longueur des côtés (carré de côté ...)', placeholder: 'Ex : 2,5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 2.5, 0.02); }, expectedText: 'Un carré de côté 2,5' },
        { id: 'a', label: 'Aire maximale', placeholder: 'Ex : 6,25', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 6.25, 0.03); }, expectedText: '6,25' }
      ],
      hintHtml: 'Périmètre : <span class="math">2x + 2y = 10 ⇒ y = 5 − x</span>, puis maximise <span class="math">A(x) = x(5 − x)</span>.',
      solutionStepsHtml: [
        '<span class="math">2x + 2y = 10 ⇒ y = 5 − x</span> et <span class="math">A(x) = −x<sup>2</sup> + 5x</span>.',
        'Sommet : <span class="math">x<sub>S</sub> = 2,5</span>, <span class="math">y = 2,5</span> (un carré) et <span class="math">A<sub>max</sub> = 6,25</span>.'
      ],
      makeVariant: function () {
        var P = M.pick([16, 20, 24, 30, 40, 50]);
        var side = P / 4, area = side * side;
        return {
          id: 'ex-6-17-var', num: 'Ex. 6.17 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: 'Rectangle d’aire max (variante)',
          promptHtml: '<p>Parmi tous les rectangles de <strong>périmètre ' + P + '</strong>, donne le côté et l’aire du rectangle d’aire maximale.</p>',
          inputType: 'fields',
          fields: [
            { id: 'c', label: 'Côté du carré optimal', placeholder: 'Ex : ' + side, check: function (v) { return M.areNumbersClose(M.parseNumber(v), side, 0.02); }, expectedText: M.formatNumberFR(side) },
            { id: 'a', label: 'Aire maximale', placeholder: 'Ex : ' + area, check: function (v) { return M.areNumbersClose(M.parseNumber(v), area, 0.05); }, expectedText: M.formatNumberFR(area) }
          ],
          hintHtml: '<span class="math">y = ' + P / 2 + ' − x</span> ⇒ <span class="math">A(x) = x(' + P / 2 + ' − x)</span>.',
          solutionStepsHtml: ['Sommet en <span class="math">x = y = ' + M.formatNumberFR(side) + '</span>, aire maximale = <span class="math">' + M.formatNumberFR(area) + '</span>.']
        };
      }
    },

    // ==================== Ex. 6.18 ====================
    {
      id: 'ex-6-18',
      num: 'Ex. 6.18',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'La gouttière de volume maximal',
      promptHtml:
        '<p>Une plaque de métal rectangulaire longue de <strong>4 mètres</strong> et large de <strong>40 centimètres</strong> est pliée des deux côtés sur une hauteur <span class="math">h</span> pour former une gouttière en U de fond <span class="math">x</span> (sans couvercle).</p>' +
        '<p>Quelles dimensions <span class="math">x</span> et <span class="math">h</span> (en cm) faut-il donner à la gouttière pour que son volume soit maximal ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'x', label: 'Largeur du fond x (en cm)', placeholder: 'Ex : 20', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 20, 0.05); }, expectedText: 'x = 20 cm' },
        { id: 'h', label: 'Hauteur des bords h (en cm)', placeholder: 'Ex : 10', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 10, 0.05); }, expectedText: 'h = 10 cm' }
      ],
      hintHtml: 'La largeur de la plaque vaut <span class="math">x + 2h = 40</span>. Maximiser le volume revient à maximiser l’aire de la section <span class="math">S = x · h</span>.',
      solutionStepsHtml: [
        'Contrainte : <span class="math">x + 2h = 40 ⇒ x = 40 − 2h</span>.',
        'Section <span class="math">S(h) = h(40 − 2h) = −2h<sup>2</sup> + 40h</span> ⇒ sommet en <span class="math">h = 10 cm</span>.',
        'Alors <span class="math">x = 40 − 20 = 20 cm</span>.'
      ],
      makeVariant: function () {
        var W = M.pick([30, 48, 60, 80]);
        var hOpt = W / 4, xOpt = W / 2;
        return {
          id: 'ex-6-18-var', num: 'Ex. 6.18 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: 'La gouttière (variante)',
          promptHtml: '<p>Une plaque de métal large de <strong>' + W + ' cm</strong> est pliée des deux côtés pour former une gouttière en U (fond <span class="math">x</span>, bords <span class="math">h</span>). Trouve <span class="math">x</span> et <span class="math">h</span> maximisant le volume.</p>',
          inputType: 'fields',
          fields: [
            { id: 'x', label: 'Fond x (cm)', placeholder: 'cm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), xOpt, 0.05); }, expectedText: M.formatNumberFR(xOpt) + ' cm' },
            { id: 'h', label: 'Hauteur h (cm)', placeholder: 'cm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), hOpt, 0.05); }, expectedText: M.formatNumberFR(hOpt) + ' cm' }
          ],
          hintHtml: '<span class="math">x + 2h = ' + W + '</span> et maximise <span class="math">x · h</span>.',
          solutionStepsHtml: ['<span class="math">S(h) = h(' + W + ' − 2h)</span> ⇒ <span class="math">h = ' + M.formatNumberFR(hOpt) + ' cm</span> et <span class="math">x = ' + M.formatNumberFR(xOpt) + ' cm</span>.']
        };
      }
    },

    // ==================== Ex. 6.19 ====================
    {
      id: 'ex-6-19',
      num: 'Ex. 6.19',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: '6 enclos identiques pour un zoo (288 m de clôture)',
      promptHtml:
        '<p>On dispose de <strong>288 mètres</strong> de clôture grillagée pour construire <strong>6 enclos identiques</strong> disposés en grille <strong>3 colonnes × 2 rangées</strong> (donc 3 grandes rangées horizontales de 3 enclos de large et 4 séparations verticales de 2 enclos de haut).</p>' +
        '<p>Quelles dimensions (largeur et longueur) faut-il donner à <strong>chaque enclos</strong> pour maximiser la surface totale ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'd1', label: 'Largeur d’un enclos (côté horizontal, en m)', placeholder: 'Ex : 16', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 16, 0.05) || M.areNumbersClose(M.parseNumber(v), 18, 0.05); }, expectedText: '16 m' },
        { id: 'd2', label: 'Hauteur d’un enclos (côté vertical, en m)', placeholder: 'Ex : 18', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 18, 0.05) || M.areNumbersClose(M.parseNumber(v), 16, 0.05); }, expectedText: '18 m' }
      ],
      hintHtml: 'Si un enclos mesure <span class="math">x</span> par <span class="math">y</span>, il y a <span class="math">3 · 3 = 9</span> segments de longueur <span class="math">x</span> et <span class="math">4 · 2 = 8</span> segments de longueur <span class="math">y</span> : <span class="math">9x + 8y = 288</span> !',
      solutionStepsHtml: [
        'Contrainte : <span class="math">9x + 8y = 288 ⇒ y = 36 − (9/8)x</span>.',
        'Aire totale <span class="math">A(x) = 6xy = 6x(36 − (9/8)x) = −(27/4)x<sup>2</sup> + 216x</span>.',
        'Sommet : <span class="math">x<sub>S</sub> = −216 / (−27/2) = 16 m</span>, d’où <span class="math">y = 36 − 18 = 18 m</span>.'
      ],
      makeVariant: function () {
        // Grille 3x2 avec clôture = 144 * k
        var k = M.pick([1, 3, 4]);
        var L = 144 * k;
        var xOpt = 8 * k, yOpt = 9 * k;
        return {
          id: 'ex-6-19-var', num: 'Ex. 6.19 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: '6 enclos pour un zoo (variante)',
          promptHtml: '<p>Avec <strong>' + L + ' m</strong> de clôture pour construire 6 enclos identiques (grille 3 × 2 : <span class="math">9x + 8y = ' + L + '</span>), quelles dimensions <span class="math">x</span> et <span class="math">y</span> donner à chaque enclos ?</p>',
          inputType: 'fields',
          fields: [
            { id: 'x', label: 'Côté horizontal x d’un enclos (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), xOpt, 0.05); }, expectedText: xOpt + ' m' },
            { id: 'y', label: 'Côté vertical y d’un enclos (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), yOpt, 0.05); }, expectedText: yOpt + ' m' }
          ],
          hintHtml: 'À l’optimum, la moitié de la clôture va aux segments horizontaux (<span class="math">9x = ' + L / 2 + '</span>) et l’autre moitié aux verticaux (<span class="math">8y = ' + L / 2 + '</span>).',
          solutionStepsHtml: ['<span class="math">9x = ' + L / 2 + ' ⇒ x = ' + xOpt + ' m</span> et <span class="math">8y = ' + L / 2 + ' ⇒ y = ' + yOpt + ' m</span>.']
        };
      }
    },

    // ==================== Ex. 6.20 ====================
    {
      id: 'ex-6-20',
      num: 'Ex. 6.20',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Rectangle d’aire maximale sous une droite',
      promptHtml:
        '<p>Un rectangle situé dans le premier quadrant est limité par l’axe <span class="math">O<sub>x</sub></span>, l’axe <span class="math">O<sub>y</sub></span> et un sommet sur la droite <span class="math">y = −½x + 3</span>.</p>' +
        '<p>Quelles sont les dimensions <span class="math">x</span> et <span class="math">y</span> de ce rectangle d’aire maximale ?</p>',
      graph: {
        xMin: -1, xMax: 7, yMin: -1, yMax: 4, xStep: 1, yStep: 1, subGrid: 2, xLabel: 'x', yLabel: 'y',
        curves: [{ type: 'linear', p: -0.5, h: 3, color: C.blue }],
        zones: [{ fnTop: function () { return 1.5; }, fnBottom: function () { return 0; }, xStart: 0, xEnd: 3, fill: 'rgba(132, 204, 22, 0.25)' }],
        points: [{ x: 3, y: 1.5, color: C.axis, label: '(x ; y)' }]
      },
      inputType: 'fields',
      fields: [
        { id: 'x', label: 'Largeur x', placeholder: 'Ex : 3', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 3, 0.02); }, expectedText: '3' },
        { id: 'y', label: 'Hauteur y', placeholder: 'Ex : 3/2 ou 1,5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 1.5, 0.02); }, expectedText: '3/2 (= 1,5)' }
      ],
      hintHtml: 'L’aire du rectangle vaut <span class="math">A(x) = x · y = x(−½x + 3)</span>.',
      solutionStepsHtml: [
        '<span class="math">A(x) = −½x<sup>2</sup> + 3x</span>.',
        'Sommet : <span class="math">x<sub>S</sub> = −3 / (−1) = 3</span> et <span class="math">y = −½(3) + 3 = 3/2</span>.'
      ],
      makeVariant: function () {
        var xZero = M.pick([4, 6, 8, 10]), yZero = M.pick([4, 5, 6, 8]);
        var p = -yZero / xZero;
        var xOpt = xZero / 2, yOpt = yZero / 2;
        return {
          id: 'ex-6-20-var', num: 'Ex. 6.20 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: 'Rectangle sous une droite (variante)',
          promptHtml: '<p>Trouve les dimensions <span class="math">x</span> et <span class="math">y</span> du rectangle d’aire maximale limité par <span class="math">O<sub>x</sub></span>, <span class="math">O<sub>y</sub></span> et la droite ' + M.formatLinearHtml(p, yZero) + '.</p>',
          inputType: 'fields',
          fields: [
            { id: 'x', label: 'Largeur x', placeholder: 'x', check: function (v) { return M.areNumbersClose(M.parseNumber(v), xOpt, 0.02); }, expectedText: M.valHtml(xOpt) },
            { id: 'y', label: 'Hauteur y', placeholder: 'y', check: function (v) { return M.areNumbersClose(M.parseNumber(v), yOpt, 0.02); }, expectedText: M.valHtml(yOpt) }
          ],
          hintHtml: 'Maximise <span class="math">A(x) = x · (' + M.formatLinearHtml(p, yZero, '') + ')</span>.',
          solutionStepsHtml: ['Sommet au milieu des zéros <span class="math">0</span> et <span class="math">' + xZero + '</span> : <span class="math">x = ' + M.valHtml(xOpt) + '</span> et <span class="math">y = ' + M.valHtml(yOpt) + '</span>.']
        };
      }
    },

    // ==================== Ex. 6.21 ====================
    {
      id: 'ex-6-21',
      num: 'Ex. 6.21',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Société immobilière : 180 studios',
      promptHtml:
        '<p>Une société immobilière possède <strong>180 studios</strong> qui sont tous occupés quand le loyer est de <strong>300 francs/mois</strong>. À chaque augmentation de <strong>10 francs</strong>, <strong>5 studios</strong> sont libérés.</p>' +
        '<p>Quel devrait être le loyer pour obtenir un revenu mensuel maximal ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'rent', label: 'Loyer mensuel optimal (francs)', placeholder: 'Ex : 330', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 330, 0.5); }, expectedText: '330 francs/mois' }
      ],
      hintHtml: 'Pose <span class="math">x</span> le nombre d’augmentations de 10 fr. : <span class="math">R(x) = (300 + 10x)(180 − 5x)</span>.',
      solutionStepsHtml: [
        '<span class="math">R(x) = (300 + 10x)(180 − 5x)</span> : zéros <span class="math">x<sub>1</sub> = −30</span> et <span class="math">x<sub>2</sub> = 36</span>.',
        'Sommet : <span class="math">x<sub>S</sub> = (−30 + 36)/2 = 3</span> augmentations ⇒ loyer = <span class="math">300 + 30 = 330 francs</span>.'
      ],
      makeVariant: function () {
        var gen = global.GeneratorsCh6.topics.find(function (t) { return t.code === '6.6'; });
        return Object.assign({ id: 'ex-6-21-var', num: 'Ex. 6.21 (Variante)' }, gen.generate('standard'));
      }
    },

    // ==================== Ex. 6.22 ====================
    {
      id: 'ex-6-22',
      num: 'Ex. 6.22',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Recette d’un match de football',
      promptHtml:
        '<p>Lorsque les places pour un match de football coûtent <strong>40 francs</strong>, il y a <strong>14\'000 spectateurs</strong>. Chaque augmentation de <strong>1 franc</strong> fait perdre <strong>280 spectateurs</strong>.</p>' +
        '<p>Quel prix d’entrée doit-on fixer pour maximiser la recette du club ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'p', label: 'Prix d’entrée optimal (francs)', placeholder: 'Ex : 45', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 45, 0.1); }, expectedText: '45 francs' }
      ],
      hintHtml: '<span class="math">R(x) = (40 + x)(14\'000 − 280x)</span>.',
      solutionStepsHtml: [
        'Zéros : <span class="math">x<sub>1</sub> = −40</span> et <span class="math">x<sub>2</sub> = 14\'000/280 = 50</span>.',
        'Sommet : <span class="math">x<sub>S</sub> = (−40 + 50)/2 = 5</span> ⇒ prix optimal = <span class="math">40 + 5 = 45 francs</span>.'
      ],
      makeVariant: function () {
        var p0 = M.pick([25, 30, 35, 50]), dn = M.pick([100, 150, 200]), shift = M.pick([5, 6, 8, 10]);
        var q0 = dn * (p0 + 2 * shift), pOpt = p0 + shift;
        return {
          id: 'ex-6-22-var', num: 'Ex. 6.22 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: 'Recette d’un match (variante)',
          promptHtml: '<p>À <strong>' + p0 + ' francs</strong> la place, il y a <strong>' + M.formatNumberFR(q0) + ' spectateurs</strong>. Chaque augmentation de <strong>1 franc</strong> fait perdre <strong>' + dn + ' spectateurs</strong>. Quel prix maximise la recette ?</p>',
          inputType: 'fields',
          fields: [{ id: 'p', label: 'Prix optimal (fr.)', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), pOpt, 0.1); }, expectedText: pOpt + ' francs' }],
          hintHtml: '<span class="math">R(x) = (' + p0 + ' + x)(' + M.formatNumberFR(q0) + ' − ' + dn + 'x)</span>.',
          solutionStepsHtml: ['Sommet à <span class="math">x<sub>S</sub> = ' + shift + '</span> ⇒ prix = <strong>' + pOpt + ' francs</strong>.']
        };
      }
    },

    // ==================== Ex. 6.23 ====================
    {
      id: 'ex-6-23',
      num: 'Ex. 6.23',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Parking de 600 places : baisse de tarif',
      promptHtml:
        '<p>Un parking d’une capacité totale de <strong>600 places</strong> loue ses places à <strong>120 francs/mois</strong>. Actuellement, <strong>480 places</strong> sont occupées. Si on diminuait le prix mensuel de <strong>1 franc</strong>, <strong>5 places</strong> supplémentaires seraient occupées.</p>' +
        '<p>Quel devrait être le prix mensuel pour maximiser le revenu ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'p', label: 'Prix mensuel optimal (francs)', placeholder: 'Ex : 108', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 108, 0.2); }, expectedText: '108 francs (540 places occupées ≤ 600)' }
      ],
      hintHtml: 'Pose <span class="math">x</span> la baisse en francs : <span class="math">R(x) = (120 − x)(480 + 5x)</span>. Vérifie ensuite que le nombre de places reste <span class="math">≤ 600</span> !',
      solutionStepsHtml: [
        '<span class="math">R(x) = (120 − x)(480 + 5x)</span> : zéros <span class="math">x<sub>1</sub> = 120</span> et <span class="math">x<sub>2</sub> = −96</span>.',
        'Sommet : <span class="math">x<sub>S</sub> = (120 − 96)/2 = 12</span> francs de baisse ⇒ prix = <strong>108 francs</strong>.',
        'Vérification capacité : <span class="math">480 + 5 · 12 = 540 ≤ 600</span> places (valide !).'
      ],
      makeVariant: function () {
        var p0 = M.pick([100, 140, 150]), dn = M.pick([4, 5]), drop = M.pick([10, 12, 15]);
        // xs = (p0 - q0/dn)/2 = drop => q0 = dn*(p0 - 2*drop)
        var q0 = dn * (p0 - 2 * drop), cap = q0 + dn * drop + 80;
        var pOpt = p0 - drop;
        return {
          id: 'ex-6-23-var', num: 'Ex. 6.23 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: 'Parking (variante)',
          promptHtml: '<p>Un parking de <strong>' + cap + ' places</strong> loue à <strong>' + p0 + ' fr./mois</strong> avec <strong>' + q0 + ' places</strong> occupées. Chaque baisse de <strong>1 franc</strong> attire <strong>' + dn + ' clients</strong> de plus. Quel prix maximise le revenu ?</p>',
          inputType: 'fields',
          fields: [{ id: 'p', label: 'Prix optimal (fr.)', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), pOpt, 0.2); }, expectedText: pOpt + ' francs' }],
          hintHtml: '<span class="math">R(x) = (' + p0 + ' − x)(' + q0 + ' + ' + dn + 'x)</span>.',
          solutionStepsHtml: ['Baisse optimale <span class="math">x<sub>S</sub> = ' + drop + ' fr.</span> ⇒ prix = <strong>' + pOpt + ' francs</strong> (' + (q0 + dn * drop) + ' places ≤ ' + cap + ').']
        };
      }
    },

    // ==================== Ex. 6.24 ====================
    {
      id: 'ex-6-24',
      num: 'Ex. 6.24',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Distance verticale maximale (droite & parabole)',
      promptHtml:
        '<p>Soient la droite <span class="math">d : y = −x + 1</span> et la parabole <span class="math">p : y = x<sup>2</sup> + 2x − 3</span>.</p>' +
        '<p>a) Détermine les points d’intersection <span class="math">I<sub>1</sub></span> et <span class="math">I<sub>2</sub></span>.<br/>b) Trouve la distance verticale maximale entre <span class="math">p</span> et <span class="math">d</span> sur <span class="math">[x<sub>1</sub> ; x<sub>2</sub>]</span>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'pts', label: 'a) Points d’intersection', placeholder: 'Ex : (-4 ; 5) (1 ; 0)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: -4, y: 5 }, { x: 1, y: 0 }], 0.02); }, expectedText: 'I₁(−4 ; 5) et I₂(1 ; 0)' },
        { id: 'dmax', label: 'b) Distance verticale maximale', placeholder: 'Ex : 25/4 ou 6,25', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 6.25, 0.02); }, expectedText: '25/4 (= 6,25)' }
      ],
      hintHtml: 'Maximise <span class="math">D(x) = d(x) − p(x)</span> : ses zéros sont <span class="math">x<sub>1</sub></span> et <span class="math">x<sub>2</sub></span>, donc son sommet est au milieu !',
      solutionStepsHtml: [
        'a) <span class="math">x<sup>2</sup> + 3x − 4 = 0 ⇒ I<sub>1</sub>(−4 ; 5)</span> et <span class="math">I<sub>2</sub>(1 ; 0)</span>.',
        'b) <span class="math">D(x) = −x<sup>2</sup> − 3x + 4</span>, sommet en <span class="math">x<sub>S</sub> = −3/2</span> ⇒ <span class="math">D(−3/2) = 25/4 = 6,25</span>.'
      ],
      makeVariant: function () {
        var r1 = M.randInt(-4, -1), r2 = M.randInt(1, 4);
        var m = M.randInt(-2, 2), h = M.randInt(-2, 3);
        // p(x) - d(x) = (x - r1)(x - r2) => p(x) = x^2 + (m - r1 - r2)x + (h + r1*r2)
        var b = m - (r1 + r2), c = h + r1 * r2;
        var y1 = m * r1 + h, y2 = m * r2 + h;
        var xm = (r1 + r2) / 2;
        var dMax = Math.abs((xm - r1) * (xm - r2));
        return {
          id: 'ex-6-24-var', num: 'Ex. 6.24 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: 'Distance verticale maximale (variante)',
          promptHtml: '<p>Soient ' + M.formatLinearHtml(m, h, 'd : y') + ' et ' + M.formatQuadPolyHtml(1, b, c, 'p : y') + '. Trouve leurs intersections et la distance verticale maximale entre elles.</p>',
          inputType: 'fields', keypad: true,
          fields: [
            { id: 'pts', label: 'a) Points d’intersection', placeholder: '(x1 ; y1) (x2 ; y2)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: r1, y: y1 }, { x: r2, y: y2 }], 0.03); }, expectedText: M.pointHtml(r1, y1) + ' et ' + M.pointHtml(r2, y2) },
            { id: 'dmax', label: 'b) Distance verticale maximale', placeholder: 'Ex : 6,25', check: function (v) { return M.areNumbersClose(M.parseNumber(v), dMax, 0.03); }, expectedText: M.valHtml(dMax) }
          ],
          hintHtml: 'Trouve d’abord <span class="math">x<sub>1</sub></span> et <span class="math">x<sub>2</sub></span>, puis évalue <span class="math">d(x) − p(x)</span> en <span class="math">x<sub>S</sub> = (x<sub>1</sub> + x<sub>2</sub>)/2</span>.',
          solutionStepsHtml: [
            'a) Intersections : ' + M.pointHtml(r1, y1) + ' et ' + M.pointHtml(r2, y2) + '.',
            'b) Distance maximale en <span class="math">x<sub>S</sub> = ' + M.valHtml(xm) + '</span> : <span class="math">D<sub>max</sub> = ' + M.valHtml(dMax) + '</span>.'
          ]
        };
      }
    },

    // ==================== Ex. 6.25 ====================
    {
      id: 'ex-6-25',
      num: 'Ex. 6.25',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Distance maximale dans la région hachurée',
      promptHtml:
        '<p>On donne la parabole <span class="math">f(x) = −0,25x<sup>2</sup> + 3x − 5</span> et la droite <span class="math">g(x) = −0,4x + 4</span>.</p>' +
        '<p>a) Détermine les points d’intersection <span class="math">P<sub>1</sub></span> et <span class="math">P<sub>2</sub></span>.<br/>b) Détermine la distance verticale maximale <span class="math">d</span> entre la parabole et la droite dans la région colorée.</p>',
      graph: {
        xMin: -1, xMax: 11.5, yMin: -1.5, yMax: 6.5, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
        zones: [{
          fnTop: function (x) { return -0.25 * x * x + 3 * x - 5; },
          fnBottom: function (x) { return -0.4 * x + 4; },
          xStart: 3.6, xEnd: 10, fill: 'rgba(245, 158, 11, 0.28)'
        }],
        curves: [
          { type: 'quad', a: -0.25, b: 3, c: -5, color: C.red },
          { type: 'linear', p: -0.4, h: 4, color: C.blue }
        ],
        points: [
          { x: 3.6, y: 2.56, color: C.axis, label: 'P₁' },
          { x: 10, y: 0, color: C.axis, label: 'P₂' }
        ]
      },
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'pts', label: 'a) Points P1 et P2', placeholder: 'Ex : (3,6 ; 2,56) (10 ; 0)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: 3.6, y: 2.56 }, { x: 10, y: 0 }], 0.04); }, expectedText: '(3,6 ; 2,56) et (10 ; 0)' },
        { id: 'd', label: 'b) Distance maximale d', placeholder: 'Ex : 2,56', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 2.56, 0.03); }, expectedText: '2,56' }
      ],
      hintHtml: 'Pose <span class="math">f(x) − g(x) = −0,25x<sup>2</sup> + 3,4x − 9</span> : ses zéros donnent <span class="math">P<sub>1</sub>, P<sub>2</sub></span> et son sommet donne la distance maximale <span class="math">d</span> !',
      solutionStepsHtml: [
        'a) <span class="math">−0,25x<sup>2</sup> + 3,4x − 9 = 0 ⇒ x<sub>1</sub> = 3,6</span> et <span class="math">x<sub>2</sub> = 10</span> ⇒ <span class="math">P<sub>1</sub>(3,6 ; 2,56)</span> et <span class="math">P<sub>2</sub>(10 ; 0)</span>.',
        'b) Sommet en <span class="math">x<sub>S</sub> = (3,6 + 10)/2 = 6,8</span> ⇒ <span class="math">d = f(6,8) − g(6,8) = 2,56</span>.'
      ],
      makeVariant: function () {
        var r1 = M.pick([2, 3, 4]), r2 = r1 + M.pick([4, 6]);
        var m = -0.5, h = 5;
        // f(x) - g(x) = -0.5(x-r1)(x-r2)
        var a = -0.5, b = 0.5 * (r1 + r2) + m, c = -0.5 * r1 * r2 + h;
        var y1 = m * r1 + h, y2 = m * r2 + h;
        var xm = (r1 + r2) / 2, dMax = 0.5 * (xm - r1) * (r2 - xm);
        return {
          id: 'ex-6-25-var', num: 'Ex. 6.25 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: 'Distance dans la région colorée (variante)',
          promptHtml: '<p>Soient ' + M.formatQuadPolyHtml(a, b, c) + ' et ' + M.formatLinearHtml(m, h, 'g(x)') + '. Trouve les points d’intersection et la distance verticale maximale entre les courbes.</p>',
          inputType: 'fields', keypad: true,
          fields: [
            { id: 'pts', label: 'a) Points d’intersection', placeholder: '(x1 ; y1) (x2 ; y2)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: r1, y: y1 }, { x: r2, y: y2 }], 0.04); }, expectedText: M.pointHtml(r1, y1) + ' et ' + M.pointHtml(r2, y2) },
            { id: 'd', label: 'b) Distance maximale d', placeholder: 'Ex : 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), dMax, 0.03); }, expectedText: M.formatNumberFR(dMax, 2) }
          ],
          hintHtml: 'Calcule <span class="math">D(x) = f(x) − g(x)</span>, trouve ses zéros puis son sommet.',
          solutionStepsHtml: ['Intersections : ' + M.pointHtml(r1, y1) + ' et ' + M.pointHtml(r2, y2) + '. Distance maximale en <span class="math">x = ' + xm + '</span> : <span class="math">d = ' + M.formatNumberFR(dMax, 2) + '</span>.']
        };
      }
    },

    // ==================== Ex. 6.26 ====================
    {
      id: 'ex-6-26',
      num: 'Ex. 6.26',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Piste d’athlétisme de 400 m & terrain de foot',
      promptHtml:
        '<p>Une piste d’athlétisme de <strong>400 m</strong> est formée d’un rectangle (le terrain de football de longueur <span class="math">L</span> et largeur <span class="math">l = 2r</span>) complété par deux demi-disques de rayon <span class="math">r</span> aux extrémités.</p>' +
        '<p>Détermine la longueur et la largeur du terrain de football d’aire maximale. <em>(Rappel : périmètre d’un cercle = <span class="math">2πr</span>)</em>.</p>',
      inputType: 'fields',
      fields: [
        { id: 'L', label: 'Longueur L du terrain (m)', placeholder: 'Ex : 100', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 100, 0.1); }, expectedText: '100 m' },
        { id: 'l', label: 'Largeur l = 2r du terrain (m, exacte 200/pi ou décimal)', placeholder: 'Ex : 200/pi ou 63,66', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 200 / Math.PI, 0.15); }, expectedText: '200/π ≈ 63,66 m' }
      ],
      hintHtml: 'Périmètre total : <span class="math">2L + 2πr = 400 ⇒ L = 200 − πr</span>. Maximise ensuite l’aire du rectangle <span class="math">A(r) = L · (2r)</span>.',
      solutionStepsHtml: [
        'Contrainte : <span class="math">2L + 2πr = 400 ⇒ L = 200 − πr</span>.',
        'Aire : <span class="math">A(r) = 2r(200 − πr) = −2πr<sup>2</sup> + 400r</span>.',
        'Sommet : <span class="math">r<sub>S</sub> = −400 / (−4π) = 100/π</span> ⇒ largeur <span class="math">l = 2r = 200/π ≈ 63,66 m</span> et longueur <span class="math">L = 200 − 100 = 100 m</span>.'
      ],
      makeVariant: function () {
        var P = M.pick([200, 300, 500, 600]);
        var L = P / 4, l = P / (2 * Math.PI);
        return {
          id: 'ex-6-26-var', num: 'Ex. 6.26 (Variante)', chapter: 'ch6', objectiveCode: '6.6', title: 'Piste d’athlétisme (variante)',
          promptHtml: '<p>Même situation avec une piste d’athlétisme de <strong>' + P + ' m</strong>. Donne la longueur et la largeur du terrain rectangulaire d’aire maximale.</p>',
          inputType: 'fields',
          fields: [
            { id: 'L', label: 'Longueur L (m)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), L, 0.1); }, expectedText: M.formatNumberFR(L) + ' m' },
            { id: 'l', label: 'Largeur l (m, ex : ' + P / 2 + '/pi)', placeholder: 'm', check: function (v) { return M.areNumbersClose(M.parseNumber(v), l, 0.15); }, expectedText: (P / 2) + '/π ≈ ' + M.formatNumberFR(l, 2) + ' m' }
          ],
          hintHtml: '<span class="math">2L + 2πr = ' + P + '</span> et maximise <span class="math">A(r) = 2rL</span>.',
          solutionStepsHtml: ['Longueur <span class="math">L = ' + M.formatNumberFR(L) + ' m</span> et largeur <span class="math">l = ' + P / 2 + '/π ≈ ' + M.formatNumberFR(l, 2) + ' m</span>.']
        };
      }
    },

    // ==================== Ex. 6.27 ====================
    {
      id: 'ex-6-27',
      num: 'Ex. 6.27',
      chapter: 'ch6',
      objectiveCode: '6.7',
      title: 'Calculatrices : revenu, coût et profit maximal',
      promptHtml:
        '<p>La demande de calculatrices en fonction du prix <span class="math">p</span> vaut <span class="math">x = 3\'920 − 28p</span> et le coût de production vaut <span class="math">C(x) = 30x + 11\'872</span>.</p>' +
        '<p>a) Exprime <span class="math">R(p)</span> en fonction de <span class="math">p</span>.<br/>b) Exprime <span class="math">C(p)</span> en fonction de <span class="math">p</span>.<br/>c) Détermine le <strong>profit maximal</strong>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'r', label: 'a) Revenu R(p)', placeholder: 'Ex : 3920p - 28p^2', check: function (v) { return M.checkFunctionEquivalent(v, function (p) { return 3920 * p - 28 * p * p; }, 'p'); }, expectedText: "R(p) = 3'920p − 28p²" },
        { id: 'c', label: 'b) Coût C(p)', placeholder: 'Ex : 129472 - 840p', check: function (v) { return M.checkFunctionEquivalent(v, function (p) { return 129472 - 840 * p; }, 'p'); }, expectedText: "C(p) = 129'472 − 840p" },
        { id: 'bmax', label: 'c) Profit maximal (francs)', placeholder: 'Ex : 72828', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 72828, 2); }, expectedText: "72'828 francs (à p = 85 fr.)" }
      ],
      hintHtml: 'Remplace <span class="math">x</span> par <span class="math">3\'920 − 28p</span> dans <span class="math">R = p · x</span> et dans <span class="math">C(x)</span>, puis calcule le sommet de <span class="math">B(p) = R(p) − C(p)</span>.',
      solutionStepsHtml: [
        'a) <span class="math">R(p) = p(3\'920 − 28p) = 3\'920p − 28p<sup>2</sup></span>.',
        'b) <span class="math">C(p) = 30(3\'920 − 28p) + 11\'872 = 129\'472 − 840p</span>.',
        'c) <span class="math">B(p) = −28p<sup>2</sup> + 4\'760p − 129\'472</span> ⇒ sommet à <span class="math">p<sub>S</sub> = 4\'760 / 56 = 85 fr.</span> et <span class="math">B(85) = 72\'828 francs</span>.'
      ],
      makeVariant: function () {
        var gen = global.GeneratorsCh6.topics.find(function (t) { return t.code === '6.7'; });
        return Object.assign({ id: 'ex-6-27-var', num: 'Ex. 6.27 (Variante)' }, gen.generate('standard'));
      }
    },

    // ==================== Ex. 6.28 ====================
    {
      id: 'ex-6-28',
      num: 'Ex. 6.28',
      chapter: 'ch6',
      objectiveCode: '6.7',
      title: 'Auteur de livre de mathématiques',
      promptHtml:
        '<p>La demande d’un livre de mathématiques est <span class="math">x = 1\'200 − 15p</span>. Coûts : <strong>9\'300 francs</strong> de frais fixes et <strong>8 francs</strong> par livre.</p>' +
        '<p>Détermine le prix pour un revenu maximal, les seuils de rentabilité inférieur et supérieur, le prix du bénéfice maximal et ce bénéfice.</p>',
      inputType: 'fields',
      fields: [
        { id: 'pr', label: 'a) Prix revenu maximal (fr.)', placeholder: 'Ex : 40', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 40, 0.05); }, expectedText: "40 francs (revenu : 24'000 fr.)" },
        { id: 's1', label: 'b) Seuil de rentabilité inférieur (fr.)', placeholder: 'Ex : 18', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 18, 0.05); }, expectedText: '18 francs' },
        { id: 's2', label: 'c) Seuil de rentabilité supérieur (fr.)', placeholder: 'Ex : 70', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 70, 0.05); }, expectedText: '70 francs' },
        { id: 'pb', label: 'd1) Prix bénéfice maximal (fr.)', placeholder: 'Ex : 44', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 44, 0.05); }, expectedText: '44 francs' },
        { id: 'bmax', label: 'd2) Bénéfice maximal (fr.)', placeholder: 'Ex : 10140', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 10140, 1); }, expectedText: "10'140 francs" }
      ],
      hintHtml: '<span class="math">R(p) = 1\'200p − 15p<sup>2</sup></span>, <span class="math">C(p) = 18\'900 − 120p</span>, <span class="math">B(p) = −15p<sup>2</sup> + 1\'320p − 18\'900</span>.',
      solutionStepsHtml: [
        'a) Revenu max en <span class="math">p = 40 fr.</span> (<span class="math">24\'000 fr.</span>).',
        'b-c) <span class="math">B(p) = −15(p − 18)(p − 70) = 0</span> ⇒ <strong>18 fr.</strong> et <strong>70 fr.</strong>.',
        'd) Bénéfice max en <span class="math">p = 44 fr.</span> : <strong>10\'140 francs</strong>.'
      ],
      makeVariant: function () {
        var gen = global.GeneratorsCh6.topics.find(function (t) { return t.code === '6.7'; });
        return Object.assign({ id: 'ex-6-28-var', num: 'Ex. 6.28 (Variante)' }, gen.generate('approfondi'));
      }
    },

    // ==================== Ex. 6.29 ====================
    {
      id: 'ex-6-29',
      num: 'Ex. 6.29',
      chapter: 'ch6',
      objectiveCode: '6.7',
      title: 'Nouveau produit : analyse économique complète',
      promptHtml:
        '<p>La demande d’un nouveau produit vaut <span class="math">x = 660 − 22p</span>. Les coûts se montent à <strong>820 francs</strong> de frais fixes plus <strong>7 francs</strong> par objet.</p>' +
        '<p>a) Détermine <span class="math">R(p)</span>, <span class="math">C(p)</span> et <span class="math">B(p)</span>.<br/>' +
        'c) Prix et revenu maximal ?<br/>' +
        'e) Prix, nombre d’objets et bénéfice maximal ?</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'bp', label: 'a) Bénéfice B(p)', placeholder: 'Ex : -22p^2 + 814p - 5440', check: function (v) { return M.checkFunctionEquivalent(v, function (p) { return -22 * p * p + 814 * p - 5440; }, 'p'); }, expectedText: "B(p) = −22p² + 814p − 5'440" },
        { id: 'pr', label: 'c1) Prix pour revenu maximal (fr.)', placeholder: 'Ex : 15', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 15, 0.05); }, expectedText: "15 fr. (330 objets, 4'950 fr.)" },
        { id: 'pb', label: 'e1) Prix pour bénéfice maximal (fr.)', placeholder: 'Ex : 18,5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 18.5, 0.05); }, expectedText: '18,5 francs' },
        { id: 'qb', label: 'e2) Nombre d’objets vendus à ce prix', placeholder: 'Ex : 253', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 253, 0.5); }, expectedText: '253 objets' },
        { id: 'bm', label: 'e3) Bénéfice maximal (fr.)', placeholder: 'Ex : 2089,5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 2089.5, 1); }, expectedText: "2'089,5 francs" }
      ],
      hintHtml: '<span class="math">R(p) = 660p − 22p<sup>2</sup></span> et <span class="math">C(p) = 820 + 7(660 − 22p) = 5\'440 − 154p</span>.',
      solutionStepsHtml: [
        'a) <span class="math">R(p) = 660p − 22p<sup>2</sup></span>, <span class="math">C(p) = 5\'440 − 154p</span>, <span class="math">B(p) = −22p<sup>2</sup> + 814p − 5\'440</span>.',
        'b-c) Revenu positif entre 0 et 30 fr. ; max à <span class="math">p = 15 fr.</span> (330 objets, 4\'950 fr.).',
        'd-e) Bénéfice positif entre ~8,75 et 28,25 fr. ; max à <span class="math">p = 18,5 fr.</span> → <span class="math">x = 253</span> objets et <span class="math">B(18,5) = 2\'089,5 fr.</span>'
      ],
      makeVariant: function () {
        var gen = global.GeneratorsCh6.topics.find(function (t) { return t.code === '6.7'; });
        return Object.assign({ id: 'ex-6-29-var', num: 'Ex. 6.29 (Variante)' }, gen.generate('approfondi'));
      }
    },

    // ==================== Ex. 6.30 ====================
    {
      id: 'ex-6-30',
      num: 'Ex. 6.30',
      chapter: 'ch6',
      objectiveCode: '6.7',
      title: 'La compagnie MALBARRÉE (analyse du profit)',
      promptHtml:
        '<p>La compagnie MALBARRÉE modélise son profit mensuel en fonction du prix <span class="math">x</span> par :</p>' +
        '<div class="math-display ch6"><span class="math">P(x) = −210x<sup>2</sup> + 4\'620x − 13\'650</span></div>' +
        '<p>a) Profit à 8 fr. ? b) Prix pour un profit nul ? c-d) Prix et profit maximal ? e) 20 fr., bonne idée ? f) Intervalle où le profit est positif et croissant ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'a', label: 'a) Profit à 8 francs (fr.)', placeholder: 'Ex : 9870', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 9870, 1); }, expectedText: "9'870 francs" },
        { id: 'b1', label: 'b1) Prix inférieur à profit nul (fr.)', placeholder: 'Ex : 3,50', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 3.5167, 0.06); }, expectedText: '≈ 3,50 francs' },
        { id: 'b2', label: 'b2) Prix supérieur à profit nul (fr.)', placeholder: 'Ex : 18,50', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 18.4833, 0.06); }, expectedText: '≈ 18,50 francs' },
        { id: 'c', label: 'c) Prix pour profit maximal (fr.)', placeholder: 'Ex : 11', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 11, 0.05); }, expectedText: '11 francs' },
        { id: 'd', label: 'd) Profit maximal (fr.)', placeholder: 'Ex : 11760', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 11760, 1); }, expectedText: "11'760 francs" }
      ],
      hintHtml: 'Simplifie <span class="math">P(x) = 0</span> en divisant par <span class="math">−210</span> : <span class="math">x<sup>2</sup> − 22x + 65 = 0</span>.',
      solutionStepsHtml: [
        'a) <span class="math">P(8) = 9\'870 francs</span>.',
        'b) <span class="math">x<sup>2</sup> − 22x + 65 = 0</span> (<span class="math">Δ = 224</span>) ⇒ <span class="math">x<sub>1</sub> ≈ 3,50 fr.</span> et <span class="math">x<sub>2</sub> ≈ 18,50 fr.</span>.',
        'c-d) Sommet à <span class="math">x<sub>S</sub> = 11 francs</span> et <span class="math">P(11) = 11\'760 francs</span>.',
        'e-f) À 20 fr., le profit est négatif (mauvaise idée). Il est positif et croissant sur <span class="math">[3,50 ; 11]</span>.'
      ],
      makeVariant: function () {
        var k = M.pick([100, 150, 200]), r1 = M.pick([4, 5, 6]), r2 = r1 + M.pick([10, 12, 14]);
        var xs = (r1 + r2) / 2;
        var a = -k, b = k * (r1 + r2), c = -k * r1 * r2;
        var pTest = r1 + 3;
        var valTest = a * pTest * pTest + b * pTest + c;
        var pMax = a * xs * xs + b * xs + c;
        return {
          id: 'ex-6-30-var', num: 'Ex. 6.30 (Variante)', chapter: 'ch6', objectiveCode: '6.7', title: 'Analyse d’un profit mensuel (variante)',
          promptHtml: '<p>Une entreprise a pour profit mensuel :</p><div class="math-display ch6">' + M.formatQuadPolyHtml(a, b, c, 'P(x)') + '</div><p>Détermine le profit à ' + pTest + ' fr., les deux prix à profit nul, le prix optimal et le profit maximal.</p>',
          inputType: 'fields',
          fields: [
            { id: 'a', label: 'a) Profit à ' + pTest + ' fr.', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), valTest, 1); }, expectedText: M.formatNumberFR(valTest) + ' fr.' },
            { id: 'b1', label: 'b1) Prix inférieur à profit nul', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), r1, 0.05); }, expectedText: r1 + ' fr.' },
            { id: 'b2', label: 'b2) Prix supérieur à profit nul', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), r2, 0.05); }, expectedText: r2 + ' fr.' },
            { id: 'c', label: 'c) Prix pour profit maximal', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), xs, 0.05); }, expectedText: xs + ' fr.' },
            { id: 'd', label: 'd) Profit maximal', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), pMax, 1); }, expectedText: M.formatNumberFR(pMax) + ' fr.' }
          ],
          hintHtml: 'Divise <span class="math">P(x) = 0</span> par <span class="math">−' + k + '</span> pour factoriser facilement.',
          solutionStepsHtml: [
            '<span class="math">P(x) = −' + k + '(x − ' + r1 + ')(x − ' + r2 + ')</span>.',
            'Zéros : ' + r1 + ' fr. et ' + r2 + ' fr. ; sommet à <strong>' + xs + ' fr.</strong> (profit max : <strong>' + M.formatNumberFR(pMax) + ' fr.</strong>).'
          ]
        };
      }
    },

    // ==================== Ex. 6.31 ====================
    {
      id: 'ex-6-31',
      num: 'Ex. 6.31',
      chapter: 'ch6',
      objectiveCode: '6.7',
      title: 'Disque de stationnement électronique (inventeur)',
      promptHtml:
        '<p>Un jeune inventeur investit <strong>72\'000 francs</strong> en équipement, puis fabrique chaque disque pour <strong>12 francs</strong>. La demande vaut <span class="math">x = 42\'000 − 1\'400p</span>.</p>' +
        '<p>a) Détermine le prix optimal, le bénéfice maximal et le nombre d’articles vendus.<br/>' +
        'b) Il décide de fixer un prix <strong>au-dessus</strong> de celui trouvé en a) et réalise un bénéfice de <strong>35\'800 francs</strong>. Quel prix a-t-il fixé ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'p', label: 'a1) Prix optimal (fr.)', placeholder: 'Ex : 21', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 21, 0.05); }, expectedText: '21 francs' },
        { id: 'bmax', label: 'a2) Bénéfice maximal (fr.)', placeholder: 'Ex : 41400', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 41400, 1); }, expectedText: "41'400 francs" },
        { id: 'qty', label: 'a3) Articles vendus', placeholder: 'Ex : 12600', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 12600, 1); }, expectedText: "12'600 articles" },
        { id: 'p2', label: 'b) Prix fixé pour 35\'800 fr. de bénéfice', placeholder: 'Ex : 23', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 23, 0.05); }, expectedText: '23 francs' }
      ],
      hintHtml: 'Une fois que tu as <span class="math">B(p)</span>, écris-le sous forme standard <span class="math">−1\'400(p − 21)<sup>2</sup> + 41\'400</span> : résoudre <span class="math">B(p) = 35\'800</span> devient ultra rapide !',
      solutionStepsHtml: [
        'a) <span class="math">B(p) = −1\'400p<sup>2</sup> + 58\'800p − 576\'000</span> ⇒ sommet à <span class="math">p = 21 fr.</span>, <span class="math">B(21) = 41\'400 fr.</span>, <span class="math">x(21) = 12\'600</span> articles.',
        'b) <span class="math">−1\'400(p − 21)<sup>2</sup> + 41\'400 = 35\'800 ⇒ 1\'400(p − 21)<sup>2</sup> = 5\'600 ⇒ (p − 21)<sup>2</sup> = 4</span> ⇒ <span class="math">p = 21 + 2 = 23 francs</span> (car au-dessus de 21).'
      ],
      makeVariant: function () {
        var n = M.pick([500, 1000]), pZero = M.pick([30, 40]), m = n * pZero, cv = M.pick([10, 12]);
        var pOpt = (pZero + cv) / 2;
        var cf = n * 20; // sûr d'avoir un gros bénéfice
        // B(p) = -n(p - pOpt)^2 + Bmax
        var bMax = n * (pOpt - cv) * (pOpt - cv) - cf;
        var deltaP = M.pick([2, 3]);
        var targetB = bMax - n * deltaP * deltaP;
        var qtyOpt = m - n * pOpt;
        var pChosen = pOpt + deltaP;
        return {
          id: 'ex-6-31-var', num: 'Ex. 6.31 (Variante)', chapter: 'ch6', objectiveCode: '6.7', title: 'Inventeur & prix au-dessus du sommet (variante)',
          promptHtml:
            '<p>Investissement fixe : <strong>' + M.formatNumberFR(cf) + ' fr.</strong>, coût variable : <strong>' + cv + ' fr./article</strong>, demande : <span class="math">x = ' + M.formatNumberFR(m) + ' − ' + M.formatNumberFR(n) + 'p</span>.</p>' +
            '<p>a) Trouve le prix optimal, le bénéfice maximal et les ventes.<br/>b) L’inventeur fixe un prix <strong>au-dessus</strong> de l’optimum et obtient <strong>' + M.formatNumberFR(targetB) + ' francs</strong> de bénéfice. Quel prix a-t-il choisi ?</p>',
          inputType: 'fields',
          fields: [
            { id: 'p', label: 'a1) Prix optimal (fr.)', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), pOpt, 0.05); }, expectedText: pOpt + ' francs' },
            { id: 'bm', label: 'a2) Bénéfice maximal (fr.)', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), bMax, 1); }, expectedText: M.formatNumberFR(bMax) + ' francs' },
            { id: 'q', label: 'a3) Articles vendus', placeholder: 'articles', check: function (v) { return M.areNumbersClose(M.parseNumber(v), qtyOpt, 1); }, expectedText: M.formatNumberFR(qtyOpt) + ' articles' },
            { id: 'p2', label: 'b) Prix fixé au-dessus de l’optimum', placeholder: 'fr.', check: function (v) { return M.areNumbersClose(M.parseNumber(v), pChosen, 0.05); }, expectedText: pChosen + ' francs' }
          ],
          hintHtml: 'Utilise la forme standard <span class="math">B(p) = −' + M.formatNumberFR(n) + '(p − ' + pOpt + ')<sup>2</sup> + B<sub>max</sub></span> pour la question b).',
          solutionStepsHtml: [
            'a) Sommet à <span class="math">p = ' + pOpt + ' fr.</span>, <span class="math">B<sub>max</sub> = ' + M.formatNumberFR(bMax) + ' fr.</span>, <span class="math">x = ' + M.formatNumberFR(qtyOpt) + '</span> articles.',
            'b) <span class="math">' + M.formatNumberFR(n) + '(p − ' + pOpt + ')<sup>2</sup> = ' + M.formatNumberFR(n * deltaP * deltaP) + ' ⇒ p = ' + pOpt + ' + ' + deltaP + ' = ' + pChosen + ' francs</span>.'
          ]
        };
      }
    }
  ];

  global.CourseCh6 = {
    list: COURSE_CH6
  };
})(window);
