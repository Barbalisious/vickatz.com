// Several arrangements in one household calendar (the "our home" view) of the custody planner.
// Lives on the same page as planner.js; ids are prefixed with L-.
{
const DAY=864e5,MAX=4,KEY='custody-multi-next-v2';
const flip=w=>w==='a'?'b':'a';
const WD=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'],WEEKEND=[5,6];
const PRE={
  '223':['2-2-3 · מעבר כל 2–3 ימים','הרבה מעברים ורצפים קצרים.',(d,w)=>{const o=['a','a','b','b','a','a','a'][d];return w?flip(o):o}],
  '2255':['2-2-5-5 · ימים קבועים, סופ״ש ארוך לסירוגין','יומיים פה, יומיים שם, ורצף של 5 ימים לסירוגין.',(d,w)=>d<=1?'a':d<=3?'b':(w?'b':'a')],
  '3443':['3-4-4-3 · חצי שבוע בכל בית','רצפים של 3 ו-4 ימים.',(d,w)=>d<(w?4:3)?'a':'b'],
  '2354':['2-3-5-4 · סופ״ש לסירוגין, רצפים ארוכים','מחזור של שבועיים, 4 מעברים בכל מחזור.',(d,w)=>[['a','a','b','b','b','a','a'],['a','a','a','b','b','b','b']][w][d]],
  'week':['שבוע-שבוע','מעבר אחד בשבוע.',(d,w)=>w?'b':'a'],
  'eow':['סופ״ש לסירוגין בבית שלנו','בכל השבוע בבית השני, וכל סופ״ש שני אצלנו.',(d,w)=>!w&&d>=5?'a':'b'],
  'home':['תמיד אצלנו','הילד גר בבית הזה כל הזמן.',()=>'a'],
  'blank':['לוח ריק · צביעה ידנית','כל הימים בבית השני. נקודת התחלה לצביעה ידנית.',()=>'b']
};
const iso=t=>new Date(t).toISOString().slice(0,10);
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const now=new Date(),TODAY=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
const off=(t,ws)=>(new Date(t).getUTCDay()-ws+7)%7;
const $=id=>document.getElementById('L-'+id),ROOT=document.getElementById('mN');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wkStart=iso(TODAY-off(TODAY,0)*DAY);
const DEF={ws:0,view:-1,cycle:true,hol:['jewish','school'],y:now.getFullYear(),m:now.getMonth(),kids:[
  {c:0,name:'',start:wkStart,preset:'blank',swap:false,edits:{},tpl:{}},
  {c:1,name:'',start:wkStart,preset:'blank',swap:false,edits:{},tpl:{}}
],spare:[]};
let st=JSON.parse(JSON.stringify(DEF));
try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);if(Array.isArray(o.kids)&&o.kids.length)st=Object.assign(st,o)}}catch(e){}
if(!Array.isArray(st.hol))st.hol=DEF.hol.slice();
if(typeof st.cycle!=='boolean')st.cycle=true;
st.kids.forEach(k=>{if(!k.tpl||typeof k.tpl!=='object')k.tpl={}});
if(!Array.isArray(st.spare))st.spare=[];
const HOL=window.CPH||null;
const track=p=>{try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:'custody-layers-'+p,title:p,event:true})}catch(e){}};
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)}
// share link: the whole household lives in the #fragment, which browsers never send to a server
const okTpl=o=>{const r={};if(o&&typeof o==='object')for(const x in o)if(/^(1?\d|2[0-7])$/.test(x)&&(o[x]==='a'||o[x]==='b'))r[x]=o[x];return r};
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
if(location.hash.startsWith('#h=')){
  try{const o=dec(location.hash.slice(3));
    if(Array.isArray(o.k)&&o.k.length&&o.k.length<=MAX){
      st.kids=o.k.map((k,i)=>({c:[0,1,2,3].includes(k.c)?k.c:i,name:String(k.n||'').slice(0,20),start:/^\d{4}-\d\d-\d\d$/.test(k.s)?k.s:wkStart,preset:PRE[k.p]?k.p:'week',swap:!!k.w,edits:k.e&&typeof k.e==='object'?k.e:{},tpl:okTpl(k.t),us:k.u==='b'?'b':'a'}));st.spare=[];window.CP_SHARED_N=st.kids.length;
      st.ws=o.ws===1?1:0;if(Array.isArray(o.h))st.hol=o.h;st.view=-1;st.cycle=false;setTimeout(()=>toast('נפתח לוח ששותף בקישור'),300);track('open-shared')}
  }catch(e){setTimeout(()=>toast('הקישור לא תקין, נטען הלוח האחרון'),300)}
  history.replaceState(null,'',location.pathname+location.search);
}
let hist=[],fm=null,fk=[],on=[]; // on: arrangements shown; empty = all
const active=()=>!!fm||fk.length>0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const push=()=>{hist.push(JSON.stringify(st.kids));if(hist.length>60)hist.shift();$('undo').disabled=false};
const kname=(k,i)=>k.name.trim()||('סידור '+['א׳','ב׳','ג׳','ד׳'][i]);
const init=(k,i)=>(k.name.trim()[0]||String(i+1));

