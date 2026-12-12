/* Content audit: structural completeness before shipping. */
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
const problems = [];
const counts = {};
for (const lab of L) {
  counts[lab.id] = { explain: lab.explain.length, deeper: lab.deeper.length, examples: lab.examples.length, exercises: lab.exercises.length, quiz: lab.quiz.length };
  if (!lab.explain.length) problems.push(`lab${lab.id}: no explain`);
  if (!lab.deeper.length) problems.push(`lab${lab.id}: no deeper`);
  if (!lab.examples.length) problems.push(`lab${lab.id}: no examples`);
  if (!lab.exercises.length) problems.push(`lab${lab.id}: no exercises`);
  if (!lab.quiz.length) problems.push(`lab${lab.id}: no quiz`);
  if (!lab.source) problems.push(`lab${lab.id}: no source`);
  const blocks = [].concat(lab.explain, lab.deeper, lab.examples.map(e => ({ code: e.code, out: e.out, varies: e.varies, h: e.t })));
  blocks.forEach((b, i) => {
    if (b.code && !b.out && !b.varies) problems.push(`lab${lab.id}: code block ${i} has no output`);
  });
  lab.exercises.forEach((e, i) => {
    if (!e.hint) problems.push(`lab${lab.id} ex${i}: no hint`);
    if (!e.sol) problems.push(`lab${lab.id} ex${i}: no solution`);
    if (!e.out && !e.varies) problems.push(`lab${lab.id} ex${i}: no out`);
  });
  lab.quiz.forEach((q, i) => {
    if (!q.q) problems.push(`lab${lab.id} q${i}: no text`);
    if (!q.why) problems.push(`lab${lab.id} q${i}: no why`);
    if (q.type === 'fill') {
      if (!Array.isArray(q.answers) || !q.answers.length) problems.push(`lab${lab.id} q${i}: fill without answers`);
    } else if (q.type === 'fix' || q.type === 'predict' || q.type === 'mcq' || !q.type) {
      if (!Array.isArray(q.opts) || q.opts.length < 2) problems.push(`lab${lab.id} q${i}: bad opts`);
      if (typeof q.a !== 'number' || q.a < 0 || q.a >= (q.opts || []).length) problems.push(`lab${lab.id} q${i}: bad answer index`);
      if (q.type === 'predict' && !q.code) problems.push(`lab${lab.id} q${i}: predict without code`);
      if (q.type === 'fix' && !q.code) problems.push(`lab${lab.id} q${i}: fix without code`);
    } else {
      problems.push(`lab${lab.id} q${i}: unknown type ${q.type}`);
    }
  });
  const types = lab.quiz.map(q => q.type || 'mcq');
  ['mcq', 'predict', 'fill', 'fix'].forEach(t => { if (!types.includes(t)) problems.push(`lab${lab.id}: quiz missing type ${t}`); });
}
console.log('COUNTS', JSON.stringify(counts));
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'NO PROBLEMS');
