// Mirror novel-7swords into a static folder. Usage: node mirror.mjs <projectDir>
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.argv[2];
const SITE = path.join(ROOT, 'site');
const BASE = 'https://webstatic.mihoyo.com/bh3/event/novel-7swords/';
const UA = { 'User-Agent': 'Mozilla/5.0' };
const failed = [];

async function get(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(120000) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return Buffer.from(await r.arrayBuffer());
    } catch (e) { if (i === tries - 1) throw e; }
  }
}
async function save(url, rel) {
  const out = path.join(SITE, rel);
  if (fs.existsSync(out) && fs.statSync(out).size > 0) return true;
  try {
    const buf = await get(url);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, buf);
    return true;
  } catch (e) { failed.push(url + '  ' + e.message); return false; }
}
async function pool(items, n, fn) {
  let i = 0, done = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const it = items[i++]; await fn(it); if (++done % 50 === 0) console.log(`  ${done}/${items.length}`); }
  }));
}

// remote URL -> local path under site/
const URL_RE = /(?:https?:)?\/\/(?:uploadstatic|act-webstatic|webstatic)\.mihoyo\.com\/[^\s"'<>()\\]+/g;
const toLocal = (u) => {
  const x = new URL(u.startsWith('//') ? 'https:' + u : u);
  return 'res/' + x.hostname.split('.')[0] + decodeURIComponent(x.pathname);
};

// 1. Page shell
console.log('== page shell');
const shell = ['index.html', '1_8114989a72bef6369b39.css', 'bundle_45e555aebd332555da2e.css',
  'vendors_042e733668c3b28027f8.js', 'bundle_42d1a298f2defda48b21.js', '9a2bae3f17828a85774e.worker.js',
  'medias/bgm.f512dc75.mp3'];
for (const f of shell) await save(BASE + f, f);
const cssRefs = new Set();
for (const f of shell.filter((f) => f.endsWith('.css'))) {
  const css = fs.readFileSync(path.join(SITE, f), 'utf8');
  for (const m of css.matchAll(/url\(["']?((?:images|fonts|medias)\/[^"')?#]+)/g)) cssRefs.add(m[1]);
}
console.log(`  ${cssRefs.size} css assets`);
await pool([...cssRefs], 8, (r) => save(BASE + r, r));

// 2. Story data
console.log('== story data');
const index = JSON.parse(fs.readFileSync(path.join(ROOT, '_source', 'index.json'), 'utf8'));
const xmlUrls = [index.data.xml_url, ...index.data.chapters.map((c) => c.xml_url)];
const remote = new Set();
const texts = {};
for (const u of xmlUrls) {
  const txt = (await get(u)).toString('utf8');
  texts[u] = txt;
  for (const m of txt.matchAll(URL_RE)) remote.add(m[0].replace(/&amp;/g, '&'));
}
const indexTxt = JSON.stringify(index);
for (const m of indexTxt.matchAll(URL_RE)) if (!xmlUrls.includes(m[0])) remote.add(m[0]);
remote.add('https://uploadstatic.mihoyo.com/bh3/upload/event/201912/share_1576030133_4870.png');
// strip query strings for download/local path
const assets = [...new Set([...remote].map((u) => u.split('?')[0]))];
console.log(`  ${assets.length} media files`);
await pool(assets, 8, (u) => save(u.startsWith('//') ? 'https:' + u : u, toLocal(u)));

// 3. Rewrite data to local paths
const rewrite = (s) => s.replace(URL_RE, (u) => toLocal(u.split('?')[0]));
for (const u of xmlUrls) {
  const out = path.join(SITE, toLocal(u));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, rewrite(texts[u]));
}
fs.mkdirSync(path.join(SITE, 'data'), { recursive: true });
fs.writeFileSync(path.join(SITE, 'data', 'index.json'), rewrite(indexTxt));

fs.writeFileSync(path.join(ROOT, '_source', 'failed.txt'), failed.join('\n'));
console.log(`== done. failed: ${failed.length}`);
failed.slice(0, 20).forEach((f) => console.log('  ' + f));