// per arrangement, three layers: the pattern (pbase), the regular schedule painted in the sample month (k.tpl: 28 days that repeat),
// and one-off date changes painted in the calendar (k.edits). The sample month shows the regular schedule only.
const kanchor=k=>{const s=parse(k.start);return s-off(s,st.ws)*DAY};
const idx=(k,t)=>((Math.round((t-kanchor(k))/DAY)%28)+28)%28;
function pbase(k,t){const n=Math.round((t-kanchor(k))/DAY),w=((Math.floor(n/7)%2)+2)%2,d=((n%7)+7)%7;const o=(PRE[k.preset]||PRE.week)[2](d,w);return k.swap?flip(o):o}
const base=(k,t)=>(k.tpl&&k.tpl[idx(k,t)])||pbase(k,t);
const whoR=(k,t)=>k.edits[iso(t)]||base(k,t);
const anchor=()=>kanchor(st.kids[0]);
const who=(k,t)=>st.cycle?base(k,t):whoR(k,t);
const range=()=>{if(st.cycle){const a=anchor();return [a,a+27*DAY]}return [Date.UTC(st.y,st.m,1),Date.UTC(st.y,st.m+1,0)]};
const holOn=()=>HOL&&!st.cycle&&st.hol.length;
const home=t=>st.kids.map(k=>who(k,t)==='a');
const kind=t=>{const h=home(t),n=h.filter(Boolean).length;return n===h.length?'all':n===0?'none':'some'};
const match=t=>fm?kind(t)===fm:fk.every(j=>st.kids[j]&&who(st.kids[j],t)==='a');
const isWE=t=>WEEKEND.includes(new Date(t).getUTCDay());
const dd=n=>n===0?'–':n===1?'יום אחד':n===2?'יומיים':n+' ימים';

