// Validate a translated chunk.  node check.mjs <chunk-XX>   (run from _source/story)
// Checks: every key translated, no Chinese left, formatting tokens and brackets preserved.
import fs from 'node:fs';
const id = process.argv[2];
const src = JSON.parse(fs.readFileSync(`chunks/${id}.json`, 'utf8'));
let out;
try { out = JSON.parse(fs.readFileSync(`out/${id}.json`, 'utf8')); } catch (e) { console.log('INVALID JSON in out/' + id + '.json: ' + e.message); process.exit(1); }
const count = (s, re) => (s.match(re) || []).length;
const problems = [];
for (const s of src) {
  const t = out[s.key];
  if (typeof t !== 'string' || !t.trim()) { problems.push(`${s.key}: missing`); continue; }
  if (/[\u4e00-\u9fff]/.test(t)) problems.push(`${s.key}: still has Chinese: ${t}`);
  const toks = (x) => (x.match(/\[[^\]]*\]/g) || []).join(' ');
  if (toks(s.zh) !== toks(t)) problems.push(`${s.key}: format tokens differ. zh: ${toks(s.zh)} | vi: ${toks(t)}`);
  for (const [name, re] of [['「', /「/g], ['」', /」/g], ['『', /『/g], ['』', /』/g], ['※', /※/g]]) {
    if (count(s.zh, re) !== count(t, re)) problems.push(`${s.key}: count of ${name} differs (${count(s.zh, re)} vs ${count(t, re)})`);
  }
}
const extra = Object.keys(out).filter((k) => !src.some((s) => s.key === k));
if (extra.length) problems.push('unknown keys: ' + extra.join(', '));
console.log(problems.length ? problems.length + ' problem(s):\n' + problems.join('\n') : `OK: ${src.length} segments`);
process.exit(problems.length ? 1 : 0);
