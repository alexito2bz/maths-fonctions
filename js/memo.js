/* ==========================================================================
   Synthèse du cours & Checklist des 18 objectifs (5.1–5.11 et 6.1–6.7)
   ========================================================================== */

(function (global) {
  'use strict';

  function renderMemo(container, progress, onJumpToObjective) {
    var ch5Topics = global.GeneratorsCh5.topics;
    var ch6Topics = global.GeneratorsCh6.topics;

    function buildObjectiveList(topics, chapterKey) {
      return topics
        .map(function (t) {
          var stat = (progress.topics && progress.topics[t.code]) || { correct: 0, attempts: 0 };
          var mastered = stat.correct >= 3;
          return (
            '<li class="objective-row' +
            (mastered ? ' is-mastered' : '') +
            '">' +
            '<span class="topic-code">' +
            t.code +
            '</span>' +
            '<div>' +
            '<strong>' +
            t.title +
            '</strong>' +
            '<div class="field-hint">' +
            (mastered ? 'Maîtrisé ✓ (' : 'Progression : ') +
            stat.correct +
            ' réussite(s) / ' +
            stat.attempts +
            ' essai(s)' +
            (mastered ? ')' : ' — 3 réussites pour maîtriser') +
            '</div>' +
            '</div>' +
            '<button class="btn btn-secondary btn-sm" data-jump-chapter="' +
            chapterKey +
            '" data-jump-code="' +
            t.code +
            '" type="button">S’exercer</button>' +
            '</li>'
          );
        })
        .join('');
    }

    container.innerHTML =
      '<article class="memo-card">' +
      '<div class="memo-card-header">' +
      '<h2>Chapitre 5 — Fonctions du premier degré</h2>' +
      '<span class="badge badge-ch5">11 objectifs</span>' +
      '</div>' +
      '<div class="formula-list">' +
      '<div class="formula-item"><div class="formula-title">Linéaire &amp; Affine</div><span class="math">f(x) = px</span> (passe par l’origine) &nbsp;·&nbsp; <span class="math">f(x) = px + h</span> (<span class="math">p</span> : pente, <span class="math">h</span> : ordonnée à l’origine).</div>' +
      '<div class="formula-item"><div class="formula-title">Pente entre deux points A(x₁ ; y₁) et B(x₂ ; y₂)</div><span class="math">p = Δy / Δx = (y<sub>2</sub> − y<sub>1</sub>) / (x<sub>2</sub> − x<sub>1</sub>)</span></div>' +
      '<div class="formula-item"><div class="formula-title">Droites particulières</div>Horizontale : <span class="math">y = h</span> (<span class="math">p = 0</span>) · Verticale : <span class="math">x = n</span> (pente infinie)<br/>Parallèles : <span class="math">p<sub>1</sub> = p<sub>2</sub></span> · Perpendiculaires : <span class="math">p<sub>1</sub> · p<sub>2</sub> = −1</span> (soit <span class="math">p<sub>2</sub> = −1/p<sub>1</sub></span>, « opposé de l’inverse »).</div>' +
      '<div class="formula-item"><div class="formula-title">Intersections &amp; Point mort</div>Axe <span class="math">O<sub>x</sub></span> : poser <span class="math">y = 0</span> · Axe <span class="math">O<sub>y</sub></span> : poser <span class="math">x = 0</span>.<br/>Point mort (seuil de rentabilité) : <span class="math">C(x) = R(x)</span> et bénéfice <span class="math">B(x) = R(x) − C(x)</span>.</div>' +
      '</div>' +
      '<h3>Objectifs 5.1 à 5.11</h3>' +
      '<ul class="objective-checklist">' +
      buildObjectiveList(ch5Topics, 'ch5') +
      '</ul>' +
      '</article>' +
      '<article class="memo-card">' +
      '<div class="memo-card-header ch6">' +
      '<h2>Chapitre 6 — Fonctions du deuxième degré</h2>' +
      '<span class="badge badge-ch6">7 objectifs</span>' +
      '</div>' +
      '<div class="formula-list">' +
      '<div class="formula-item"><div class="formula-title">Les trois formes de la parabole (a ≠ 0)</div>' +
      '<strong>Polynomiale</strong> : <span class="math">f(x) = ax<sup>2</sup> + bx + c</span> (donne <span class="math">O<sub>y</sub> : (0 ; c)</span>, sommet <span class="math">x<sub>S</sub> = −b/(2a)</span>)<br/>' +
      '<strong>Standard</strong> : <span class="math">f(x) = a(x − x<sub>S</sub>)<sup>2</sup> + y<sub>S</sub></span> (donne directement <span class="math">S(x<sub>S</sub> ; y<sub>S</sub>)</span>)<br/>' +
      '<strong>Factorisée</strong> : <span class="math">f(x) = a(x − x<sub>1</sub>)(x − x<sub>2</sub>)</span> (donne <span class="math">O<sub>x</sub></span> et <span class="math">x<sub>S</sub> = (x<sub>1</sub> + x<sub>2</sub>)/2</span>)</div>' +
      '<div class="formula-item"><div class="formula-title">Convexité &amp; Extremum</div><span class="math">a &gt; 0</span> : <strong>convexe</strong> (« elle sourit ») → sommet = <strong>minimum</strong>.<br/><span class="math">a &lt; 0</span> : <strong>concave</strong> (« pas contente ») → sommet = <strong>maximum</strong>. Plus <span class="math">|a|</span> est grand, plus la parabole est resserrée.</div>' +
      '<div class="formula-item"><div class="formula-title">Intersections &amp; Optimisation</div>Intersection parabole–droite ou parabole–parabole : résoudre <span class="math">f(x) = g(x)</span> (0, 1 ou 2 points).<br/>Optimisation : exprimer la contrainte, former la fonction quadratique et trouver le sommet.</div>' +
      '<div class="formula-item"><div class="formula-title">Économie (demande x = m − np)</div>Revenu : <span class="math">R(p) = p · x</span> · Coûts : <span class="math">C(p) = C<sub>f</sub> + c<sub>v</sub> · x</span> · Bénéfice : <span class="math">B(p) = R(p) − C(p)</span>.<br/>Seuils de rentabilité : <span class="math">B(p) = 0</span> (ou <span class="math">R(p) = C(p)</span>).</div>' +
      '</div>' +
      '<h3>Objectifs 6.1 à 6.7</h3>' +
      '<ul class="objective-checklist">' +
      buildObjectiveList(ch6Topics, 'ch6') +
      '</ul>' +
      '</article>';

    container.querySelectorAll('[data-jump-code]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        onJumpToObjective(btn.getAttribute('data-jump-chapter'), btn.getAttribute('data-jump-code'));
      });
    });
  }

  global.MemoView = {
    render: renderMemo
  };
})(window);
