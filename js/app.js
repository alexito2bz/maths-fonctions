/* ==========================================================================
   Contrôleur principal — Atelier Fonctions (Ch. 5 & 6)
   ========================================================================== */

(function (global) {
  'use strict';

  var STORAGE_KEY = 'atelier_fonctions_progress_v1';
  var M = global.MathUtils;

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {
      // Ignorer erreurs de stockage privé
    }
    return {
      streak: 0,
      totalCorrect: 0,
      totalAttempts: 0,
      topics: {},
      courseDone: {}
    };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.progress));
    } catch (_) {
      // Ignorer
    }
  }

  var appState = {
    view: 'practice',
    chapter: 'ch5',
    topicCode: '5.1',
    difficulty: 'standard',
    currentExercise: null,
    courseFilter: 'all',
    courseId: global.CourseExercises.list[0].id,
    courseSubPartIdx: 0,
    courseVariant: null,
    learnChapter: 'ch5',
    learnLessonId: 'ch5-bases',
    labMode: 'linear',
    exam: null,
    progress: loadProgress()
  };

  /* ------------------------------------------------------------------------
     Composant réutilisable de rendu et correction d'un exercice
     ------------------------------------------------------------------------ */

  function renderExerciseCard(container, ex, options) {
    options = options || {};
    var onResult = options.onResult || function () {};
    var onNext = options.onNext || null;
    var nextLabel = options.nextLabel || 'Exercice suivant';
    var hideHint = Boolean(options.hideHint);

    container.innerHTML = '';

    // En-tête de l'énoncé
    var promptDiv = document.createElement('div');
    promptDiv.className = 'exercise-prompt';
    promptDiv.innerHTML = ex.promptHtml;
    container.appendChild(promptDiv);

    // Graphique principal (si présent)
    var graphInstance = null;
    var graphStatusEl = null;

    if (ex.graph) {
      var graphBox = document.createElement('div');
      graphBox.className = 'graph-box';

      if (ex.graph.interactive) {
        var toolbar = document.createElement('div');
        toolbar.className = 'graph-toolbar';
        graphStatusEl = document.createElement('span');
        graphStatusEl.textContent =
          ex.inputType === 'graph-parabola'
            ? 'Étape 1/2 : clique sur le sommet S de la parabole.'
            : 'Points placés : 0 / 2';
        var clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'btn btn-secondary btn-sm';
        clearBtn.textContent = 'Effacer mes points';
        clearBtn.addEventListener('click', function () {
          if (graphInstance) graphInstance.clearUserPoints();
        });
        toolbar.appendChild(graphStatusEl);
        toolbar.appendChild(clearBtn);
        graphBox.appendChild(toolbar);
      }

      var host = document.createElement('div');
      graphBox.appendChild(host);
      container.appendChild(graphBox);

      var graphCfg = Object.assign({}, ex.graph);
      if (graphCfg.interactive) {
        graphCfg.interactive = Object.assign({}, graphCfg.interactive, {
          onChange: function (pts) {
            if (!graphStatusEl) return;
            if (ex.inputType === 'graph-parabola') {
              if (pts.length === 0) graphStatusEl.textContent = 'Étape 1/2 : clique sur le sommet S de la parabole.';
              else if (pts.length === 1) graphStatusEl.textContent = 'Sommet S(' + M.formatNumberFR(pts[0].x) + ' ; ' + M.formatNumberFR(pts[0].y) + ') placé. Étape 2/2 : clique sur un autre point A.';
              else graphStatusEl.textContent = 'Parabole tracée avec S(' + M.formatNumberFR(pts[0].x) + ' ; ' + M.formatNumberFR(pts[0].y) + ') et A(' + M.formatNumberFR(pts[1].x) + ' ; ' + M.formatNumberFR(pts[1].y) + ').';
            } else {
              if (pts.length === 0) graphStatusEl.textContent = 'Points placés : 0 / 2';
              else if (pts.length === 1) graphStatusEl.textContent = 'Point P1(' + M.formatNumberFR(pts[0].x) + ' ; ' + M.formatNumberFR(pts[0].y) + ') placé. Clique sur un 2e point.';
              else graphStatusEl.textContent = 'Droite tracée entre P1(' + M.formatNumberFR(pts[0].x) + ' ; ' + M.formatNumberFR(pts[0].y) + ') et P2(' + M.formatNumberFR(pts[1].x) + ' ; ' + M.formatNumberFR(pts[1].y) + ').';
            }
          }
        });
      }

      graphInstance = global.GraphCanvas.createGraph(host, graphCfg);
    }

    // Zone de saisie
    var answerSection = document.createElement('form');
    answerSection.className = 'answer-section';
    answerSection.noValidate = true;

    var lastFocusedInput = null;
    var selectedChoiceId = null;
    var fieldInputs = {};
    var choiceButtons = {};

    if (ex.inputType === 'fields' && ex.fields) {
      if (ex.keypad) {
        var keypad = document.createElement('div');
        keypad.className = 'math-keypad';
        keypad.innerHTML = '<span class="math-keypad-label">Raccourcis :</span>';
        ['x', '²', '/', '-', ';', '(', ')'].forEach(function (sym) {
          var kb = document.createElement('button');
          kb.type = 'button';
          kb.className = 'key-btn';
          kb.textContent = sym;
          kb.setAttribute('aria-label', 'Insérer ' + sym);
          kb.addEventListener('click', function () {
            var target = lastFocusedInput || fieldInputs[ex.fields[0].id];
            if (!target || target.disabled) return;
            var start = target.selectionStart || target.value.length;
            var end = target.selectionEnd || target.value.length;
            target.value = target.value.slice(0, start) + sym + target.value.slice(end);
            target.focus();
            target.setSelectionRange(start + sym.length, start + sym.length);
          });
          keypad.appendChild(kb);
        });
        answerSection.appendChild(keypad);
      }

      var grid = document.createElement('div');
      grid.className = 'input-grid';

      ex.fields.forEach(function (f, idx) {
        var group = document.createElement('div');
        group.className = 'field-group';
        var inputId = 'field-' + (ex.id || 'ex') + '-' + f.id + '-' + idx;

        var lbl = document.createElement('label');
        lbl.className = 'field-label';
        lbl.setAttribute('for', inputId);
        lbl.innerHTML = f.label;
        group.appendChild(lbl);

        var inp = document.createElement('input');
        inp.type = 'text';
        inp.id = inputId;
        inp.className = 'text-input';
        inp.placeholder = f.placeholder || '';
        inp.autocomplete = 'off';
        inp.spellcheck = false;
        inp.addEventListener('focus', function () {
          lastFocusedInput = inp;
        });
        fieldInputs[f.id] = inp;
        group.appendChild(inp);

        if (f.hint) {
          var hintEl = document.createElement('span');
          hintEl.className = 'field-hint';
          hintEl.textContent = f.hint;
          group.appendChild(hintEl);
        }

        grid.appendChild(group);
      });

      answerSection.appendChild(grid);
    } else if (ex.inputType === 'choices' && ex.choices) {
      var cGrid = document.createElement('div');
      cGrid.className = 'choice-grid';
      cGrid.setAttribute('role', 'radiogroup');
      cGrid.setAttribute('aria-label', 'Choix de réponse');

      ex.choices.forEach(function (ch) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', 'false');
        btn.innerHTML = ch.labelHtml;
        btn.addEventListener('click', function () {
          if (submitted) return;
          selectedChoiceId = ch.id;
          Object.keys(choiceButtons).forEach(function (k) {
            var active = k === ch.id;
            choiceButtons[k].classList.toggle('is-selected', active);
            choiceButtons[k].setAttribute('aria-checked', active ? 'true' : 'false');
          });
        });
        choiceButtons[ch.id] = btn;
        cGrid.appendChild(btn);
      });

      answerSection.appendChild(cGrid);
    }

    // Conteneurs pour indice, explications pas à pas et feedback
    var hintSlot = document.createElement('div');
    var explainSlot = document.createElement('div');
    var feedbackSlot = document.createElement('div');
    var postGraphSlot = document.createElement('div');

    // Barre d'actions
    var actionsRow = document.createElement('div');
    actionsRow.className = 'actions-row';

    var leftActions = document.createElement('div');
    leftActions.className = 'actions-left';

    var submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.textContent = 'Vérifier ma réponse';
    leftActions.appendChild(submitBtn);

    if (!hideHint && ex.hintHtml) {
      var hintBtn = document.createElement('button');
      hintBtn.type = 'button';
      hintBtn.className = 'btn btn-secondary';
      hintBtn.textContent = 'Indice';
      hintBtn.addEventListener('click', function () {
        hintSlot.innerHTML = '<div class="hint-box"><strong>Indice :</strong> ' + ex.hintHtml + '</div>';
      });
      leftActions.appendChild(hintBtn);
    }

    if (!hideHint && global.LearnView) {
      var explainBtn = document.createElement('button');
      explainBtn.type = 'button';
      explainBtn.className = 'btn btn-secondary';
      explainBtn.textContent = 'Explications étape par étape';
      var revealedStepCount = 0;

      explainBtn.addEventListener('click', function () {
        var guide = global.LearnView.getLessonByObjective(ex.objectiveCode);
        var lesson = guide.lesson;
        var totalExSteps = (ex.solutionStepsHtml && ex.solutionStepsHtml.length) || 0;

        function renderExplainBox() {
          var unlockedList =
            revealedStepCount > 0
              ? '<ol class="progressive-steps">' +
                ex.solutionStepsHtml
                  .slice(0, revealedStepCount)
                  .map(function (st) { return '<li>' + st + '</li>'; })
                  .join('') +
                '</ol>'
              : '';

          var stepBtnHtml =
            totalExSteps > 0 && revealedStepCount < totalExSteps
              ? '<button type="button" class="btn btn-secondary btn-sm" data-unlock-step="1">Débloquer l’étape ' +
                (revealedStepCount + 1) +
                ' / ' +
                totalExSteps +
                ' de cet exercice</button>'
              : totalExSteps > 0
              ? '<span class="field-hint">Toutes les étapes de cet exercice sont affichées.</span>'
              : '';

          explainSlot.innerHTML =
            '<div class="explain-box" role="region" aria-label="Explications étape par étape">' +
            '<div class="explain-box-head">' +
            '<span class="explain-box-title">Méthode étape par étape — ' + lesson.title + '</span>' +
            '<button type="button" class="btn btn-ghost btn-sm" data-open-lesson="1">Ouvrir la leçon complète →</button>' +
            '</div>' +
            '<ol class="method-steps">' +
            lesson.methodSteps.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
            '</ol>' +
            '<hr class="explain-divider" />' +
            '<div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">' +
            '<strong>Aide pas à pas pour cet exercice :</strong>' +
            stepBtnHtml +
            '</div>' +
            unlockedList +
            '</div>' +
            '</div>';

          var openBtn = explainSlot.querySelector('[data-open-lesson]');
          if (openBtn) {
            openBtn.addEventListener('click', function () {
              openLesson(guide.chapter, lesson.id);
            });
          }
          var unlockBtn = explainSlot.querySelector('[data-unlock-step]');
          if (unlockBtn) {
            unlockBtn.addEventListener('click', function () {
              revealedStepCount++;
              renderExplainBox();
            });
          }
        }

        if (explainSlot.innerHTML && revealedStepCount === 0) {
          explainSlot.innerHTML = '';
        } else {
          renderExplainBox();
        }
      });
      leftActions.appendChild(explainBtn);
    }

    var rightActions = document.createElement('div');
    rightActions.className = 'actions-right';

    if (!options.isExam) {
      var revealBtn = document.createElement('button');
      revealBtn.type = 'button';
      revealBtn.className = 'btn btn-ghost';
      revealBtn.textContent = 'Voir la correction';
      revealBtn.addEventListener('click', function () {
        if (!submitted) evaluate(true);
      });
      rightActions.appendChild(revealBtn);
    }

    actionsRow.appendChild(leftActions);
    actionsRow.appendChild(rightActions);

    answerSection.appendChild(actionsRow);
    answerSection.appendChild(hintSlot);
    answerSection.appendChild(explainSlot);
    answerSection.appendChild(feedbackSlot);
    answerSection.appendChild(postGraphSlot);
    container.appendChild(answerSection);

    var submitted = false;

    function evaluate(revealed) {
      var allCorrect = false;
      var detailsHtml = '';

      if (ex.inputType === 'fields') {
        var missing = !revealed && ex.fields.some(function (f) { return !fieldInputs[f.id].value.trim(); });
        if (missing) {
          feedbackSlot.innerHTML =
            '<div class="hint-box" role="alert">Complète tous les champs avant de vérifier (ou clique sur « Voir la correction »).</div>';
          return;
        }
        var okCount = 0;
        var expectedList = [];
        ex.fields.forEach(function (f) {
          var inp = fieldInputs[f.id];
          var isOk = !revealed && f.check(inp.value);
          if (isOk) okCount++;
          inp.classList.add(isOk ? 'is-correct' : 'is-wrong');
          inp.disabled = true;
          expectedList.push('<li><strong>' + f.label + '</strong> : ' + f.expectedText + '</li>');
        });
        allCorrect = !revealed && okCount === ex.fields.length;
        if (!allCorrect) {
          detailsHtml = '<p style="margin:0.5rem 0 0.25rem;"><strong>Réponses attendues :</strong></p><ul style="margin:0;padding-left:1.25rem;">' + expectedList.join('') + '</ul>';
        }
      } else if (ex.inputType === 'choices') {
        if (!revealed && !selectedChoiceId) {
          feedbackSlot.innerHTML = '<div class="hint-box" role="alert">Sélectionne une réponse avant de valider.</div>';
          return;
        }
        var chosen = ex.choices.find(function (c) { return c.id === selectedChoiceId; });
        allCorrect = !revealed && Boolean(chosen && chosen.isCorrect);
        ex.choices.forEach(function (c) {
          var b = choiceButtons[c.id];
          b.disabled = true;
          if (c.isCorrect) b.classList.add('is-correct');
          else if (c.id === selectedChoiceId) b.classList.add('is-wrong');
        });
      } else if (ex.inputType === 'graph-line' || ex.inputType === 'graph-parabola') {
        var pts = graphInstance ? graphInstance.getUserPoints() : [];
        if (!revealed && pts.length < 2) {
          feedbackSlot.innerHTML =
            '<div class="hint-box" role="alert">Place <strong>deux points</strong> sur le graphique avant de vérifier.</div>';
          return;
        }
        allCorrect = !revealed && ex.graphCheck(pts);
      }

      submitted = true;
      submitBtn.disabled = true;

      if (graphInstance && ex.solutionOverlay) {
        graphInstance.setOverlay(ex.solutionOverlay);
      }

      var headerText = allCorrect
        ? '✓ Bravo, réponse exacte !'
        : revealed
        ? 'Correction affichée'
        : '✕ Pas tout à fait — regarde la correction ci-dessous';

      var stepsHtml =
        '<div class="solution-steps"><strong>Correction détaillée :</strong><ol>' +
        ex.solutionStepsHtml.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
        '</ol></div>';

      feedbackSlot.innerHTML =
        '<div class="feedback-box ' +
        (allCorrect ? 'is-correct' : 'is-wrong') +
        '" role="status">' +
        '<div class="feedback-header">' +
        headerText +
        '</div>' +
        detailsHtml +
        stepsHtml +
        '</div>';

      if (ex.postGraph) {
        postGraphSlot.innerHTML = '<div class="graph-box"><div class="field-hint">Illustration graphique de la solution :</div><div class="post-graph-host"></div></div>';
        global.GraphCanvas.createGraph(postGraphSlot.querySelector('.post-graph-host'), ex.postGraph);
      }

      if (onNext) {
        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn btn-primary';
        nextBtn.textContent = nextLabel;
        nextBtn.addEventListener('click', onNext);
        rightActions.innerHTML = '';
        rightActions.appendChild(nextBtn);
        nextBtn.focus();
      }

      onResult(allCorrect, revealed);
    }

    answerSection.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!submitted) evaluate(false);
    });
  }

  /* ------------------------------------------------------------------------
     Mise à jour des statistiques globales
     ------------------------------------------------------------------------ */

  function updateGlobalStatsUI() {
    var p = appState.progress;
    document.getElementById('global-streak').textContent = String(p.streak);
    document.getElementById('global-accuracy').textContent =
      p.totalAttempts > 0 ? Math.round((p.totalCorrect / p.totalAttempts) * 100) + ' %' : '—';
  }

  function recordTopicResult(code, isCorrect) {
    var p = appState.progress;
    p.totalAttempts++;
    if (isCorrect) {
      p.totalCorrect++;
      p.streak++;
    } else {
      p.streak = 0;
    }
    if (!p.topics[code]) p.topics[code] = { correct: 0, attempts: 0 };
    p.topics[code].attempts++;
    if (isCorrect) p.topics[code].correct++;
    saveProgress();
    updateGlobalStatsUI();
    renderTopicList();
  }

  /* ------------------------------------------------------------------------
     VUE 1 : Entraînement par objectif
     ------------------------------------------------------------------------ */

  function getChapterTopics(ch) {
    return ch === 'ch5' ? global.GeneratorsCh5.topics : global.GeneratorsCh6.topics;
  }

  function renderTopicList() {
    var topics = getChapterTopics(appState.chapter);
    var listEl = document.getElementById('topic-list');
    var masteredCount = 0;

    listEl.innerHTML = topics
      .map(function (t) {
        var stat = appState.progress.topics[t.code] || { correct: 0, attempts: 0 };
        var mastered = stat.correct >= 3;
        if (mastered) masteredCount++;
        var active = t.code === appState.topicCode;
        return (
          '<li>' +
          '<button type="button" class="topic-btn ' +
          appState.chapter +
          (active ? ' is-active' : '') +
          '" data-topic="' +
          t.code +
          '">' +
          '<span class="topic-code">' +
          t.code +
          '</span>' +
          '<span>' +
          t.short +
          '</span>' +
          '<span class="topic-score' +
          (mastered ? ' is-mastered' : '') +
          '">' +
          (mastered ? '✓ ' : '') +
          stat.correct +
          '/3</span>' +
          '</button>' +
          '</li>'
        );
      })
      .join('');

    document.getElementById('chapter-mastery-label').textContent =
      masteredCount + ' / ' + topics.length + ' maîtrisés';

    listEl.querySelectorAll('[data-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        appState.topicCode = btn.getAttribute('data-topic');
        renderTopicList();
        loadPracticeExercise();
      });
    });
  }

  function loadPracticeExercise() {
    var topics = getChapterTopics(appState.chapter);
    var topic = topics.find(function (t) { return t.code === appState.topicCode; }) || topics[0];
    appState.topicCode = topic.code;

    var ex = topic.generate(appState.difficulty);
    appState.currentExercise = ex;

    var badgesEl = document.getElementById('exercise-badges');
    badgesEl.innerHTML =
      '<span class="badge ' +
      (ex.chapter === 'ch5' ? 'badge-ch5' : 'badge-ch6') +
      '">' +
      (ex.chapter === 'ch5' ? 'Chapitre 5 · 1er degré' : 'Chapitre 6 · 2e degré') +
      '</span>' +
      '<span class="badge">Objectif ' +
      ex.objectiveCode +
      '</span>';

    document.getElementById('practice-heading').textContent = ex.title;

    renderExerciseCard(document.getElementById('practice-card'), ex, {
      onResult: function (isCorrect) {
        recordTopicResult(ex.objectiveCode, isCorrect);
      },
      onNext: function () {
        loadPracticeExercise();
      },
      nextLabel: 'Nouvel exercice similaire'
    });
  }

  /* ------------------------------------------------------------------------
     VUE 2 : Exercices authentiques du cours (PDF)
     ------------------------------------------------------------------------ */

  function renderCourseView() {
    var all = global.CourseExercises.list;
    var filtered =
      appState.courseFilter === 'all'
        ? all
        : all.filter(function (ex) { return ex.chapter === appState.courseFilter; });

    if (!filtered.some(function (ex) { return ex.id === appState.courseId; })) {
      appState.courseId = filtered[0].id;
      appState.courseSubPartIdx = 0;
      appState.courseVariant = null;
    }

    var listEl = document.getElementById('course-exercise-list');
    listEl.innerHTML = filtered
      .map(function (ex) {
        var done = Boolean(appState.progress.courseDone[ex.id]);
        var active = ex.id === appState.courseId;
        return (
          '<li>' +
          '<button type="button" class="course-item-btn' +
          (active ? ' is-active' : '') +
          '" data-course-id="' +
          ex.id +
          '">' +
          '<div class="course-item-top">' +
          '<span class="course-item-num">' +
          ex.num +
          '</span>' +
          (done
            ? '<span class="done-dot">✓ Réussi</span>'
            : '<span class="badge ' + (ex.chapter === 'ch5' ? 'badge-ch5' : 'badge-ch6') + '">Obj. ' + ex.objectiveCode + '</span>') +
          '</div>' +
          '<span class="course-item-title">' +
          ex.title +
          '</span>' +
          '</button>' +
          '</li>'
        );
      })
      .join('');

    listEl.querySelectorAll('[data-course-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        appState.courseId = btn.getAttribute('data-course-id');
        appState.courseSubPartIdx = 0;
        appState.courseVariant = null;
        renderCourseView();
      });
    });

    var current = filtered.find(function (ex) { return ex.id === appState.courseId; }) || filtered[0];
    var isVariant = Boolean(appState.courseVariant);
    var activeItem = isVariant ? appState.courseVariant : current;

    // Gérer les exercices à sous-questions (subParts : a, b, c, d...)
    var hasSubParts = !isVariant && Array.isArray(current.subParts) && current.subParts.length > 0;
    if (hasSubParts && appState.courseSubPartIdx >= current.subParts.length) {
      appState.courseSubPartIdx = 0;
    }
    var exerciseToRender = hasSubParts
      ? Object.assign(
          {
            id: current.id + '-part-' + appState.courseSubPartIdx,
            chapter: current.chapter,
            objectiveCode: current.objectiveCode
          },
          current.subParts[appState.courseSubPartIdx]
        )
      : activeItem;

    var cardEl = document.getElementById('course-exercise-card');

    renderExerciseCard(cardEl, exerciseToRender, {
      onResult: function (isCorrect) {
        if (isCorrect) {
          if (hasSubParts) {
            appState.progress.courseDone[current.id + '-p' + appState.courseSubPartIdx] = true;
            var allPartsDone = current.subParts.every(function (_, i) {
              return Boolean(appState.progress.courseDone[current.id + '-p' + i]);
            });
            if (allPartsDone) appState.progress.courseDone[current.id] = true;
          } else if (!isVariant) {
            appState.progress.courseDone[current.id] = true;
          }
          saveProgress();
        }
        recordTopicResult(current.objectiveCode, isCorrect);
        var itemBtn = listEl.querySelector('[data-course-id="' + current.id + '"] .course-item-top');
        if (appState.progress.courseDone[current.id] && itemBtn && !itemBtn.querySelector('.done-dot')) {
          var badge = itemBtn.querySelector('.badge');
          if (badge) badge.outerHTML = '<span class="done-dot">✓ Réussi</span>';
        }
      },
      onNext: function () {
        if (isVariant && typeof current.makeVariant === 'function') {
          appState.courseVariant = current.makeVariant();
          renderCourseView();
          return;
        }
        if (hasSubParts && appState.courseSubPartIdx + 1 < current.subParts.length) {
          appState.courseSubPartIdx++;
          renderCourseView();
          return;
        }
        var idx = filtered.findIndex(function (e) { return e.id === current.id; });
        var next = filtered[(idx + 1) % filtered.length];
        appState.courseId = next.id;
        appState.courseSubPartIdx = 0;
        appState.courseVariant = null;
        renderCourseView();
      },
      nextLabel: isVariant
        ? 'Autre variante'
        : hasSubParts && appState.courseSubPartIdx + 1 < current.subParts.length
        ? 'Sous-question suivante'
        : 'Exercice du cours suivant'
    });

    // Barre de sous-questions si applicable
    if (hasSubParts) {
      var subBar = document.createElement('div');
      subBar.className = 'subpart-bar';
      subBar.setAttribute('role', 'tablist');
      subBar.setAttribute('aria-label', 'Sous-questions de l’exercice');
      current.subParts.forEach(function (sp, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        var donePart = Boolean(appState.progress.courseDone[current.id + '-p' + idx]);
        b.className = 'subpart-tab' + (idx === appState.courseSubPartIdx ? ' is-active' : '') + (donePart ? ' is-done' : '');
        b.textContent = (donePart ? '✓ ' : '') + sp.label;
        b.addEventListener('click', function () {
          appState.courseSubPartIdx = idx;
          renderCourseView();
        });
        subBar.appendChild(b);
      });
      cardEl.insertBefore(subBar, cardEl.firstChild);
    }

    // En-tête avec badges + bouton Variante (nouveaux nombres)
    var header = document.createElement('div');
    header.className = 'course-card-header';

    var leftHead = document.createElement('div');
    leftHead.innerHTML =
      '<div class="stage-badges">' +
      '<span class="badge ' + (current.chapter === 'ch5' ? 'badge-ch5' : 'badge-ch6') + '">' + (isVariant ? activeItem.num : current.num) + '</span>' +
      '<span class="badge">Objectif ' + current.objectiveCode + '</span>' +
      (isVariant ? '<span class="badge badge-variant">Variante aléatoire</span>' : '') +
      '</div>' +
      '<h2 style="margin:0;">' + (isVariant ? activeItem.title : current.title) + '</h2>';
    header.appendChild(leftHead);

    if (typeof current.makeVariant === 'function') {
      var actWrap = document.createElement('div');
      actWrap.className = 'course-card-actions';

      var varBtn = document.createElement('button');
      varBtn.type = 'button';
      varBtn.className = 'btn btn-secondary btn-sm';
      varBtn.textContent = isVariant ? '↻ Nouvelle variante' : '↻ Variante (nouveaux nombres)';
      varBtn.addEventListener('click', function () {
        appState.courseVariant = current.makeVariant();
        renderCourseView();
      });
      actWrap.appendChild(varBtn);

      if (isVariant) {
        var origBtn = document.createElement('button');
        origBtn.type = 'button';
        origBtn.className = 'btn btn-ghost btn-sm';
        origBtn.textContent = 'Énoncé du cours';
        origBtn.addEventListener('click', function () {
          appState.courseVariant = null;
          renderCourseView();
        });
        actWrap.appendChild(origBtn);
      }

      header.appendChild(actWrap);
    }

    cardEl.insertBefore(header, cardEl.firstChild);
  }

  /* ------------------------------------------------------------------------
     VUE 3 : Test d'examen (noté sur 6 selon le barème suisse de l'Ex. 5.24)
     ------------------------------------------------------------------------ */

  function renderExamView() {
    var host = document.getElementById('exam-container');

    if (!appState.exam) {
      host.innerHTML =
        '<div class="exam-setup-card">' +
        '<h1 id="exam-heading">Simulation de test d’examen</h1>' +
        '<p class="section-desc">Enchaîne une série de questions sans indices pour tester ta préparation réelle. À la fin, tu obtiens ta <strong>note suisse sur 6</strong> (barème linéaire de l’exercice 5.24 : <span class="math">y = 1 + 5 · score/total</span>) et les objectifs à retravailler.</p>' +
        '<div class="exam-options-grid">' +
        '<button type="button" class="choice-btn" data-start-exam="ch5"><strong>Chapitre 5 uniquement</strong><br/><span class="field-hint">6 questions · Fonctions du 1er degré</span></button>' +
        '<button type="button" class="choice-btn" data-start-exam="ch6"><strong>Chapitre 6 uniquement</strong><br/><span class="field-hint">6 questions · Fonctions du 2e degré</span></button>' +
        '<button type="button" class="choice-btn is-selected" data-start-exam="both"><strong>Examen complet (Ch. 5 + 6)</strong><br/><span class="field-hint">8 questions variées · Niveau examen</span></button>' +
        '</div>' +
        '</div>';

      host.querySelectorAll('[data-start-exam]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          startExam(btn.getAttribute('data-start-exam'));
        });
      });
      return;
    }

    var exState = appState.exam;
    if (exState.index >= exState.questions.length) {
      var score = exState.results.filter(function (r) { return r.correct; }).length;
      var total = exState.questions.length;
      var grade = M.swissGrade(score, total);
      var gradeColor = grade >= 4 ? 'var(--success)' : 'var(--error)';

      var reviewRows = exState.results
        .map(function (r, idx) {
          return (
            '<li class="objective-row' +
            (r.correct ? ' is-mastered' : '') +
            '">' +
            '<span class="topic-code">Q' +
            (idx + 1) +
            ' · ' +
            r.code +
            '</span>' +
            '<div><strong>' +
            r.title +
            '</strong><div class="field-hint">' +
            (r.correct ? 'Réussi ✓' : 'À retravailler ✕') +
            '</div></div>' +
            (!r.correct
              ? '<button type="button" class="btn btn-secondary btn-sm" data-exam-practice-ch="' +
                r.chapter +
                '" data-exam-practice-code="' +
                r.code +
                '">Réviser</button>'
              : '<span class="done-dot">OK</span>') +
            '</li>'
          );
        })
        .join('');

      host.innerHTML =
        '<div class="exam-summary-card">' +
        '<h1 id="exam-heading">Bilan de l’examen</h1>' +
        '<p class="section-desc">Score obtenu : <strong>' + score + ' / ' + total + '</strong> bonnes réponses.</p>' +
        '<div class="swiss-grade-box">' +
        '<span class="swiss-grade-value" style="color:' + gradeColor + ';">' + M.formatNumberFR(grade, 1) + '</span>' +
        '<span class="swiss-grade-scale">/ 6,0 (note suisse)</span>' +
        '</div>' +
        '<h3>Détail par question</h3>' +
        '<ul class="objective-checklist" style="margin-bottom:1.5rem;">' + reviewRows + '</ul>' +
        '<button type="button" class="btn btn-primary" id="btn-restart-exam">Lancer un nouvel examen</button>' +
        '</div>';

      host.querySelector('#btn-restart-exam').addEventListener('click', function () {
        appState.exam = null;
        renderExamView();
      });

      host.querySelectorAll('[data-exam-practice-code]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          appState.exam = null;
          jumpToObjective(btn.getAttribute('data-exam-practice-ch'), btn.getAttribute('data-exam-practice-code'));
        });
      });
      return;
    }

    var currentQ = exState.questions[exState.index];
    var pct = Math.round((exState.index / exState.questions.length) * 100);

    host.innerHTML =
      '<div class="stage-header">' +
      '<div>' +
      '<div class="stage-badges"><span class="badge">Question ' + (exState.index + 1) + ' / ' + exState.questions.length + '</span><span class="badge">Objectif ' + currentQ.objectiveCode + '</span></div>' +
      '<h1 id="exam-heading" class="stage-title">' + currentQ.title + '</h1>' +
      '</div>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="btn-quit-exam">Quitter le test</button>' +
      '</div>' +
      '<div class="exam-progress-bar" aria-hidden="true"><div class="exam-progress-fill" style="width:' + pct + '%;"></div></div>' +
      '<article class="exercise-card" id="exam-card"></article>';

    host.querySelector('#btn-quit-exam').addEventListener('click', function () {
      appState.exam = null;
      renderExamView();
    });

    renderExerciseCard(host.querySelector('#exam-card'), currentQ, {
      hideHint: true,
      isExam: true,
      nextLabel: exState.index + 1 === exState.questions.length ? 'Voir ma note finale' : 'Question suivante',
      onResult: function (isCorrect) {
        exState.results.push({
          code: currentQ.objectiveCode,
          chapter: currentQ.chapter,
          title: currentQ.title,
          correct: isCorrect
        });
        recordTopicResult(currentQ.objectiveCode, isCorrect);
      },
      onNext: function () {
        exState.index++;
        renderExamView();
      }
    });
  }

  function startExam(scope) {
    var pool = [];
    if (scope === 'ch5') {
      pool = shuffle(global.GeneratorsCh5.topics.slice()).slice(0, 6);
    } else if (scope === 'ch6') {
      pool = shuffle(global.GeneratorsCh6.topics.slice()).slice(0, 6);
    } else {
      var p5 = shuffle(global.GeneratorsCh5.topics.slice()).slice(0, 4);
      var p6 = shuffle(global.GeneratorsCh6.topics.slice()).slice(0, 4);
      pool = shuffle(p5.concat(p6));
    }

    appState.exam = {
      scope: scope,
      index: 0,
      questions: pool.map(function (t) { return t.generate('approfondi'); }),
      results: []
    };
    renderExamView();
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /* ------------------------------------------------------------------------
     Navigation entre vues & événements globaux
     ------------------------------------------------------------------------ */

  function switchView(viewName) {
    appState.view = viewName;
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      var active = tab.getAttribute('data-view') === viewName;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });

    document.querySelectorAll('.view-section').forEach(function (sec) {
      var show = sec.id === 'view-' + viewName;
      sec.hidden = !show;
      sec.classList.toggle('is-active', show);
    });

    if (viewName === 'learn') renderLearnSection();
    else if (viewName === 'course') renderCourseView();
    else if (viewName === 'exam') renderExamView();
    else if (viewName === 'lab') global.LabView.render(document.getElementById('lab-workspace'), appState.labMode);
    else if (viewName === 'memo') global.MemoView.render(document.getElementById('memo-content'), appState.progress, jumpToObjective);
  }

  function renderLearnSection() {
    global.LearnView.render(
      document.getElementById('learn-workspace'),
      appState.learnChapter,
      appState.learnLessonId,
      {
        onSelect: function (ch, id) {
          appState.learnChapter = ch;
          appState.learnLessonId = id;
          renderLearnSection();
        },
        onPractice: function (ch, code) {
          jumpToObjective(ch, code);
        }
      }
    );
  }

  function openLesson(ch, lessonId) {
    appState.learnChapter = ch;
    appState.learnLessonId = lessonId;
    switchView('learn');
  }

  function jumpToObjective(chapter, code) {
    appState.chapter = chapter;
    appState.topicCode = code;
    document.querySelectorAll('.chapter-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-chapter') === chapter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    switchView('practice');
    renderTopicList();
    loadPracticeExercise();
  }

  function init() {
    // Onglets de navigation
    document.querySelectorAll('.nav-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchView(tab.getAttribute('data-view'));
      });
    });

    // Sélecteur de chapitre dans l'entraînement
    document.querySelectorAll('.chapter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ch = btn.getAttribute('data-chapter');
        if (ch === appState.chapter) return;
        appState.chapter = ch;
        appState.topicCode = getChapterTopics(ch)[0].code;
        document.querySelectorAll('.chapter-btn').forEach(function (b) {
          var active = b.getAttribute('data-chapter') === ch;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderTopicList();
        loadPracticeExercise();
      });
    });

    // Niveau de difficulté & bouton Nouvel exercice
    document.getElementById('difficulty-select').addEventListener('change', function (e) {
      appState.difficulty = e.target.value;
      loadPracticeExercise();
    });
    document.getElementById('btn-new-exercise').addEventListener('click', loadPracticeExercise);

    // Filtres exercices du cours
    document.querySelectorAll('[data-course-filter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        appState.courseFilter = chip.getAttribute('data-course-filter');
        document.querySelectorAll('[data-course-filter]').forEach(function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        renderCourseView();
      });
    });

    // Onglets du labo graphique
    document.querySelectorAll('[data-lab-mode]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        appState.labMode = chip.getAttribute('data-lab-mode');
        document.querySelectorAll('[data-lab-mode]').forEach(function (c) {
          var active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        global.LabView.render(document.getElementById('lab-workspace'), appState.labMode);
      });
    });

    // Réinitialiser la progression
    document.getElementById('btn-reset-progress').addEventListener('click', function () {
      if (!window.confirm('Effacer toute ta progression enregistrée sur cet appareil ?')) return;
      appState.progress = { streak: 0, totalCorrect: 0, totalAttempts: 0, topics: {}, courseDone: {} };
      saveProgress();
      updateGlobalStatsUI();
      renderTopicList();
      global.MemoView.render(document.getElementById('memo-content'), appState.progress, jumpToObjective);
    });

    // Initialisation initiale
    updateGlobalStatsUI();
    renderTopicList();
    loadPracticeExercise();
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
