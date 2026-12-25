// Apply vi-chapters.json to site/data/index.json. Usage (from D:\novel-7swords): node _source/apply-vi-chapters.mjs
import fs from 'node:fs';

const vi = JSON.parse(fs.readFileSync(new URL('./vi-chapters.json', import.meta.url), 'utf8'));
const file = new URL('../site/data/index.json', import.meta.url);
const index = JSON.parse(fs.readFileSync(file, 'utf8'));
const d = index.data;
const missing = [];
d.name = vi.novel_name;
for (const c of d.chapters) {
  if (c.id === '201') continue; // built by tools/cap-nhat.mjs
  const t = vi.chapters[c.id];
  if (t) Object.assign(c, t); else missing.push('chapter ' + c.id);
  for (const p of c.parts) {
    const u = vi.parts[p.part_id];
    if (u) Object.assign(p, u); else missing.push('part ' + p.part_id);
  }
}
fs.writeFileSync(file, JSON.stringify(index));
console.log(missing.length ? 'no translation for: ' + missing.join(', ') : 'all chapters and parts translated');
