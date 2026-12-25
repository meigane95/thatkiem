// Point the app at local data instead of the dead API. Usage: node patch.mjs <siteDir>
import fs from 'node:fs';
import path from 'node:path';

const SITE = process.argv[2];
const f = path.join(SITE, 'bundle_42d1a298f2defda48b21.js');
let s = fs.readFileSync(f, 'utf8');
const swaps = [
  // API base -> local data folder (relative, so it works in any subfolder)
  ['t.apiBase="https://api.mihoyo.com/bh3-event-e20190831sword/api/"', 't.apiBase="data/"'],
  // chapter list -> static JSON file
  ['(0,a.get)("index",r({},s,{isPreview:n,isPublish:o}))', '(0,a.get)("index.json",{})'],
  ['(0,a.get)("index",{isPreview:n,isPublish:o})', '(0,a.get)("index.json",{})'],
  // achievements were saved on the server: no server now, just succeed
  ['(0,a.post)(n,{achievement_key:e})', 'Promise.resolve({})'],
  // hàng ghi công trên cùng màn hình chính
  ['return n("div",{staticClass:"home"},[', 'return n("div",{staticClass:"home"},[n("div",{staticClass:"credits"},[n("span",[e._v("Chuyển ngữ tiếng Việt: Meigane")]),n("span",[e._v("Chỉnh sửa hình ảnh: Suitohomu no Kitsune")]),n("span",[e._v("© miHoYo. All Rights Reserved")])]),'],
  // nút chọn tuổi trong "Thông tin" (trường "ages" trong index.json)
  ['charaStyle:function(){return this.current.img_urls&&', 'face:function(){return this.current.ages?this.current.ages[this.age]:this.current},charaStyle:function(){var e=this.face,t=e.moods;if(this.mood&&t)return{backgroundImage:"url("+t.src+this.mood+".png),url("+(e.img||e.img_urls[0])+")",backgroundPosition:t.x/100+"rem "+t.y/100+"rem,0 0",backgroundSize:t.w/100+"rem "+t.h/100+"rem,cover"};if(e.img)return{backgroundImage:"url("+e.img+")"};return this.current.img_urls&&'],
  ['return{page:1,pageNum:5,list:[],current:{}}', 'return{page:1,pageNum:5,list:[],current:{},age:0,mood:0}'],
  ['onSelect:function(e){this.current=e,this.$refs.intro.scrollTop=0}', 'setMood:function(e){var t=this.face.moods,n=t?t.n+1:1,r=(e+n)%n;this.mood=r,t&&[r+1,r-1].forEach((function(e){e=(e+n)%n,e&&((new Image).src=t.src+e+".png")}))},onSelect:function(e){this.current=e,this.age=0,this.setMood(0),(e.ages||[]).forEach((function(e){(new Image).src=e.img})),this.$refs.intro.scrollTop=0}'],
  ['n("div",{staticClass:"archive__chara",style:e.charaStyle}),', 'n("div",{staticClass:"archive__chara",style:e.charaStyle}),e.current.ages?n("div",{staticClass:"archive__ages",class:{"archive__ages--ex":e.hasEx}},e._l(e.current.ages,(function(t,r){return n("div",{key:r,staticClass:"archive__age",class:{"archive__age--on":r===e.age},on:{click:function(t){e.age=r,e.setMood(0)}}},[e._v(e._s(t.label))])})),0):e._e(),e.face.moods?n("div",{staticClass:"archive__moods"},[n("div",{staticClass:"archive__mood archive__mood--prev",on:{click:function(t){return e.setMood(e.mood-1)}}},[e._v("‹")]),n("div",{staticClass:"archive__mood-no"},[e._v("Biểu cảm "+e._s(e.mood+1)+"/"+e._s(e.face.moods.n+1))]),n("div",{staticClass:"archive__mood archive__mood--next",on:{click:function(t){return e.setMood(e.mood+1)}}},[e._v("›")])]):e._e(),'],
];
for (const [a, b] of swaps) {
  if (s.includes(b)) continue; // already patched
  const n = s.split(a).length - 1;
  if (n === 0) continue; // already patched
  if (n !== 1) throw new Error(`expected 1 match, got ${n}: ${a}`);
  s = s.replace(a, b);
}
fs.writeFileSync(f, s);

// share image in the page code -> local copy
for (const name of fs.readdirSync(SITE).filter((x) => x.endsWith('.js'))) {
  const p = path.join(SITE, name);
  const t = fs.readFileSync(p, 'utf8');
  const u = t.replace('https://uploadstatic.mihoyo.com/bh3/upload/event/201912/share_1576030133_4870.png',
    'res/uploadstatic/bh3/upload/event/201912/share_1576030133_4870.png');
  if (u !== t) fs.writeFileSync(p, u);
}
// (the vconsole <script> tag stays: the code removes it itself, and only loads it in debug mode)
console.log('patched');
