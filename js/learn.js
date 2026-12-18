/* ==========================================================================
   Onglet Apprendre — Cours étape par étape, exemples résolus & pièges (Ch. 5 & 6)
   ========================================================================== */

(function (global) {
  'use strict';

  var C = global.GraphCanvas.COLORS;

  var LESSONS = {
    ch5: [
      {
        id: 'ch5-bases',
        tag: '5.1 & 5.2',
        objectives: ['5.1', '5.3'],
        title: 'Fonctions linéaires, affines et tracé d’une droite',
        summary: 'Comprendre la forme y = px + h et tracer une droite sans hésiter.',
        conceptHtml:
          '<p>Une fonction du <strong>premier degré</strong> est représentée graphiquement par une <strong>droite</strong>. On en distingue deux types :</p>' +
          '<ul>' +
          '<li><strong>Fonction linéaire</strong> : <span class="math">f(x) = px</span>. C’est une droite qui passe par l’origine <span class="math">(0 ; 0)</span>.</li>' +
          '<li><strong>Fonction affine</strong> : <span class="math">f(x) = px + h</span>. <span class="math">p</span> est la <strong>pente</strong> (inclinaison) et <span class="math">h</span> est l’<strong>ordonnée à l’origine</strong> (hauteur où la droite coupe l’axe vertical <span class="math">O<sub>y</sub></span>).</li>' +
          '</ul>',
        methodSteps: [
          '<strong>Isoler <span class="math">y</span></strong> si besoin pour avoir la forme explicite <span class="math">y = px + h</span> (ex. <span class="math">x + 2y = 4 ⇒ y = −½x + 2</span>).',
          '<strong>Placer le 1<sup>er</sup> point</strong> grâce à l’ordonnée à l’origine : c’est toujours <span class="math">(0 ; h)</span> sur l’axe vertical.',
          '<strong>Utiliser la pente <span class="math">p = Δy / Δx</span></strong> : depuis <span class="math">(0 ; h)</span>, avance horizontalement de <span class="math">Δx</span> (le dénominateur) puis monte ou descends de <span class="math">Δy</span> (le numérateur) pour placer le 2<sup>e</sup> point.',
          '<strong>Relier les deux points</strong> à la règle (ou vérifier avec un petit tableau de valeurs).'
        ],
        exampleTitle: 'Exemple résolu : tracer y = −3/2 x + 2',
        exampleSteps: [
          'L’équation est déjà sous forme explicite : <span class="math">p = −3/2</span> et <span class="math">h = 2</span>.',
          'On place le 1<sup>er</sup> point sur l’axe <span class="math">O<sub>y</sub></span> : <span class="math">A(0 ; 2)</span>.',
          'Comme <span class="math">p = −3 / 2</span>, depuis <span class="math">(0 ; 2)</span> on avance de <span class="math">Δx = +2</span> vers la droite et on descend de <span class="math">Δy = −3</span> → on arrive en <span class="math">B(2 ; −1)</span>.',
          'On trace la droite passant par <span class="math">A(0 ; 2)</span> et <span class="math">B(2 ; −1)</span>.'
        ],
        graph: {
          xMin: -4, xMax: 5, yMin: -4, yMax: 5, xStep: 1, yStep: 1, subGrid: 2, xLabel: 'x', yLabel: 'y',
          curves: [{ type: 'linear', p: -1.5, h: 2, color: C.blue }],
          points: [
            { x: 0, y: 2, color: C.red, label: 'A(0 ; 2)', dx: -56, dy: -6 },
            { x: 2, y: -1, color: C.blue, label: 'B(2 ; -1)', dx: 8, dy: 12 }
          ],
          slopeTriangle: { x1: 0, y1: 2, x2: 2, y2: -1 }
        },
        traps: [
          'Ne jamais lire <span class="math">p</span> et <span class="math">h</span> avant d’avoir isolé <span class="math">y</span> tout seul à gauche !',
          'Si <span class="math">p</span> est négatif, la droite <strong>descend</strong> de gauche à droite.'
        ],
        practiceCode: '5.1'
      },
      {
        id: 'ch5-pente-eq',
        tag: '5.3 à 5.5',
        objectives: ['5.2', '5.4'],
        title: 'Calculer une pente et retrouver l’équation d’une droite',
        summary: 'Trouver y = px + h à partir d’un graphe, de deux points ou d’une pente et d’un point.',
        conceptHtml:
          '<p>Deux points suffisent toujours pour déterminer une droite de manière unique. Sa pente mesure le rapport entre le dénivelé vertical <span class="math">Δy</span> et le déplacement horizontal <span class="math">Δx</span> :</p>' +
          '<div class="math-display"><span class="math">p = Δy / Δx = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>)</span></div>',
        methodSteps: [
          '<strong>Trouver la pente <span class="math">p</span></strong> : soit avec la formule <span class="math">(y<sub>2</sub> − y<sub>1</sub>)/(x<sub>2</sub> − x<sub>1</sub>)</span>, soit en comptant les carrés sur le graphe entre deux croisements exacts.',
          '<strong>Écrire l’équation partielle</strong> : <span class="math">y = p · x + h</span> en remplaçant <span class="math">p</span> par la valeur trouvée.',
          '<strong>Calculer <span class="math">h</span></strong> : remplace <span class="math">x</span> et <span class="math">y</span> par les coordonnées de l’un des deux points connus, puis résous l’équation pour trouver <span class="math">h</span>.',
          '<strong>Conclure</strong> en réécrivant l’équation finale <span class="math">y = px + h</span> (et vérifie rapidement avec le 2<sup>e</sup> point !).'
        ],
        exampleTitle: 'Exemple du cours (p. 96) : droite passant par (−2 ; 2) et (8 ; −1)',
        exampleSteps: [
          'Pente : <span class="math">p = (−1 − 2) / (8 − (−2)) = −3 / 10</span>.',
          'Équation partielle : <span class="math">y = −(3/10)x + h</span>.',
          'On remplace avec le point <span class="math">(8 ; −1)</span> : <span class="math">−1 = −(3/10)·8 + h ⇒ −1 = −12/5 + h ⇒ h = 7/5</span>.',
          'Conclusion : <span class="math">y = −(3/10)x + 7/5</span>.'
        ],
        graph: {
          xMin: -4, xMax: 9, yMin: -3, yMax: 4, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
          curves: [{ type: 'linear', p: -0.3, h: 1.4, color: C.red }],
          points: [
            { x: -2, y: 2, color: C.axis, label: '(-2 ; 2)', dx: 6, dy: -8 },
            { x: 8, y: -1, color: C.axis, label: '(8 ; -1)', dx: -48, dy: 16 }
          ],
          slopeTriangle: { x1: -2, y1: 2, x2: 8, y2: -1 }
        },
        traps: [
          'Toujours mettre les <span class="math">y</span> au numérateur et les <span class="math">x</span> au dénominateur (jamais l’inverse !).',
          'Respecte le même ordre des points en haut et en bas : si tu fais <span class="math">y<sub>B</sub> − y<sub>A</sub></span> en haut, fais <span class="math">x<sub>B</sub> − x<sub>A</sub></span> en bas.'
        ],
        practiceCode: '5.4'
      },
      {
        id: 'ch5-particulieres',
        tag: '5.6',
        objectives: ['5.5', '5.6', '5.7'],
        title: 'Droites horizontales, verticales, parallèles et perpendiculaires',
        summary: 'Maîtriser les 4 cas particuliers qui tombent presque toujours aux épreuves.',
        conceptHtml:
          '<ul>' +
          '<li><strong>Horizontale</strong> : pente <span class="math">p = 0</span> → équation <span class="math">y = h</span>.</li>' +
          '<li><strong>Verticale</strong> : pente infinie → équation <span class="math">x = n</span> (tous les points ont la même abscisse).</li>' +
          '<li><strong>Parallèles</strong> : exactement la <strong>même pente</strong> (<span class="math">p<sub>1</sub> = p<sub>2</sub></span>).</li>' +
          '<li><strong>Perpendiculaires</strong> : le produit des pentes vaut <span class="math">−1</span> (<span class="math">p<sub>1</sub> · p<sub>2</sub> = −1</span>), autrement dit <strong>« l’opposé de l’inverse »</strong> : <span class="math">p<sub>2</sub> = −1 / p<sub>1</sub></span>.</li>' +
          '</ul>',
        methodSteps: [
          '<strong>Extraire la pente <span class="math">p<sub>1</sub></span></strong> de la droite de référence (isole <span class="math">y</span> si elle est sous forme <span class="math">ax + by = c</span>).',
          '<strong>Déterminer la nouvelle pente <span class="math">p<sub>2</sub></span></strong> : garde <span class="math">p<sub>2</sub> = p<sub>1</sub></span> pour une <em>parallèle</em>, ou inverse la fraction et change son signe (<span class="math">p<sub>2</sub> = −1/p<sub>1</sub></span>) pour une <em>perpendiculaire</em>.',
          '<strong>Trouver <span class="math">h</span></strong> en remplaçant le point <span class="math">P(x<sub>P</sub> ; y<sub>P</sub>)</span> dans <span class="math">y = p<sub>2</sub>x + h</span>.'
        ],
        exampleTitle: 'Exemple (Ex. 5.11) : perpendiculaire à 3x + 2y = 6 passant par P(3 ; −5)',
        exampleSteps: [
          'On isole <span class="math">y</span> : <span class="math">2y = −3x + 6 ⇒ y = −(3/2)x + 3</span>, donc <span class="math">p<sub>1</sub> = −3/2</span>.',
          'Opposé de l’inverse : on retourne <span class="math">3/2 → 2/3</span> et on change le signe <span class="math">− → +</span> ⇒ <span class="math">p<sub>2</sub> = 2/3</span>.',
          'On remplace <span class="math">P(3 ; −5)</span> : <span class="math">−5 = (2/3)·3 + h ⇒ −5 = 2 + h ⇒ h = −7</span>.',
          'Équation cherchée : <span class="math">y = (2/3)x − 7</span>.'
        ],
        graph: {
          xMin: -2, xMax: 6, yMin: -7, yMax: 5, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
          curves: [
            { type: 'linear', p: -1.5, h: 3, color: C.blue, label: 'd1', labelPos: { x: -1.3, y: 4.2 } },
            { type: 'linear', p: 2 / 3, h: -7, color: C.plum, label: 'd2 (⊥)', labelPos: { x: 4.3, y: -3.2 } }
          ],
          points: [{ x: 3, y: -5, color: C.red, label: 'P(3 ; -5)', dx: 8, dy: 14 }]
        },
        traps: [
          'Pour une perpendiculaire, il faut faire <strong>les deux opérations</strong> : inverser la fraction ET changer le signe ! Ex. l’opposé de l’inverse de <span class="math">2</span> est <span class="math">−1/2</span> (pas <span class="math">−2</span> et pas <span class="math">+1/2</span>).',
          'Ne confonds pas <span class="math">x = 4</span> (verticale) et <span class="math">y = 4</span> (horizontale).'
        ],
        practiceCode: '5.7'
      },
      {
        id: 'ch5-intersections',
        tag: '5.7 & 5.8',
        objectives: ['5.8', '5.9'],
        title: 'Intersections : deux droites et axes Ox / Oy',
        summary: 'Résoudre un système par comparaison et trouver les zéros d’une droite.',
        conceptHtml:
          '<p>Le point d’intersection de deux droites est le point qui vérifie <strong>les deux équations en même temps</strong>.</p>' +
          '<ul>' +
          '<li><strong>Intersection avec l’axe <span class="math">O<sub>x</sub></span></strong> : la hauteur vaut 0 → on pose <strong><span class="math">y = 0</span></strong> et on résout pour <span class="math">x</span>.</li>' +
          '<li><strong>Intersection avec l’axe <span class="math">O<sub>y</sub></span></strong> : l’abscisse vaut 0 → on pose <strong><span class="math">x = 0</span></strong> et on calcule <span class="math">y</span>.</li>' +
          '</ul>',
        methodSteps: [
          '<strong>Pour 2 droites <span class="math">f(x)</span> et <span class="math">g(x)</span></strong> : pose l’égalité <span class="math">f(x) = g(x)</span>.',
          '<strong>Résous cette équation du 1<sup>er</sup> degré</strong> pour trouver la coordonnée <span class="math">x</span>.',
          '<strong>Calcule <span class="math">y</span></strong> en remplaçant le <span class="math">x</span> trouvé dans l’une des deux équations (et vérifie avec l’autre !).',
          '<strong>Cas particuliers</strong> : si les <span class="math">x</span> disparaissent et donnent une égalité fausse (ex. <span class="math">1 = −3</span>), il n’y a <em>pas d’intersection</em> (parallèles). Si c’est toujours vrai (ex. <span class="math">4 = 4</span>), il y a une <em>infinité d’intersections</em> (confondues).'
        ],
        exampleTitle: 'Exemple : intersection de f(x) = −x + 5 et g(x) = 3x + 1',
        exampleSteps: [
          'On pose <span class="math">−x + 5 = 3x + 1</span>.',
          'On regroupe : <span class="math">4 = 4x ⇒ x = 1</span>.',
          'On calcule <span class="math">y = −1 + 5 = 4</span> (vérif : <span class="math">3·1 + 1 = 4</span> ✓).',
          'Point d’intersection : <span class="math">I(1 ; 4)</span>.'
        ],
        graph: {
          xMin: -2, xMax: 6, yMin: -1, yMax: 7, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
          curves: [
            { type: 'linear', p: -1, h: 5, color: C.blue, label: 'f', labelPos: { x: 4.5, y: 1 } },
            { type: 'linear', p: 3, h: 1, color: C.red, label: 'g', labelPos: { x: 1.8, y: 5.5 } }
          ],
          points: [{ x: 1, y: 4, color: C.green, label: 'I(1 ; 4)', dx: 10, dy: -6 }]
        },
        traps: [
          'Ne t’arrête pas après avoir trouvé <span class="math">x</span> ! Un point d’intersection a toujours <strong>deux coordonnées</strong> <span class="math">(x ; y)</span>.',
          'Ne confonds pas « poser <span class="math">y = 0</span> » (pour <span class="math">O<sub>x</sub></span>) et « poser <span class="math">x = 0</span> » (pour <span class="math">O<sub>y</sub></span>).'
        ],
        practiceCode: '5.8'
      },
      {
        id: 'ch5-economie',
        tag: '5.9 & 5.10',
        objectives: ['5.10', '5.11'],
        title: 'Problèmes concrets & Point mort (seuil de rentabilité)',
        summary: 'Traduire un texte en C(x), R(x), B(x) et comparer deux offres ou fournisseurs.',
        conceptHtml:
          '<p>Dans un problème économique ou de tarification, on distingue toujours :</p>' +
          '<ul>' +
          '<li><strong>Coûts</strong> : <span class="math">C(x) = coût variable · x + frais fixes</span>.</li>' +
          '<li><strong>Revenu (ventes)</strong> : <span class="math">R(x) = prix de vente · x</span> (+ éventuelle subvention fixe).</li>' +
          '<li><strong>Bénéfice</strong> : <span class="math">B(x) = R(x) − C(x)</span>.</li>' +
          '<li><strong>Point mort (seuil de rentabilité)</strong> : moment où il n’y a ni perte ni bénéfice, c’est-à-dire <strong><span class="math">C(x) = R(x)</span></strong> (ou <span class="math">B(x) = 0</span>).</li>' +
          '</ul>',
        methodSteps: [
          '<strong>Définir clairement la variable <span class="math">x</span></strong> (nombre d’objets, de trajets, de matchs...).',
          '<strong>Repérer le fixe et le variable</strong> : ce qui ne se paie qu’une fois = ordonnée à l’origine <span class="math">h</span> ; ce qui dépend de chaque unité = pente <span class="math">p</span>.',
          '<strong>Poser l’équation adaptée</strong> : <span class="math">C(x) = R(x)</span> pour le seuil de rentabilité, ou <span class="math">Tarif<sub>1</sub>(x) = Tarif<sub>2</sub>(x)</span> pour savoir quand changer d’offre.',
          '<strong>Interpréter le résultat en français</strong> (au-delà du seuil, on passe en zone de bénéfice !).'
        ],
        exampleTitle: 'Exemple du cours (p. 109) : le vendeur de roses',
        exampleSteps: [
          'Frais fixes : 20 fr. ; achat : 2 fr./rose ; vente : 6 fr./rose.',
          '<span class="math">C(x) = 2x + 20</span> et <span class="math">R(x) = 6x</span>.',
          'Point mort (<span class="math">C(x) = R(x)</span>) : <span class="math">2x + 20 = 6x ⇒ 20 = 4x ⇒ x = 5</span> roses (pour 30 francs).',
          'Conclusion : le vendeur doit vendre <strong>plus de 5 roses</strong> pour faire du profit.'
        ],
        graph: {
          xMin: 0, xMax: 10, yMin: 0, yMax: 60, xStep: 1, yStep: 10, subGrid: 1, xLabel: 'roses x', yLabel: 'CHF',
          zones: [
            { fnTop: function (x) { return 2 * x + 20; }, fnBottom: function (x) { return 6 * x; }, xStart: 0, xEnd: 5, fill: 'rgba(220,38,38,0.12)', label: 'Perte', labelPos: { x: 2, y: 18 }, labelColor: '#b91c1c' },
            { fnTop: function (x) { return 6 * x; }, fnBottom: function (x) { return 2 * x + 20; }, xStart: 5, xEnd: 10, fill: 'rgba(21,128,61,0.14)', label: 'Bénéfice', labelPos: { x: 8, y: 42 }, labelColor: '#15803d' }
          ],
          curves: [
            { type: 'linear', p: 2, h: 20, color: C.green },
            { type: 'linear', p: 6, h: 0, color: C.plum }
          ],
          points: [{ x: 5, y: 30, color: C.red, label: 'Point mort (5 ; 30)', dx: -110, dy: -12 }]
        },
        traps: [
          'Quand on te demande quand un <em>nouveau fournisseur</em> est plus avantageux que l’ancien, il faut comparer les <strong>deux coûts</strong> <span class="math">C<sub>1</sub>(x) = C<sub>2</sub>(x)</span> (et non <span class="math">C<sub>2</sub>(x) = R(x)</span>) !'
        ],
        practiceCode: '5.11'
      }
    ],

    ch6: [
      {
        id: 'ch6-formes',
        tag: '6.1 à 6.3',
        objectives: ['6.1', '6.3'],
        title: 'La parabole & ses 3 formes (polynomiale, standard, factorisée)',
        summary: 'Reconnaître instantanément quelle forme donne le sommet, les zéros ou Oy.',
        conceptHtml:
          '<p>Une fonction du <strong>deuxième degré</strong> (<span class="math">a ≠ 0</span>) a pour graphe une <strong>parabole</strong> symétrique par rapport à l’axe vertical passant par son sommet <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span>.</p>' +
          '<ul>' +
          '<li>Si <strong><span class="math">a &gt; 0</span></strong> : parabole <strong>convexe</strong> (« elle sourit » ∪) → le sommet est un <strong>minimum</strong>.</li>' +
          '<li>Si <strong><span class="math">a &lt; 0</span></strong> : parabole <strong>concave</strong> (« pas contente » ∩) → le sommet est un <strong>maximum</strong>.</li>' +
          '</ul>' +
          '<table class="data-table" style="max-width:100%;">' +
          '<thead><tr><th>Forme</th><th>Expression</th><th>Ce qu’on lit directement</th></tr></thead>' +
          '<tbody>' +
          '<tr><td><strong>Polynomiale</strong></td><td><span class="math">ax<sup>2</sup> + bx + c</span></td><td>Axe <span class="math">O<sub>y</sub> : (0 ; c)</span> · Sommet <span class="math">x<sub>S</sub> = −b/(2a)</span></td></tr>' +
          '<tr><td><strong>Standard</strong></td><td><span class="math">a(x − x<sub>S</sub>)<sup>2</sup> + y<sub>S</sub></span></td><td>Sommet <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span> direct !</td></tr>' +
          '<tr><td><strong>Factorisée</strong></td><td><span class="math">a(x − x<sub>1</sub>)(x − x<sub>2</sub>)</span></td><td>Zéros <span class="math">x<sub>1</sub>, x<sub>2</sub></span> · Sommet <span class="math">x<sub>S</sub> = (x<sub>1</sub> + x<sub>2</sub>)/2</span></td></tr>' +
          '</tbody></table>',
        methodSteps: [
          '<strong>Observer la forme donnée</strong> avant de te lancer dans des calculs inutiles (ne développe pas une forme standard ou factorisée si on te demande juste le sommet !).',
          '<strong>Lire le signe de <span class="math">a</span></strong> (c’est le même nombre dans les 3 formes !) pour savoir tout de suite si <span class="math">S</span> est un minimum ou un maximum.',
          '<strong>Calculer <span class="math">x<sub>S</sub></span></strong> avec la formule la plus rapide selon la forme, puis calculer <strong><span class="math">y<sub>S</sub> = f(x<sub>S</sub>)</span></strong>.'
        ],
        exampleTitle: 'Exemple : trouver le sommet de y = −2(x + 3)(x − 1)',
        exampleSteps: [
          'C’est la <strong>forme factorisée</strong> avec <span class="math">a = −2 &lt; 0</span> (concave → <strong>maximum</strong>).',
          'Les zéros sont <span class="math">x<sub>1</sub> = −3</span> et <span class="math">x<sub>2</sub> = 1</span>.',
          'Abscisse du sommet au milieu : <span class="math">x<sub>S</sub> = (−3 + 1) / 2 = −1</span>.',
          'Ordonnée du sommet : <span class="math">y<sub>S</sub> = −2(−1 + 3)(−1 − 1) = −2(2)(−2) = 8</span> ⇒ <span class="math">S(−1 ; 8)</span>.'
        ],
        graph: {
          xMin: -4, xMax: 3, yMin: -2, yMax: 9, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
          symmetryAxis: { x: -1 },
          curves: [{ type: 'quad', a: -2, b: -4, c: 6, color: C.red }],
          points: [
            { x: -1, y: 8, color: C.red, label: 'S(-1 ; 8)', dx: -26, dy: -10 },
            { x: -3, y: 0, color: C.green, label: 'x1=-3', dx: -44, dy: -8 },
            { x: 1, y: 0, color: C.green, label: 'x2=1', dx: 8, dy: -8 },
            { x: 0, y: 6, color: C.plum, label: 'Oy(0 ; 6)', dx: 8, dy: 4 }
          ]
        },
        traps: [
          '<strong>Piège classique n°1</strong> : dans la forme standard <span class="math">a(x + 3)<sup>2</sup> − 5</span>, il y a un « + » devant 3, ce qui veut dire <span class="math">x − (−3)</span> → le sommet a pour abscisse <strong><span class="math">x<sub>S</sub> = −3</span></strong> (signe inversé !), alors que <span class="math">y<sub>S</sub> = −5</span> garde son signe !',
          'Même chose dans la forme factorisée : <span class="math">(x + 3)</span> donne le zéro <span class="math">x = −3</span>.'
        ],
        practiceCode: '6.3'
      },
      {
        id: 'ch6-axes-trace',
        tag: '6.2 & 6.4',
        objectives: ['6.2'],
        title: 'Intersections avec les axes & tracé complet',
        summary: 'Trouver Ox (0, 1 ou 2 points), Oy, le sommet et tracer une parabole précise.',
        conceptHtml:
          '<p>Pour tracer une parabole proprement, deux points ne suffisent plus : on cherche les <strong>points remarquables</strong> (intersections avec <span class="math">O<sub>x</sub></span>, intersection avec <span class="math">O<sub>y</sub></span>, et sommet <span class="math">S</span>).</p>',
        methodSteps: [
          '<strong>Intersection avec <span class="math">O<sub>y</sub></span></strong> : remplace <span class="math">x = 0</span> dans <span class="math">f(x)</span>. Point : <span class="math">(0 ; f(0))</span>.',
          '<strong>Intersections avec <span class="math">O<sub>x</sub></span></strong> : résous <span class="math">f(x) = 0</span> :<br/>• Forme factorisée → lecture directe.<br/>• Forme standard → isole <span class="math">(x − x<sub>S</sub>)<sup>2</sup> = k</span> (si <span class="math">k &lt; 0</span> : aucune solution !).<br/>• Forme polynomiale → factorise ou utilise <span class="math">Δ = b<sup>2</sup> − 4ac</span> et <span class="math">x = (−b ± √Δ)/(2a)</span>.',
          '<strong>Sommet <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span></strong> : utilise <span class="math">(x<sub>1</sub>+x<sub>2</sub>)/2</span> ou <span class="math">−b/(2a)</span>.',
          '<strong>Symétrie</strong> : chaque point à gauche de l’axe de symétrie possède son jumeau à droite à la même hauteur !'
        ],
        exampleTitle: 'Exemple (Ex. 6.6 b) : intersections de y = 2(x − 1)² − 8',
        exampleSteps: [
          '<strong>Axe O<sub>y</sub></strong> (<span class="math">x = 0</span>) : <span class="math">y = 2(0 − 1)<sup>2</sup> − 8 = 2 − 8 = −6</span> ⇒ <span class="math">(0 ; −6)</span>.',
          '<strong>Axe O<sub>x</sub></strong> (<span class="math">y = 0</span>) : <span class="math">2(x − 1)<sup>2</sup> − 8 = 0 ⇒ (x − 1)<sup>2</sup> = 4</span>.',
          'Donc <span class="math">x − 1 = 2</span> ou <span class="math">x − 1 = −2</span> ⇒ <span class="math">x<sub>1</sub> = 3</span> et <span class="math">x<sub>2</sub> = −1</span>.',
          'Points sur <span class="math">O<sub>x</sub></span> : <span class="math">(−1 ; 0)</span> et <span class="math">(3 ; 0)</span>.'
        ],
        graph: {
          xMin: -3, xMax: 5, yMin: -9, yMax: 4, xStep: 1, yStep: 2, subGrid: 1, xLabel: 'x', yLabel: 'y',
          symmetryAxis: { x: 1 },
          curves: [{ type: 'quad', a: 2, b: -4, c: -6, color: C.blue }],
          points: [
            { x: 1, y: -8, color: C.red, label: 'S(1 ; -8)', dx: 8, dy: 4 },
            { x: -1, y: 0, color: C.green, label: '(-1 ; 0)', dx: -48, dy: -8 },
            { x: 3, y: 0, color: C.green, label: '(3 ; 0)', dx: 8, dy: -8 },
            { x: 0, y: -6, color: C.plum, label: '(0 ; -6)', dx: -52, dy: 4 }
          ]
        },
        traps: [
          'Une parabole peut très bien n’avoir <strong>aucune intersection avec <span class="math">O<sub>x</sub></span></strong> (ex. si <span class="math">a &gt; 0</span> et <span class="math">y<sub>S</sub> &gt; 0</span>, ou si <span class="math">Δ &lt; 0</span>). En revanche, elle coupe <strong>toujours</strong> l’axe <span class="math">O<sub>y</sub></span> !',
          'Quand on résout <span class="math">(x − 1)<sup>2</sup> = 4</span>, n’oublie pas les <strong>deux</strong> racines : <span class="math">+2</span> et <span class="math">−2</span>.'
        ],
        practiceCode: '6.2'
      },
      {
        id: 'ch6-retrouver-eq',
        tag: '6.4',
        objectives: ['6.4'],
        title: 'Retrouver l’équation d’une parabole',
        summary: 'Choisir la bonne forme (standard ou factorisée) selon les points connus et calculer a.',
        conceptHtml:
          '<p>Pour retrouver l’équation d’une parabole à partir de son graphe ou d’un énoncé (comme le tunnel parabolique), tout se joue au <strong>choix de la forme</strong> :</p>' +
          '<ul>' +
          '<li>Tu connais le <strong>sommet <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span></strong> + 1 autre point → choisis la <strong>forme standard</strong> <span class="math">y = a(x − x<sub>S</sub>)<sup>2</sup> + y<sub>S</sub></span>.</li>' +
          '<li>Tu connais les <strong>deux zéros <span class="math">x<sub>1</sub>, x<sub>2</sub></span></strong> + 1 autre point → choisis la <strong>forme factorisée</strong> <span class="math">y = a(x − x<sub>1</sub>)(x − x<sub>2</sub>)</span>.</li>' +
          '</ul>',
        methodSteps: [
          '<strong>Identifier les données</strong> : ai-je le sommet exact ou les deux intersections avec <span class="math">O<sub>x</sub></span> ?',
          '<strong>Écrire le modèle avec <span class="math">a</span> inconnu</strong> (ne suppose jamais que <span class="math">a = 1</span> ou <span class="math">−1</span> !).',
          '<strong>Remplacer <span class="math">x</span> et <span class="math">y</span> par un autre point connu <span class="math">A</span></strong> de la parabole.',
          '<strong>Résoudre cette petite équation pour trouver <span class="math">a</span></strong>, puis réécrire l’expression complète.'
        ],
        exampleTitle: 'Exemple du cours (p. 134) : passe par (−3 ; 0), (1 ; 0) et (3 ; 4)',
        exampleSteps: [
          'On connaît les deux zéros <span class="math">x<sub>1</sub> = −3</span> et <span class="math">x<sub>2</sub> = 1</span> → forme factorisée : <span class="math">y = a(x + 3)(x − 1)</span>.',
          'On utilise le 3<sup>e</sup> point <span class="math">(3 ; 4)</span> : <span class="math">4 = a(3 + 3)(3 − 1) = a · 6 · 2 = 12a</span>.',
          'On divise par 12 : <span class="math">a = 4/12 = 1/3</span>.',
          'Équation finale : <span class="math">y = 1/3 (x + 3)(x − 1)</span>.'
        ],
        graph: {
          xMin: -5, xMax: 5, yMin: -2, yMax: 6, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
          curves: [{ type: 'quad', a: 1 / 3, b: 2 / 3, c: -1, color: C.blue }],
          points: [
            { x: -3, y: 0, color: C.green, label: '(-3 ; 0)', dx: -48, dy: -8 },
            { x: 1, y: 0, color: C.green, label: '(1 ; 0)', dx: 8, dy: 14 },
            { x: 3, y: 4, color: C.red, label: '(3 ; 4)', dx: -46, dy: -6 }
          ]
        },
        traps: [
          'Ne prends pas le sommet lui-même comme 2<sup>e</sup> point dans la forme standard (sinon tu obtiens <span class="math">y<sub>S</sub> = a·0 + y<sub>S</sub></span> et <span class="math">a</span> disparaît !).'
        ],
        practiceCode: '6.4'
      },
      {
        id: 'ch6-intersections',
        tag: '6.5',
        objectives: ['6.5'],
        title: 'Intersection parabole–droite et parabole–parabole',
        summary: 'Substituer y, tout ramener à = 0, résoudre et calculer les ordonnées.',
        conceptHtml:
          '<p>Une droite (ou une deuxième parabole) peut couper une parabole en <strong>2 points</strong> (<span class="math">Δ &gt; 0</span>), <strong>1 seul point tangent</strong> (<span class="math">Δ = 0</span>), ou <strong>0 point</strong> (<span class="math">Δ &lt; 0</span>).</p>',
        methodSteps: [
          '<strong>Isoler <span class="math">y</span></strong> dans les deux équations.',
          '<strong>Poser l’égalité <span class="math">P(x) = d(x)</span></strong> (ou <span class="math">P<sub>1</sub>(x) = P<sub>2</sub>(x)</span>).',
          '<strong>Développer et tout passer du même côté</strong> pour obtenir <span class="math">Ax<sup>2</sup> + Bx + C = 0</span>.',
          '<strong>Résoudre</strong> (factorisation ou formule quadratique avec <span class="math">Δ</span>) pour trouver <span class="math">x<sub>1</sub>, x<sub>2</sub></span>.',
          '<strong>Calculer les ordonnées <span class="math">y<sub>1</sub>, y<sub>2</sub></span></strong> en remplaçant dans l’équation la plus simple (celle de la droite !).'
        ],
        exampleTitle: 'Exemple du cours (p. 137) : P : y = ½(x + 1)² et d : y = −x + 3',
        exampleSteps: [
          'On pose <span class="math">½(x + 1)<sup>2</sup> = −x + 3</span> et on multiplie par 2 : <span class="math">x<sup>2</sup> + 2x + 1 = −2x + 6</span>.',
          'Tout à gauche : <span class="math">x<sup>2</sup> + 4x − 5 = 0 ⇔ (x + 5)(x − 1) = 0</span> ⇒ <span class="math">x<sub>1</sub> = −5</span> et <span class="math">x<sub>2</sub> = 1</span>.',
          'On remplace dans la droite <span class="math">y = −x + 3</span> : <span class="math">y<sub>1</sub> = 8</span> et <span class="math">y<sub>2</sub> = 2</span>.',
          'Points d’intersection : <span class="math">(−5 ; 8)</span> et <span class="math">(1 ; 2)</span>.'
        ],
        graph: {
          xMin: -6, xMax: 3, yMin: -1, yMax: 9, xStep: 1, yStep: 1, subGrid: 1, xLabel: 'x', yLabel: 'y',
          curves: [
            { type: 'quad', a: 0.5, b: 1, c: 0.5, color: C.blue },
            { type: 'linear', p: -1, h: 3, color: C.red }
          ],
          points: [
            { x: -5, y: 8, color: C.green, label: '(-5 ; 8)', dx: 8, dy: 4 },
            { x: 1, y: 2, color: C.green, label: '(1 ; 2)', dx: 8, dy: 4 }
          ]
        },
        traps: [
          'Attention à ne pas oublier les parenthèses quand tu soustrais la deuxième fonction : <span class="math">−(−x + 3) = +x − 3</span> !'
        ],
        practiceCode: '6.5'
      },
      {
        id: 'ch6-optimisation',
        tag: '6.6',
        objectives: ['6.6'],
        title: 'Résoudre un problème d’optimisation (aire, loyer, distance max)',
        summary: 'La recette universelle en 4 étapes pour trouver un maximum ou un minimum.',
        conceptHtml:
          '<p>Dès qu’un énoncé te demande une grandeur <strong>maximale</strong> ou <strong>minimale</strong> (aire maximale d’un enclos, recette maximale, distance verticale maximale...), tu cherches en fait le <strong>sommet d’une parabole</strong> !</p>',
        methodSteps: [
          '<strong>Choisir la variable <span class="math">x</span></strong> (ex. la largeur d’un côté, ou le nombre d’augmentations de loyer).',
          '<strong>Écrire la contrainte</strong> (s’il y a 2 variables <span class="math">x</span> et <span class="math">y</span>, ex. <span class="math">2x + y = 100</span>) pour isoler <span class="math">y</span> en fonction de <span class="math">x</span>.',
          '<strong>Former la fonction à optimiser</strong> en une seule variable <span class="math">x</span> (ex. <span class="math">A(x) = x(100 − 2x)</span> ou <span class="math">R(x) = (1\'000 + 100x)(160 − 10x)</span>).',
          '<strong>Calculer le sommet <span class="math">x<sub>S</sub></span></strong> (via <span class="math">(x<sub>1</sub>+x<sub>2</sub>)/2</span> si la fonction est déjà factorisée, ou <span class="math">−b/(2a)</span>) puis relire la question pour répondre exactement à ce qui est demandé !'
        ],
        exampleTitle: 'Exemple du cours (p. 140) : enclos de 100 m le long d’un mur',
        exampleSteps: [
          'Contrainte des barrières : <span class="math">2x + y = 100 ⇒ y = 100 − 2x</span>.',
          'Aire : <span class="math">A(x) = x(100 − 2x) = −2x<sup>2</sup> + 100x</span>.',
          'Abscisse du sommet (maximum car <span class="math">a = −2 &lt; 0</span>) : <span class="math">x<sub>S</sub> = −100 / (−4) = 25 m</span>.',
          'Dimensions optimales : <span class="math">x = 25 m</span>, <span class="math">y = 50 m</span> et aire maximale <span class="math">A(25) = 1\'250 m²</span>.'
        ],
        graph: {
          xMin: 0, xMax: 55, yMin: 0, yMax: 1400, xStep: 10, yStep: 200, subGrid: 1, xLabel: 'côté x (m)', yLabel: 'Aire (m²)',
          symmetryAxis: { x: 25 },
          curves: [{ type: 'quad', a: -2, b: 100, c: 0, color: C.blue }],
          points: [{ x: 25, y: 1250, color: C.red, label: 'Max (25 ; 1250)', dx: 8, dy: 4 }]
        },
        traps: [
          '<strong>Astuce en or</strong> : pour les problèmes de loyers/spectateurs comme <span class="math">R(x) = (1\'000 + 100x)(160 − 10x)</span>, tu n’es même pas obligé de développer ! Trouve les deux zéros (<span class="math">x<sub>1</sub> = −10</span>, <span class="math">x<sub>2</sub> = 16</span>) et prends le milieu : <span class="math">x<sub>S</sub> = (−10 + 16)/2 = 3</span> !',
          'Relis toujours la question finale : demande-t-on <span class="math">x</span> (nombre d’augmentations) ou le <em>nouveau loyer</em> ?'
        ],
        practiceCode: '6.6'
      },
      {
        id: 'ch6-economie',
        tag: '6.7',
        objectives: ['6.7'],
        title: 'Économie 2e degré : demande, revenu & bénéfice maximal',
        summary: 'Exprimer R(p), C(p) et B(p) en fonction du prix p et distinguer les sommets.',
        conceptHtml:
          '<p>Contrairement au chapitre 5, la quantité vendue <span class="math">x</span> dépend maintenant du prix <span class="math">p</span> via la <strong>loi de la demande</strong> : <span class="math">x = m − np</span>.</p>' +
          '<ul>' +
          '<li><strong>Revenu</strong> : <span class="math">R(p) = p · x = p(m − np)</span> (une parabole concave passant par <span class="math">0</span>).</li>' +
          '<li><strong>Coûts</strong> : <span class="math">C(p) = C<sub>f</sub> + c<sub>v</sub> · x = C<sub>f</sub> + c<sub>v</sub>(m − np)</span> (une droite décroissante !).</li>' +
          '<li><strong>Bénéfice</strong> : <span class="math">B(p) = R(p) − C(p)</span> (une parabole concave).</li>' +
          '</ul>',
        methodSteps: [
          '<strong>Exprimer <span class="math">R(p)</span></strong> en multipliant la demande <span class="math">x</span> par <span class="math">p</span>. Son sommet donne le prix du <strong>revenu maximal</strong>.',
          '<strong>Exprimer <span class="math">C(p)</span></strong> en remplaçant <span class="math">x</span> par <span class="math">(m − np)</span> dans les coûts.',
          '<strong>Calculer <span class="math">B(p) = R(p) − C(p)</span></strong> en mettant bien des parenthèses autour de <span class="math">C(p)</span> !',
          '<strong>Seuils de rentabilité</strong> : résoudre <span class="math">B(p) = 0</span> (donne le seuil inférieur <span class="math">p<sub>1</sub></span> et le seuil supérieur <span class="math">p<sub>2</sub></span>).',
          '<strong>Bénéfice maximal</strong> : sommet de <span class="math">B(p)</span> en <span class="math">p<sub>S</sub> = −b/(2a) = (p<sub>1</sub> + p<sub>2</sub>)/2</span>.'
        ],
        exampleTitle: 'Exemple du cours (p. 144) : les grille-pains (x = 10\'200 − 300p)',
        exampleSteps: [
          'Frais fixes : 14\'400 fr. ; coût variable : 8 fr./unité.',
          '<span class="math">R(p) = 10\'200p − 300p<sup>2</sup></span> → revenu max à <span class="math">p = 17 fr.</span>',
          '<span class="math">C(p) = 14\'400 + 8(10\'200 − 300p) = 96\'000 − 2\'400p</span>.',
          '<span class="math">B(p) = R(p) − C(p) = −300p<sup>2</sup> + 12\'600p − 96\'000</span>.',
          'Seuils de rentabilité : <span class="math">p = 10 fr.</span> et <span class="math">p = 32 fr.</span> ; bénéfice maximal à <span class="math">p = 21 fr.</span> (<span class="math">B(21) = 36\'300 fr.</span>).'
        ],
        graph: {
          xMin: 0, xMax: 37, yMin: -5000, yMax: 95000, xStep: 4, yStep: 20000, subGrid: 1, xLabel: 'prix p', yLabel: 'CHF',
          curves: [
            { type: 'quad', a: -300, b: 10200, c: 0, color: C.blue, label: 'R(p)', labelPos: { x: 25, y: 72000 } },
            { type: 'linear', p: -2400, h: 96000, color: C.red, label: 'C(p)', labelPos: { x: 32, y: 24000 } },
            { type: 'quad', a: -300, b: 12600, c: -96000, color: C.green, label: 'B(p)', labelPos: { x: 26.5, y: 27000 } }
          ],
          points: [
            { x: 17, y: 86700, color: C.blue, label: 'R max (17)', dx: -25, dy: -10 },
            { x: 21, y: 36300, color: C.green, label: 'B max (21)', dx: -28, dy: -10 },
            { x: 10, y: 0, color: C.plum, label: '10', dx: -6, dy: 16 },
            { x: 32, y: 0, color: C.plum, label: '32', dx: -6, dy: 16 }
          ]
        },
        traps: [
          '<strong>Attention aux signes dans <span class="math">B(p) = R(p) − C(p)</span></strong> : comme <span class="math">C(p)</span> contient un terme négatif <span class="math">−n·c<sub>v</sub>·p</span>, le soustraire revient à <strong>additionner</strong> <span class="math">+n·c<sub>v</sub>·p</span> !',
          'Le prix du <em>revenu maximal</em> (<span class="math">17 fr.</span>) est toujours plus bas que le prix du <em>bénéfice maximal</em> (<span class="math">21 fr.</span>) : ne les confonds pas !'
        ],
        practiceCode: '6.7'
      }
    ]
  };

  function getLessonByObjective(objectiveCode) {
    var all = LESSONS.ch5.concat(LESSONS.ch6);
    for (var i = 0; i < all.length; i++) {
      if (all[i].objectives.indexOf(objectiveCode) !== -1) {
        return {
          chapter: LESSONS.ch5.indexOf(all[i]) !== -1 ? 'ch5' : 'ch6',
          lesson: all[i]
        };
      }
    }
    return { chapter: 'ch5', lesson: LESSONS.ch5[0] };
  }

  function renderLearnView(container, chapter, lessonId, callbacks) {
    chapter = chapter === 'ch6' ? 'ch6' : 'ch5';
    var list = LESSONS[chapter];
    var current = list.find(function (l) { return l.id === lessonId; }) || list[0];

    var sidebarItems = list
      .map(function (l) {
        var active = l.id === current.id;
        return (
          '<li>' +
          '<button type="button" class="topic-btn ' + chapter + (active ? ' is-active' : '') + '" data-lesson-id="' + l.id + '">' +
          '<span class="topic-code">' + l.tag + '</span>' +
          '<span>' + l.title + '</span>' +
          '<span class="topic-score">→</span>' +
          '</button>' +
          '</li>'
        );
      })
      .join('');

    var methodHtml =
      '<ol class="method-steps">' +
      current.methodSteps.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
      '</ol>';

    var exampleHtml =
      '<ol class="method-steps">' +
      current.exampleSteps.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
      '</ol>';

    var trapsHtml =
      '<ul class="trap-list">' +
      current.traps.map(function (t) { return '<li>' + t + '</li>'; }).join('') +
      '</ul>';

    container.innerHTML =
      '<div class="workspace-grid">' +
      '<aside class="sidebar-panel" aria-label="Leçons du cours">' +
      '<div class="chapter-switcher" role="tablist" aria-label="Chapitre de cours">' +
      '<button class="chapter-btn' + (chapter === 'ch5' ? ' is-active' : '') + '" data-learn-ch="ch5" role="tab" aria-selected="' + (chapter === 'ch5') + '">' +
      '<span class="chapter-tag ch5">Ch. 5</span><span class="chapter-name">1<sup>er</sup> degré</span>' +
      '</button>' +
      '<button class="chapter-btn' + (chapter === 'ch6' ? ' is-active' : '') + '" data-learn-ch="ch6" role="tab" aria-selected="' + (chapter === 'ch6') + '">' +
      '<span class="chapter-tag ch6">Ch. 6</span><span class="chapter-name">2<sup>e</sup> degré</span>' +
      '</button>' +
      '</div>' +
      '<div class="sidebar-header"><h2 class="sidebar-title">Leçons guidées</h2><span class="sidebar-progress">' + list.length + ' fiches</span></div>' +
      '<ul class="topic-list" role="list">' + sidebarItems + '</ul>' +
      '</aside>' +
      '<article class="lesson-card">' +
      '<div class="course-card-header">' +
      '<div>' +
      '<div class="stage-badges">' +
      '<span class="badge ' + (chapter === 'ch5' ? 'badge-ch5' : 'badge-ch6') + '">' + (chapter === 'ch5' ? 'Chapitre 5 · 1er degré' : 'Chapitre 6 · 2e degré') + '</span>' +
      '<span class="badge">Sections ' + current.tag + '</span>' +
      '</div>' +
      '<h2 class="lesson-title">' + current.title + '</h2>' +
      '<p class="section-desc">' + current.summary + '</p>' +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-sm" id="btn-lesson-practice">S’entraîner sur ce sujet →</button>' +
      '</div>' +
      '<section class="lesson-block">' +
      '<h3>1. Comprendre la notion</h3>' +
      current.conceptHtml +
      '</section>' +
      '<section class="lesson-block method-block">' +
      '<h3>2. Méthode étape par étape</h3>' +
      methodHtml +
      '</section>' +
      '<section class="lesson-block example-block">' +
      '<h3>3. ' + current.exampleTitle + '</h3>' +
      '<div class="example-split">' +
      '<div>' + exampleHtml + '</div>' +
      '<div class="lesson-graph-host"></div>' +
      '</div>' +
      '</section>' +
      '<section class="trap-box">' +
      '<h3>Pièges fréquents à éviter</h3>' +
      trapsHtml +
      '</section>' +
      '</article>' +
      '</div>';

    if (current.graph) {
      global.GraphCanvas.createGraph(container.querySelector('.lesson-graph-host'), Object.assign({ width: 460, height: 340 }, current.graph));
    }

    container.querySelectorAll('[data-learn-ch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextCh = btn.getAttribute('data-learn-ch');
        callbacks.onSelect(nextCh, LESSONS[nextCh][0].id);
      });
    });

    container.querySelectorAll('[data-lesson-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        callbacks.onSelect(chapter, btn.getAttribute('data-lesson-id'));
      });
    });

    container.querySelector('#btn-lesson-practice').addEventListener('click', function () {
      callbacks.onPractice(chapter, current.practiceCode);
    });
  }

  global.LearnView = {
    lessons: LESSONS,
    render: renderLearnView,
    getLessonByObjective: getLessonByObjective
  };
})(window);
