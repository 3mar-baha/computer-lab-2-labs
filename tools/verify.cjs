/*
 * Verification lever for every C++ program shown on the site.
 * Loads data/lab-*.js, compiles each full program with the local g++, runs it
 * with its declared stdin, and compares stdout against the `out` field.
 *
 *   node tools/verify.cjs            report only
 *   node tools/verify.cjs --write    rewrite `out` (and stdin) with real values
 *   node tools/verify.cjs --only 5   restrict to one lab
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const os = require('os');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const WRITE = args.includes('--write');
const onlyIdx = args.indexOf('--only');
const ONLY = onlyIdx >= 0 ? Number(args[onlyIdx + 1]) : null;
const TIMEOUT = 8000;
const STDIN = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/stdin.json'), 'utf8'));

function loadLabs() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const dir = path.join(ROOT, 'data');
  for (const f of fs.readdirSync(dir).filter(f => /^lab-\d+\.js$/.test(f)).sort()) {
    vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), sandbox, { filename: f });
  }
  return sandbox.window.LABS;
}

function norm(s) {
  return String(s == null ? '' : s)
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map(l => l.replace(/[ \t]+$/, ''))
    .join('\n')
    .replace(/\s+$/, '');
}

function items(lab) {
  const out = [];
  const kinds = [
    ['explain', lab.explain],
    ['deeper', lab.deeper],
    ['examples', lab.examples],
    ['exercises', lab.exercises]
  ];
  for (const [kind, arr] of kinds) {
    (arr || []).forEach((it, i) => {
      const code = kind === 'exercises' ? it.sol : it.code;
      if (!code) return;
      out.push({
        key: `${lab.id}/${kind}/${i}`,
        label: kind === 'examples' ? it.t : kind === 'exercises' ? it.q.slice(0, 60) : (it.h || '').slice(0, 60),
        kind, index: i, code,
        stdin: STDIN[`${lab.id}/${kind}/${i}`] != null ? STDIN[`${lab.id}/${kind}/${i}`] : (it.stdin || ''),
        out: it.out || '',
        varies: !!it.varies || /\brand\s*\(|\btime\s*\(/.test(code),
        interactive: !!it.interactive,
        needsStdin: /\bcin\s*>>|getline\s*\(/.test(code),
        ref: it
      });
    });
  }
  return out;
}

const labs = loadLabs().filter(l => !ONLY || l.id === ONLY);
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'labverify-'));
const results = [];
let n = 0;

for (const lab of labs) {
  for (const it of items(lab)) {
    n++;
    const base = path.join(work, 'p' + n);
    const cpp = base + '.cpp';
    const exe = base + '.exe';
    fs.writeFileSync(cpp, it.code, 'utf8');
    const res = { key: it.key, lab: lab.id, kind: it.kind, label: it.label, needsStdin: it.needsStdin, stdin: it.stdin, expected: it.out, varies: it.varies, interactive: it.interactive };
    if (it.interactive) { res.status = 'interactive'; results.push(res); continue; }
    try {
      execFileSync('g++', ['-std=c++17', '-O0', '-w', '-o', exe, cpp], { timeout: TIMEOUT * 2, stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (e) {
      res.status = 'compile_error';
      res.detail = String(e.stderr || e.message).split('\n').filter(Boolean).slice(0, 4).join(' | ');
      results.push(res);
      continue;
    }
    let stdout = '';
    try {
      stdout = execFileSync(exe, [], { input: it.stdin, timeout: TIMEOUT, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
      res.status = 'run_ok';
    } catch (e) {
      res.status = 'run_error';
      res.detail = String(e.stderr || e.message).split('\n').filter(Boolean).slice(0, 3).join(' | ');
      stdout = String(e.stdout || '');
    }
    res.actual = stdout;
    const same = norm(stdout) === norm(it.out);
    res.match = same;
    if (it.varies) res.status = res.status === 'run_ok' ? 'varies' : res.status;
    else if (res.status === 'run_error') { /* keep run_error */ }
    else if (!same) res.status = 'mismatch';
    else res.status = 'ok';
    results.push(res);
  }
}

const summary = {};
for (const r of results) summary[r.status] = (summary[r.status] || 0) + 1;
fs.mkdirSync(path.join(ROOT, 'work/verify'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'work/verify/report.json'), JSON.stringify(results, null, 2));

console.log('SUMMARY', JSON.stringify(summary));
for (const r of results) {
  if (r.status === 'ok' || r.status === 'varies') continue;
  console.log('\n### ' + r.status.toUpperCase() + ' ' + r.key + ' — ' + r.label + (r.needsStdin ? ' [cin]' : ''));
  if (r.detail) console.log('  detail: ' + r.detail.slice(0, 300));
  if (r.status === 'mismatch') {
    console.log('  expected: ' + JSON.stringify(norm(r.expected).slice(0, 260)));
    console.log('  actual  : ' + JSON.stringify(norm(r.actual).slice(0, 260)));
  }
}

/* ---------- serializers (same style as tools/build-data.cjs) ---------- */
function tpl(s) {
  return '`' + String(s).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
}
function js(v, indent = 0) {
  const pad = '  '.repeat(indent);
  if (v === null) return 'null';
  if (typeof v === 'boolean' || typeof v === 'number') return String(v);
  if (typeof v === 'string') {
    if (v.includes('\n') || v.length > 70) return tpl(v);
    return JSON.stringify(v);
  }
  if (Array.isArray(v)) {
    if (!v.length) return '[]';
    return '[\n' + v.map(x => pad + '  ' + js(x, indent + 1)).join(',\n') + '\n' + pad + ']';
  }
  const keys = Object.keys(v);
  if (!keys.length) return '{}';
  return '{\n' + keys.map(k => pad + '  ' + JSON.stringify(k) + ': ' + js(v[k], indent + 1)).join(',\n') + '\n' + pad + '}';
}

if (WRITE) {
  let changed = 0;
  for (const r of results) {
    if (!r.actual || r.status === 'compile_error' || r.status === 'run_error') continue;
    const lab = labs.find(l => l.id === r.lab);
    const it = items(lab).find(x => x.key === r.key);
    if (!it) continue;
    const real = r.actual.replace(/\r\n/g, '\n').replace(/\s+$/, '');
    const target = r.varies ? '' : real;
    if (it.ref.out !== target) { it.ref.out = target; changed++; }
    if (r.varies && it.ref.varies !== true) { it.ref.varies = true; changed++; }
    if (it.needsStdin && it.ref.stdin !== it.stdin) { it.ref.stdin = it.stdin; changed++; }
  }
  for (const lab of labs) {
    const body = js(lab, 0);
    const content = `/* Lab ${lab.id} — ${lab.title}\n   المصدر: ملفات المختبر المرفقة. المخرجات محققة محليًا بـ g++ ثم على المحرّر. */\nwindow.LABS = window.LABS || [];\nwindow.LABS.push(${body});\n`;
    fs.writeFileSync(path.join(ROOT, 'data', `lab-${lab.id}.js`), content, 'utf8');
  }
  console.log('WRITE mode: ' + changed + ' field(s) updated across ' + labs.length + ' lab file(s).');
}
