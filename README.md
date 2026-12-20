# Thần Châu Chiết Kiếm Lục — bản tiếng Việt

Bản sao tĩnh của visual novel 神州折剑录 (Honkai Impact 3rd), giao diện dịch sang tiếng Việt.
Mọi hình ảnh, âm thanh và nội dung truyện thuộc về miHoYo. Dự án phi thương mại của fan.

- `site/` — trang web tĩnh, deploy thẳng thư mục này (không cần build).
- `_source/` — dữ liệu gốc, bản dịch và script:
  - `vi-chapters.json` + `apply-vi-chapters.mjs` — tên chương, giới thiệu.
  - `vi-extras.mjs` — tên nhân vật, mục Thông tin.
  - `tools/` — script tải trang, vẽ ảnh nút tiếng Việt (`gen.mjs`), dịch giao diện (`i18n.mjs`), máy chủ thử (`serve.mjs`).

Chạy thử: `node _source/tools/serve.mjs site` rồi mở http://localhost:8787

Đăng trang: GitHub Pages, tự động qua `.github/workflows/pages.yml` (đăng thư mục `site/` mỗi khi đẩy lên nhánh `main`).
Ảnh PNG đã được nén không mất dữ liệu; bản gốc nằm ngoài kho.
