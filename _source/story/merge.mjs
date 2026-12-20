// Merge out/chunk-*.json into vi.json and unify a few terms the parallel translators rendered differently.
// Run from _source/story:  node merge.mjs
import fs from 'node:fs';
const segs = JSON.parse(fs.readFileSync('segments.json', 'utf8'));
const zh = Object.fromEntries(segs.map((s) => [s.key, s.zh]));
const vi = {};
for (const f of fs.readdirSync('out').filter((f) => /^chunk-\d+\.json$/.test(f))) Object.assign(vi, JSON.parse(fs.readFileSync('out/' + f, 'utf8')));

// [Chinese term present in source, wrong Vietnamese variants, unified form]
const UNIFY = [
  ['侍母', [/thị mẫu/g, /vú nuôi/g], 'nhũ mẫu'],
  ['侍母', [/Thị mẫu/g, /Vú nuôi/g], 'Nhũ mẫu'],
  ['小马儿', [/Tiểu Mã nhi/g], 'Tiểu Mã'],
  ['崩坏', [/Băng Hoại/g, /băng hoại/g], 'Honkai'],
];
let changed = 0;
for (const [k, t] of Object.entries(vi)) {
  let n = t;
  for (const [term, bad, good] of UNIFY) if (zh[k]?.includes(term)) for (const re of bad) n = n.replace(re, good);
  if (n !== t) { vi[k] = n; changed++; }
}
const missing = segs.filter((s) => !vi[s.key]).map((s) => s.key);
fs.writeFileSync('vi.json', JSON.stringify(vi, null, 1));
console.log(`vi.json: ${Object.keys(vi).length}/${segs.length} segments, unified ${changed}, missing ${missing.length}`, missing.slice(0, 5));
