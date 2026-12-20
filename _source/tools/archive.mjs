// Merge Abyss Lab's archive list into our data/index.json. Usage: node archive.mjs <abyssIndexHtml> <projectDir>
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const [htmlFile, ROOT] = process.argv.slice(2);
const SITE = path.join(ROOT, 'site');
const html = fs.readFileSync(htmlFile, 'utf8');

// cut out the array literal and evaluate it in an empty sandbox (literal data only)
const start = html.indexOf('var archiveItems = [');
if (start < 0) throw new Error('archiveItems not found');
const open = html.indexOf('[', start);
let depth = 0, end = open, inStr = null;
for (; end < html.length; end++) {
  const c = html[end];
  if (inStr) { if (c === '\\') end++; else if (c === inStr) inStr = null; continue; }
  if (c === '"' || c === "'" || c === '`') inStr = c;
  else if (c === '[') depth++;
  else if (c === ']' && --depth === 0) break;
}
const items = vm.runInNewContext('(' + html.slice(open, end + 1) + ')', Object.create(null), { timeout: 1000 });
console.log('abyss items:', items.length);

// keep the original data's types (strings) and fix a typo'd domain
for (const it of items) {
  it.img_urls = it.img_urls.map((u) => u.replace('uploadstatic.mihayo.com', 'uploadstatic.mihoyo.com'));
  for (const k of ['id', 'weight', 'type']) it[k] = String(it[k]);
}

// download images and point them at local copies
const toLocal = (u) => { const x = new URL(u); return 'res/' + x.hostname.split('.')[0] + decodeURIComponent(x.pathname); };
for (const it of items) {
  it.img_urls = await Promise.all(it.img_urls.map(async (u) => {
    if (!/^https?:/.test(u)) return u;
    const rel = toLocal(u), out = path.join(SITE, rel);
    if (!fs.existsSync(out)) {
      const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (!r.ok) { console.log('  FAILED', r.status, u); return u; }
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
    }
    return rel;
  }));
}

// merge: Abyss list first, then any of ours it lacks (matched by name)
const file = path.join(SITE, 'data', 'index.json');
const index = JSON.parse(fs.readFileSync(file, 'utf8'));
const ours = index.data.achievements;
const names = new Set(items.map((i) => i.name));
const extra = ours.filter((o) => !names.has(o.name));
index.data.achievements = [...items, ...extra];
fs.writeFileSync(file, JSON.stringify(index));
console.log('kept from ours:', extra.map((e) => e.name).join(', ') || '(none)');
console.log('total:', index.data.achievements.length, '|', index.data.achievements.map((a) => a.name).join(' '));