function renderCal(){
  const [first,last]=range(),start=first-off(first,st.ws)*DAY,cells=Math.ceil(((last-start)/DAY+1)/7)*7;
  const t0=st.cycle?'חודש לדוגמה (4 שבועות)':new Date(first).toLocaleDateString('he-IL',{month:'long',year:'numeric',timeZone:'UTC'});
  $('mtitle').textContent=t0;$('ptitle').textContent=st.cycle?'4 השבועות במספרים':t0+' במספרים';
  $('v-cyc').setAttribute('aria-pressed',st.cycle);$('v-cal').setAttribute('aria-pressed',!st.cycle);
  $('nav').hidden=st.cycle;
  on=on.filter(j=>j<st.kids.length);if(on.length===st.kids.length)on=[];
  st.view=on.length===1?on[0]:-1;
  const solo=st.view>=0,shownAll=!on.length;
  $('views').innerHTML=st.kids.map((c,j)=>'<button data-v="'+j+'" aria-pressed="'+(shownAll||on.includes(j))+'" style="--kc:var(--k'+c.c+')"><i></i>'+esc(kname(c,j))+'</button>').join('');
  // first visit (nothing set yet): all switches look off; once there is a plan, "all shown" looks like all on
  const hasPlan=st.kids.some(k=>k.preset!=='blank'||Object.keys(k.edits).length||Object.keys(k.tpl).length);
  $('views').querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',on.includes(+b.dataset.v)||(shownAll&&hasPlan)));
  const setLink=' להוספת סידור או לשינוי שמות: <button class="linkbtn" id="open-set">התאמה אישית</button>';
  $('howto').style.removeProperty('--kc');
  if(solo){const c=st.kids[st.view];$('howto').style.setProperty('--kc','var(--k'+c.c+')');
    $('howto').innerHTML='עורכים את <b>'+esc(kname(c,st.view))+'</b>. סמנו בלחיצה את הימים שבהם הילדים בסידור הזה נמצאים אצלכם. '+(st.cycle?'בחודש לדוגמה משנים את הסידור הקבוע, והשינוי חוזר כל 4 שבועות.':'בלוח השנה משנים רק את התאריך שנלחץ.')+' לחיצה נוספת על הסידור מחזירה את כל הסידורים.'}
  else if(st.ask!=null&&st.kids[0]){const n=st.ask;$('howto').innerHTML='מי מההורים ב<b>'+esc(kname(st.kids[0],0))+'</b> הוא הבית שלכם? <button class="linkbtn" data-us="a">'+esc(n[0])+'</button> · <button class="linkbtn" data-us="b">'+esc(n[1])+'</button>'}
  else if(shownAll)$('howto').innerHTML='לחצו על הסידור הנבחר כדי לערוך אותו. כשהוא דולק, סמנו בלחיצה את הימים שבהם הילדים בסידור הזה נמצאים אצלכם.'+setLink;
  else $('howto').innerHTML='מוצגים רק הסידורים הדלוקים. כדי לערוך, השאירו סידור אחד דולק. כיבוי של כל הסידורים מחזיר את כולם.';
  $('grid').classList.toggle('solo',solo);
  $('reset').textContent=st.cycle?'חזרה למודל':'מחיקת השינויים בתאריכים';
  const shown=shownAll?st.kids.map((_,j)=>j):on.slice().sort();
  let h=[0,1,2,3,4,5,6].map(i=>'<div class="wd" role="columnheader">'+WD[(st.ws+i)%7]+'</div>').join('');
  for(let i=0;i<cells;i++){
    const t=start+i*DAY,k=iso(t),inM=st.cycle||new Date(t).getUTCMonth()===st.m;
    const bars=shown.map(j=>{const c=st.kids[j];return '<span class="lbar'+(who(c,t)==='a'?' in':'')+'" style="--kc:var(--k'+c.c+')"></span>'}).join('');
    const inNames=shown.filter(j=>who(st.kids[j],t)==='a').map(j=>kname(st.kids[j],j));
    const dl=(st.cycle?'יום '+(i+1):new Date(t).toLocaleDateString('he-IL',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}))+', '+(inNames.length?'בבית: '+inNames.join(', '):'אין ילדים בבית')+(holOn()?(()=>{const x=HOL.day(t,st.hol);return (x.tags.length?', '+x.tags.join(', '):'')+(x.vac?', חופשה':'')})():'');
    const cls='lday'+(inM?'':' out')+(t===TODAY&&!st.cycle?' today':'')+(solo&&!st.cycle&&st.kids[st.view].edits[k]&&st.kids[st.view].edits[k]!==base(st.kids[st.view],t)?' ed':'')+(active()&&!match(t)?' dim':'')+(holOn()&&HOL.day(t,st.hol).vac?' hv':'');
    const hd=holOn()?HOL.day(t,st.hol):null;
    const inner='<span class="top-r"><span class="n">'+(st.cycle?i+1:new Date(t).getUTCDate())+'</span>'+(hd&&hd.tags.length?'<span class="hol">'+esc(hd.tags[0])+'</span>':'')+'</span><span class="bars">'+bars+'</span>';
    h+=solo?'<button class="'+cls+'" role="gridcell" data-t="'+t+'" aria-label="'+esc(dl)+'">'+inner+'</button>':'<div class="'+cls+'" role="gridcell" aria-label="'+esc(dl)+'">'+inner+'</div>';
  }
  $('grid').innerHTML=h;holList(first,last);stats(first,last);save();
}

