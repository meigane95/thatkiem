// Vietnamese UI text. Usage: node i18n.mjs <siteDir>   (safe to re-run)
import fs from 'node:fs';
import path from 'node:path';

const SITE = process.argv[2];
const edits = {
  'bundle_42d1a298f2defda48b21.js': [
    ['"\\n          本故事纯属虚构，内文所提及的人名、地名、\\n          "', '"\\n          Câu chuyện hoàn toàn hư cấu. Tên người, địa danh,\\n          "'],
    ['"历史背景等均为艺术创作，与现实无关。\\n        "', '"bối cảnh lịch sử… đều là sáng tạo nghệ thuật, không liên quan đến thực tế.\\n        "'],
    ['"未检测到《崩坏3》游戏id，成就系统无法启用。\\n请舰长从游戏内打开本页面，以获得完整体验。"', '"Không thể mở mục này."'],
    ['"米游社崩坏3视觉小说"', '"Thần Châu Chiết Kiếm Lục"'],
    ['"神州折剑录全新开篇，点击观看，了解更多"', '"Visual novel Honkai Impact 3rd — bản tiếng Việt"'],
    ['"从头开始"', '"Bắt đầu"'],
    ['"最新章节"', '"Chương mới nhất"'],
    ['"继续阅读"', '"Đọc tiếp"'],
    ['"章节列表"', '"Danh sách chương"'],
    ['"画像馆"', '"Thư viện ảnh"'],
    ['"传略馆"', '"Thông tin"'],
    ['"本作容量较大，建议在WiFi环境下阅读"', '"Truyện có dung lượng lớn, nên đọc khi dùng Wi-Fi"'],
    ['"载入中... "', '"Đang tải... "'],
    ['"载入中..."', '"Đang tải..."'],
    ['"当前进度为空"', '"Chưa có bản lưu nào"'],
    ['"场景不存在"', '"Cảnh này không tồn tại"'],
  ],
  'vendors_042e733668c3b28027f8.js': [
    ['"确 认"', '"Xác nhận"'],
    ['"取 消"', '"Hủy"'],
    ['"数据加载中"', '"Đang tải dữ liệu"'],
    ['player:"玩家"', 'player:"Bạn"'],
  ],
  'index.html': [
    ['<title>视觉小说 神州折剑录</title>', '<title>Thần Châu Chiết Kiếm Lục</title>'],
  ],
};
for (const [file, pairs] of Object.entries(edits)) {
  const p = path.join(SITE, file);
  let s = fs.readFileSync(p, 'utf8');
  for (const [a, b] of pairs) {
    if (s.includes(a)) s = s.split(a).join(b);
    else if (!s.includes(b)) console.log('NOT FOUND in', file, ':', a);
  }
  fs.writeFileSync(p, s);
}
// let the Archive open without a miHoYo login
const idx = path.join(SITE, 'data', 'index.json');
const j = JSON.parse(fs.readFileSync(idx, 'utf8'));
j.data.is_login = 1;
fs.writeFileSync(idx, JSON.stringify(j));
console.log('done');
