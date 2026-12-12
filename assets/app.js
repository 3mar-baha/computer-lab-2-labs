/* ============================================================
   مختبر حاسوب 2 — تطبيق الصفحة: التبويبات، الشرح، الأمثلة،
   التمارين، الاختبارات (4 أنواع)، البحث، الوضع الليلي، الطباعة.
   ============================================================ */
(function () {
  'use strict';

  var LABS = (window.LABS || []).slice().sort(function (a, b) { return a.id - b.id; });
  var CODE = [];                 // {code, stdin, filename}
  var quizState = loadQuizState();
  var activePanel = 'lab1';

  /* ---------------- utilities ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function nl2br(s) { return esc(s).replace(/\n/g, '<br>'); }
  function normOut(s) {
    return String(s == null ? '' : s).replace(/\r\n/g, '\n')
      .split('\n').map(function (l) { return l.replace(/[ \t]+$/, ''); }).join('\n')
      .replace(/\s+$/, '');
  }
  function normAnswer(s) {
    return String(s == null ? '' : s).trim().toLowerCase()
      .replace(/[“”"'`]/g, '').replace(/\s+/g, '');
  }
  function storeGet(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function storeSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* private mode */ }
  }
  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  /* ---------------- syntax highlighting ---------------- */
  var KEYWORDS = {};
  ('if else switch case default for while do break continue return goto try catch throw new delete sizeof ' +
    'using namespace struct class public private protected friend operator template typename this').split(' ').forEach(function (w) { KEYWORDS[w] = 1; });
  var TYPES = {};
  ('int double float char bool void long short unsigned signed const static string auto true false nullptr').split(' ').forEach(function (w) { TYPES[w] = 1; });
  var IO = { cout: 1, cin: 1, cerr: 1, endl: 1, std: 1 };

  function highlight(src) {
    var out = '', i = 0, n = src.length;
    while (i < n) {
      var c = src.charAt(i), rest = src.slice(i), m;
      if (c === '#' && (i === 0 || src.charAt(i - 1) === '\n')) {
        m = rest.match(/^#[^\n]*/) || [rest];
        out += '<span class="tok-pre">' + esc(m[0]) + '</span>';
        i += m[0].length; continue;
      }
      if (rest.slice(0, 2) === '//') {
        m = rest.match(/^\/\/[^\n]*/) || [rest];
        out += '<span class="tok-com">' + esc(m[0]) + '</span>';
        i += m[0].length; continue;
      }
      if (rest.slice(0, 2) === '/*') {
        var e = rest.indexOf('*/');
        var t = e < 0 ? rest : rest.slice(0, e + 2);
        out += '<span class="tok-com">' + esc(t) + '</span>';
        i += t.length; continue;
      }
      if (c === '"' || c === "'") {
        var j = i + 1;
        while (j < n && src.charAt(j) !== c && src.charAt(j) !== '\n') {
          if (src.charAt(j) === '\\') j++;
          j++;
        }
        j = Math.min(j + 1, n);
        out += '<span class="tok-str">' + esc(src.slice(i, j)) + '</span>';
        i = j; continue;
      }
      if (/[0-9]/.test(c)) {
        m = rest.match(/^[0-9]+(\.[0-9]*)?([eE][+-]?[0-9]+)?/) || [c];
        out += '<span class="tok-num">' + esc(m[0]) + '</span>';
        i += m[0].length; continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        m = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/) || [c];
        var w = m[0];
        var after = src.slice(i + w.length).match(/^\s*\(/);
        if (KEYWORDS[w]) out += '<span class="tok-kw">' + w + '</span>';
        else if (TYPES[w]) out += '<span class="tok-type">' + w + '</span>';
        else if (IO[w]) out += '<span class="tok-io">' + w + '</span>';
        else if (after) out += '<span class="tok-fn">' + w + '</span>';
        else out += esc(w);
        i += w.length; continue;
      }
      out += esc(c); i++;
    }
    return out;
  }
  window.highlightCpp = highlight;

  /* ---------------- code blocks ---------------- */
  function codeBox(code, opts) {
    opts = opts || {};
    var id = CODE.push({ code: code, stdin: opts.stdin || '', filename: opts.filename || 'main.cpp' }) - 1;
    var out = opts.out, stdin = opts.stdin, varies = opts.varies;
    var h = '<div class="codebox">' +
      '<div class="bar"><span class="fn">main.cpp</span><span class="acts">' +
      '<button class="btn small" data-copy="' + id + '" type="button">نسخ</button>' +
      '<button class="btn small primary" data-try="' + id + '" type="button">جرّب في المحرّر</button>' +
      '</span></div>' +
      '<pre class="code"><code>' + highlight(code) + '</code></pre>';
    if (stdin) {
      h += '<div class="io"><span class="lbl">الإدخال (stdin)</span><pre>' + esc(stdin) + '</pre></div>';
    }
    if (varies) {
      h += '<div class="out"><span class="lbl">المخرجات</span><div class="varies">أرقام عشوائية — القيم تختلف كل تشغيل. شغّل المثال لتشوف نتيجة جهازك.</div></div>';
    } else if (out) {
      h += '<div class="out"><span class="lbl">المخرجات الفعلية (stdout)</span><pre>' + esc(out) + '</pre></div>';
    }
    return h + '</div>';
  }

  /* ---------------- page build ---------------- */
  function anchor(labId, kind, i) { return 'l' + labId + '-' + kind + '-' + i; }

  function sectionBlock(lab, s, i) {
    var h = '<section class="sub" id="' + anchor(lab.id, 'exp', i) + '">' +
      '<h4>' + esc(s.h) + '</h4>' + (s.html || '');
    if (s.code) h += codeBox(s.code, { out: s.out, stdin: s.stdin, varies: s.varies, filename: 'lab' + lab.id + '.cpp' });
    return h + '</section>';
  }

  function exerciseBlock(lab, e, i) {
    var task = /\(مهمة\s*(\d+)[^)]*\)/.exec(e.q || '');
    var q = (e.q || '').replace(/\s*\(مهمة[^)]*\)\s*/g, '');
    var h = '<div class="ex" id="' + anchor(lab.id, 'ex', i) + '">' +
      '<div class="q">تمرين ' + (i + 1) + ': ' + nl2br(q) + '</div>' +
      '<div class="tags"><span class="tag">تمرين محلول</span>' +
      (task ? '<span class="tag">مهمة ' + task[1] + ' من ملف المهام</span>' : '') +
      '</div><div class="acts">' +
      '<button class="btn small" data-hint type="button">💡 تلميح</button>' +
      '<button class="btn small blue" data-sol type="button">إظهار الحل</button>' +
      '<button class="btn small green" data-check type="button">فحص مخرجاتي</button>' +
      '</div>' +
      '<div class="hintbox hidden" data-hintbox><b>تلميح:</b> ' + nl2br(e.hint) + '</div>' +
      '<div class="solbox hidden" data-solbox>' + codeBox(e.sol, { out: e.out, stdin: e.stdin, varies: e.varies, filename: 'lab' + lab.id + '-ex' + (i + 1) + '.cpp' }) + '</div>';
    if (!e.varies || e.checkMode) {
      h += '<div class="checker hidden" data-checker>' +
        '<label for="chk-' + lab.id + '-' + i + '">' + (e.checkMode
          ? 'الصق مخرجات برنامجك (الأعداد والمجموع). بنتأكد أن العشرة أعداد ضمن 50–100 والمجموع صحيح:'
          : 'انسخ مخرجات برنامجك والصقها هنا. لو نسخت من Visual Studio وظهر إدخالك داخل المخرجات، بنتجاهله ونقارن الباقي:') + '</label>' +
        '<textarea id="chk-' + lab.id + '-' + i + '" data-chkinput spellcheck="false" placeholder="الصق مخرجات التشغيل…"></textarea>' +
        '<div class="acts"><button class="btn small primary" data-runcheck type="button">قارن</button></div>' +
        '<div class="checkres" data-chkres></div></div>';
    }
    return h + '</div>';
  }

  var QTYPE = { mcq: 'اختيار من متعدد', predict: 'توقّع المخرجات', fill: 'إكمال كود', fix: 'تصحيح خطأ' };

  function questionBlock(lab, q, i) {
    var type = q.type || 'mcq';
    var h = '<div class="quiz-q" data-lab="' + lab.id + '" data-q="' + i + '" id="' + anchor(lab.id, 'quiz', i) + '">' +
      '<div class="qhead"><span class="qnum">' + (i + 1) + '</span><div class="q">' + nl2br(q.q) +
      '<span class="qtype">' + (QTYPE[type] || '') + '</span></div></div>';
    if (q.code) {
      h += '<pre class="code qcode" style="margin:9px 0;border:1px solid var(--line);border-radius:10px;padding:10px 12px;overflow:auto;background:var(--code-bg);direction:ltr;text-align:left;font:400 13px/1.6 \'JetBrains Mono\',monospace"><code>' + highlight(q.code) + '</code></pre>';
    }
    if (type === 'fill') {
      h += '<div class="fillrow"><input type="text" data-fillinput spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="إجابتك" placeholder="اكتب الجزء الناقص…"><button class="btn small primary" data-fillcheck type="button">تحقق</button></div>';
    } else {
      h += '<div class="opts">';
      (q.opts || []).forEach(function (o, oi) {
        h += '<button class="opt" type="button" data-opt="' + oi + '">' + o + '</button>';
      });
      h += '</div>';
    }
    h += '<div class="why hidden" data-why></div></div>';
    return h;
  }

  function renderQuizSection(lab) {
    var h = '<p>جاوب كل سؤال، وبيطلع التفسير فورًا. تقدّمك محفوظ على جهازك، فتقدر تسكّر الصفحة وترجع تكمل من نفس المكان.</p><div id="quizwrap-' + lab.id + '">';
    lab.quiz.forEach(function (q, i) { h += questionBlock(lab, q, i); });
    h += '</div><div class="scorebar"><span class="sc" id="score-' + lab.id + '"></span>' +
      '<span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" data-resetquiz="' + lab.id + '" type="button">إعادة الاختبار</button>' +
      '<button class="btn small" data-gotocompiler type="button">افتح المحرّر</button></span></div>';
    return h;
  }

  function labPanel(lab) {
    var h = '<section class="panel" id="panel-lab' + lab.id + '" aria-labelledby="tab-lab' + lab.id + '">' +
      '<div class="lab-head"><h2>لاب ' + lab.id + ': ' + esc(lab.title) + '</h2>' +
      '<span class="en">Lab #' + lab.id + ' — ' + esc(lab.en) + '</span>' +
      '<div class="lab-meta"><span class="pill">المصدر: ' + esc(lab.source || 'ملف اللاب') + '</span>' +
      '<span class="pill">' + lab.examples.length + ' أمثلة إضافية</span>' +
      '<span class="pill">' + lab.exercises.length + ' تمارين</span>' +
      '<span class="pill">' + lab.quiz.length + ' أسئلة</span></div></div>' +
      '<div class="goal"><b>هدف اللاب:</b> ' + esc(lab.goal) + '</div>';

    h += '<h3 class="sec"><span class="n">١</span> شرح اللاب</h3>';
    lab.explain.forEach(function (s, i) { h += sectionBlock(lab, s, i); });

    if (lab.deeper && lab.deeper.length) {
      h += '<h3 class="sec"><span class="n">٢</span> شرح إضافي: تعميق وربط الأفكار</h3>';
      lab.deeper.forEach(function (s, i) { h += sectionBlock(lab, s, i).replace('id="' + anchor(lab.id, 'exp', i) + '"', 'id="' + anchor(lab.id, 'deep', i) + '"'); });
    }

    h += '<h3 class="sec"><span class="n">٣</span> أمثلة إضافية</h3>';
    h += '<p>أمثلة خارج أمثلة الملف، كل واحد بمخرجه الفعلي، وزر التجربة بينقله للمحرّر مع الإدخال جاهزًا.</p>';
    lab.examples.forEach(function (e, i) {
      h += '<section class="sub" id="' + anchor(lab.id, 'x', i) + '"><h4>مثال ' + (i + 1) + ': ' + esc(e.t) + '</h4>' +
        (e.b ? '<p>' + e.b + '</p>' : '') +
        codeBox(e.code, { out: e.out, stdin: e.stdin, varies: e.varies, filename: 'lab' + lab.id + '-example' + (i + 1) + '.cpp' }) + '</section>';
    });

    h += '<h3 class="sec"><span class="n">٤</span> تمارين للحل</h3>';
    h += '<p>حلّ بنفسك أولًا في المحرّر، استخدم التلميح إذا وقفت، ثم افتح الحل وقارن. زر «فحص مخرجاتي» يقارن ناتجك بمخرج الحل بدون ما يكشفه.</p>';
    lab.exercises.forEach(function (e, i) { h += exerciseBlock(lab, e, i); });

    h += '<h3 class="sec"><span class="n">٥</span> اختبار اللاب التفاعلي</h3>';
    h += renderQuizSection(lab);

    var next = lab.id < LABS.length ? LABS[lab.id] : null;
    h += '<div class="labnav no-print" style="display:flex;justify-content:space-between;gap:10px;margin-top:26px;flex-wrap:wrap">' +
      (lab.id > 1 ? '<button class="btn" data-golab="' + (lab.id - 1) + '" type="button">→ اللاب السابق</button>' : '<span></span>') +
      (next ? '<button class="btn primary" data-golab="' + next.id + '" type="button">اللاب التالي ←</button>' : '<button class="btn primary" data-gopanel="compiler" type="button">جرّب المحرّر ←</button>') +
      '</div></section>';
    return h;
  }

  var SHORT = {
    1: 'إنشاء المشروع', 2: 'المتغيرات والأنواع', 3: 'العمليات',
    4: 'جمل الاختيار', 5: 'الحلقات', 6: 'تطبيقات الحلقات',
    7: 'الحلقات المتداخلة', 8: 'الدوال'
  };

  function buildPage() {
    var tabsEl = $('#tabs'), panelsEl = $('#panels');
    var tabs = '', panels = '';
    LABS.forEach(function (lab) {
      tabs += '<button class="tab" id="tab-lab' + lab.id + '" data-panel="lab' + lab.id + '" type="button">' +
        '<span>لاب ' + lab.id + ' <span class="done hidden" id="done-' + lab.id + '">✓</span></span>' +
        '<small>' + esc(SHORT[lab.id] || lab.title) + '</small></button>';
      panels += labPanel(lab);
    });
    tabs += '<button class="tab compiler-tab" id="tab-compiler" data-panel="compiler" type="button">' +
      '<span>المحرّر والكومبايلر</span><small>محرّر C++ وتشغيل</small></button>';
    panels += window.COMPILER_HTML;
    tabsEl.innerHTML = tabs;
    panelsEl.innerHTML = panels;
  }

  /* ---------------- panels & routing ---------------- */
  function showPanel(name, opts) {
    opts = opts || {};
    if (!$('#panel-' + name)) name = 'lab1';
    var changed = activePanel !== name;
    activePanel = name;
    $all('.panel').forEach(function (p) { p.classList.toggle('on', p.id === 'panel-' + name); });
    $all('.tab').forEach(function (t) { t.classList.toggle('on', t.dataset.panel === name); });
    var onTab = document.querySelector('.tab.on');
    if (onTab) { try { onTab.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { } }
    try { localStorage.setItem('clab2-tab', name); } catch (e) { }
    if (location.hash !== '#' + name) {
      try { history.replaceState(null, '', '#' + name); } catch (e) { location.hash = name; }
    }
    if (opts.scroll !== false) {
      var panel = document.getElementById('panel-' + name);
      var tabsH = document.getElementById('tabs').offsetHeight || 64;
      var y = panel ? Math.max(0, panel.getBoundingClientRect().top + window.scrollY - tabsH - 8) : 0;
      window.scrollTo({ top: y, behavior: changed ? 'auto' : 'smooth' });
    }
  }

  /* ---------------- quiz engine ---------------- */
  function loadQuizState() { return storeGet('clab2-quiz-v1', {}); }
  function saveQuizState() { storeSet('clab2-quiz-v1', quizState); }
  function labQuizState(labId) {
    if (!quizState[labId]) quizState[labId] = { a: {}, t: 0 };
    if (!quizState[labId].a) quizState[labId].a = {};
    return quizState[labId];
  }
  function correctCount(lab) {
    var st = labQuizState(lab.id), c = 0;
    Object.keys(st.a).forEach(function (k) { if (st.a[k] && st.a[k].ok) c++; });
    return c;
  }
  function updateScore(lab) {
    var el = document.getElementById('score-' + lab.id);
    if (!el) return;
    var st = labQuizState(lab.id), done = Object.keys(st.a).length, c = correctCount(lab), total = lab.quiz.length;
    var msg = 'النتيجة: <b>' + c + ' / ' + total + '</b>';
    if (done === total) {
      msg += c === total ? ' — علامة كاملة، أحسنت!' : ' — خلّصت الاختبار. راجع التفسيرات وأعد المحاولة.';
    } else {
      msg += ' — جاوبت ' + done + ' من ' + total;
    }
    el.innerHTML = msg;
    var badge = document.getElementById('done-' + lab.id);
    if (badge) badge.classList.toggle('hidden', done !== total);
  }
  function updateAllScores() { LABS.forEach(updateScore); }

  function quizBox(labId, qi) {
    return document.querySelector('.quiz-q[data-lab="' + labId + '"][data-q="' + qi + '"]');
  }

  function showWhy(box, q, ok) {
    var why = box.querySelector('[data-why]');
    if (!why) return;
    var extra = '';
    if (!ok) {
      if (q.type === 'fill') extra = '<br><b>الإجابة الصحيحة:</b> <code>' + esc(q.answers[0]) + '</code>. ';
      else extra = '<br><b>الإجابة الصحيحة:</b> الخيار رقم ' + (q.a + 1) + '. ';
    }
    why.innerHTML = (ok ? '<b>صح.</b> ' : '<b>غلط.</b> ') + esc(q.why) + extra;
    why.classList.remove('hidden');
  }

  function restoreQuiz() {
    LABS.forEach(function (lab) {
      var st = labQuizState(lab.id);
      lab.quiz.forEach(function (q, qi) {
        var saved = st.a[qi];
        if (!saved) return;
        var box = quizBox(lab.id, qi);
        if (!box) return;
        if (q.type === 'fill') {
          var inp = box.querySelector('[data-fillinput]');
          var btn = box.querySelector('[data-fillcheck]');
          if (inp) { inp.value = saved.v; inp.disabled = true; }
          if (btn) btn.disabled = true;
          showWhy(box, q, saved.ok);
        } else {
          $all('.opt', box).forEach(function (o) {
            var idx = +o.dataset.opt;
            if (idx === q.a) o.classList.add('right');
            else if (idx === +saved.v) o.classList.add('wrong');
            o.disabled = true;
          });
          showWhy(box, q, saved.ok);
        }
      });
      updateScore(lab);
    });
  }

  function answerChoice(box, lab, qi, value, ok) {
    var st = labQuizState(lab.id);
    st.a[qi] = { v: value, ok: ok, at: Date.now() };
    saveQuizState();
    var q = lab.quiz[qi];
    if (q.type === 'fill') {
      box.querySelector('[data-fillinput]').disabled = true;
      box.querySelector('[data-fillcheck]').disabled = true;
    } else {
      $all('.opt', box).forEach(function (o) {
        var idx = +o.dataset.opt;
        if (idx === q.a) o.classList.add('right');
        else if (idx === value) o.classList.add('wrong');
        o.disabled = true;
      });
    }
    showWhy(box, q, ok);
    updateScore(lab);
  }

  function checkFill(box) {
    var labId = +box.dataset.lab, qi = +box.dataset.q;
    var lab = LABS.find(function (l) { return l.id === labId; });
    var q = lab.quiz[qi];
    var inp = box.querySelector('[data-fillinput]');
    var val = inp.value;
    if (!val.trim()) { toast('اكتب إجابتك أولًا'); inp.focus(); return; }
    var ok = (q.answers || []).some(function (a) { return normAnswer(a) === normAnswer(val); });
    answerChoice(box, lab, qi, val.trim(), ok);
  }

  function resetQuiz(lab) {
    quizState[lab.id] = { a: {}, t: 0 };
    saveQuizState();
    var wrap = document.getElementById('quizwrap-' + lab.id);
    wrap.innerHTML = lab.quiz.map(function (q, i) { return questionBlock(lab, q, i); }).join('');
    updateScore(lab);
    toast('تصفير اختبار لاب ' + lab.id);
  }

  /* ---------------- search ---------------- */
  var SEARCH_INDEX = [];
  function stripHtml(html) {
    var d = document.createElement('div');
    d.innerHTML = html || '';
    return d.textContent || '';
  }
  function buildSearchIndex() {
    LABS.forEach(function (lab) {
      lab.explain.forEach(function (s, i) {
        SEARCH_INDEX.push({ lab: lab.id, anchor: anchor(lab.id, 'exp', i), where: 'لاب ' + lab.id + ' · الشرح', title: s.h, text: stripHtml(s.html) + ' ' + (s.code || '') });
      });
      lab.deeper.forEach(function (s, i) {
        SEARCH_INDEX.push({ lab: lab.id, anchor: anchor(lab.id, 'deep', i), where: 'لاب ' + lab.id + ' · شرح إضافي', title: s.h, text: stripHtml(s.html) + ' ' + (s.code || '') });
      });
      lab.examples.forEach(function (e, i) {
        SEARCH_INDEX.push({ lab: lab.id, anchor: anchor(lab.id, 'x', i), where: 'لاب ' + lab.id + ' · مثال', title: e.t, text: stripHtml(e.b) + ' ' + e.code });
      });
      lab.exercises.forEach(function (e, i) {
        SEARCH_INDEX.push({ lab: lab.id, anchor: anchor(lab.id, 'ex', i), where: 'لاب ' + lab.id + ' · تمرين', title: 'تمرين ' + (i + 1), text: e.q + ' ' + e.hint });
      });
      lab.quiz.forEach(function (q, i) {
        SEARCH_INDEX.push({ lab: lab.id, anchor: anchor(lab.id, 'quiz', i), where: 'لاب ' + lab.id + ' · اختبار', title: 'سؤال ' + (i + 1), text: q.q + ' ' + (q.why || '') + ' ' + ((q.opts || []).join(' ')) });
      });
    });
  }
  function normalizeSearch(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  }
  function runSearch() {
    var q = normalizeSearch($('#searchInput').value).trim();
    var box = $('#searchResults');
    if (q.length < 2) { box.innerHTML = '<div class="nores">اكتب حرفين على الأقل للبحث.</div>'; return; }
    var words = q.split(/\s+/).filter(Boolean);
    var hits = [];
    SEARCH_INDEX.forEach(function (rec) {
      var hay = normalizeSearch(rec.title + ' ' + rec.text);
      var score = 0, all = true;
      words.forEach(function (w) {
        if (hay.indexOf(w) < 0) { all = false; return; }
        score += 2;
        if (normalizeSearch(rec.title).indexOf(w) >= 0) score += 6;
      });
      if (all) hits.push({ r: rec, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    hits = hits.slice(0, 30);
    if (!hits.length) { box.innerHTML = '<div class="nores">ما في نتائج. جرّب كلمة أبسط مثل: if، حلقة، rand.</div>'; return; }
    box.innerHTML = hits.map(function (h) {
      return '<button class="sres" type="button" data-goto="' + h.r.lab + '" data-anchor="' + h.r.anchor + '">' +
        '<span class="where">' + esc(h.r.where) + '</span>' +
        '<span class="st">' + esc(h.r.title) + '</span>' +
        '<span class="sn">' + esc(h.r.text.replace(/\s+/g, ' ').slice(0, 130)) + '</span></button>';
    }).join('');
  }
  function openSearch() {
    $('#searchOverlay').classList.remove('hidden');
    setTimeout(function () { $('#searchInput').focus(); }, 30);
    if (!$('#searchResults').children.length) runSearch();
  }
  function closeSearch() { $('#searchOverlay').classList.add('hidden'); }

  function goTo(labId, anchorId) {
    showPanel('lab' + labId);
    if (anchorId) {
      var el = document.getElementById(anchorId);
      if (el) {
        setTimeout(function () {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.style.transition = 'outline-color .4s';
          el.style.outline = '2px solid var(--acc)';
          el.style.outlineOffset = '6px';
          setTimeout(function () { el.style.outline = 'none'; }, 1800);
        }, 80);
      }
    }
  }

  /* ---------------- theme ---------------- */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('clab2-theme', theme); } catch (e) { }
    var lbl = $('#themeLbl');
    if (lbl) lbl.textContent = theme === 'light' ? 'نهاري' : 'ليلي';
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f8fb' : '#0b0d10');
    var btn = $('#themeBtn');
    if (btn) btn.setAttribute('aria-label', theme === 'light' ? 'التبديل إلى الوضع الليلي' : 'التبديل إلى الوضع النهاري');
  }
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem('clab2-theme'); } catch (e) { }
    var theme = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    setTheme(theme);
  }

  /* ---------------- exercise checker ---------------- */
  function checkExercise(btn) {
    var ex = btn.closest('.ex');
    var checker = ex.querySelector('[data-checker]');
    if (!checker) return;
    checker.classList.toggle('hidden');
    if (!checker.classList.contains('hidden')) {
      var ta = checker.querySelector('[data-chkinput]');
      if (ta) setTimeout(function () { ta.focus(); }, 50);
    }
  }
  function compareExercise(btn) {
    var ex = btn.closest('.ex');
    var labId = +ex.id.split('-')[0].slice(1);
    var lab = LABS.find(function (l) { return l.id === labId; });
    var idx = +ex.id.split('-')[2];
    var e = lab.exercises[idx];
    var ta = ex.querySelector('[data-chkinput]');
    var res = ex.querySelector('[data-chkres]');
    var got = normOut(ta.value);
    if (!got) { res.className = 'checkres bad'; res.textContent = 'الصق مخرجات برنامجك أولًا.'; return; }
    var expected = normOut(e.out);
    if (e.checkMode === 'rand10') {
      var sumMatch = got.match(/Sum\s*=\s*(\d+)/i);
      var numsPart = got.replace(/Sum\s*=\s*\d+/i, ' ');
      var nums = numsPart.split(/\s+/).filter(function (x) { return x !== ''; }).map(Number)
        .filter(function (x) { return Number.isInteger(x); });
      var bad = [];
      if (nums.length !== 10) bad.push('لازم يكون في 10 أعداد، لقينا ' + nums.length);
      if (nums.some(function (n) { return n < 50 || n > 100; })) bad.push('في عدد خارج المجال 50–100');
      if (!sumMatch) bad.push('ما لقينا سطر Sum = …');
      else if (sumMatch && nums.reduce(function (a, b) { return a + b; }, 0) !== +sumMatch[1]) bad.push('المجموع غير مطابق للأعداد');
      if (!bad.length) {
        res.className = 'checkres ok';
        res.textContent = '✓ عشرة أعداد ضمن 50–100 والمجموع صحيح.';
      } else {
        res.className = 'checkres bad';
        res.textContent = '✗ ' + bad.join('، ') + '.';
      }
      return;
    }
    var ok = got === expected;
    if (!ok && e.stdin) {
      /* Visual Studio echoes what you type; drop the stdin tokens before comparing. */
      var drop = {};
      String(e.stdin).split(/\s+/).filter(Boolean).forEach(function (t) { drop[t] = (drop[t] || 0) + 1; });
      var kept = got.split(/\s+/).filter(function (t) {
        if (drop[t]) { drop[t]--; return false; }
        return true;
      });
      ok = kept.join(' ') === expected.split(/\s+/).join(' ');
    }
    if (ok) {
      res.className = 'checkres ok';
      res.textContent = '✓ مخرجاتك مطابقة لمخرجات الحل.';
    } else {
      res.className = 'checkres bad';
      var gl = got.split('\n'), el = expected.split('\n');
      var line = 1;
      while (line <= Math.min(gl.length, el.length) && gl[line - 1] === el[line - 1]) line++;
      res.textContent = '✗ ما زالت مختلفة. أول سطر مختلف رقم ' + line + '. راجع التلميح أو افتح الحل للمقارنة.';
    }
  }

  /* ---------------- copy / try ---------------- */
  function copyText(text, btn) {
    function done() {
      if (btn) { var old = btn.textContent; btn.textContent = 'اننسخ ✓'; setTimeout(function () { btn.textContent = old; }, 1300); }
      toast('انسخ الكود');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { }
    document.body.removeChild(ta);
  }
  function tryCode(id) {
    var item = CODE[+id];
    if (!item || !window.loadIntoEditor) return;
    window.loadIntoEditor(item.code, item.stdin, item.filename);
  }

  /* ---------------- print ---------------- */
  function printCurrent() { window.print(); }

  /* ---------------- reset all ---------------- */
  function resetAll() {
    if (!window.confirm('تصفير كل التقدّم (إجابات الاختبارات)؟ لا يمكن التراجع.')) return;
    quizState = {};
    saveQuizState();
    LABS.forEach(function (lab) {
      var wrap = document.getElementById('quizwrap-' + lab.id);
      if (wrap) wrap.innerHTML = lab.quiz.map(function (q, i) { return questionBlock(lab, q, i); }).join('');
      updateScore(lab);
    });
    toast('تم تصفير كل التقدّم');
  }

  /* ---------------- events ---------------- */
  function bindEvents() {
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      var tab = t.closest('.tab');
      if (tab) { showPanel(tab.dataset.panel); return; }

      var opt = t.closest('.opt');
      if (opt) {
        var box = opt.closest('.quiz-q');
        var labId = +box.dataset.lab, qi = +box.dataset.q;
        var lab = LABS.find(function (l) { return l.id === labId; });
        var st = labQuizState(labId);
        if (st.a[qi]) return;
        var oi = +opt.dataset.opt;
        answerChoice(box, lab, qi, oi, oi === lab.quiz[qi].a);
        return;
      }
      if (t.closest('[data-fillcheck]')) { checkFill(t.closest('.quiz-q')); return; }
      if (t.closest('[data-resetquiz]')) {
        var rid = +t.closest('[data-resetquiz]').dataset.resetquiz;
        resetQuiz(LABS.find(function (l) { return l.id === rid; }));
        return;
      }
      if (t.closest('[data-gotocompiler]') || t.closest('[data-gopanel="compiler"]')) {
        showPanel('compiler'); return;
      }
      var golab = t.closest('[data-golab]');
      if (golab) { showPanel('lab' + golab.dataset.golab); return; }

      var hint = t.closest('[data-hint]');
      if (hint) { var hb = hint.closest('.ex').querySelector('[data-hintbox]'); hb.classList.toggle('hidden'); return; }
      var sol = t.closest('[data-sol]');
      if (sol) {
        var sb = sol.closest('.ex').querySelector('[data-solbox]');
        sb.classList.toggle('hidden');
        sol.textContent = sb.classList.contains('hidden') ? 'إظهار الحل' : 'إخفاء الحل';
        return;
      }
      if (t.closest('[data-check]')) { checkExercise(t.closest('[data-check]')); return; }
      if (t.closest('[data-runcheck]')) { compareExercise(t.closest('[data-runcheck]')); return; }

      var cp = t.closest('[data-copy]');
      if (cp) { copyText(CODE[+cp.dataset.copy].code, cp); return; }
      var tr = t.closest('[data-try]');
      if (tr) { tryCode(tr.dataset.try); return; }

      var sres = t.closest('.sres');
      if (sres) { closeSearch(); goTo(+sres.dataset.goto, sres.dataset.anchor); return; }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSearch();
      if (e.key === '/' && document.activeElement === document.body) {
        e.preventDefault(); openSearch();
      }
      if (e.key === 'Enter' && document.activeElement && document.activeElement.hasAttribute('data-fillinput')) {
        var box = document.activeElement.closest('.quiz-q');
        if (box) checkFill(box);
      }
    });

    $('#searchBtn').addEventListener('click', openSearch);
    $('#compilerBtn').addEventListener('click', function () { showPanel('compiler'); });
    $('#closeSearch').addEventListener('click', closeSearch);
    $('#searchOverlay').addEventListener('click', function (e) { if (e.target === this) closeSearch(); });
    $('#searchInput').addEventListener('input', runSearch);
    $('#themeBtn').addEventListener('click', function () {
      setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
    $('#printBtn').addEventListener('click', printCurrent);
    $('#resetAllBtn').addEventListener('click', resetAll);
    window.addEventListener('hashchange', function () {
      var h = location.hash.replace('#', '');
      if (h) showPanel(h);
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    if (!LABS.length) {
      document.getElementById('panels').innerHTML = '<p>تعذّر تحميل بيانات اللابات. تأكد من وجود مجلد data.</p>';
      return;
    }
    initTheme();
    buildPage();
    buildSearchIndex();
    bindEvents();
    var initial = location.hash ? location.hash.replace('#', '') : null;
    if (!initial) { try { initial = localStorage.getItem('clab2-tab'); } catch (e) { } }
    showPanel(initial || 'lab1', { scroll: false });
    restoreQuiz();
    updateAllScores();
    if (window.initCompiler) window.initCompiler();
    setTimeout(function () { if (initial && initial.indexOf('lab') === 0) window.scrollTo(0, 0); }, 10);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.showPanel = function (name) { showPanel(name); };
  window.closeSearch = closeSearch;
})();