function holList(first,last){
  const el=$('hlist');
  if(!holOn()){el.hidden=true;el.innerHTML='';return}
  const L=HOL.list(first,last,st.hol);el.hidden=false;
  el.innerHTML='<p class="hl-t">חגים וחופשות החודש</p>'+(L.length?'<ul>'+L.map(r=>'<li class="'+(r.vac?'v':'m')+'"><span class="hk" aria-hidden="true"></span><b dir="ltr">'+r.when+'</b> '+esc(r.name)+'</li>').join('')+'</ul>':'<p class="hl-e">אין החודש חגים או חופשות מהסוגים שנבחרו.</p>')+
    (st.hol.includes('school')&&last>HOL.schoolUntil?'<p class="hl-e">חופשות בית הספר מעודכנות עד סוף שנת הלימודים תשפ״ז.</p>':'');
}
function stats(first,last){
  const cnt={all:0,some:0,none:0},we={all:0,none:0},kids=st.kids.map(()=>0);let ho=0,ho2=0;
  const run={all:0,none:0};let cur=null,len=0,rs=0;
  const close=end=>{if((cur==='all'||cur==='none')&&end>=first&&rs<=last)run[cur]=Math.max(run[cur],len)};
  for(let t=first-14*DAY;t<=last+14*DAY;t+=DAY){
    const kd=kind(t);
    if(kd===cur)len++;else{close(t-DAY);cur=kd;len=1;rs=t}
    if(t<first||t>last)continue;
    cnt[kd]++;if(isWE(t)&&kd!=='some')we[kd]++;
    let n=0;st.kids.forEach((k,j)=>{const w=who(k,t);if(w==='a')kids[j]++;if(w!==who(k,t-DAY))n++});
    if(n)ho++;if(n>1)ho2++;
  }
  close(last+14*DAY);
  $('s-all').textContent=cnt.all;$('s-some').textContent=cnt.some;$('s-none').textContent=cnt.none;
  $('s-runall').textContent=dd(run.all);$('s-runnone').textContent=dd(run.none);
  $('s-weall').textContent=we.all;$('s-wenone').textContent=we.none;$('s-ho').textContent=ho;$('s-ho2').textContent=ho2;
  const tot=(last-first)/DAY+1;
  $('s-kids').innerHTML=st.kids.map((k,j)=>'<div class="kbtn"><span><i class="kd" style="--kc:var(--k'+k.c+')"></i>'+esc(kname(k,j))+' בבית</span><b>'+kids[j]+' מתוך '+tot+'</b></div>').join('');
  ROOT.querySelectorAll('.big [data-m]').forEach(b=>b.setAttribute('aria-pressed',fm===b.dataset.m));
  let mc=0;for(let t=first;t<=last;t+=DAY)if(match(t))mc++;
  $('fbar').hidden=!active();
  if(active()){const lbl=fm?{all:'כולם בבית',some:'חלק מהילדים בבית',none:'אין ילדים בבית'}[fm]:fk.map(j=>kname(st.kids[j],j)).join(' + ')+' בבית';$('fcount').textContent=lbl+': '+mc+' ימים'}
}

