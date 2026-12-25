// Chương "Cập Nhật Từ Tác Giả": dựng từ các file _source/cap-nhat/01.txt, 02.txt, ...
//   node _source/tools/cap-nhat.mjs
// Mỗi file: dòng "Tên: ...", dòng "Giới thiệu: ...", dòng trống, rồi nội dung.
// Mỗi đoạn (cách nhau bằng dòng trống) là một lần bấm; xuống dòng trong đoạn được giữ nguyên.
// Lệnh hình ảnh, mỗi lệnh là một đoạn riêng (mã nhân vật 003 = Lâm Triều Vũ..., tên ảnh lấy trong resources.xml):
//   @hình 003 林朝雨-惊讶-标准-中景   hiện nhân vật, hoặc đổi biểu cảm nếu đang hiện; thêm left / right / center để chọn chỗ đứng
//   @ẩn 003                          ẩn nhân vật
//   @nói 003                         đoạn ngay sau là lời thoại, có bảng tên
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = path.join(ROOT, '_source', 'cap-nhat');
const ID = '201', NAME = 'Cập Nhật Từ Tác Giả';
const XML = 'data/cap-nhat.xml';
const BG = '太虚山', BGM = '游江湖';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Khung chữ chứa 3 dòng (khoảng 190 ký tự): đoạn dài hơn được tách ở cuối câu thành nhiều lần bấm.
const MAX = 190;
const split = (p) => {
  if (p.length <= MAX || p.includes('\n')) return [p];
  const out = [''];
  for (const s of p.split(/(?<=[.!?…]["”」』]?)\s+(?=[\p{Lu}"“「『])/u)) {
    const last = out[out.length - 1];
    if (last && last.length + 1 + s.length > MAX) out.push(s); else out[out.length - 1] = last ? last + ' ' + s : s;
  }
  return out.flatMap(cut);
};
// một câu vẫn quá dài: ngắt ở dấu phẩy / gạch ngang gần giữa câu nhất
const cut = (p) => {
  if (p.length <= MAX) return [p];
  const at = [...p.matchAll(/(?<=[,;:]| -|\.\.\.)\s+/g)].map((m) => m.index).sort((a, b) => Math.abs(a - p.length / 2) - Math.abs(b - p.length / 2))[0];
  return at ? [...cut(p.slice(0, at)), ...cut(p.slice(at).trim())] : [p];
};

const files = fs.readdirSync(SRC).filter((f) => /^\d+\.txt$/.test(f)).sort();
const items = files.map((f, i) => {
  const src = fs.readFileSync(path.join(SRC, f), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const cut = src.indexOf('\n\n');
  const head = cut < 0 ? src : src.slice(0, cut), body = cut < 0 ? '' : src.slice(cut);
  const get = (k) => (head.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm')) || [])[1]?.trim() || '';
  const paras = body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).flatMap((p, i, all) => {
    if (p.startsWith('@')) return [p];
    const say = i && all[i - 1].startsWith('@nói') ? all[i - 1] : '';
    return split(p).flatMap((x, j) => (say && j ? [say, x] : [x]));
  });
  if (!get('Tên') || !paras.length) throw new Error(f + ': thiếu tên hoặc nội dung');
  return { n: i + 1, scene: path.basename(f, '.txt'), name: get('Tên'), intro: get('Giới thiệu'), paras };
});

const text = (p, who) => {
  const lines = p.split('\n'), open = who ? `dialog chara="${who}"` : 'text', close = who ? 'dialog' : 'text';
  return lines.length === 1 ? `      <${open}>${esc(p)}</${close}>` : `      <${open}>\n${lines.map((l) => `        <p>${esc(l)}</p>`).join('\n')}\n      </${close}>`;
};
const RES = fs.readFileSync(path.join(ROOT, 'site', JSON.parse(fs.readFileSync(path.join(ROOT, 'site', 'data', 'index.json'), 'utf8')).data.xml_url), 'utf8');
const body = (t) => {
  const shown = new Set(); let who = '';
  return t.paras.map((p) => {
    if (!p.startsWith('@')) { const x = text(p, who); who = ''; return x; }
    const [cmd, id, img, pos = 'center'] = p.split(/\s+/);
    if (cmd === '@nói' && id) { who = id; return ''; }
    if (cmd === '@ẩn' && id) { shown.delete(id); return `      <motion chara="${id}" action="hide"/>`; }
    if (cmd === '@hình' && img) {
      if (!RES.includes(`id="${img}"`)) throw new Error(`${t.scene}: không có ảnh ${img}`);
      const first = !shown.has(id); shown.add(id);
      return first ? `      <motion chara="${id}" action="show" pos="${pos}" img="${img}"/>` : `      <motion chara="${id}" action="img_trans" img="${img}"/>`;
    }
    throw new Error(`${t.scene}: lệnh sai: ${p}`);
  }).filter(Boolean).join('\n');
};
const scenes = items.map((t) => `    <scene id="${t.scene}" title="${esc(t.name)}">
      <bgm id="${BGM}"/>
      <bg img="${BG}"/>
${body(t)}
      <event action="callback" name="end"/>
    </scene>`);
fs.writeFileSync(path.join(ROOT, 'site', XML), `<?xml version="1.0" encoding="utf-8"?>\n<data>\n  <scripts>\n${scenes.join('\n')}\n  </scripts>\n</data>\n`);

const file = path.join(ROOT, 'site', 'data', 'index.json');
const index = JSON.parse(fs.readFileSync(file, 'utf8'));
// order >= 100: đứng sau các hồi, không xen vào mạch "đọc tiếp hồi sau" / "Chương mới nhất"
const chapter = {
  id: ID, name: NAME, order: '102', type: '0', start_time: '2019-11-17 15:00:00', end_time: '2035-01-01 00:00:00', xml_url: XML, tips: '',
  parts: items.map((t) => ({ part_id: String(200 + t.n), scene_id: t.scene, order: String(t.n), background_url: '', intro: t.intro, name: t.name, status: '2', is_newest: '0' })),
};
index.data.chapters = [...index.data.chapters.filter((c) => c.id !== ID), chapter];
fs.writeFileSync(file, JSON.stringify(index));
console.log(`${NAME}: ${items.length} mục, ${items.reduce((a, t) => a + t.paras.filter((p) => !p.startsWith('@')).length, 0)} đoạn`);
