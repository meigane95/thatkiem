// Excel round-trip for all Vietnamese text.
//   node _source/tools/excel.mjs export [file.xlsx]   -> writes the workbook (default: D:\novel-7swords\ban-dich.xlsx)
//   node _source/tools/excel.mjs import [file.xlsx]   -> reads your edits back, rebuilds the site text
// Only the "Tiếng Việt" column is read on import. Don't change the "Mã" column or delete rows.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import ExcelJS from 'exceljs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..', '..');
const S = (...p) => path.join(ROOT, '_source', ...p);
const SITE = path.join(ROOT, 'site');
const readJSON = (p, d) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : d);
const [cmd, fileArg] = process.argv.slice(2);
const FILE = fileArg || path.join(ROOT, 'ban-dich.xlsx');
const run = (script, ...args) => console.log(execFileSync(process.execPath, [S(script), ...args], { encoding: 'utf8' }).trim());

const SHEETS = {
  story: 'Truyện', chapters: 'Chương', archive: 'Thông tin', names: 'Tên nhân vật', ui: 'Giao diện',
};

async function exportBook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Thần Châu Chiết Kiếm Lục';
  const addSheet = (name, cols, rows, note) => {
    const ws = wb.addWorksheet(name, { views: [{ state: 'frozen', ySplit: 1 }] });
    ws.columns = cols;
    ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    ws.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF43261F' } };
    for (const r of rows) ws.addRow(r);
    ws.eachRow((row, i) => { if (i > 1) row.alignment = { wrapText: true, vertical: 'top' }; });
    const vi = cols.findIndex((c) => c.key === 'vi') + 1;
    ws.getColumn(vi).fill = undefined;
    ws.eachRow((row, i) => { if (i > 1) row.getCell(vi).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF8E1' } }; });
    ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: cols.length } };
    if (note) ws.getCell('A1').note = note;
    return ws;
  };

  // 1. story
  const segs = readJSON(S('story', 'segments.json'), []);
  const vi = readJSON(S('story', 'vi.json'), {});
  const typeName = { dialog: 'Thoại', p: 'Đoạn', text: 'Dẫn truyện', mono: 'Độc thoại', notification: 'Thông báo', 'scene-title': 'Tiêu đề cảnh' };
  addSheet(SHEETS.story, [
    { header: 'Mã', key: 'key', width: 11 }, { header: 'Chương', key: 'chapter', width: 22 }, { header: 'Cảnh', key: 'scene', width: 7 },
    { header: 'Loại', key: 'type', width: 12 }, { header: 'Nhân vật', key: 'speaker', width: 16 },
    { header: 'Tiếng Trung', key: 'zh', width: 55 }, { header: 'Tiếng Việt', key: 'vi', width: 75 },
  ], segs.map((s) => ({ ...s, type: typeName[s.type] || s.type, vi: vi[s.key] || '' })),
  'Chỉ sửa cột Tiếng Việt. Giữ nguyên các ký hiệu [\\s], [em …], [/em], 「」『』※.');

  // 2. chapters (Chinese from the original chapter list)
  const zhIdx = readJSON(S('index.json')).data;
  const viCh = readJSON(S('vi-chapters.json'));
  const chRows = [{ key: 'novel', field: 'Tên truyện', zh: zhIdx.name, vi: viCh.novel_name }];
  for (const c of zhIdx.chapters) {
    chRows.push({ key: `ch:${c.id}`, field: 'Tên chương', zh: c.name, vi: viCh.chapters[c.id]?.name || '' });
    chRows.push({ key: `ch:${c.id}:tips`, field: 'Lời hẹn chương sau', zh: c.tips, vi: viCh.chapters[c.id]?.tips || '' });
    for (const p of c.parts) {
      chRows.push({ key: `part:${p.part_id}`, field: 'Tên phần', zh: p.name, vi: viCh.parts[p.part_id]?.name || '' });
      chRows.push({ key: `part:${p.part_id}:intro`, field: 'Giới thiệu phần', zh: p.intro, vi: viCh.parts[p.part_id]?.intro || '' });
    }
  }
  addSheet(SHEETS.chapters, [{ header: 'Mã', key: 'key', width: 16 }, { header: 'Mục', key: 'field', width: 18 },
    { header: 'Tiếng Trung', key: 'zh', width: 60 }, { header: 'Tiếng Việt', key: 'vi', width: 70 }], chRows);

  // 3. archive + 4. names: current Vietnamese comes from the live site data
  const live = readJSON(path.join(SITE, 'data', 'index.json')).data.achievements;
  const zhArch = readJSON(S('archive-zh.json'));
  const archRows = [];
  for (const a of live) {
    archRows.push({ key: `${a.id}:name`, field: 'Tên', zh: zhArch[a.id]?.name || '', vi: a.name });
    archRows.push({ key: `${a.id}:desc`, field: 'Mô tả', zh: zhArch[a.id]?.desc || '', vi: a.desc });
  }
  addSheet(SHEETS.archive, [{ header: 'Mã', key: 'key', width: 9 }, { header: 'Mục', key: 'field', width: 8 },
    { header: 'Tiếng Trung', key: 'zh', width: 70 }, { header: 'Tiếng Việt', key: 'vi', width: 90 }], archRows);

  const { NAMES } = await import(new URL('file:///' + S('vi-extras.mjs').replace(/\\/g, '/') + '?noapply'));
  const names = { ...NAMES, ...readJSON(S('vi-names.json'), {}) };
  addSheet(SHEETS.names, [{ header: 'Tiếng Trung', key: 'zh', width: 18 }, { header: 'Tiếng Việt', key: 'vi', width: 26 }],
    Object.entries(names).map(([zh, v]) => ({ zh, vi: v })));

  // 5. UI
  const ui = readJSON(S('vi-ui.json'));
  addSheet(SHEETS.ui, [{ header: 'Mã', key: 'key', width: 6 }, { header: 'Tiếng Trung', key: 'zh', width: 40 }, { header: 'Tiếng Việt', key: 'vi', width: 60 }],
    ui.map((u, i) => ({ key: i + 1, zh: u.zh, vi: u.vi })),
    'Chữ vẽ trong ảnh (nút tròn, hộp thoại, tiêu đề nền) không nằm ở đây: sửa trong _source/tools/gen.mjs.');

  await wb.xlsx.writeFile(FILE);
  console.log('exported ->', FILE);
}

