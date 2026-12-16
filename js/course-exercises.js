/* ==========================================================================
   Exercices authentiques du polycopié — Chapitres 5 & 6 (vérifiés avec corrigé)
   ========================================================================== */

(function (global) {
  'use strict';

  var M = global.MathUtils;
  var C = global.GraphCanvas.COLORS;

  var COURSE_EXERCISES = [
    // ==================== CHAPITRE 5 ====================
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
    },

    // ==================== CHAPITRE 6 ====================
    {
      id: 'ex-6-4',
      num: 'Ex. 6.4',
      chapter: 'ch6',
      objectiveCode: '6.3',
      title: 'Le plongeur et la piscine',
      promptHtml:
        '<p>Un plongeur saute d’un plongeoir (situé à 1 m du bord gauche) et suit dans l’air la trajectoire (en mètres) : <span class="math">f(x) = −1,25(x<sup>2</sup> − 4)</span> (le sommet est en <span class="math">x = 0</span>, la surface de l’eau est l’axe <span class="math">O<sub>x</sub></span>).</p>' +
        '<p>Une fois dans l’eau, il suit la parabole <span class="math">g(x) = 0,6x<sup>2</sup> − 4,8x + 7,2</span>, et passe à 1 m du fond de la piscine au point le plus bas de sa trajectoire avant de ressortir à l’autre bord.</p>' +
        '<p>Détermine la hauteur du plongeon, la distance au bord lorsqu’il entre dans l’eau, la longueur totale de la piscine et sa profondeur.</p>',
      inputType: 'fields',
      fields: [
        { id: 'a', label: 'a) Hauteur du plongeon (m)', placeholder: 'Ex : 5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 5, 0.05); }, expectedText: '5 m' },
        { id: 'b', label: 'b) Distance au bord à l’entrée dans l’eau (m)', placeholder: 'Ex : 3', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 3, 0.05); }, expectedText: '3 m' },
        { id: 'c', label: 'c) Longueur de la piscine (m)', placeholder: 'Ex : 7', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 7, 0.05); }, expectedText: '7 m' },
        { id: 'd', label: 'd) Profondeur de la piscine (m)', placeholder: 'Ex : 3,4', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 3.4, 0.05); }, expectedText: '3,4 m' }
      ],
      hintHtml: 'Attention aux deux décalages indiqués sur le schéma de la page 128 : le mur gauche de la piscine est à <span class="math">x = −1</span> (1 m avant l’axe <span class="math">O<sub>y</sub></span>) et il y a 1 m entre le sommet de <span class="math">g</span> et le fond !',
      solutionStepsHtml: [
        'a) Hauteur de départ en <span class="math">x = 0</span> : <span class="math">f(0) = −1,25(−4) = 5 m</span>.',
        'b) Entrée dans l’eau (<span class="math">f(x) = 0</span>, <span class="math">x &gt; 0</span>) : <span class="math">x = 2</span>. Comme le bord gauche est à <span class="math">1 m</span> à gauche de l’axe, la distance au bord vaut <span class="math">1 + 2 = 3 m</span>.',
        'c) Zéros de <span class="math">g(x) = 0,6(x − 2)(x − 6) = 0</span> : il ressort au bord droit en <span class="math">x = 6</span>. Longueur totale : <span class="math">6 − (−1) = 7 m</span>.',
        'd) Sommet de <span class="math">g</span> en <span class="math">x<sub>S</sub> = (2 + 6)/2 = 4</span> : <span class="math">g(4) = −2,4 m</span>. Avec le mètre de marge au fond : profondeur <span class="math">2,4 + 1 = 3,4 m</span>.'
      ]
    },
    {
      id: 'ex-6-8',
      num: 'Ex. 6.8',
      chapter: 'ch6',
      objectiveCode: '6.4',
      title: 'Retrouver 5 paraboles à partir du graphique',
      promptHtml:
        '<p>Trouve l’expression fonctionnelle des cinq paraboles <span class="math">f, g, h, i, j</span> (reproduction exacte du graphique page 136). Toute forme équivalente (standard, factorisée ou polynomiale) est acceptée.</p>',
      graph: {
        xMin: -7,
        xMax: 10,
        yMin: -7,
        yMax: 7,
        xStep: 1,
        yStep: 1,
        subGrid: 1,
        xLabel: 'x',
        yLabel: 'y',
        curves: [
          { type: 'quad', a: -0.5, b: 5.5, c: -14, color: C.green, label: 'f', labelPos: { x: 8.6, y: -4.5 } },
          { type: 'quad', a: -2, b: 0, c: -2, color: C.blue, label: 'g', labelPos: { x: -1.6, y: -5.5 } },
          { type: 'quad', a: 0.5, b: 4, c: 10, color: C.red, label: 'h', labelPos: { x: -1.3, y: 5.5 } },
          { type: 'quad', a: 1, b: -3, c: 0, color: C.plum, label: 'i', labelPos: { x: 4.1, y: 5.5 } },
          { type: 'quad', a: -1 / 3, b: -10 / 3, c: -34 / 3, color: '#d946ef', label: 'j', labelPos: { x: -3.2, y: -4 } }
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
      hintHtml: 'Utilise la forme factorisée lorsque les zéros sont entiers (<span class="math">f, i</span>) et la forme standard lorsque le sommet est entier (<span class="math">g, h, j</span>), puis un autre point pour calculer <span class="math">a</span>.',
      solutionStepsHtml: [
        '<strong>f</strong> : zéros <span class="math">4</span> et <span class="math">7</span>, passe par <span class="math">(5 ; 1)</span> ⇒ <span class="math">f(x) = −1/2(x − 4)(x − 7)</span>.',
        '<strong>g</strong> : sommet <span class="math">(0 ; −2)</span>, passe par <span class="math">(1 ; −4)</span> ⇒ <span class="math">g(x) = −2x<sup>2</sup> − 2</span>.',
        '<strong>h</strong> : sommet <span class="math">(−4 ; 2)</span>, passe par <span class="math">(−2 ; 4)</span> ⇒ <span class="math">h(x) = 1/2(x + 4)<sup>2</sup> + 2</span>.',
        '<strong>i</strong> : zéros <span class="math">0</span> et <span class="math">3</span>, passe par <span class="math">(4 ; 4)</span> ⇒ <span class="math">i(x) = x(x − 3)</span>.',
        '<strong>j</strong> : sommet <span class="math">(−5 ; −3)</span>, passe par <span class="math">(−2 ; −6)</span> ⇒ <span class="math">j(x) = −1/3(x + 5)<sup>2</sup> − 3</span>.'
      ]
    },
    {
      id: 'ex-6-11',
      num: 'Ex. 6.11',
      chapter: 'ch6',
      objectiveCode: '6.4',
      title: 'Le tunnel parabolique et le camion',
      promptHtml:
        '<p>Un tunnel a une forme parabolique de <strong>4 m de diamètre</strong> à sa base et d’une <strong>hauteur de 3 m</strong> au centre.</p>' +
        '<p>Un camion mesurant <strong>1,8 m de large</strong> souhaite traverser ce tunnel en roulant au milieu. Quelle doit être sa <strong>hauteur maximale</strong> (arrondie au centimètre) ?</p>',
      inputType: 'fields',
      fields: [
        {
          id: 'hmax',
          label: 'Hauteur maximale du camion (en mètres)',
          placeholder: 'Ex : 2,39',
          check: function (v) { return M.areNumbersClose(M.parseNumber(v), 2.3925, 0.02); },
          expectedText: '2,39 m (exactement 2,3925 m)'
        }
      ],
      hintHtml: 'Place l’origine au milieu de la route : les zéros sont en <span class="math">x = −2</span> et <span class="math">x = 2</span> et le sommet est <span class="math">S(0 ; 3)</span>. Puis évalue la parabole en <span class="math">x = 0,9</span> (la moitié de 1,8 m).',
      solutionStepsHtml: [
        'Avec l’origine au centre de la route, le sommet est <span class="math">S(0 ; 3)</span> : <span class="math">y = ax<sup>2</sup> + 3</span>.',
        'La voûte touche le sol en <span class="math">(2 ; 0)</span> : <span class="math">0 = 4a + 3 ⇒ a = −3/4 = −0,75</span>.',
        'Le camion de largeur <span class="math">1,8 m</span> s’étend de <span class="math">x = −0,9</span> à <span class="math">x = 0,9</span>.',
        'Hauteur disponible : <span class="math">f(0,9) = −0,75 · 0,9<sup>2</sup> + 3 = 2,3925 ≈ 2,39 m</span>.'
      ]
    },
    {
      id: 'ex-6-15',
      num: 'Ex. 6.15',
      chapter: 'ch6',
      objectiveCode: '6.5',
      title: 'Le canard et le crocodile',
      promptHtml:
        '<p>Un canard plonge dans un lac selon la trajectoire parabolique <span class="math">y = 1/3(x − 7)<sup>2</sup> − 5</span> (la surface est l’axe <span class="math">O<sub>x</sub></span>, <span class="math">O</span> est la berge). Au fond du lac, un crocodile s’élance en ligne droite selon <span class="math">y = −2x + 18</span> et attrape le canard lors de sa remontée.</p>' +
        '<p>a) À quelle distance de la berge <span class="math">O</span> le canard plonge-t-il initialement ?<br/>b) Quelle est sa profondeur maximale ?<br/>c) Quelle est la distance horizontale <span class="math">a</span> entre le point de plongée initial et l’endroit où le crocodile l’attrape ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'a', label: 'a) Distance initiale à la berge (m)', placeholder: 'Ex : 3,13', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 7 - Math.sqrt(15), 0.05); }, expectedText: '3,13 m (<span class="math">7 − √15</span>)' },
        { id: 'b', label: 'b) Profondeur maximale (m)', placeholder: 'Ex : 5', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 5, 0.02); }, expectedText: '5 m' },
        { id: 'c', label: 'c) Distance horizontale a (m)', placeholder: 'Ex : 6,87', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 10 - (7 - Math.sqrt(15)), 0.06); }, expectedText: '6,87 m (<span class="math">10 − 3,13</span>)' }
      ],
      hintHtml: 'a) Résous <span class="math">y = 0</span> et prends la plus petite racine. b) Lis le sommet. c) Résous <span class="math">1/3(x − 7)<sup>2</sup> − 5 = −2x + 18</span> et prends la racine où le canard remonte (<span class="math">x &gt; 7</span>).',
      solutionStepsHtml: [
        'a) <span class="math">1/3(x − 7)<sup>2</sup> − 5 = 0 ⇒ (x − 7)<sup>2</sup> = 15 ⇒ x<sub>1</sub> = 7 − √15 ≈ 3,13 m</span>.',
        'b) Le sommet de la forme standard est <span class="math">S(7 ; −5)</span> : la profondeur maximale est de <strong>5 m</strong>.',
        'c) Intersection : <span class="math">1/3(x − 7)<sup>2</sup> − 5 = −2x + 18 ⇒ x<sup>2</sup> − 8x − 20 = 0 ⇒ (x − 10)(x + 2) = 0</span>. Comme <span class="math">x &gt; 7</span>, le choc a lieu en <span class="math">x = 10</span> (en <span class="math">y = −2</span>).',
        'La distance horizontale parcourue vaut <span class="math">a = 10 − 3,13 = 6,87 m</span>.'
      ]
    },
    {
      id: 'ex-6-16',
      num: 'Ex. 6.16 (Examen)',
      chapter: 'ch6',
      objectiveCode: '6.3',
      title: 'Sujet d’examen : étude complète de y = −2x² − 4x + 6',
      promptHtml:
        '<p>La parabole <span class="math">P</span> est donnée par l’équation :</p>' +
        '<div class="math-display ch6">' + M.formatQuadPolyHtml(-2, -4, 6, 'y') + '</div>' +
        '<p>Détermine son sommet, ses intersections avec les axes, puis le nombre de solutions de l’équation <span class="math">−2x<sup>2</sup> − 4x + 6 = 8</span>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 's', label: 'Sommet S(xS ; yS)', placeholder: 'Ex : (-1 ; 8)', check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: -1, y: 8 }, 0.02); }, expectedText: 'S(−1 ; 8)' },
        { id: 'ox', label: 'Intersections avec Ox', placeholder: 'Ex : (-3 ; 0) (1 ; 0)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: -3, y: 0 }, { x: 1, y: 0 }], 0.02); }, expectedText: '(−3 ; 0) et (1 ; 0)' },
        { id: 'oy', label: 'Intersection avec Oy', placeholder: 'Ex : (0 ; 6)', check: function (v) { return M.arePointsClose(M.parsePoint(v), { x: 0, y: 6 }, 0.02); }, expectedText: '(0 ; 6)' },
        { id: 'nb', label: 'Nombre de solutions de −2x² − 4x + 6 = 8', placeholder: '0, 1 ou 2', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 1, 0.01); }, expectedText: '1 solution (au sommet y = 8)' }
      ],
      postGraph: {
        xMin: -5,
        xMax: 4,
        yMin: -4,
        yMax: 10,
        xStep: 1,
        yStep: 2,
        subGrid: 1,
        xLabel: 'x',
        yLabel: 'y',
        curves: [
          { type: 'quad', a: -2, b: -4, c: 6, color: C.red },
          { type: 'linear', p: 0, h: 8, color: C.blue, dashed: true }
        ],
        points: [
          { x: -1, y: 8, color: C.red, label: 'S(-1 ; 8)' },
          { x: -3, y: 0, color: C.blue, label: '(-3 ; 0)' },
          { x: 1, y: 0, color: C.blue, label: '(1 ; 0)' },
          { x: 0, y: 6, color: C.green, label: '(0 ; 6)' }
        ]
      },
      hintHtml: 'Utilise <span class="math">x<sub>S</sub> = −b/(2a)</span>. Pour le nombre de solutions de <span class="math">f(x) = 8</span>, compare 8 à l’ordonnée maximale du sommet !',
      solutionStepsHtml: [
        'Sommet : <span class="math">x<sub>S</sub> = 4 / (−4) = −1</span>, <span class="math">y<sub>S</sub> = −2(1) + 4 + 6 = 8</span> ⇒ <span class="math">S(−1 ; 8)</span> (maximum).',
        'Axe <span class="math">O<sub>y</sub></span> : <span class="math">(0 ; 6)</span>. Axe <span class="math">O<sub>x</sub></span> : <span class="math">−2(x + 3)(x − 1) = 0 ⇒ (−3 ; 0)</span> et <span class="math">(1 ; 0)</span>.',
        'Comme le maximum de la parabole vaut exactement <span class="math">8</span>, la droite horizontale <span class="math">y = 8</span> touche la parabole en un seul point (son sommet) : <strong>1 solution</strong>.'
      ]
    },
    {
      id: 'ex-6-24',
      num: 'Ex. 6.24',
      chapter: 'ch6',
      objectiveCode: '6.6',
      title: 'Distance verticale maximale entre droite et parabole',
      promptHtml:
        '<p>Soient la droite <span class="math">d : y = −x + 1</span> et la parabole <span class="math">p : y = x<sup>2</sup> + 2x − 3</span>.</p>' +
        '<p>a) Détermine les coordonnées des points d’intersection <span class="math">I<sub>1</sub></span> et <span class="math">I<sub>2</sub></span>.<br/>b) Trouve la distance verticale maximale entre la parabole et la droite dans l’intervalle <span class="math">[x<sub>1</sub> ; x<sub>2</sub>]</span>.</p>',
      inputType: 'fields',
      keypad: true,
      fields: [
        { id: 'pts', label: 'a) Points d’intersection', placeholder: 'Ex : (-4 ; 5) (1 ; 0)', check: function (v) { return M.arePointSetsClose(M.parsePointList(v), [{ x: -4, y: 5 }, { x: 1, y: 0 }], 0.02); }, expectedText: 'I₁(−4 ; 5) et I₂(1 ; 0)' },
        { id: 'dmax', label: 'b) Distance verticale maximale', placeholder: 'Ex : 25/4 ou 6,25', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 6.25, 0.02); }, expectedText: '<span class="math">25/4 = 6,25</span>' }
      ],
      hintHtml: 'Entre <span class="math">x<sub>1</sub></span> et <span class="math">x<sub>2</sub></span>, la droite est au-dessus de la parabole : maximise <span class="math">D(x) = d(x) − p(x)</span> en cherchant son sommet !',
      solutionStepsHtml: [
        'a) <span class="math">x<sup>2</sup> + 2x − 3 = −x + 1 ⇒ x<sup>2</sup> + 3x − 4 = 0 ⇒ (x + 4)(x − 1) = 0</span>. Points : <span class="math">I<sub>1</sub>(−4 ; 5)</span> et <span class="math">I<sub>2</sub>(1 ; 0)</span>.',
        'b) Distance verticale : <span class="math">D(x) = (−x + 1) − (x<sup>2</sup> + 2x − 3) = −x<sup>2</sup> − 3x + 4</span>.',
        'Sommet en <span class="math">x<sub>S</sub> = (−4 + 1)/2 = −3/2 = −1,5</span>, d’où <span class="math">D(−3/2) = 25/4 = 6,25</span>.'
      ]
    },
    {
      id: 'ex-6-28',
      num: 'Ex. 6.28',
      chapter: 'ch6',
      objectiveCode: '6.7',
      title: 'Auteur de livre de mathématiques (économie 2e degré)',
      promptHtml:
        '<p>Un auteur de livre de mathématiques vend son ouvrage. La demande s’exprime par <span class="math">x = 1\'200 − 15p</span> où <span class="math">p</span> est le prix de vente. Les coûts sont de <strong>9\'300 francs</strong> de frais fixes et <strong>8 francs</strong> de frais variables par livre.</p>' +
        '<p>Détermine le prix pour un revenu maximal, les deux seuils de rentabilité, le prix pour un bénéfice maximal et ce bénéfice maximal.</p>',
      inputType: 'fields',
      fields: [
        { id: 'pr', label: 'a) Prix pour un revenu maximal (fr.)', placeholder: 'Ex : 40', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 40, 0.05); }, expectedText: "40 francs (revenu : 24'000 fr.)" },
        { id: 's1', label: 'b) Seuil de rentabilité inférieur (fr.)', placeholder: 'Ex : 18', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 18, 0.05); }, expectedText: '18 francs' },
        { id: 's2', label: 'c) Seuil de rentabilité supérieur (fr.)', placeholder: 'Ex : 70', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 70, 0.05); }, expectedText: '70 francs' },
        { id: 'pb', label: 'd1) Prix pour un bénéfice maximal (fr.)', placeholder: 'Ex : 44', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 44, 0.05); }, expectedText: '44 francs' },
        { id: 'bmax', label: 'd2) Montant du bénéfice maximal (fr.)', placeholder: 'Ex : 10140', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 10140, 1); }, expectedText: "10'140 francs" }
      ],
      hintHtml: 'Calcule <span class="math">R(p) = 1\'200p − 15p<sup>2</sup></span>, <span class="math">C(p) = 9\'300 + 8(1\'200 − 15p)</span> puis <span class="math">B(p) = R(p) − C(p)</span>.',
      solutionStepsHtml: [
        'a) <span class="math">R(p) = 1\'200p − 15p<sup>2</sup></span> : zéros <span class="math">0</span> et <span class="math">80</span> ⇒ sommet à <span class="math">p = 40 francs</span> (revenu : <span class="math">24\'000 fr.</span>).',
        'Coûts : <span class="math">C(p) = 18\'900 − 120p</span>, donc <span class="math">B(p) = −15p<sup>2</sup> + 1\'320p − 18\'900 = −15(p − 18)(p − 70)</span>.',
        'b-c) Seuils de rentabilité : <strong>18 francs</strong> (inférieur) et <strong>70 francs</strong> (supérieur).',
        'd) Bénéfice maximal à <span class="math">p = (18 + 70)/2 = 44 francs</span> : <span class="math">B(44) = 10\'140 francs</span>.'
      ]
    },
    {
      id: 'ex-6-30',
      num: 'Ex. 6.30',
      chapter: 'ch6',
      objectiveCode: '6.7',
      title: 'La compagnie MALBARRÉE (analyse du profit)',
      promptHtml:
        '<p>La compagnie MALBARRÉE lance un nouveau cadenas dont le profit mensuel en fonction du prix de vente <span class="math">x</span> est donné par :</p>' +
        '<div class="math-display ch6"><span class="math">P(x) = −210x<sup>2</sup> + 4\'620x − 13\'650</span></div>' +
        '<p>a) Quel est le profit pour un prix de 8 francs ?<br/>b) Pour quels prix le profit est-il nul ?<br/>c) Quel prix maximise le profit et que vaut ce profit maximal ?</p>',
      inputType: 'fields',
      fields: [
        { id: 'a', label: 'a) Profit à 8 francs (fr.)', placeholder: 'Ex : 9870', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 9870, 1); }, expectedText: "9'870 francs" },
        { id: 'b1', label: 'b1) Prix inférieur à profit nul (fr.)', placeholder: 'Ex : 3,50', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 3.5167, 0.06); }, expectedText: '≈ 3,50 francs (3,52 fr.)' },
        { id: 'b2', label: 'b2) Prix supérieur à profit nul (fr.)', placeholder: 'Ex : 18,50', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 18.4833, 0.06); }, expectedText: '≈ 18,50 francs (18,48 fr.)' },
        { id: 'c', label: 'c) Prix pour profit maximal (fr.)', placeholder: 'Ex : 11', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 11, 0.05); }, expectedText: '11 francs' },
        { id: 'd', label: 'd) Profit maximal (fr.)', placeholder: 'Ex : 11760', check: function (v) { return M.areNumbersClose(M.parseNumber(v), 11760, 1); }, expectedText: "11'760 francs" }
      ],
      hintHtml: 'Pour résoudre <span class="math">P(x) = 0</span>, commence par simplifier toute l’équation en divisant par <span class="math">−210</span> !',
      solutionStepsHtml: [
        'a) <span class="math">P(8) = −210(64) + 4\'620(8) − 13\'650 = 9\'870 francs</span>.',
        'b) En divisant par <span class="math">−210</span> : <span class="math">x<sup>2</sup> − 22x + 65 = 0</span>, avec <span class="math">Δ = 22<sup>2</sup> − 4 · 65 = 224</span> ⇒ <span class="math">x<sub>1</sub> ≈ 3,52</span> (arrondi à <strong>3,50 fr.</strong>) et <span class="math">x<sub>2</sub> ≈ 18,48</span> (arrondi à <strong>18,50 fr.</strong>).',
        'c-d) Sommet : <span class="math">x<sub>S</sub> = −4\'620 / (−420) = 11 francs</span> et <span class="math">P(11) = 11\'760 francs</span>. À 20 francs le profit est négatif ; il est positif et croissant entre 3,50 et 11 francs.'
      ]
    }
  ];

  global.CourseExercises = {
    list: COURSE_EXERCISES
  };
})(window);
