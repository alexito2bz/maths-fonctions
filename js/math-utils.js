/* ==========================================================================
   Moteur mathématique : formatage suisse, fractions exactes, parseur sûr
   ========================================================================== */

(function (global) {
  'use strict';

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function simplifyFrac(num, den) {
    if (den === 0) return { n: num, d: 0 };
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return { n: 0, d: 1 };
    var g = gcd(num, den);
    return { n: num / g, d: den / g };
  }

  function floatToFrac(val, maxDen) {
    maxDen = maxDen || 24;
    if (!Number.isFinite(val)) return null;
    if (Math.abs(val - Math.round(val)) < 1e-9) {
      return { n: Math.round(val), d: 1 };
    }
    for (var d = 2; d <= maxDen; d++) {
      var n = Math.round(val * d);
      if (Math.abs(val - n / d) < 1e-7) {
        return simplifyFrac(n, d);
      }
    }
    return null;
  }

  function formatNumberFR(val, maxDecimals) {
    maxDecimals = maxDecimals === undefined ? 2 : maxDecimals;
    if (Math.abs(val) < 1e-9) val = 0;
    var rounded = Number(val.toFixed(maxDecimals));
    var sign = rounded < 0 ? '−' : '';
    var abs = Math.abs(rounded);
    var parts = abs.toString().split('.');
    // Séparateur de milliers suisse (apostrophe) à partir de 1000
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, "'");
    if (parts.length > 1) {
      return sign + parts[0] + ',' + parts[1];
    }
    return sign + parts[0];
  }

  function fracHtml(n, d) {
    var f = simplifyFrac(n, d);
    if (f.d === 1) return (f.n < 0 ? '−' + Math.abs(f.n) : String(f.n));
    var sign = f.n < 0 ? '−' : '';
    return (
      sign +
      '<span class="frac"><span class="frac-num">' +
      Math.abs(f.n) +
      '</span><span class="frac-den">' +
      f.d +
      '</span></span>'
    );
  }

  function valHtml(val) {
    var f = floatToFrac(val, 24);
    if (f) return fracHtml(f.n, f.d);
    return formatNumberFR(val, 2);
  }

  function signedTermHtml(val, suffix, isFirst) {
    if (Math.abs(val) < 1e-9) return '';
    var neg = val < 0;
    var abs = Math.abs(val);
    var op = isFirst ? (neg ? '−' : '') : (neg ? ' − ' : ' + ');
    if (suffix && Math.abs(abs - 1) < 1e-9) {
      return op + suffix;
    }
    return op + valHtml(abs) + (suffix || '');
  }

  function formatLinearHtml(p, h, lhs) {
    lhs = lhs === undefined ? '<span class="math-var">y</span>' : lhs;
    var terms = '';
    if (Math.abs(p) > 1e-9) {
      terms += signedTermHtml(p, '<span class="math-var">x</span>', true);
    }
    if (Math.abs(h) > 1e-9 || terms === '') {
      terms += signedTermHtml(h, '', terms === '');
    }
    return '<span class="math">' + (lhs ? lhs + ' = ' : '') + terms + '</span>';
  }

  function formatQuadPolyHtml(a, b, c, lhs, varName) {
    lhs = lhs === undefined ? '<span class="math-var">f</span>(<span class="math-var">x</span>)' : lhs;
    varName = varName || 'x';
    var v = '<span class="math-var">' + varName + '</span>';
    var terms = '';
    if (Math.abs(a) > 1e-9) {
      terms += signedTermHtml(a, v + '<sup>2</sup>', true);
    }
    if (Math.abs(b) > 1e-9) {
      terms += signedTermHtml(b, v, terms === '');
    }
    if (Math.abs(c) > 1e-9 || terms === '') {
      terms += signedTermHtml(c, '', terms === '');
    }
    return '<span class="math">' + (lhs ? lhs + ' = ' : '') + terms + '</span>';
  }

  function formatQuadStandardHtml(a, xs, ys, lhs) {
    lhs = lhs === undefined ? '<span class="math-var">y</span>' : lhs;
    var aPart = '';
    if (Math.abs(a - 1) < 1e-9) aPart = '';
    else if (Math.abs(a + 1) < 1e-9) aPart = '−';
    else aPart = valHtml(a);

    var inner = '';
    if (Math.abs(xs) < 1e-9) {
      inner = '<span class="math-var">x</span><sup>2</sup>';
    } else if (xs > 0) {
      inner = '(<span class="math-var">x</span> − ' + valHtml(xs) + ')<sup>2</sup>';
    } else {
      inner = '(<span class="math-var">x</span> + ' + valHtml(Math.abs(xs)) + ')<sup>2</sup>';
    }

    var ysPart = Math.abs(ys) < 1e-9 ? '' : signedTermHtml(ys, '', false);
    return '<span class="math">' + (lhs ? lhs + ' = ' : '') + aPart + inner + ysPart + '</span>';
  }

  function formatQuadFactoredHtml(a, x1, x2, lhs) {
    lhs = lhs === undefined ? '<span class="math-var">y</span>' : lhs;
    var aPart = '';
    if (Math.abs(a - 1) < 1e-9) aPart = '';
    else if (Math.abs(a + 1) < 1e-9) aPart = '−';
    else aPart = valHtml(a);

    function factor(r) {
      if (Math.abs(r) < 1e-9) return '<span class="math-var">x</span>';
      if (r > 0) return '(<span class="math-var">x</span> − ' + valHtml(r) + ')';
      return '(<span class="math-var">x</span> + ' + valHtml(Math.abs(r)) + ')';
    }

    var f1 = factor(x1);
    var f2 = factor(x2);
    // Mettre x en premier si une racine vaut 0
    if (Math.abs(x2) < 1e-9 && Math.abs(x1) > 1e-9) {
      var tmp = f1;
      f1 = f2;
      f2 = tmp;
    }
    return '<span class="math">' + (lhs ? lhs + ' = ' : '') + aPart + f1 + f2 + '</span>';
  }

  function pointHtml(x, y, label) {
    label = label || '';
    return '<span class="math">' + label + '(' + valHtml(x) + ' ; ' + valHtml(y) + ')</span>';
  }

  /* ------------------------------------------------------------------------
     Parseur mathématique récursif sûr (aucun eval)
     Accepte : virgules françaises, fractions, ², ^, pi/π, multiplication implicite
     ------------------------------------------------------------------------ */

  function normalizeMathText(str) {
    if (typeof str !== 'string') return '';
    return str
      .trim()
      .replace(/[−–—]/g, '-')
      .replace(/[×·]/g, '*')
      .replace(/÷/g, '/')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/π/g, 'pi')
      // Supprimer séparateurs de milliers apostrophe (ex: 1'080 -> 1080)
      .replace(/(\d)['’](\d{3})\b/g, '$1$2')
      // Supprimer espaces dans les grands nombres (ex: 1 080 -> 1080)
      .replace(/(\d)\s+(\d{3})\b/g, '$1$2')
      // Remplacer virgule décimale par point
      .replace(/(\d),(\d)/g, '$1.$2');
  }

  function tokenizeExpr(expr, variableName) {
    var s = normalizeMathText(expr).replace(/\s+/g, '');
    var tokens = [];
    var i = 0;
    while (i < s.length) {
      var ch = s[i];
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        var start = i;
        var hasDot = ch === '.';
        i++;
        while (i < s.length && ((s[i] >= '0' && s[i] <= '9') || (!hasDot && s[i] === '.'))) {
          if (s[i] === '.') hasDot = true;
          i++;
        }
        tokens.push({ type: 'num', value: parseFloat(s.slice(start, i)) });
      } else if (s.slice(i, i + 2).toLowerCase() === 'pi') {
        tokens.push({ type: 'num', value: Math.PI });
        i += 2;
      } else if (s.slice(i, i + 4).toLowerCase() === 'sqrt') {
        tokens.push({ type: 'fn', value: 'sqrt' });
        i += 4;
      } else if (ch === '√') {
        tokens.push({ type: 'fn', value: 'sqrt' });
        i++;
      } else if (variableName && ch.toLowerCase() === variableName.toLowerCase()) {
        tokens.push({ type: 'var', value: variableName });
        i++;
      } else if ('+-*/^()'.indexOf(ch) !== -1) {
        tokens.push({ type: 'op', value: ch });
        i++;
      } else {
        return null; // Caractère inconnu
      }
    }

    // Insertion de multiplications implicites : 2x, 2(x+1), (x+1)(x-2), x(x+1), )x, )(
    var out = [];
    for (var j = 0; j < tokens.length; j++) {
      var prev = out[out.length - 1];
      var cur = tokens[j];
      if (prev) {
        var prevEndsAtom =
          prev.type === 'num' ||
          prev.type === 'var' ||
          (prev.type === 'op' && prev.value === ')');
        var curStartsAtom =
          cur.type === 'var' ||
          cur.type === 'fn' ||
          (cur.type === 'op' && cur.value === '(') ||
          (cur.type === 'num' && (prev.type === 'var' || (prev.type === 'op' && prev.value === ')')));
        if (prevEndsAtom && curStartsAtom) {
          out.push({ type: 'op', value: '*' });
        }
      }
      out.push(cur);
    }
    return out;
  }

  function compileExpression(raw, variableName) {
    var tokens = tokenizeExpr(raw, variableName);
    if (!tokens || tokens.length === 0) return null;

    var pos = 0;

    function peek() {
      return tokens[pos];
    }

    function consume() {
      return tokens[pos++];
    }

    function parseAddSub() {
      var left = parseMulDiv();
      if (!left) return null;
      while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        var op = consume().value;
        var right = parseMulDiv();
        if (!right) return null;
        left = (function (l, r, o) {
          return function (x) {
            return o === '+' ? l(x) + r(x) : l(x) - r(x);
          };
        })(left, right, op);
      }
      return left;
    }

    function parseMulDiv() {
      var left = parseUnary();
      if (!left) return null;
      while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
        var op = consume().value;
        var right = parseUnary();
        if (!right) return null;
        left = (function (l, r, o) {
          return function (x) {
            return o === '*' ? l(x) * r(x) : l(x) / r(x);
          };
        })(left, right, op);
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
        var op = consume().value;
        var operand = parseUnary();
        if (!operand) return null;
        return op === '-' ? function (x) { return -operand(x); } : operand;
      }
      return parsePow();
    }

    function parsePow() {
      var base = parsePrimary();
      if (!base) return null;
      if (peek() && peek().type === 'op' && peek().value === '^') {
        consume();
        var exp = parseUnary();
        if (!exp) return null;
        return function (x) {
          return Math.pow(base(x), exp(x));
        };
      }
      return base;
    }

    function parsePrimary() {
      var t = peek();
      if (!t) return null;
      if (t.type === 'num') {
        consume();
        return function () {
          return t.value;
        };
      }
      if (t.type === 'var') {
        consume();
        return function (x) {
          return x;
        };
      }
      if (t.type === 'fn' && t.value === 'sqrt') {
        consume();
        var arg = parsePrimary();
        if (!arg) return null;
        return function (x) {
          return Math.sqrt(arg(x));
        };
      }
      if (t.type === 'op' && t.value === '(') {
        consume();
        var inner = parseAddSub();
        if (!inner) return null;
        if (!peek() || peek().type !== 'op' || peek().value !== ')') return null;
        consume();
        return inner;
      }
      return null;
    }

    var fn = parseAddSub();
    if (!fn || pos !== tokens.length) return null;
    return fn;
  }

  function parseNumber(raw) {
    if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null;
    if (typeof raw !== 'string') return null;
    var cleaned = raw.trim();
    if (!cleaned) return null;
    // Autoriser unités simples en fin de réponse (ex: "26 ballons", "5 m", "40 francs", "40 fr.", "15 km/h")
    cleaned = cleaned.replace(/\s*(francs?|chf|fr\.?|m²|m2|m|cm|km\/h|km|litres?|l|ans?|matchs?|dvds?|navets?|livres?|ballons?|places?|objets?|articles?|°c|°f|f|c|min|minutes?|%)\s*$/i, '');
    // Supprimer préfixes type "x = ", "y = ", "p = ", "a = "
    cleaned = cleaned.replace(/^[a-zA-Z]\s*=\s*/, '');
    var fn = compileExpression(cleaned, null);
    if (!fn) return null;
    var val = fn(0);
    return Number.isFinite(val) ? val : null;
  }

  function areNumbersClose(a, b, tol) {
    tol = tol === undefined ? 0.015 : tol;
    if (a === null || b === null || !Number.isFinite(a) || !Number.isFinite(b)) return false;
    return Math.abs(a - b) <= tol;
  }

  function parseFunctionExpression(raw, variableName) {
    variableName = variableName || 'x';
    if (typeof raw !== 'string') return null;
    var s = raw.trim();
    if (!s) return null;
    // Retirer un éventuel membre de gauche : "y = ...", "f(x) = ...", "g(x) = ...", "R(p) = ...", "C(k) = ...", "d : y = ..."
    s = s.replace(/^[a-zA-Z0-9_]+\s*:\s*/, '');
    var eqIdx = s.indexOf('=');
    if (eqIdx !== -1) {
      var lhs = s.slice(0, eqIdx).trim();
      var rhs = s.slice(eqIdx + 1).trim();
      // Si la gauche est y, f(x), A(x), R(p), etc., prendre la droite
      if (/^[a-zA-Z][a-zA-Z0-9_]*(\([a-zA-Z]\))?$/.test(lhs)) {
        s = rhs;
      } else {
        return null;
      }
    }
    return compileExpression(s, variableName);
  }

  function checkFunctionEquivalent(userRaw, expectedFn, variableName, tol) {
    tol = tol === undefined ? 1e-3 : tol;
    var userFn = parseFunctionExpression(userRaw, variableName || 'x');
    if (!userFn) return false;
    var samples = [-5, -2.5, -1, 0, 0.5, 1, 2.3, 4, 7];
    for (var i = 0; i < samples.length; i++) {
      var x = samples[i];
      var u = userFn(x);
      var e = expectedFn(x);
      if (!Number.isFinite(u) || Math.abs(u - e) > tol * Math.max(1, Math.abs(e))) {
        return false;
      }
    }
    return true;
  }

  function parsePoint(raw) {
    if (typeof raw !== 'string') return null;
    var s = raw.trim();
    if (!s) return null;
    // Supprimer un éventuel nom de point : S(1; -4), I1(2; 0), P(-3; 5)
    s = s.replace(/^[a-zA-Z][a-zA-Z0-9_]*\s*/, '');
    s = s.replace(/^\(/, '').replace(/\)$/, '').trim();

    var parts = null;
    if (s.indexOf(';') !== -1) {
      parts = s.split(';');
    } else {
      // Fallback si l'élève met une virgule séparatrice (ex: "2, -4" mais pas "2,5")
      var commaSplit = s.split(/,\s+/);
      if (commaSplit.length === 2) {
        parts = commaSplit;
      } else {
        var rawCommas = s.split(',');
        if (rawCommas.length === 2) {
          parts = rawCommas;
        }
      }
    }
    if (!parts || parts.length !== 2) return null;
    var x = parseNumber(parts[0]);
    var y = parseNumber(parts[1]);
    if (x === null || y === null) return null;
    return { x: x, y: y };
  }

  function arePointsClose(p1, p2, tol) {
    if (!p1 || !p2) return false;
    return areNumbersClose(p1.x, p2.x, tol) && areNumbersClose(p1.y, p2.y, tol);
  }

  function parsePointList(raw) {
    if (typeof raw !== 'string') return null;
    var s = raw.trim().toLowerCase();
    if (!s) return [];
    if (/^(aucun|aucune|pas|rien|vide|non|0|∅|ø|pas d'intersection)/.test(s)) {
      return [];
    }
    // Extraire les paires entre parenthèses
    var matches = raw.match(/\([^)]+\)/g);
    if (matches && matches.length > 0) {
      var pts = [];
      for (var i = 0; i < matches.length; i++) {
        var pt = parsePoint(matches[i]);
        if (!pt) return null;
        pts.push(pt);
      }
      return pts;
    }
    // Sinon, essayer un seul point sans parenthèses
    var single = parsePoint(raw);
    return single ? [single] : null;
  }

  function arePointSetsClose(userPts, expectedPts, tol) {
    if (!userPts || userPts.length !== expectedPts.length) return false;
    var used = new Array(expectedPts.length).fill(false);
    for (var i = 0; i < userPts.length; i++) {
      var matched = false;
      for (var j = 0; j < expectedPts.length; j++) {
        if (!used[j] && arePointsClose(userPts[i], expectedPts[j], tol)) {
          used[j] = true;
          matched = true;
          break;
        }
      }
      if (!matched) return false;
    }
    return true;
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function randNonZero(min, max) {
    var v = 0;
    while (v === 0) v = randInt(min, max);
    return v;
  }

  // Note suisse (Exercice 5.24 : 1 + 5 * score/total, arrondie au demi-point ou dixième)
  function swissGrade(score, total) {
    if (total <= 0) return 1;
    var raw = 1 + (5 * score) / total;
    return Math.round(raw * 2) / 2;
  }

  global.MathUtils = {
    gcd: gcd,
    simplifyFrac: simplifyFrac,
    floatToFrac: floatToFrac,
    formatNumberFR: formatNumberFR,
    fracHtml: fracHtml,
    valHtml: valHtml,
    signedTermHtml: signedTermHtml,
    formatLinearHtml: formatLinearHtml,
    formatQuadPolyHtml: formatQuadPolyHtml,
    formatQuadStandardHtml: formatQuadStandardHtml,
    formatQuadFactoredHtml: formatQuadFactoredHtml,
    pointHtml: pointHtml,
    parseNumber: parseNumber,
    areNumbersClose: areNumbersClose,
    parseFunctionExpression: parseFunctionExpression,
    checkFunctionEquivalent: checkFunctionEquivalent,
    parsePoint: parsePoint,
    arePointsClose: arePointsClose,
    parsePointList: parsePointList,
    arePointSetsClose: arePointSetsClose,
    randInt: randInt,
    pick: pick,
    randNonZero: randNonZero,
    swissGrade: swissGrade
  };
})(window);
