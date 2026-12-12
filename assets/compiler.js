/* ============================================================
   محرّر C++ داخل الصفحة: تلوين، أرقام أسطر، شريط رموز، قوالب،
   إدخال stdin، تشغيل حقيقي عبر Wandbox (GCC)، وتصدير .cpp
   ============================================================ */
(function () {
  'use strict';

  var TEMPLATES = {
    hello: '#include <iostream>\nusing namespace std;\n\nint main()\n{\n    cout << "Hello World" << endl;\n    return 0;\n}\n',
    io: '#include <iostream>\nusing namespace std;\n\nint main()\n{\n    int a, b;\n    cout << "Enter two numbers: ";\n    cin >> a >> b;\n    cout << "Sum = " << a + b << endl;\n    return 0;\n}\n',
    if: '#include <iostream>\nusing namespace std;\n\nint main()\n{\n    int mark;\n    cout << "Mark: ";\n    cin >> mark;\n    if (mark >= 90) cout << "A" << endl;\n    else if (mark >= 80) cout << "B" << endl;\n    else if (mark >= 50) cout << "Pass" << endl;\n    else cout << "Fail" << endl;\n    return 0;\n}\n',
    loop: '#include <iostream>\nusing namespace std;\n\nint main()\n{\n    int sum = 0;\n    for (int i = 1; i <= 10; i++)\n    {\n        cout << i << " ";\n        sum += i;\n    }\n    cout << endl << "Sum = " << sum << endl;\n    return 0;\n}\n',
    nested: '#include <iostream>\nusing namespace std;\n\nint main()\n{\n    int n = 5;\n    for (int i = 1; i <= n; i++)\n    {\n        for (int j = 1; j <= i; j++)\n            cout << "*";\n        cout << endl;\n    }\n    return 0;\n}\n',
    func: '#include <iostream>\n#include <cmath>\nusing namespace std;\n\nint square(int x)\n{\n    return x * x;\n}\n\nint main()\n{\n    cout << "square(7) = " << square(7) << endl;\n    cout << "sqrt(144) = " << sqrt(144) << endl;\n    cout << "pow(2, 8) = " << pow(2, 8) << endl;\n    return 0;\n}\n',
    rand: '#include <iostream>\n#include <cstdlib>\n#include <ctime>\nusing namespace std;\n\nint main()\n{\n    srand(time(0));\n    for (int i = 1; i <= 5; i++)\n        cout << rand() % 100 + 1 << " ";\n    cout << endl;\n    return 0;\n}\n'
  };

  var COMPILER_HTML =
    '<section class="panel" id="panel-compiler" aria-labelledby="tab-compiler">' +
    '<div class="lab-head"><h2>المحرّر والكومبايلر C++</h2>' +
    '<span class="en">Online C++ Compiler — GCC</span>' +
    '<div class="lab-meta"><span class="pill">ترجمة حقيقية</span><span class="pill">إدخال stdin</span><span class="pill">تصدير .cpp</span></div></div>' +
    '<div class="goal">اكتب كودك هنا وشغّله مباشرة. إذا برنامجك بيقرأ بـ <b>cin</b>، حط قيم الإدخال بخانة الإدخال قبل التشغيل (كل قيمة بمسافة أو سطر). زر <b>تصدير .cpp</b> بينزّل ملفك جاهزًا لفتحه بـ Visual Studio.</div>' +
    '<div class="ide"><div class="ide-bar">' +
    '<input type="text" id="filename" value="main.cpp" aria-label="اسم ملف الكود">' +
    '<select id="template" aria-label="قالب جاهز"><option value="">قالب جاهز…</option>' +
    '<option value="hello">Hello World</option><option value="io">إدخال وإخراج</option>' +
    '<option value="if">if / else</option><option value="loop">حلقة for</option>' +
    '<option value="nested">حلقات متداخلة — مثلث نجوم</option><option value="func">دوال + cmath</option>' +
    '<option value="rand">أرقام عشوائية</option></select>' +
    '<button class="btn primary" id="run" type="button">تشغيل ▶</button>' +
    '<button class="btn blue" id="download" type="button">تصدير .cpp</button>' +
    '<button class="btn" id="copycode" type="button">نسخ</button>' +
    '<button class="btn" id="clearcode" type="button">مسح</button>' +
    '</div>' +
    '<div class="symbols" id="symbols" aria-label="رموز سريعة للكتابة من التلفون"></div>' +
    '<div class="editor-wrap"><div class="gutter" id="gutter" aria-hidden="true"></div>' +
    '<div class="code-area"><pre id="hl" aria-hidden="true"></pre>' +
    '<textarea id="editor" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="محرر كود C++"></textarea>' +
    '</div></div></div>' +
    '<div class="io-grid"><div class="io-box"><label for="stdin">الإدخال (stdin) — قيم cin</label>' +
    '<textarea id="stdin" spellcheck="false" placeholder="مثال: 7 5"></textarea></div>' +
    '<div class="io-box"><label>المخرجات (Console)</label>' +
    '<div class="console" id="console"><span class="dim">نتيجة التشغيل بتظهر هنا…</span></div></div></div>' +
    '<div class="status" id="status"></div>' +
    '<h3 class="sec">كيف بيشتغل؟</h3>' +
    '<ul class="howto"><li>الألوان بتتحدث وانت بتكتب: كلمات مفتاحية، نصوص، أرقام، تعليقات، ودوال — مثل أي محرّر حقيقي.</li>' +
    '<li>زر <b>تشغيل</b> بيرسل الكود لخدمة Wandbox اللي بتترجمه بـ GCC وبتشغّله وبترجع المخرجات أو أخطاء الترجمة، فالتشغيل يحتاج إنترنت.</li>' +
    '<li>إذا البرنامج علّق بحلقة لانهائية، التشغيل بينقطع بعد المهلة — راجع شرط الحلقة وتحديث العداد.</li>' +
    '<li>على التلفون: شريط الرموز فوق المحرّر بيختصر كتابة الأقواس والعمليات. اسحب المحرّر أفقيًا لرؤية الأسطر الطويلة.</li>' +
    '<li>زر <b>تصدير .cpp</b> بينزّل الكود الحالي ملفًا بالاسم اللي كتبته.</li></ul>' +
    '</section>';

  window.COMPILER_HTML = COMPILER_HTML;

  var editor, hl, gutter, consoleEl, statusEl, stdinEl, runBtn, filenameEl;
  var running = false, controller = null, saveTimer = null, inited = false;

  function loadDraft() {
    try {
      var raw = localStorage.getItem('clab2-draft');
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (d && typeof d.code === 'string') return d;
    } catch (e) { }
    return null;
  }
  function saveDraft() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem('clab2-draft', JSON.stringify({
          code: editor.value, stdin: stdinEl.value, filename: filenameEl.value
        }));
      } catch (e) { }
    }, 350);
  }

  function refresh() {
    var code = editor.value;
    hl.innerHTML = window.highlightCpp(code) + '\n';
    var lines = code.split('\n').length, g = '';
    for (var i = 1; i <= lines; i++) g += '<div>' + i + '</div>';
    gutter.innerHTML = g;
    syncScroll();
  }
  function syncScroll() {
    hl.scrollTop = editor.scrollTop;
    hl.scrollLeft = editor.scrollLeft;
    gutter.scrollTop = editor.scrollTop;
  }
  function insertText(text) {
    var s = editor.selectionStart, e = editor.selectionEnd;
    editor.setRangeText(text, s, e, 'end');
    editor.focus();
    refresh();
  }
  function insertPair(open, close) {
    var s = editor.selectionStart, e = editor.selectionEnd;
    var selected = editor.value.slice(s, e);
    editor.setRangeText(open + selected + close, s, e, 'end');
    var caret = selected ? s + open.length + selected.length + close.length : s + open.length;
    editor.setSelectionRange(caret, caret);
    editor.focus();
    refresh();
  }

  function setStatus(html) { statusEl.innerHTML = html; }
  function setConsole(html) { consoleEl.innerHTML = html; }

  function request(compiler, code, stdin, signal) {
    return fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        compiler: compiler,
        code: code,
        stdin: stdin,
        options: 'warning',
        'compiler-option-raw': '-std=c++17'
      }),
      signal: signal
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function looksBusy(res) {
    var s = String((res && (res.compiler_error || '')) + ' ' + (res && (res.program_error || '')));
    return /catatonit|failed to fork|failed to spawn|Resource temporarily unavailable|internal server error|service unavailable/i.test(s);
  }

  function requestWithRetry(code, stdin, signal) {
    var seq = [['gcc-13.2.0', 0], ['gcc-13.2.0', 1], ['gcc-head', 0], ['gcc-head', 1]];
    function next(i) {
      if (i >= seq.length) {
        var e = new Error('busy');
        e.busy = true;
        return Promise.reject(e);
      }
      var wait = seq[i][1] ? 1500 : (i > 0 ? 600 : 0);
      return new Promise(function (resolve) { setTimeout(resolve, wait); })
        .then(function () { return request(seq[i][0], code, stdin, signal); })
        .then(function (res) {
          if (looksBusy(res)) return next(i + 1);
          return res;
        })
        .catch(function (err) {
          if (err && err.name === 'AbortError') throw err;
          return next(i + 1);
        });
    }
    return next(0);
  }

  function setRunning(on) {
    running = on;
    runBtn.disabled = false;
    runBtn.textContent = on ? 'إيقاف ■' : 'تشغيل ▶';
    runBtn.classList.toggle('danger', on);
  }

  function run() {
    if (running) {
      if (controller) controller.abort();
      return;
    }
    var code = editor.value;
    if (!code.trim()) { setStatus('المحرّر فارغ — اكتب كودًا أو اختر قالبًا جاهزًا أولًا.'); return; }
    controller = ('AbortController' in window) ? new AbortController() : null;
    var signal = controller ? controller.signal : undefined;
    var started = Date.now();
    var timer = controller ? setTimeout(function () { controller.abort(); }, 60000) : null;
    setRunning(true);
    setStatus('جاري الإرسال والترجمة…');
    setConsole('<span class="dim">جاري الترجمة والتشغيل على GCC…</span>');

    requestWithRetry(code, stdinEl.value, signal)
      .then(function (res) {
        if (timer) clearTimeout(timer);
        var secs = ((Date.now() - started) / 1000).toFixed(1);
        var out = '';
        var hasErr = false;
        if (res.compiler_error) {
          out += '<span class="err">' + escapeHtml(res.compiler_error) + '</span>';
          hasErr = true;
        }
        if (res.program_output) out += escapeHtml(res.program_output);
        if (res.program_error) {
          out += '<span class="err">' + escapeHtml(res.program_error) + '</span>';
          hasErr = true;
        }
        if (!out) out = '<span class="dim">(البرنامج اشتغل بدون أي مخرجات)</span>';
        setConsole(out);
        if (res.compiler_error) {
          setStatus('في أخطاء ترجمة — اقرأ أول خطأ وصلّحه ثم شغّل من جديد. (' + secs + ' ثانية)');
        } else if (String(res.status) !== '0' || res.signal) {
          setStatus('البرنامج وقف بخطأ أثناء التشغيل' + (res.signal ? ' (إشارة ' + escapeHtml(res.signal) + ')' : '') + '. (' + secs + ' ثانية)');
        } else {
          setStatus('<b>اشتغل بنجاح</b> خلال ' + secs + ' ثانية.');
        }
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        if (err && (err.name === 'AbortError' || /abort/i.test(String(err.message)))) {
          setConsole('<span class="err">تم إيقاف التشغيل.</span>');
          setStatus('أوقفت التشغيل. الكود باقي بالمحرّر.');
        } else if (err && err.busy) {
          setConsole('<span class="err">خدمة الترجمة مشغولة الآن (ضغط على السيرفر).</span>');
          setStatus('الخدمة العامة مشغولة — انتظر ثوانٍ واضغط تشغيل مرة ثانية. كودك محفوظ.');
        } else {
          setConsole('<span class="err">ما قدرنا نوصل لخدمة الترجمة.</span>');
          setStatus('تأكد من اتصال الإنترنت وحاول مرة ثانية. كودك محفوظ وتقدر تصدّره .cpp وتشغّله بـ Visual Studio.');
        }
      })
      .then(function () { if (timer) clearTimeout(timer); setRunning(false); });
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function exportCpp() {
    var name = (filenameEl.value || 'main.cpp').trim().replace(/[\\/:*?"<>|]/g, '-');
    if (!/\.cpp$/i.test(name)) name += '.cpp';
    var blob = new Blob([editor.value], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    setStatus('تم تصدير <b>' + escapeHtml(name) + '</b> — افتحه بـ Visual Studio أو سلّمه كما هو.');
  }

  var SYMBOLS = [
    ['{', 'pair'], ['}', 'close'], ['(', 'pair2'], [')', 'close2'], ['[]', 'brackets'], [';', 'plain'],
    ['<<', 'plain'], ['>>', 'plain'], ['cout << ', 'plain'], ['cin >> ', 'plain'], ['endl', 'plain'],
    ['"', 'pair'], ["'", 'char'], ['#include ', 'plain'], ['<', 'plain'], ['>', 'plain'],
    ['=', 'plain'], ['==', 'plain'], ['!=', 'plain'], ['&&', 'plain'], ['||', 'plain'],
    ['%', 'plain'], ['++', 'plain'], ['--', 'plain'], ['+=', 'plain'], ['//', 'plain'], ['\\n', 'plain']
  ];

  function buildSymbols() {
    var el = document.getElementById('symbols');
    el.innerHTML = SYMBOLS.map(function (s, i) {
      var label = s[0].replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return '<button class="sym" type="button" data-sym="' + i + '" aria-label="إدراج ' + label + '">' + label + '</button>';
    }).join('');
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.sym');
      if (!b) return;
      var item = SYMBOLS[+b.dataset.sym];
      var t = item[0];
      if (item[1] === 'pair') insertPair('{}', '');
      else if (item[1] === 'pair2') insertPair('()', '');
      else if (item[1] === 'brackets') insertPair('[', ']');
      else if (item[1] === 'char') insertPair("'", "'");
      else if (item[1] === 'close' || item[1] === 'close2') insertText(t);
      else if (t === '\\n') insertText('\n');
      else insertText(t);
    });
  }

  function loadIntoEditor(code, stdin, filename) {
    editor.value = code;
    stdinEl.value = stdin || '';
    if (filename) filenameEl.value = filename;
    refresh();
    saveDraft();
    if (window.showPanel) window.showPanel('compiler');
    setStatus('انحمل الكود بالمحرّر مع الإدخال. اضغط <b>تشغيل</b> لتجربته، وعدّل عليه براحتك.');
    setTimeout(function () {
      var edWrap = document.querySelector('.editor-wrap');
      if (edWrap) edWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
      editor.focus();
    }, 150);
  }

  function initCompiler() {
    if (inited) return;
    var ed = document.getElementById('editor');
    if (!ed) return;
    inited = true;
    editor = ed;
    hl = document.getElementById('hl');
    gutter = document.getElementById('gutter');
    consoleEl = document.getElementById('console');
    statusEl = document.getElementById('status');
    stdinEl = document.getElementById('stdin');
    runBtn = document.getElementById('run');
    filenameEl = document.getElementById('filename');

    buildSymbols();
    var draft = loadDraft();
    if (draft) {
      editor.value = draft.code;
      stdinEl.value = draft.stdin || '';
      if (draft.filename) filenameEl.value = draft.filename;
    } else {
      editor.value = TEMPLATES.hello;
    }
    refresh();

    editor.addEventListener('input', function () { refresh(); saveDraft(); });
    editor.addEventListener('scroll', syncScroll);
    editor.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        insertText('    ');
      } else if (e.key === 'Enter') {
        var pos = editor.selectionStart;
        var before = editor.value.slice(0, pos);
        var line = before.slice(before.lastIndexOf('\n') + 1);
        var indent = (line.match(/^\s*/) || [''])[0];
        if (/\{\s*$/.test(line)) indent += '    ';
        if (/^\s*\}\s*$/.test(line) && indent.length >= 4) indent = indent.slice(4);
        if (indent) { e.preventDefault(); insertText('\n' + indent); }
      } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault(); run();
      }
    });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && activePanelIsCompiler()) {
        e.preventDefault(); run();
      }
    });
    stdinEl.addEventListener('input', saveDraft);
    filenameEl.addEventListener('input', saveDraft);

    document.getElementById('template').addEventListener('change', function () {
      var v = this.value;
      if (v && TEMPLATES[v]) {
        editor.value = TEMPLATES[v];
        refresh(); saveDraft();
        setStatus('انحمل قالب <b>' + escapeHtml(v) + '</b> — عدّل عليه ثم شغّل.');
      }
      this.value = '';
    });
    document.getElementById('clearcode').addEventListener('click', function () {
      editor.value = ''; refresh(); saveDraft(); editor.focus();
      setStatus('المحرّر فضي. اكتب كودك أو اختر قالبًا.');
    });
    document.getElementById('copycode').addEventListener('click', function () {
      var btn = this;
      var done = function () { var o = btn.textContent; btn.textContent = 'اننسخ ✓'; setTimeout(function () { btn.textContent = o; }, 1200); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(editor.value).then(done).catch(done);
      } else done();
    });
    document.getElementById('download').addEventListener('click', exportCpp);
    runBtn.addEventListener('click', run);

    window.loadIntoEditor = loadIntoEditor;
    setStatus('جاهز. اضغط <b>تشغيل</b> لترجمة الكود وتنفيذه.');
  }

  function activePanelIsCompiler() {
    var p = document.getElementById('panel-compiler');
    return p && p.classList.contains('on');
  }

  window.initCompiler = initCompiler;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initCompiler(); });
  } else {
    initCompiler();
  }
})();
