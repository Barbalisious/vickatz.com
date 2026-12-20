// The question at the top of the page: how many arrangements in this home.
// 1 shows the single-arrangement view (planner.js); 2–4 show the household view (layers.js).
// Arrangement 1 is the same plan in both: it moves across on every switch.
(()=>{
const KEY='custody-count-next';
const $=id=>document.getElementById(id);
if(!window.CPS||!window.CPL)return;
let n=1;
try{n=+localStorage.getItem(KEY)||1}catch(e){}
if(window.CP_SHARED_N)n=window.CP_SHARED_N; // opened from a household share link
if(window.CP_SHARED_1)n=1; // opened from a single-arrangement share link
const track=p=>{try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:'custody-he-'+p,title:p,event:true})}catch(e){}};
// a plan exists once something was chosen or painted, so the "which parent is your home" question is worth asking
const hasPlan=p=>p.preset!=='blank'||Object.keys(p.edits).length||Object.keys(p.tpl).length||p.swap;

function show(){
  $('m1').hidden=n>1;$('mN').hidden=n===1;
  document.querySelectorAll('.cnt [data-n]').forEach(b=>b.setAttribute('aria-checked',+b.dataset.n===n));
  $('cnt-l').innerHTML=(n===1?'לשמות ההורים, לתאריך ההתחלה ולחגים: ':'לשמות הסידורים, למודלים ולחגים: ')+'<button type="button" class="linkbtn" id="cnt-set">התאמה אישית</button>';
  try{localStorage.setItem(KEY,n)}catch(e){}
}
function setN(m){
  if(m===n)return;
  if(n===1&&m>1){const p=CPS.get();CPL.fromSingle(p,hasPlan(p));CPL.setCount(m)}
  else if(n>1&&m===1){CPS.load(CPL.toSingle())}
  else CPL.setCount(m);
  n=m;show();track('count-'+m);
}
document.querySelector('.cnt').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b)setN(+b.dataset.n)});
document.querySelector('.cnt').addEventListener('keydown',e=>{const d={ArrowLeft:1,ArrowDown:1,ArrowRight:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const m=Math.min(4,Math.max(1,n+d));setN(m);document.querySelector('.cnt [data-n="'+m+'"]').focus()});
$('cnt-l').addEventListener('click',e=>{if(e.target.id==='cnt-set')(n===1?CPS:CPL).openSettings()});
// removing an arrangement in the settings changes the count
document.addEventListener('cp-count',e=>{n=e.detail;if(n===1){CPS.load(CPL.toSingle())}show()});
if(n>1&&CPL.kids.length!==n)CPL.setCount(n);
show();
})();