async function importBook() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(FILE);
  const cellText = (v) => {
    if (v == null) return '';
    if (typeof v === 'object') { if (v.richText) return v.richText.map((t) => t.text).join(''); if (v.text) return String(v.text); if (v.result != null) return String(v.result); }
    return String(v);
  };
  const rows = (name) => {
    const ws = wb.getWorksheet(name);
    if (!ws) return [];
    const head = ws.getRow(1).values.map((h) => cellText(h));
    const out = [];
    ws.eachRow((row, i) => { if (i === 1) return; const o = {}; head.forEach((h, c) => { if (h) o[h] = cellText(row.getCell(c).value).replace(/\r\n/g, '\n'); }); out.push(o); });
    return out;
  };

  // story
  const vi = {};
  for (const r of rows(SHEETS.story)) if (r['Mã'] && r['Tiếng Việt'].trim()) vi[r['Mã']] = r['Tiếng Việt'];
  fs.writeFileSync(S('story', 'vi.json'), JSON.stringify(vi, null, 1));

  // chapters
  const viCh = readJSON(S('vi-chapters.json'));
  for (const r of rows(SHEETS.chapters)) {
    const k = r['Mã'], v = r['Tiếng Việt'];
    if (k === 'novel') viCh.novel_name = v;
    let m;
    if ((m = k.match(/^ch:(\d+)(:tips)?$/))) { viCh.chapters[m[1]] ??= {}; viCh.chapters[m[1]][m[2] ? 'tips' : 'name'] = v; }
    if ((m = k.match(/^part:(\d+)(:intro)?$/))) { viCh.parts[m[1]] ??= {}; viCh.parts[m[1]][m[2] ? 'intro' : 'name'] = v; }
  }
  fs.writeFileSync(S('vi-chapters.json'), JSON.stringify(viCh, null, 2));

  // archive + names
  const arch = {};
  for (const r of rows(SHEETS.archive)) { const [id, f] = r['Mã'].split(':'); (arch[id] ??= {})[f] = r['Tiếng Việt']; }
  fs.writeFileSync(S('vi-archive.json'), JSON.stringify(arch, null, 1));
  const names = {};
  for (const r of rows(SHEETS.names)) if (r['Tiếng Trung']) names[r['Tiếng Trung']] = r['Tiếng Việt'];
  fs.writeFileSync(S('vi-names.json'), JSON.stringify(names, null, 1));

  // UI: replace the previously applied Vietnamese with the new text
  const ui = readJSON(S('vi-ui.json'));
  const jsq = (s) => JSON.stringify(s).slice(1, -1);
  for (const r of rows(SHEETS.ui)) {
    const u = ui[Number(r['Mã']) - 1];
    if (!u || r['Tiếng Việt'] === u.vi || !r['Tiếng Việt']) continue;
    const f = path.join(SITE, u.file);
    const src = fs.readFileSync(f, 'utf8');
    const from = '"' + jsq(u.vi), to = '"' + jsq(r['Tiếng Việt']);
    if (!src.includes(from)) { console.log('UI text not found, skipped:', u.vi); continue; }
    fs.writeFileSync(f, src.split(from).join(to));
    u.vi = r['Tiếng Việt'];
  }
  fs.writeFileSync(S('vi-ui.json'), JSON.stringify(ui, null, 2));

  run('apply-vi-chapters.mjs');
  run('vi-extras.mjs');
  run(path.join('tools', 'story.mjs'), 'apply');
  console.log('imported <-', FILE, '\nNext: check http://localhost:8787, then: git add -A && git commit -m "..." && git push');
}

if (cmd === 'export') await exportBook();
else if (cmd === 'import') await importBook();
else console.log('usage: node _source/tools/excel.mjs export|import [file.xlsx]');
