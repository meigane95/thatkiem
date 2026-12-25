// Story text: extract Chinese segments from the chapter scripts, and write translations back.
//   node _source/tools/story.mjs extract   -> _source/story/segments.json  (from the untouched copies)
//   node _source/tools/story.mjs apply     -> site chapter XMLs, using _source/story/vi.json  { key: "Vietnamese" }
// Keys look like "5:0123" = chapter id 5, segment 123 (stable, because we always start from the originals).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..', '..');
const SITE = path.join(ROOT, 'site');
const STORY = path.join(ROOT, '_source', 'story');
const ORIG = path.join(STORY, 'orig');
const CJK = /[\u4e00-\u9fff]/;
fs.mkdirSync(ORIG, { recursive: true });

const index = JSON.parse(fs.readFileSync(path.join(SITE, 'data', 'index.json'), 'utf8')).data;
// chapter 201 (Cập Nhật Từ Tác Giả) is built by cap-nhat.mjs, not translated
const chapters = index.chapters.filter((c) => c.id !== '201').map((c) => {
  const live = path.join(SITE, c.xml_url);
  const orig = path.join(ORIG, path.basename(c.xml_url));
  if (!fs.existsSync(orig)) fs.copyFileSync(live, orig); // first run: keep the Chinese original
  return { id: c.id, name: c.name, live, orig };
});

// Walk an XML string; call onText(text, ctx) for each text node and onAttr for scene titles.
// Returns the rebuilt string (callbacks return replacement or undefined).
function walk(xml, onText, onTitle) {
  let out = '', i = 0;
  const stack = [];
  let scene = '', sceneTitle = '';
  while (i < xml.length) {
    const lt = xml.indexOf('<', i);
    const text = xml.slice(i, lt < 0 ? xml.length : lt);
    if (text) {
      if (CJK.test(text)) {
        const parent = stack[stack.length - 1] || {};
        const dialog = [...stack].reverse().find((s) => s.tag === 'dialog');
        const r = onText(text, { tag: parent.tag, chara: dialog ? dialog.chara : '', scene, sceneTitle });
        out += r === undefined ? text : r;
      } else out += text;
    }
    if (lt < 0) break;
    const gt = xml.indexOf('>', lt);
    let tag = xml.slice(lt, gt + 1);
    const m = tag.match(/^<([a-zA-Z_][\w-]*)/);
    if (m && !tag.startsWith('</') && !tag.startsWith('<?')) {
      const name = m[1];
      const attr = (k) => (tag.match(new RegExp(`\\s${k}="([^"]*)"`)) || [])[1] || '';
      if (name === 'scene') {
        scene = attr('id'); sceneTitle = attr('title');
        if (CJK.test(sceneTitle)) {
          const r = onTitle(sceneTitle, { scene });
          if (r !== undefined) tag = tag.replace(`title="${sceneTitle}"`, `title="${r}"`);
        }
      }
      if (!tag.endsWith('/>')) stack.push({ tag: name, chara: attr('chara') });
    } else if (tag.startsWith('</')) stack.pop();
    out += tag;
    i = gt + 1;
  }
  return out;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');

const cmd = process.argv[2];
if (cmd === 'extract') {
  // speaker names come from resources.xml (already Vietnamese)
  const resXml = fs.readFileSync(path.join(SITE, new URL(index.xml_url, 'http://x/').pathname.slice(1)), 'utf8');
  const who = Object.fromEntries([...resXml.matchAll(/<c\s[^>]*>/g)].map((m) => [(m[0].match(/\sid="([^"]*)"/) || [])[1], (m[0].match(/\sname="([^"]*)"/) || [])[1]]));
  const segs = [];
  for (const c of chapters) {
    let n = 0;
    const xml = fs.readFileSync(c.orig, 'utf8');
    walk(xml,
      (text, ctx) => { segs.push({ key: `${c.id}:${String(n++).padStart(4, '0')}`, chapter: c.name, scene: ctx.scene, type: ctx.tag, speaker: ctx.chara ? (who[ctx.chara] || ctx.chara) : '', zh: text.trim() }); },
      (title, ctx) => { segs.push({ key: `${c.id}:t${ctx.scene}`, chapter: c.name, scene: ctx.scene, type: 'scene-title', speaker: '', zh: title }); });
  }
  fs.writeFileSync(path.join(STORY, 'segments.json'), JSON.stringify(segs, null, 1));
  const chars = segs.reduce((a, s) => a + (s.zh.match(/[\u4e00-\u9fff]/g) || []).length, 0);
  console.log(`${segs.length} segments, ${chars} Chinese chars -> _source/story/segments.json`);
} else if (cmd === 'apply') {
  const vi = JSON.parse(fs.readFileSync(path.join(STORY, 'vi.json'), 'utf8'));
  let done = 0, left = 0;
  for (const c of chapters) {
    let n = 0;
    const xml = fs.readFileSync(c.orig, 'utf8');
    const out = walk(xml,
      (text) => {
        const key = `${c.id}:${String(n++).padStart(4, '0')}`;
        const t = vi[key];
        if (!t || !t.trim()) { left++; return undefined; }
        done++;
        const lead = text.match(/^\s*/)[0], trail = text.match(/\s*$/)[0];
        return lead + esc(t.trim()) + trail;
      },
      (title, ctx) => { const t = vi[`${c.id}:t${ctx.scene}`]; if (!t) { left++; return undefined; } done++; return escAttr(t); });
    fs.writeFileSync(c.live, out);
  }
  console.log(`applied ${done} segments; still Chinese: ${left}`);
} else {
  console.log('usage: node _source/tools/story.mjs extract|apply');
}