function renderKids(){
  const opts=Object.entries(PRE).map(([v,p])=>'<option value="'+v+'">'+esc(p[0])+'</option>').join('');
  $('klist').innerHTML=st.kids.map((k,j)=>'<div class="kcard" style="--kc:var(--k'+k.c+')" data-j="'+j+'">'+
    '<div class="krow"><label>שם הילד או הילדים<input data-f="name" maxlength="20" placeholder="'+esc(kname({name:''},j))+'" value="'+esc(k.name)+'"></label>'+(st.kids.length>2?'<button class="cbtn rm" data-rm="'+j+'" aria-label="הסרת '+esc(kname(k,j))+'">הסרה</button>':'')+'</div>'+
    '<label>הסידור<select data-f="preset">'+opts+'</select></label>'+
    '<p class="pdesc">'+esc(PRE[k.preset][1]).replace(/(\d(?:-\d)+)/g,'<span class="mn" dir="ltr">$1</span>')+'</p>'+
    '<div class="krow"><label>תחילת הסידור<input type="date" data-f="start" value="'+k.start+'"></label>'+
    '<label>השבוע הראשון<select data-f="swap"><option value="0">מתחיל אצלנו</option><option value="1">מתחיל בבית השני</option></select></label></div>'+
    '</div>').join('')+'';
  st.kids.forEach((k,j)=>{const c=$('klist').querySelector('[data-j="'+j+'"]');c.querySelector('[data-f=preset]').value=k.preset;c.querySelector('[data-f=swap]').value=k.swap?'1':'0'});
}

$('klist').addEventListener('input',e=>{const c=e.target.closest('.kcard');if(!c||e.target.dataset.f!=='name')return;st.kids[+c.dataset.j].name=e.target.value;renderCal()});
$('klist').addEventListener('change',e=>{
  const c=e.target.closest('.kcard'),f=e.target.dataset.f;if(!c||!f||f==='name')return;
  const k=st.kids[+c.dataset.j];push();
  if(f==='preset'){k.preset=e.target.value;k.edits={};k.tpl={};renderKids()}
  if(f==='start'&&e.target.value)k.start=e.target.value;
  if(f==='swap'){k.swap=e.target.value==='1';k.edits={};k.tpl={}}
  renderCal();
});
$('klist').addEventListener('click',e=>{
  const rm=e.target.dataset.rm;if(rm!==undefined){push();st.kids.splice(+rm,1);fk=[];on=[];renderKids();renderCal();document.dispatchEvent(new CustomEvent('cp-count',{detail:st.kids.length}))}
});
ROOT.querySelector('.panel').addEventListener('click',e=>{
  const m=e.target.closest('[data-m]'),k=e.target.closest('[data-fk]');
  if(m){fm=fm===m.dataset.m?null:m.dataset.m;fk=[]}
  else if(k){const j=+k.dataset.fk;fm=null;fk=fk.includes(j)?fk.filter(x=>x!==j):[...fk,j].sort()}
  else if(e.target.id==='fclear'){fm=null;fk=[]}
  else return;
  renderCal();
});
// first press isolates an arrangement (and opens it for editing); later presses add or remove arrangements; switching the last one off shows all again
$('views').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=+b.dataset.v;
  on=!on.length?[v]:on.includes(v)?on.filter(x=>x!==v):[...on,v];renderCal()});
$('howto').addEventListener('click',e=>{
  const u=e.target.dataset.us;if(u){const k=st.kids[0];if(u!==(k.us||'a')){flipK(k);k.us=u}k.usSet=true;st.ask=null;renderKids();renderCal();return}
  if(e.target.id!=='L-open-set')return;const d=$('settings');d.open=true;d.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})});
