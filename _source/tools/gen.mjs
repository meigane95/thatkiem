// Build Vietnamese versions of the UI images that have Chinese text baked in.
// Usage: node gen.mjs <siteDir> <workDir> [--apply]
// Renders in headless Chrome (canvas), writes PNG/JPG to <workDir>/out and a preview sheet.
// With --apply: copies them into <siteDir>/images/vi/ and points the CSS at them.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const [SITE, WORK] = process.argv.slice(2);
const APPLY = process.argv.includes('--apply');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const CSS = ['1_8114989a72bef6369b39.css', 'bundle_45e555aebd332555da2e.css'];
const ORIG = path.join(WORK, 'orig'); // untouched CSS, so re-runs start clean
fs.mkdirSync(ORIG, { recursive: true });
for (const f of CSS) if (!fs.existsSync(path.join(ORIG, f))) fs.copyFileSync(path.join(SITE, f), path.join(ORIG, f));

// ---- collect the images in CSS order (same numbering as the earlier extraction)
const imgs = [];
for (const f of CSS) {
  const s = fs.readFileSync(path.join(ORIG, f), 'utf8');
  for (const m of s.matchAll(/([^{}]{0,120})\{[^{}]*?url\((?:data:image\/(png|gif);base64,([A-Za-z0-9+/=]+)|(images\/[^)]+))\)/g)) {
    imgs.push(m[3] ? { css: f, inline: m[3], mime: 'image/' + m[2] }
      : { css: f, file: m[4], mime: m[4].endsWith('.jpg') ? 'image/jpeg' : 'image/png' });
  }
}
const uri = (n) => { const i = imgs[n - 1]; return `data:${i.mime};base64,` + (i.inline || fs.readFileSync(path.join(SITE, i.file)).toString('base64')); };
const font = (p) => 'data:font/ttf;base64,' + fs.readFileSync(p).toString('base64');

// ---- what to make. n = image number, base = image to start from (default n)
const CIRCLE = { base: 12, kind: 'circle' };
const jobs = [
  { n: 4, ...CIRCLE, text: ['Lưu'] },
  { n: 5, ...CIRCLE, text: ['Tải'] },
  { n: 6, ...CIRCLE, text: ['Tua'] },
  { n: 7, ...CIRCLE, text: ['Tua'], active: true },
  { n: 8, ...CIRCLE, text: ['Tự', 'động'] },
  { n: 9, ...CIRCLE, text: ['Tự', 'động'], active: true },
  { n: 10, ...CIRCLE, text: ['Lịch', 'sử'] },
  { n: 11, ...CIRCLE, text: ['Ẩn'] },
  { n: 14, ...CIRCLE, text: ['Thoát'] },
  { n: 31, kind: 'stroke', erase: [84, 8, 140, 76], text: 'Xác nhận', size: 40 },
  { n: 59, base: 31, kind: 'stroke', erase: [84, 8, 140, 76], text: 'Xác nhận', size: 40 },
  { n: 32, kind: 'stroke', erase: [84, 8, 140, 76], text: 'Hủy', size: 44 },
  { n: 43, kind: 'stroke', erase: [36, 10, 140, 46], text: 'Đọc từ đây', size: 30 },
  { n: 46, kind: 'stroke', erase: [58, 10, 142, 56], text: 'Quay lại', size: 38, brush: true },
  { n: 47, kind: 'badge' },
  { n: 57, base: 57, kind: 'popup', title: '【Sắp ra mắt】', body: [] },
  { n: 58, base: 57, kind: 'popup', title: '【Kết thúc】', body: [
    'Chương mới nhất xin tạm dừng tại đây,', 'mời bạn đón chờ những phần tiếp theo.',
    'Cảm ơn bạn đã ủng hộ!', 'Nhấn 【Xác nhận】 để quay về màn hình chính.'] },
  { n: 29, base: 57, kind: 'popup', title: '【Tải】', body: [
    'Thao tác này sẽ tải bản 【Lưu】 gần nhất', 'và bỏ đi tiến độ hiện tại.', 'Bạn có chắc muốn tải không?'] },
  { n: 30, base: 57, kind: 'popup', title: '【Lưu】', body: [
    'Thao tác này sẽ lưu tiến độ hiện tại', 'và ghi đè lên bản 【Lưu】 trước đó.', 'Bạn có chắc muốn lưu không?'] },
  { n: 44, kind: 'bg', patch: [835, 75, 240, 135], from: [1190, 75], text: ['Chương'], at: [955, 140], size: 104, color: '#111' },
  { n: 49, kind: 'bg', patch: [790, 45, 370, 155], from: [400, 45], f: 12, text: ['Thư viện ảnh'], at: [958, 125], size: 80, color: '#111' },
  { n: 45, kind: 'bg', patch: [5, 0, 285, 290], from: [5, 340], f: 10, text: ['Thông', 'tin'], at: [148, 125], size: 88, color: '#f4efe6', lineH: 100 },
].map((j) => ({ ...j, base: j.base || j.n }));

