/* Spot-check the site's actual backend (Wandbox/GCC) against the stored
   outputs for representative programs. Run: node tools/verify-wandbox.cjs */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of fs.readdirSync(path.join(ROOT, 'data')).filter(f => /^lab-\d+\.js$/.test(f)).sort()) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'), sandbox, { filename: f });
}
const L = sandbox.window.LABS;

function norm(s) {
  return String(s == null ? '' : s).replace(/\r\n/g, '\n').split('\n')
    .map(l => l.replace(/[ \t]+$/, '')).join('\n').replace(/\s+$/, '');
}
function pick(labId, kind, idx) {
  const lab = L.find(l => l.id === labId);
  const arr = kind === 'exercises' ? lab.exercises : lab[kind];
  const it = arr[idx];
  return { code: kind === 'exercises' ? it.sol : it.code, stdin: it.stdin || '', out: it.out, label: it.t || it.h || it.q };
}
const keys = (process.argv.slice(2).length ? process.argv.slice(2) : ['2/explain/0', '2/explain/3', '8/explain/0', '8/exercises/2', '5/explain/0', '7/explain/0', '6/deeper/0'])
  .map(k => k.split('/'));

(async () => {
  for (const [labId, kind, idx] of keys) {
    const it = pick(+labId, kind, +idx);
    const res = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ compiler: 'gcc-13.2.0', code: it.code, stdin: it.stdin, options: 'warning', 'compiler-option-raw': '-std=c++17' })
    }).then(r => r.json());
    const actual = (res.compiler_error || '') + (res.program_output || '') + (res.program_error || '');
    const ok = !res.compiler_error && norm(actual) === norm(it.out);
    console.log((ok ? 'PASS ' : 'FAIL ') + labId + '/' + kind + '/' + idx + ' — ' + String(it.label).slice(0, 50));
    if (!ok) {
      console.log('  expected: ' + JSON.stringify(norm(it.out)));
      console.log('  actual  : ' + JSON.stringify(norm(actual).slice(0, 400)));
    }
    await new Promise(r => setTimeout(r, 2200));
  }
})();
