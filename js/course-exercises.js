/* ==========================================================================
   Exercices authentiques du polycopié — Chapitres 5 & 6 (vérifiés avec corrigé)
   ========================================================================== */

(function (global) {
  'use strict';

  var M = global.MathUtils;
  var C = global.GraphCanvas.COLORS;

  var COURSE_CH5 = [
    {
      id: 'ex-5-4-5',
      num: 'Ex. 5.4 & 5.5',
      chapter: 'ch5',
      objectiveCode: '5.4',
      title: 'Équation de droites (pente + point & deux points)',
      promptHtml:
        '<p><strong>Ex. 5.4</strong> — Détermine l’expression fonctionnelle de la droite de pente <span class="math">−3</span> passant par <span class="math">A(4 ; 7)</span>.</p>' +
        '<p><strong>Ex. 5.5 c)</strong> — Détermine l’expression fonctionnelle de la droite passant par <span class="math">A(−8 ; −12)</span> et <span class="math">B(4 ; −3)</span>.</p>' +
        '<p><strong>Ex. 5.5 d)</strong> — Droite passant par <span class="math">A(−4 ; 1)</span> et <span class="math">B(10 ; −7)</span>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'e54',
          label: 'Ex. 5.4 : y =',
          placeholder: 'Ex : -3x + 19',
          check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return -3 * x + 19; }); },
          expectedText: M.formatLinearHtml(-3, 19)
        },
        {
          id: 'e55c',
          label: 'Ex. 5.5 c) : y =',
          placeholder: 'Ex : 3/4x - 6',
          check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 0.75 * x - 6; }); },
          expectedText: M.formatLinearHtml(0.75, -6)
        },
        {
          id: 'e55d',
          label: 'Ex. 5.5 d) : y =',
          placeholder: 'Ex : -4/7x - 9/7',
          check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return (-4 / 7) * x - 9 / 7; }); },
          expectedText: M.formatLinearHtml(-4 / 7, -9 / 7)
        }
      ],
      hintHtml: 'Utilise <span class="math">p = (y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>)</span> puis remplace les coordonnées d’un point dans <span class="math">y = px + h</span>.',
      solutionStepsHtml: [
        '<strong>Ex. 5.4</strong> : <span class="math">7 = −3 · 4 + h ⇒ h = 19</span>, donc <span class="math">y = −3x + 19</span>.',
        '<strong>Ex. 5.5 c)</strong> : <span class="math">p = (−3 − (−12)) / (4 − (−8)) = 9 / 12 = 3/4</span> ; avec <span class="math">B(4 ; −3)</span> : <span class="math">−3 = 3 + h ⇒ h = −6</span>, d’où ' + M.formatLinearHtml(0.75, -6) + '.',
        '<strong>Ex. 5.5 d)</strong> : <span class="math">p = (−7 − 1) / (10 − (−4)) = −8 / 14 = −4/7</span> ; avec <span class="math">A(−4 ; 1)</span> : <span class="math">1 = 16/7 + h ⇒ h = −9/7</span>, d’où ' + M.formatLinearHtml(-4 / 7, -9 / 7) + '.'
      ]
    },
    {
      id: 'ex-5-6',
      num: 'Ex. 5.6',
      chapter: 'ch5',
      objectiveCode: '5.4',
      title: 'Retrouver 5 fonctions à partir de leurs droites',
      promptHtml:
        '<p>Trouve l’expression fonctionnelle des cinq fonctions <span class="math">f, g, h, i, j</span> représentées sur le repère (identique au graphique de la page 97).</p>',
      graph: {
        xMin: -8,
        xMax: 8,
        yMin: -6,
        yMax: 7,
        xStep: 1,
        yStep: 1,
        subGrid: 1,
        xLabel: 'x',
        yLabel: 'y',
        curves: [
          { type: 'linear', p: 2, h: -3, color: C.green, label: 'f', labelPos: { x: 4.7, y: 6 } },
          { type: 'linear', p: -1, h: 4, color: C.blue, label: 'g', labelPos: { x: 6.8, y: -3.2 } },
          { type: 'linear', p: 3 / 5, h: 2, color: C.red, label: 'h', labelPos: { x: 6.8, y: 5.7 } },
          { type: 'linear', p: -4 / 7, h: 0, color: C.plum, label: 'i', labelPos: { x: -6.5, y: 3.9 } },
          { type: 'linear', p: 0, h: 3, color: '#d946ef', label: 'j', labelPos: { x: 7.2, y: 2.5 } }
        ]
      },
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'f', label: 'f(x) (verte)', placeholder: 'Ex : 2x - 3', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 2 * x - 3; }); }, expectedText: M.formatLinearHtml(2, -3, 'f(x)') },
        { id: 'g', label: 'g(x) (bleue)', placeholder: 'Ex : -x + 4', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return -x + 4; }); }, expectedText: M.formatLinearHtml(-1, 4, 'g(x)') },
        { id: 'h', label: 'h(x) (rouge)', placeholder: 'Ex : 3/5x + 2', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 0.6 * x + 2; }); }, expectedText: M.formatLinearHtml(0.6, 2, 'h(x)') },
        { id: 'i', label: 'i(x) (violette)', placeholder: 'Ex : -4/7x', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return (-4 / 7) * x; }); }, expectedText: M.formatLinearHtml(-4 / 7, 0, 'i(x)') },
        { id: 'j', label: 'j(x) (magenta)', placeholder: 'Ex : 3', check: function (v) { return M.checkFunctionEquivalent(v, function () { return 3; }); }, expectedText: M.formatLinearHtml(0, 3, 'j(x)') }
      ],
      hintHtml: 'Lis l’ordonnée à l’origine sur l’axe vertical, puis repère un autre croisement exact de la grille pour compter <span class="math">Δy / Δx</span>.',
      solutionStepsHtml: [
        '<strong>f (verte)</strong> : coupe <span class="math">O<sub>y</sub></span> en <span class="math">−3</span>, pente <span class="math">+2/1 = 2</span> ⇒ <span class="math">f(x) = 2x − 3</span>.',
        '<strong>g (bleue)</strong> : coupe <span class="math">O<sub>y</sub></span> en <span class="math">4</span>, pente <span class="math">−1</span> ⇒ <span class="math">g(x) = −x + 4</span>.',
        '<strong>h (rouge)</strong> : passe par <span class="math">(0 ; 2)</span> et <span class="math">(5 ; 5)</span>, pente <span class="math">3/5</span> ⇒ ' + M.formatLinearHtml(0.6, 2, 'h(x)') + '.',
        '<strong>i (violette)</strong> : passe par <span class="math">(0 ; 0)</span> et <span class="math">(7 ; −4)</span>, pente <span class="math">−4/7</span> ⇒ ' + M.formatLinearHtml(-4 / 7, 0, 'i(x)') + '.',
        '<strong>j (magenta)</strong> : droite horizontale à hauteur <span class="math">3</span> ⇒ <span class="math">j(x) = 3</span>.'
      ]
    },
    {
      id: 'ex-5-10-11',
      num: 'Ex. 5.10 & 5.11',
      chapter: 'ch5',
      objectiveCode: '5.7',
      title: 'Parallèle et perpendiculaire à une droite implicite',
      promptHtml:
        '<p><strong>Ex. 5.10</strong> — Trouve l’équation de la droite passant par <span class="math">P(3 ; −5)</span> et <strong>parallèle</strong> à <span class="math">2x + 2y = 4</span>.</p>' +
        '<p><strong>Ex. 5.11</strong> — Trouve l’équation de la droite passant par <span class="math">P(3 ; −5)</span> et <strong>perpendiculaire</strong> à <span class="math">3x + 2y = 6</span>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'par',
          label: 'Ex. 5.10 (parallèle)',
          placeholder: 'Ex : y = -x - 2',
          check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return -x - 2; }); },
          expectedText: M.formatLinearHtml(-1, -2)
        },
        {
          id: 'perp',
          label: 'Ex. 5.11 (perpendiculaire)',
          placeholder: 'Ex : y = 2/3x - 7',
          check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return (2 / 3) * x - 7; }); },
          expectedText: M.formatLinearHtml(2 / 3, -7)
        }
      ],
      hintHtml: 'Commence toujours par isoler <span class="math">y</span> dans les équations données afin de lire leur pente exacte.',
      solutionStepsHtml: [
        '<strong>Ex. 5.10</strong> : <span class="math">2x + 2y = 4 ⇔ y = −x + 2</span> (pente <span class="math">p = −1</span>). Parallèle passant par <span class="math">(3 ; −5)</span> : <span class="math">−5 = −1 · 3 + h ⇒ h = −2</span>, donc <span class="math">y = −x − 2</span>.',
        '<strong>Ex. 5.11</strong> : <span class="math">3x + 2y = 6 ⇔ y = −3/2 x + 3</span> (pente <span class="math">p<sub>1</sub> = −3/2</span>). Perpendiculaire : <span class="math">p<sub>2</sub> = 2/3</span>. Avec <span class="math">(3 ; −5)</span> : <span class="math">−5 = (2/3)·3 + h = 2 + h ⇒ h = −7</span>, donc ' + M.formatLinearHtml(2 / 3, -7) + '.'
      ]
    },
    {
      id: 'ex-5-13',
      num: 'Ex. 5.13',
      chapter: 'ch5',
      objectiveCode: '5.8',
      title: 'Intersection algébrique de deux droites',
      promptHtml:
        '<p>Trouve de manière algébrique les coordonnées du point d’intersection entre les droites <span class="math">d<sub>1</sub></span> et <span class="math">d<sub>2</sub></span> :</p>' +
        '<div class="math-display"><span class="math">d<sub>1</sub> : −3x + 2y = 6 &nbsp; et &nbsp; d<sub>2</sub> : 2x − 8y − 16 = 0</span></div>',
      inputType: 'fields',
      keypad: true,
      fields: [
        {
          id: 'pt',
          label: 'Point d’intersection I(x ; y)',
          placeholder: 'Ex : (-4 ; -3)',
          check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: -4, y: -3 }, 0.02); },
          expectedText: M.pointHtml(-4, -3, 'I')
        }
      ],
      hintHtml: 'Isole <span class="math">y</span> dans chaque équation (ou multiplie la première par 4 pour éliminer <span class="math">y</span> par addition).',
      solutionStepsHtml: [
        'On multiplie <span class="math">d<sub>1</sub></span> par 4 : <span class="math">−12x + 8y = 24</span>, et on réécrit <span class="math">d<sub>2</sub></span> : <span class="math">2x − 8y = 16</span>.',
        'En additionnant : <span class="math">−10x = 40 ⇒ x = −4</span>.',
        'Dans <span class="math">d<sub>1</sub></span> : <span class="math">−3(−4) + 2y = 6 ⇒ 12 + 2y = 6 ⇒ y = −3</span>. Donc <span class="math">I(−4 ; −3)</span>.'
      ]
    },
    {
      id: 'ex-5-16',
      num: 'Ex. 5.16',
      chapter: 'ch5',
      objectiveCode: '5.10',
      title: 'Club de sport : deux tarifs',
      promptHtml:
        '<p>Un club de sport propose deux tarifs :</p>' +
        '<ul><li><strong>Option A</strong> : 6,50 francs par match.</li>' +
        '<li><strong>Option B</strong> : une carte de supporter à 28 francs puis seulement 3 francs par match.</li></ul>' +
        '<p>Exprime <span class="math">A(x)</span> et <span class="math">B(x)</span> pour <span class="math">x</span> matchs, puis détermine pour combien de matchs le prix à payer est identique et quel est ce prix.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'ax', label: 'A(x)', placeholder: 'Ex : 6,5x', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 6.5 * x; }); }, expectedText: '<span class="math">A(x) = 6,5x</span>' },
        { id: 'bx', label: 'B(x)', placeholder: 'Ex : 3x + 28', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 3 * x + 28; }); }, expectedText: '<span class="math">B(x) = 3x + 28</span>' },
        { id: 'n', label: 'Nombre de matchs', placeholder: 'Ex : 8', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 8, 0.01); }, expectedText: '8 matchs' },
        { id: 'prix', label: 'Prix correspondant (francs)', placeholder: 'Ex : 52', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 52, 0.05); }, expectedText: '52 francs' }
      ],
      hintHtml: 'Résous <span class="math">6,5x = 3x + 28</span>.',
      solutionStepsHtml: [
        '<span class="math">A(x) = 6,5x</span> (soit <span class="math">13/2 x</span>) et <span class="math">B(x) = 3x + 28</span>.',
        '<span class="math">6,5x = 3x + 28 ⇒ 3,5x = 28 ⇒ x = 8</span> matchs.',
        'Le prix payé est alors <span class="math">A(8) = 6,5 · 8 = 52</span> francs.'
      ]
    },
    {
      id: 'ex-5-17',
      num: 'Ex. 5.17',
      chapter: 'ch5',
      objectiveCode: '5.10',
      title: 'Températures Celsius et Fahrenheit',
      promptHtml:
        '<p>On obtient la température en degrés Celsius à partir de la valeur <span class="math">x</span> en Fahrenheit par la fonction :</p>' +
        '<div class="math-display">' + M.formatLinearHtml(5 / 9, -160 / 9, 'f(x)') + '</div>' +
        '<p>a) À quelle température en °C correspond 36 °F ?<br/>b) À quelle température lit-on la même valeur sur les deux échelles ?<br/>c) Pour quelle température (en °F) la valeur en Fahrenheit est-elle le double de celle en Celsius ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'a', label: 'a) Pour 36 °F (en °C, fraction ou décimal)', placeholder: 'Ex : 20/9 ou 2,22', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 20 / 9, 0.03); }, expectedText: '<span class="math">20/9 ≈ 2,22 °C</span>' },
        { id: 'b', label: 'b) Même valeur sur les deux échelles', placeholder: 'Ex : -40', check: function (v) { return M.areNumbersClose(M.parseNumber(v), -40, 0.05); }, expectedText: '−40 °C = −40 °F' },
        { id: 'c', label: 'c) Température en °F (double de °C)', placeholder: 'Ex : 320', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 320, 0.1); }, expectedText: '320 °F (= 160 °C)' }
      ],
      hintHtml: 'Pour b), résous <span class="math">f(x) = x</span>. Pour c), la valeur en °F est <span class="math">x</span> et celle en °C est <span class="math">f(x)</span>, donc pose <span class="math">x = 2 · f(x)</span>.',
      solutionStepsHtml: [
        'a) <span class="math">f(36) = (5/9)·36 − 160/9 = 20 − 160/9 = 20/9 ≈ 2,22 °C</span>.',
        'b) <span class="math">(5/9)x − 160/9 = x ⇒ −(4/9)x = 160/9 ⇒ x = −40</span> (°C et °F).',
        'c) <span class="math">x = 2((5/9)x − 160/9) ⇒ x = (10/9)x − 320/9 ⇒ (1/9)x = 320/9 ⇒ x = 320 °F</span>.'
      ]
    },
    {
      id: 'ex-5-34',
      num: 'Ex. 5.34',
      chapter: 'ch5',
      objectiveCode: '5.11',
      title: 'Troupe de théâtre : subvention et point mort',
      promptHtml:
        '<p>Une troupe de théâtre a obtenu une subvention de <strong>50\'000 francs</strong> pour monter une pièce. Chaque représentation rapporte <strong>10\'000 francs</strong>, mais les frais fixes s’élèvent à <strong>150\'000 francs</strong> et les frais variables à <strong>8\'000 francs</strong> par représentation.</p>' +
        '<p>Détermine <span class="math">R(x)</span>, <span class="math">C(x)</span>, <span class="math">B(x)</span> et le seuil de rentabilité.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'r', label: 'Revenu R(x)', placeholder: 'Ex : 10000x + 50000', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 10000 * x + 50000; }); }, expectedText: "<span class='math'>R(x) = 10'000x + 50'000</span>" },
        { id: 'c', label: 'Coûts C(x)', placeholder: 'Ex : 8000x + 150000', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 8000 * x + 150000; }); }, expectedText: "<span class='math'>C(x) = 8'000x + 150'000</span>" },
        { id: 'b', label: 'Bénéfice B(x)', placeholder: 'Ex : 2000x - 100000', check: function (v) { return M.checkFunctionEquivalent(v, function (x) { return 2000 * x - 100000; }); }, expectedText: "<span class='math'>B(x) = 2'000x − 100'000</span>" },
        { id: 'seuil', label: 'Seuil de rentabilité (représentations)', placeholder: 'Ex : 50', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 50, 0.01); }, expectedText: '50 représentations (à 25, non rentable)' }
      ],
      hintHtml: 'N’oublie pas d’inclure la subvention de 50\'000 francs dans le revenu <span class="math">R(x)</span> ! Ensuite <span class="math">B(x) = R(x) − C(x)</span>.',
      solutionStepsHtml: [
        '<span class="math">R(x) = 50\'000 + 10\'000x</span> et <span class="math">C(x) = 150\'000 + 8\'000x</span>.',
        '<span class="math">B(x) = R(x) − C(x) = 2\'000x − 100\'000</span>.',
        'Pour 25 représentations : <span class="math">B(25) = −50\'000</span> (non, elle perd 50\'000 fr.).',
        'Seuil de rentabilité (<span class="math">B(x) = 0</span>) : <span class="math">2\'000x = 100\'000 ⇒ x = 50</span> représentations.'
      ]
    },
    {
      id: 'ex-5-36',
      num: 'Ex. 5.36',
      chapter: 'ch5',
      objectiveCode: '5.11',
      title: 'Maraîcher : nouvelle machine et seuils',
      promptHtml:
        '<p>Un producteur vend ses navets <strong>0,40 franc</strong> pièce. Ses frais fixes sont de <strong>100 francs/jour</strong> et le coût variable de <strong>0,20 franc</strong> par navet.</p>' +
        '<p>a) Calcule son seuil de rentabilité actuel.<br/>b) Avec une nouvelle machine, le coût variable tombe à <strong>0,10 franc/navet</strong> mais les frais fixes passent à <strong>180 francs/jour</strong>. Donne le nouveau seuil de rentabilité et le nombre de navets à partir duquel la nouvelle machine est plus avantageuse.</p>',
      inputType: 'fields',
      fields: [
        { id: 's1', label: 'a) Seuil de rentabilité actuel (navets)', placeholder: 'Ex : 500', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 500, 0.1); }, expectedText: '500 navets' },
        { id: 's2', label: 'b1) Nouveau seuil de rentabilité (navets)', placeholder: 'Ex : 600', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 600, 0.1); }, expectedText: '600 navets' },
        { id: 's3', label: 'b2) Rentable à partir de combien de navets ?', placeholder: 'Ex : 800', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 800, 0.1); }, expectedText: 'Plus de 800 navets' }
      ],
      hintHtml: 'Pour le choix de la machine, compare les deux fonctions de coûts : <span class="math">C<sub>1</sub>(x) = C<sub>2</sub>(x)</span>.',
      solutionStepsHtml: [
        'a) <span class="math">0,20x + 100 = 0,40x ⇒ 0,20x = 100 ⇒ x = 500</span> navets.',
        'b) Nouveau seuil : <span class="math">0,10x + 180 = 0,40x ⇒ 0,30x = 180 ⇒ x = 600</span> navets.',
        'Comparaison des coûts : <span class="math">0,20x + 100 = 0,10x + 180 ⇒ 0,10x = 80 ⇒ x = 800</span> navets. La machine est rentable s’il vend plus de 800 navets/jour.'
      ]
    }
  ];

  var ch6List = (global.CourseCh6 && global.CourseCh6.list) ? global.CourseCh6.list : [];

  global.CourseExercises = {
    list: COURSE_CH5.concat(ch6List)
  };
})(window);