const html = `<!doctype html><meta charset=utf-8><body><script>
const J=${JSON.stringify(jobs)}, U=${JSON.stringify(Object.fromEntries([...new Set(jobs.map((j) => j.base))].map((n) => [n, uri(n)])))};
const MIME=${JSON.stringify(Object.fromEntries(jobs.map((j) => [j.n, imgs[j.n - 1].mime])))};
const BRUSH="Charm", SANS="BVP";
const load=(s)=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s;});
function canvasOf(img){const c=document.createElement('canvas');c.width=img.width;c.height=img.height;c.getContext('2d').drawImage(img,0,0);return c;}
// average colour of a ring just outside a rectangle, skipping bright (text) pixels
function ringColor(ctx,x,y,w,h,pad=6){const d=ctx.getImageData(Math.max(0,x-pad),Math.max(0,y-pad),w+2*pad,h+2*pad).data,W=w+2*pad;let r=0,g=0,b=0,n=0;
 for(let i=0;i<d.length;i+=4){const px=(i/4)%W,py=Math.floor(i/4/W);const inside=px>=pad&&px<pad+w&&py>=pad&&py<pad+h;if(inside||d[i+3]<200)continue;const l=d[i]+d[i+1]+d[i+2];if(l>420)continue;r+=d[i];g+=d[i+1];b+=d[i+2];n++;}
 return n?[r/n,g/n,b/n]:[40,40,40];}
// fill a rectangle with a noisy flat colour, feathered edges
function eraseFill(ctx,x,y,w,h,col,f=5,noise=10,round=0.5){const o=document.createElement('canvas');o.width=w+4*f;o.height=h+4*f;const c=o.getContext('2d');
 const id=c.createImageData(o.width,o.height);for(let i=0;i<id.data.length;i+=4){const k=(Math.random()-.5)*noise;id.data[i]=col[0]+k;id.data[i+1]=col[1]+k;id.data[i+2]=col[2]+k;id.data[i+3]=255;}c.putImageData(id,0,0);
 const m=document.createElement('canvas');m.width=o.width;m.height=o.height;const mc=m.getContext('2d');mc.filter='blur('+f+'px)';mc.fillStyle='#000';mc.beginPath();mc.roundRect(2*f,2*f,w,h,Math.min(w,h)*round/2);mc.fill();
 c.globalCompositeOperation='destination-in';c.drawImage(m,0,0);ctx.drawImage(o,x-2*f,y-2*f);}
// copy a region of the same image over the text, feathered
function patch(ctx,src,[x,y,w,h],[sx,sy],f=18){const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d');c.drawImage(src,sx,sy,w,h,0,0,w,h);
 const m=document.createElement('canvas');m.width=w;m.height=h;const mc=m.getContext('2d');mc.filter='blur('+f+'px)';mc.fillStyle='#000';mc.fillRect(f*1.5,f*1.5,w-3*f,h-3*f);
 c.globalCompositeOperation='destination-in';c.drawImage(m,0,0);ctx.drawImage(o,x,y);}
function fit(ctx,t,fam,size,maxW,weight=''){let s=size;do{ctx.font=weight+' '+s+'px '+fam;}while(ctx.measureText(t).width>maxW&&--s>8);return s;}
function text(ctx,lines,cx,cy,o){const lh=o.lineH||o.size*1.05;const top=cy-lh*(lines.length-1)/2;ctx.textAlign='center';ctx.textBaseline='middle';
 lines.forEach((t,i)=>{fit(ctx,t,o.fam,o.size,o.maxW||9999,o.weight||'');const y=top+i*lh;
  if(o.shadow){ctx.save();ctx.shadowColor=o.shadow;ctx.shadowBlur=o.blur||4;ctx.fillStyle=o.color;ctx.fillText(t,cx,y);ctx.restore();}
  if(o.stroke){ctx.lineJoin='round';ctx.lineWidth=o.strokeW||4;ctx.strokeStyle=o.stroke;ctx.strokeText(t,cx,y);}
  ctx.fillStyle=o.color;ctx.fillText(t,cx,y);});}
(async()=>{
 await Promise.all([new FontFace(BRUSH,'url(${font(path.join(WORK, 'gf', 'Charm-Bold.ttf'))})').load(),new FontFace(SANS,'url(${font('D:/Font/Be_Vietnam_Pro/BeVietnamPro-Regular.ttf')})').load(),new FontFace(SANS,'url(${font('D:/Font/Be_Vietnam_Pro/BeVietnamPro-Bold.ttf')})',{weight:'700'}).load()]).then(fs=>fs.forEach(f=>document.fonts.add(f)));
 const out={};
 for(const j of J){const img=await load(U[j.base]);const cv=canvasOf(img),ctx=cv.getContext('2d');
  if(j.kind==='circle'){const cx=cv.width/2,cy=cv.height/2;const g=ctx.createRadialGradient(cx,cy,4,cx,cy,52);g.addColorStop(0,'#5b5b5b');g.addColorStop(.75,'#3e3e3e');g.addColorStop(1,'rgba(40,40,40,0)');
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,52,0,7);ctx.fill();
   const big=j.text.length===1;text(ctx,j.text,cx,cy+(big?2:4),{fam:BRUSH,size:big?(j.text[0].length>3?38:50):36,lineH:34,maxW:96,color:j.active?'#ffd36b':'#f3e4c0',stroke:'#1b1b1b',strokeW:5});}
  if(j.kind==='stroke'){const [x,y,w,h]=j.erase;eraseFill(ctx,x,y,w,h,ringColor(ctx,x,y,w,h),4,14);
   text(ctx,[j.text],x+w/2,y+h/2+1,{fam:j.brush?BRUSH:SANS,weight:j.brush?'':'700',size:j.size,maxW:w+30,color:'#fff'});}
  if(j.kind==='badge'){ctx.fillStyle='#050505';ctx.beginPath();ctx.ellipse(178,228,118,82,-.15,0,7);ctx.fill();
   eraseFill(ctx,70,150,230,150,[6,6,6],10,4,1);
   text(ctx,['Hồi ức'],180,232,{fam:BRUSH,size:78,maxW:220,color:'#fff'});}
  if(j.kind==='popup'){eraseFill(ctx,455,82,240,62,[0,0,0],4,0);
   text(ctx,[j.title],570,113,{fam:SANS,weight:'700',size:40,maxW:520,color:'#a8781d'});
   if(j.body.length){const lh=56;text(ctx,j.body,570,j.body.length===4?335:320,{fam:SANS,size:34,lineH:lh,maxW:800,color:'#111'});}}
  if(j.kind==='bg'){patch(ctx,canvasOf(img),j.patch,j.from,j.f||18);
   text(ctx,j.text,j.at[0],j.at[1],{fam:BRUSH,size:j.size,lineH:j.lineH,maxW:j.patch[2]+120,color:j.color});}
  out[j.n]=cv.toDataURL(MIME[j.n]==='image/jpeg'?'image/jpeg':'image/png',.92);}
 const p=document.createElement('pre');p.id='out';p.textContent=JSON.stringify(out);document.body.appendChild(p);
})();
</script>`;
const page = path.join(WORK, 'gen.html');
fs.writeFileSync(page, html);
const dom = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--virtual-time-budget=20000', '--dump-dom', 'file:///' + page.replace(/\\/g, '/')], { maxBuffer: 1 << 30 }).toString();
const m = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/);
if (!m) throw new Error('render failed:\n' + dom.slice(0, 500));
const out = JSON.parse(m[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"'));

const OUT = path.join(WORK, 'out');
fs.mkdirSync(OUT, { recursive: true });
const names = {};
for (const j of jobs) {
  const i = imgs[j.n - 1];
  const ext = i.mime === 'image/jpeg' ? 'jpg' : 'png';
  const name = i.file ? path.basename(i.file) : `inline-${String(j.n).padStart(2, '0')}.${ext}`;
  names[j.n] = name;
  fs.writeFileSync(path.join(OUT, name), Buffer.from(out[j.n].split(',')[1], 'base64'));
}
// preview sheet: original vs new
const rows = jobs.map((j) => `<div class=r><img src="${uri(j.n)}"><img src="out/${names[j.n]}"></div>`).join('');
fs.writeFileSync(path.join(WORK, 'preview.html'), `<!doctype html><style>body{margin:0;background:#8a8a8a;width:1600px}.r{display:flex;gap:20px;padding:6px;border-bottom:1px solid #555}img{max-width:780px;max-height:260px}</style>${rows}`);
console.log('rendered', Object.keys(out).length);

if (APPLY) {
  fs.mkdirSync(path.join(SITE, 'images', 'vi'), { recursive: true });
  const css = Object.fromEntries(CSS.map((f) => [f, fs.readFileSync(path.join(ORIG, f), 'utf8')]));
  // other style changes that must survive a re-run
  const B = 'bundle_45e555aebd332555da2e.css';
  css[B] = css[B]
    // custom main-menu background
    .replace(/(\.home\{position:relative;height:100%;background:url\()images\/bg\.7a33691a\.jpg/, '$1images/home-bg.jpg')
    // main menu: one line per item, wider, divider centred under the text
    .replace('.main-menu__item a,.main-menu__item span{display:block;font-size:.48rem;padding-top:.1rem;text-align:center;width:3.83rem;height:.87rem;',
      '.main-menu__item a,.main-menu__item span{display:block;font-size:.44rem;padding-top:0;line-height:.87rem;white-space:nowrap;text-align:center;width:4.81rem;height:.87rem;')
    .replace(/(\.main-menu__item:after\{content:"";position:absolute;bottom:-\.01rem;left:50%;)margin-left:\.3rem;/, '$1margin-left:0;');
  if (!css[B].includes('white-space:nowrap;text-align:center;width:4.81rem')) throw new Error('menu style not applied');
  for (const j of jobs) {
    const i = imgs[j.n - 1];
    fs.copyFileSync(path.join(OUT, names[j.n]), path.join(SITE, 'images', 'vi', names[j.n]));
    const from = i.file ? `url(${i.file})` : `url(data:${i.mime};base64,${i.inline})`;
    const to = `url(images/vi/${names[j.n]})`;
    if (!css[i.css].includes(from)) throw new Error('not found in css: image ' + j.n);
    css[i.css] = css[i.css].split(from).join(to);
  }
  for (const f of CSS) fs.writeFileSync(path.join(SITE, f), css[f]);
  console.log('applied to', SITE);
}