$('grid').addEventListener('click',e=>{
  const b=e.target.closest('button.lday');if(!b||st.view<0)return;
  const k=st.kids[st.view],t=+b.dataset.t,key=iso(t),tgt=flip(who(k,t));push();
  if(st.cycle){const i=idx(k,t);if(tgt===pbase(k,t))delete k.tpl[i];else k.tpl[i]=tgt}
  else if(tgt===base(k,t))delete k.edits[key];else k.edits[key]=tgt;
  renderCal();$('grid').querySelector('button.lday[data-t="'+t+'"]')?.focus();
});
$('prev').onclick=()=>{st.m--;if(st.m<0){st.m=11;st.y--}renderCal()};
$('next').onclick=()=>{st.m++;if(st.m>11){st.m=0;st.y++}renderCal()};
$('today').onclick=()=>{st.cycle=false;st.y=now.getFullYear();st.m=now.getMonth();renderCal()};
$('v-cyc').onclick=()=>{st.cycle=true;renderCal();track('sample-month')};
$('v-cal').onclick=()=>{st.cycle=false;renderCal()};
$('undo').onclick=()=>{const p=hist.pop();if(p)st.kids=JSON.parse(p);$('undo').disabled=!hist.length;renderKids();renderCal()};
$('reset').onclick=()=>{push();(st.view>=0?[st.kids[st.view]]:st.kids).forEach(k=>{if(st.cycle)k.tpl={};else k.edits={}});renderCal()};
$('ws').value=st.ws;$('ws').onchange=e=>{push();st.ws=+e.target.value;renderCal()};
if(HOL){
  $('holsel').innerHTML=Object.entries(HOL.groups).map(([k,g])=>'<label class="hck"><input type="checkbox" value="'+k+'"'+(st.hol.includes(k)?' checked':'')+'>'+g.he+'</label>').join('');
  $('holsel').onchange=e=>{const v=e.target.value;st.hol=e.target.checked?[...new Set([...st.hol,v])]:st.hol.filter(x=>x!==v);renderCal();track('hol-'+v+'-'+(e.target.checked?1:0))};
}else ROOT.querySelector('.holpick').hidden=true;
$('share').onclick=async()=>{
  const url=location.origin+location.pathname+'#h='+enc({ws:st.ws,h:st.hol,k:st.kids.map(k=>({c:k.c,n:k.name,s:k.start,p:k.preset,w:k.swap?1:0,e:k.edits,...(Object.keys(k.tpl).length?{t:k.tpl}:{}),...(k.us==='b'?{u:'b'}:{})}))});track('share');
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:'זמני שהות – הבית שלנו',url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);toast('הקישור הועתק. מי שיפתח אותו יראה את אותו לוח.')}
  catch(e){toast('לא הצלחתי להעתיק. הקישור נמצא עכשיו בסרגל הכתובת.');history.replaceState(null,'',url)}
};
// export and print both start from a dialog: which arrangements (default: the ones shown now)
const kopts=()=>{const shown=on.length?on:st.kids.map((_,j)=>j);return st.kids.map((k,j)=>({v:String(j),label:kname(k,j),on:shown.includes(j),color:'var(--k'+k.c+')'}))};
$('ics').onclick=()=>{
  const m0=st.cycle?Date.UTC(now.getFullYear(),now.getMonth(),1):Date.UTC(st.y,st.m,1);
  CPX.open({title:'ייצוא ליומן',intro:'כל רצף של ימים שבהם הילדים בסידור נמצאים אצלכם יהפוך לאירוע של יום שלם ביומן. שם האירוע הוא שם הסידור מההתאמה האישית.',
    range:{from:m0,to:CPX.monthEnd(m0)},
    groups:[{name:'k',label:'אילו סידורים לייצא',type:'check',options:kopts()}],
    tip:'כדאי לייבא ליומן נפרד ב-Google Calendar. כך אם משהו ישתנה, אפשר למחוק את כל הייבוא בלחיצה אחת ולייבא מחדש.',
    ok:'ייצוא',
    onOk:v=>{
      const ev=[];
      v.k.map(Number).forEach(j=>{const k=st.kids[j];CPX.runs(v.from,v.to,t=>whoR(k,t)).filter(r=>r.v==='a').forEach(r=>ev.push({s:r.s,e:r.e,title:kname(k,j)+' אצלנו',uid:'k'+j}))});
      ev.sort((x,y)=>x.s-y.s);
      if(!ev.length){toast('בטווח הזה הילדים בסידורים שנבחרו לא אצלכם, אז אין מה לייצא.');return}
      CPX.ics('זמני שהות – הבית שלנו',ev,'custody-home-'+CPX.iso(v.from)+'.ics');
      toast('קובץ היומן ירד. אפשר לייבא אותו ל-Google Calendar או לאאוטלוק.');track('ics-'+v.k.length);
    }});
};
$('print').onclick=()=>{
  CPX.open({title:'הדפסה',intro:'יודפס הלוח שמוצג עכשיו ('+$('mtitle').textContent+') עם הסיכום המספרי.',
    groups:[{name:'k',label:'אילו סידורים להדפיס',type:'check',options:kopts()}],
    ok:'הדפסה',
    onOk:v=>{
      const keep=on.slice(),sel=v.k.map(Number);
      on=sel.length===st.kids.length?[]:sel;renderCal();track('print-'+sel.length);
      setTimeout(()=>{print();on=keep;renderCal()},60);
    }});
};
addEventListener('keydown',e=>{if(ROOT.hidden)return;if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!/INPUT|SELECT/.test(e.target.tagName)){e.preventDefault();$('undo').click()}});
function flipK(k){k.swap=!k.swap;for(const x in k.edits)k.edits[x]=flip(k.edits[x]);for(const x in k.tpl)k.tpl[x]=flip(k.tpl[x])}
// image export: the household calendar drawn on a canvas, only the arrangements picked in the dialog
$('png').onclick=()=>{
  CPX.open({title:'הורדה כתמונה',intro:'התמונה תציג את הלוח שמוצג עכשיו ('+$('mtitle').textContent+').',
    groups:[{name:'k',label:'אילו סידורים להציג',type:'check',options:kopts()}],ok:'הורדה',
    onOk:async v=>{
      try{await Promise.all(['900 40px Rubik','700 22px Rubik','500 16px Rubik'].map(f=>document.fonts.load(f)))}catch(e){}
      const sel=v.k.map(Number),[first,last]=range(),start=first-off(first,st.ws)*DAY,rows=Math.ceil(((last-start)/DAY+1)/7);
      const W=1200,P=48,G=8,cw=(W-2*P-6*G)/7,ch=cw*.82,top=175,legH=Math.ceil(sel.length/2)*34,H=top+rows*(ch+G)+90+legH;
      const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const x=cv.getContext('2d');x.scale(2,2);x.direction='rtl';
      const K=['#9A3B22','#3E6E9E','#A86C12','#76468A'],OFF='#E6D6BC',ink='#2B1E14',mute='#6B5A44';
      const colX=col=>W-P-(col+1)*cw-col*G;
      const rr=(X,Y,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h)};
      x.fillStyle='#FBF3E4';x.fillRect(0,0,W,H);
      x.textAlign='right';x.fillStyle=ink;x.font='900 40px Rubik,sans-serif';x.fillText($('mtitle').textContent,W-P,P+36);
      x.fillStyle=mute;x.font='500 18px Rubik,sans-serif';x.fillText('זמני שהות – הבית שלנו',W-P,P+66);
      x.textAlign='center';x.font='500 16px Rubik,sans-serif';
      [0,1,2,3,4,5,6].forEach(i=>x.fillText(WD[(st.ws+i)%7],colX(i)+cw/2,top-14));
      const bh=Math.min(14,(ch-52)/Math.max(sel.length,1)-4);
      for(let i=0;i<rows*7;i++){
        const t=start+i*DAY,col=i%7,row=Math.floor(i/7),X=colX(col),Y=top+row*(ch+G);
        const inM=st.cycle||new Date(t).getUTCMonth()===new Date(first).getUTCMonth();
        x.globalAlpha=inM?1:.3;x.fillStyle='#fff';rr(X,Y,cw,ch,12);x.fill();x.strokeStyle='#E6D6BC';x.lineWidth=1;x.stroke();
        x.fillStyle=ink;x.textAlign='right';x.font='700 22px Rubik,sans-serif';x.fillText(st.cycle?i+1:new Date(t).getUTCDate(),X+cw-12,Y+30);
        sel.forEach((j,n)=>{const k=st.kids[j];x.fillStyle=who(k,t)==='a'?K[k.c]:OFF;rr(X+10,Y+ch-10-(sel.length-n)*(bh+4)+4,cw-20,bh,4);x.fill()});
        x.globalAlpha=1;
      }
      let ly=top+rows*(ch+G)+36;x.textAlign='right';
      sel.forEach((j,n)=>{const k=st.kids[j],cx=n%2?W/2-P:W-P,yy=ly+Math.floor(n/2)*34;x.fillStyle=K[k.c];rr(cx-30,yy-14,30,12,3);x.fill();x.fillStyle=ink;x.font='700 18px Rubik,sans-serif';x.fillText(kname(k,j)+' בבית',cx-42,yy-2)});
      x.fillStyle=mute;x.font='400 14px Rubik,sans-serif';x.fillText('פס צבוע: הילדים של הסידור בבית. פס בהיר: בבית השני.',W-P,ly+legH+8);
      x.textAlign='left';x.fillText('vickatz.com/custody',P,H-24);
      cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='custody-home-'+(st.cycle?'cycle':st.y+'-'+String(st.m+1).padStart(2,'0'))+'.png';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('התמונה ירדה.')},'image/png');track('png-'+sel.length);
    }});
};
// the page's count question drives these (home.js)
window.CPL={
  get kids(){return st.kids},
  // arrangement 1 comes from the single-arrangement view; us = which of its parents is this home
  fromSingle(p,ask){const k=st.kids[0]||(st.kids[0]={c:0,name:'',tpl:{},edits:{}});const us=k.us||'a',known=!!k.usSet;Object.assign(k,{start:p.start,preset:p.preset==='blank'?'home':p.preset,swap:p.swap,edits:JSON.parse(JSON.stringify(p.edits||{})),tpl:JSON.parse(JSON.stringify(p.tpl||{})),us:'a'});if(us==='b'){flipK(k);k.us='b'}st.ws=p.ws;st.hol=p.hol.slice();st.cycle=p.cycle;st.y=p.y;st.m=p.m;st.ask=ask&&!known?[p.n1,p.n2]:null;$('ws').value=st.ws;syncHol()},
  // the single view's blank is "all with parent A"; here "home" is all with us and "blank" all in the other home
  toSingle(){const k=JSON.parse(JSON.stringify(st.kids[0]));if(k.us==='b')flipK(k);
    const r={start:k.start,preset:k.preset,swap:k.swap,edits:k.edits,tpl:k.tpl,ws:st.ws,hol:st.hol,cycle:st.cycle,y:st.y,m:st.m};
    if(k.preset==='home')r.preset='blank';
    else if(k.preset==='blank'){r.preset='blank';r.swap=!k.swap}
    else if(k.preset==='eow'){const a=kanchor(k),t={};for(let i=0;i<28;i++){const v=k.tpl[i]||pbase(k,a+i*DAY);if(v!=='a')t[i]=v}Object.assign(r,{preset:'blank',swap:false,tpl:t})}
    return r},
  setCount(n){while(st.kids.length>n)st.spare.unshift(st.kids.pop());while(st.kids.length<n){const used=st.kids.map(k=>k.c);const s=st.spare.shift()||{name:'',start:st.kids[0].start,preset:'blank',swap:false,edits:{},tpl:{}};s.c=used.includes(s.c)||s.c==null?[0,1,2,3].find(x=>!used.includes(x)):s.c;st.kids.push(s)}on=[];fk=[];fm=null;renderKids();renderCal()},
  render(){renderKids();renderCal()},
  openSettings(){const d=$('settings');d.open=true;d.scrollIntoView({block:'start'})}
};
function syncHol(){ROOT.querySelectorAll('#L-holsel input').forEach(i=>i.checked=st.hol.includes(i.value))}

renderKids();renderCal();
}
