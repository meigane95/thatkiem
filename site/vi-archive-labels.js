// Vietnamese labels beside the calligraphy name + subtitle baked into each "Thông tin" portrait.
// Keyed by portrait file; t = title box, s = subtitle box, in the 1920x1080 image's pixels (measured from alpha).
(function () {
  var L = {
    '2019110117575979756': { n: 'Xích Diên', t: [430, 107, 783, 345], s: [548, 404, 645, 435] },
    '2019101019273112230': { n: 'Lý Tố Thường', sub: 'Kiếm si thiếu nữ', t: [365, 96, 882, 355], s: [531, 401, 687, 438] },
    '2019101019273725732': { n: 'La Sát', t: [366, 118, 879, 343], s: [548, 404, 645, 435] },
    'b79784f0c6b61ce69e4b439bc1ff2e63': { n: 'Lâm Triều Vũ', sub: 'Chưởng môn Thái Hư', t: [327, 126, 909, 348], s: [528, 400, 683, 438] },
    'bce7ad7287d154995440f394096981b7': { n: 'Tô My', sub: 'Vô Song Tiên Tử', t: [424, 96, 784, 354], s: [529, 401, 684, 438] },
    '0de1f95892b7a060fbc79b67bbfb1bb4': { n: 'Lăng Sương', sub: 'Vô Thượng Tự Tại', t: [414, 99, 780, 347], s: [529, 401, 684, 438] },
    '62a05f242ddc0279035097d8d6b390a8': { n: 'Mã Phi Mã', sub: 'Bách Lý Trục Câu', t: [348, 114, 884, 342], s: [529, 401, 684, 438] },
    '6c26079086efaf47598b31b6b26c382e': { n: 'Tần Tố Y', sub: 'Nhiễm Hương Kiếm', t: [355, 113, 890, 357], s: [549, 400, 664, 438] },
    'ea8e58df69b8e6954a4a96bc33401650': { n: 'Lý Thân', sub: 'Ức Kiếm Thanh Tâm', t: [432, 96, 791, 355], s: [528, 401, 684, 438] },
    'adea27e6d3ffeb3a833d843801aad2dc': { n: 'Ảo Ảnh', sub: 'Lâm Triều Vũ', t: [419, 123, 787, 320], s: [548, 400, 665, 438] },
    '2019110818143018428': { n: '“Lão Ưng”', sub: 'Bang chủ Kim Sa', t: [346, 100, 879, 336], s: [528, 400, 683, 438] },
    '2019110117575118776': { n: '“Tiên Nhân”', sub: 'Xích Diên Chân Nhân', t: [346, 100, 879, 324], s: [528, 401, 684, 438] },
    'a5b288f29bd8046e99513bed2bda6c66': { n: '“Tiên Nhân”', sub: 'Xích Diên Chân Nhân', t: [346, 100, 879, 324], s: [528, 401, 684, 438] },
    '2020011015095381494': { n: 'La Sát', sub: 'Otto Apocalypse', t: [366, 118, 879, 343], s: [448, 400, 764, 438] },
    '2020011015141699216': { n: 'La Sát', t: [366, 118, 879, 343], s: [548, 404, 645, 435] },
    '9415432f5a17f3198db0c0ffc6a6af64': { n: 'Mã Phi Mã', sub: 'Bách Lý Trục Câu', t: [348, 114, 884, 342], s: [529, 401, 684, 438] },
    'a3a157d5b2ba6bcbeb68d29ae964a071': { n: 'Người Trong Mộng', sub: 'Kallen Kaslana', t: [348, 121, 879, 351], s: [469, 400, 744, 438] }
  };
  var css = document.createElement('style');
  css.textContent =
    '.vi-al{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:5}' +
    '.vi-al span{position:absolute;white-space:nowrap;transform:translateY(-50%);color:#4a2618}' +
    '.vi-al .vi-al-n{font-family:Charm,KaiTi,serif;text-shadow:0 0 6px rgba(255,255,255,.9)}' +
    '.vi-al .vi-al-s{font-family:"Be Vietnam Pro",Arial,sans-serif;font-weight:500;color:#43261f}';
  document.head.appendChild(css);

  function update() {
    var chara = document.querySelector('.archive__chara');
    var old = document.querySelector('.vi-al');
    if (!chara) { if (old) old.remove(); return; }
    var bg = chara.style.backgroundImage || '', key = null;
    for (var k in L) if (bg.indexOf(k) !== -1) { key = k; break; }
    var W = chara.offsetWidth, H = chara.offsetHeight;
    var ex = !!document.querySelector('.archive__ex');
    var sig = key + '|' + W + 'x' + H + '|' + ex;
    if (old && old.getAttribute('data-sig') === sig) return;
    if (old) old.remove();
    if (!key) return;
    var e = L[key], k2 = Math.max(W / 1920, H / 1080); // background-size:cover, position 0 0
    var box = document.createElement('div');
    box.className = 'vi-al'; box.setAttribute('data-sig', sig);
    var n = document.createElement('span');
    n.className = 'vi-al-n'; n.textContent = e.n;
    n.style.left = (e.t[2] + 28) * k2 + 'px';
    // the round "Hồi ức" button sits right of the title: lift the name above it
    n.style.top = (ex ? e.t[1] + 15 : (e.t[1] + e.t[3]) / 2 + 20) * k2 + 'px';
    n.style.fontSize = 60 * k2 + 'px';
    box.appendChild(n);
    if (e.sub) {
      var s = document.createElement('span');
      s.className = 'vi-al-s'; s.textContent = e.sub;
      s.style.left = (e.s[2] + 22) * k2 + 'px';
      s.style.top = (e.s[1] + e.s[3]) / 2 * k2 + 'px';
      s.style.fontSize = 24 * k2 + 'px';
      box.appendChild(s);
    }
    chara.parentNode.insertBefore(box, chara.nextSibling);
  }
  var queued = false;
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; update(); }); } }
  new MutationObserver(schedule).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'class'] });
  window.addEventListener('resize', schedule);
})();
