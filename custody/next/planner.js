// Custody / parenting-time planner, shared by /custody/ (Hebrew) and /en/custody/ (English).
// The page's <html lang/dir> picks the string table; the markup lives in each page.
(()=>{
const LANG=document.documentElement.lang==='en'?'en':'he', RTL=document.documentElement.dir==='rtl';
const DAY=864e5;
const flip=w=>w==='a'?'b':'a';

const I18N={
he:{
  key:'custody-planner-v3', locale:'he-IL', wd:['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'], weekend:[5,6], ws:0,
  n1:'הורה א׳', n2:'הורה ב׳', sample:'חודש לדוגמה (4 שבועות)', at:'אצל ', handoff:', יום מעבר',
  dd:n=>n===1?'יום אחד':n===2?'יומיים':n+' ימים',
  pre:{
    '223':['2-2-3 · מעבר כל 2–3 ימים','הרבה מעברים ורצפים קצרים. מתאים בדרך כלל לילדים צעירים, שקשה להם להיות זמן ארוך בלי לראות הורה.'],
    '2255':['2-2-5-5 · ימים קבועים באמצע השבוע, סופ״ש ארוך לסירוגין','שני הימים הראשונים בשבוע אצל הורה אחד, שני הבאים אצל השני, ורצף של 5 ימים שכולל סופ״ש לסירוגין.'],
    '3443':['3-4-4-3 · חצי שבוע אצל כל הורה','רצפים של 3 ו-4 ימים ופחות מעברים. כדאי לדעת: במודל הזה כל הסופ״שים נופלים אצל אותו הורה. כדי לקבל סופ״ש לסירוגין, כדאי לבחור 2-2-5-5, 2-3-5-4 או שבוע-שבוע.'],
    '2354':['2-3-5-4 · סופ״ש לסירוגין עם רצפים ארוכים','מחזור של שבועיים עם רצפים של 2, 3, 5 ו-4 ימים. 4 מעברים בכל מחזור, וכל סופ״ש שני אצל כל הורה. זה לא שם מקובל, אלא וריאציה.'],
    'week':['שבוע-שבוע · מעבר אחד בשבוע','מעבר אחד בשבוע. מעט מעברים, אבל שבוע שלם בלי לראות כל הורה.'],
    'blank':['לוח ריק · צביעה ידנית','כל הימים אצל הורה א׳. נקודת התחלה לצביעה ידנית.']
  },
  copied:'הקישור הועתק. מי שיפתח אותו יראה את אותה תוכנית.', copiedShort:'הקישור הועתק.', copyFail:'לא הצלחתי להעתיק. אפשר להעתיק מסרגל הכתובת.',
  opened:'נפתחה תוכנית ששותפה בקישור', badLink:'הקישור לא תקין, נטען הלוח האחרון',
  icsDone:'קובץ היומן ירד. אפשר לייבא אותו ל-Google Calendar או לאאוטלוק.', pngDone:'התמונה ירדה.',
  crit:{'3443':'כל הסופ״שים נופלים אצל אותו הורה.'},
  hintCyc:'לחיצה על יום משנה את הסידור הקבוע. כל שינוי חוזר כל 4 שבועות בלוח השנה.', hintCal:'לחיצה על יום משנה רק את התאריך הזה, למשל בחג. לשינוי הסידור הקבוע: ', hintLink:'חודש לדוגמה',
  resetCyc:'חזרה למודל', resetCal:'מחיקת השינויים בתאריכים',
  title:'זמני שהות', legend:(n,c,w)=>n+'  ·  '+c+' ימים, '+w+' ימי סופ״ש', pngHand:'יום מעבר: הפס בצבע ההורה שמסר', url:'vickatz.com/custody'
},
en:{
  key:'custody-planner-en-v1', locale:'en-US', wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], weekend:[6,0], ws:1,
  n1:'Parent A', n2:'Parent B', sample:'Sample month (4 weeks)', at:'With ', handoff:', handoff day',
  dd:n=>n===1?'1 day':n+' days',
  pre:{
    '223':['2-2-3 · handoff every 2–3 days','Frequent handoffs and short stretches. Often suggested for young children, who find long stretches away from a parent hard.'],
    '2255':['2-2-5-5 · fixed weekdays, long alternating weekend','The first two days of the week with one parent, the next two with the other, then a 5-day stretch that includes alternating weekends.'],
    '3443':['3-4-4-3 · half a week with each parent','Stretches of 3 and 4 days and fewer handoffs. Note: in this pattern every weekend falls with the same parent. For alternating weekends, try 2-2-5-5, 2-3-5-4 or week on, week off.'],
    '2354':['2-3-5-4 · alternating weekends, longer stretches','A two-week cycle with stretches of 2, 3, 5 and 4 days. 4 handoffs per cycle, and every other weekend with each parent. Not a standard name, but a variation.'],
    'week':['Week on, week off · one handoff a week','One handoff a week. Few transitions, but a full week without seeing each parent.'],
    'blank':['Blank calendar · paint by hand','Every day starts with Parent A. A starting point for painting by hand.']
  },
  copied:'Link copied. Anyone who opens it will see the same plan.', copiedShort:'Link copied.', copyFail:"Couldn't copy. You can copy it from the address bar.",
  opened:'Opened a plan shared by link', badLink:"That link isn't valid, so your last calendar was loaded",
  icsDone:'Calendar file downloaded. You can import it into Google Calendar or Outlook.', pngDone:'Image downloaded.',
  hintCyc:'Tapping a day changes your regular schedule. Each change repeats every 4 weeks in the calendar.', hintCal:'Tapping a day changes that date only, such as a holiday. To change the regular schedule: ', hintLink:'Sample month',
  resetCyc:'Back to the pattern', resetCal:'Clear date changes',
  title:'Parenting time', legend:(n,c,w)=>n+'  ·  '+c+' days, '+w+' weekend days', pngHand:'Handoff day: the strip shows the parent handing over', url:'vickatz.com/en/custody'
}};
const T=I18N[LANG];
if(location.pathname.includes('/custody/next/'))T.key+='-next'; // test copy keeps its own saved plan

// patterns: d = day of the week counted from the chosen first day (0..6), w = week of the two-week cycle (0/1)
const PRE={
  '223':d=>(d,w)=>{const o=['a','a','b','b','a','a','a'][d];return w?flip(o):o},
  '2255':()=>(d,w)=>d<=1?'a':d<=3?'b':(w?'b':'a'),
  '3443':()=>(d,w)=>d<(w?4:3)?'a':'b',
  '2354':()=>(d,w)=>[['a','a','b','b','b','a','a'],['a','a','a','b','b','b','b']][w][d],
  'week':()=>(d,w)=>w?'b':'a',
  'blank':()=>()=>'a'
};
const PAT=Object.fromEntries(Object.entries(PRE).map(([k,f])=>[k,f()]));

const iso=t=>new Date(t).toISOString().slice(0,10);
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const now=new Date(), TODAY=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
const off=(t,ws)=>(new Date(t).getUTCDay()-ws+7)%7;
const DEF={n1:T.n1,n2:T.n2,ws:T.ws,start:iso(TODAY-off(TODAY,T.ws)*DAY),preset:'2354',swap:false,tpl:{},edits:{},y:now.getFullYear(),m:now.getMonth(),cycle:true,hol:LANG==='he'?['jewish','school']:[]}; // first visit opens on the sample month
let st=Object.assign({},DEF);
try{const raw=localStorage.getItem(T.key);if(raw)st=Object.assign(st,JSON.parse(raw))}catch(e){}
if(st.ws!==0&&st.ws!==1)st.ws=T.ws;
if(!Array.isArray(st.hol))st.hol=DEF.hol.slice();
if(!st.tpl||typeof st.tpl!=='object')st.tpl={};
// holidays come from holidays.js; with no data file or no picker on the page, nothing is shown
const HOL=window.CPH&&document.getElementById('holsel')?window.CPH:null;
const holOn=()=>HOL&&!st.cycle&&st.hol.length;

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const name=w=>(w==='a'?st.n1:st.n2).trim()||(w==='a'?DEF.n1:DEF.n2);
const anchor=()=>{const s=parse(st.start);return s-off(s,st.ws)*DAY};
const track=p=>{try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:'custody-'+LANG+'-'+p,title:p,event:true})}catch(e){}};
const isWeekend=t=>T.weekend.includes(new Date(t).getUTCDay());
const wdOrder=()=>[0,1,2,3,4,5,6].map(i=>T.wd[(st.ws+i)%7]);
let brush='t',hist=[],dragTo=null;

// three layers: the pattern (pbase), the regular schedule painted in the sample month (st.tpl, 28 days that repeat),
// and one-off date changes painted in the calendar (st.edits). The sample month shows the regular schedule only.
const idx=t=>((Math.round((t-anchor())/DAY)%28)+28)%28;
function pbase(t){const n=Math.round((t-anchor())/DAY),w=((Math.floor(n/7)%2)+2)%2,d=((n%7)+7)%7;const o=PAT[st.preset](d,w);return st.swap?flip(o):o}
function base(t){return st.tpl[idx(t)]||pbase(t)}
function who(t){return st.edits[iso(t)]||base(t)}
function whoV(t){return st.cycle?base(t):who(t)}
function range(){if(st.cycle){const a=anchor();return [a,a+27*DAY]}return [Date.UTC(st.y,st.m,1),Date.UTC(st.y,st.m+1,0)]}
function save(){try{localStorage.setItem(T.key,JSON.stringify(st))}catch(e){}}
function push(){hist.push(JSON.stringify({tpl:st.tpl,edits:st.edits,swap:st.swap,preset:st.preset,ws:st.ws}));if(hist.length>60)hist.shift();$('undo').disabled=false}
const title=()=>{const [f]=range();return st.cycle?T.sample:new Date(f).toLocaleDateString(T.locale,{month:'long',year:'numeric',timeZone:'UTC'})};
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)}

function render(){
  const [first,last]=range(),start=first-off(first,st.ws)*DAY;
  const cells=Math.ceil(((last-start)/DAY+1)/7)*7;
  document.querySelectorAll('.nm-a').forEach(e=>e.textContent=name('a'));
  document.querySelectorAll('.nm-b').forEach(e=>e.textContent=name('b'));
  $('mtitle').textContent=title();$('ptitle').textContent=title();
  $('preset').value=st.preset;$('desc').innerHTML=esc(T.crit?(T.crit[st.preset]||''):T.pre[st.preset][1]).replace(/(^|[^\w-])(\d(?:-\d)+)(?![\w-])/g,'$1<span class="mn" dir="ltr">$2</span>');$('ws').value=st.ws;
  $('v-cal').setAttribute('aria-pressed',!st.cycle);$('v-cyc').setAttribute('aria-pressed',st.cycle);
  $('prev').disabled=$('next').disabled=st.cycle;
  $('mhint').innerHTML=st.cycle?esc(T.hintCyc):esc(T.hintCal)+'<button type="button" class="lnk" id="to-cyc">'+esc(T.hintLink)+'</button>';
  if(!st.cycle)$('to-cyc').onclick=()=>$('v-cyc').click();
  $('reset').textContent=st.cycle?T.resetCyc:T.resetCal;
  document.querySelectorAll('.legend .ed').forEach(e=>e.style.display=st.cycle?'none':'');document.querySelector('.month .nav').hidden=st.cycle;
  let h=wdOrder().map(x=>'<div class="wd" role="columnheader">'+x+'</div>').join('');
  for(let i=0;i<cells;i++){
    const t=start+i*DAY,w=whoV(t),k=iso(t),inM=st.cycle||new Date(t).getUTCMonth()===new Date(first).getUTCMonth();
    const label=st.cycle?i+1:new Date(t).getUTCDate();
    const hand=w!==whoV(t-DAY);
    const hd=holOn()?HOL.day(t,st.hol):null;
    const aria=new Date(t).toLocaleDateString(T.locale,{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'})+', '+T.at+name(w)+(hand?T.handoff:'')+(hd&&hd.tags.length?', '+hd.tags.join(', '):'')+(hd&&hd.vac?', חופשה':'');
    h+='<div class="day '+w+(inM?'':' out')+(!st.cycle&&st.edits[k]&&st.edits[k]!==base(t)?' edited':'')+(hand?' hand p'+flip(w):'')+(t===TODAY&&!st.cycle?' today':'')+(hd&&hd.vac?' hv':'')+(hd&&hd.mark?' hm':'')+'" data-t="'+t+'" tabindex="0" role="gridcell" aria-label="'+esc(aria)+'"><span class="n">'+label+'</span>'+(hd&&hd.tags.length?'<span class="hol">'+esc(hd.tags[0])+'</span>':'<span class="who">'+esc(name(w))+'</span>')+'</div>';
  }
  $('grid').innerHTML=h;holList(first,last);stats();save();
}

function holList(first,last){
  const el=$('hlist');if(!el)return;
  if(!holOn()){el.hidden=true;el.innerHTML='';return}
  const L=HOL.list(first,last,st.hol);
  el.hidden=false;
  el.innerHTML='<p class="hl-t">חגים וחופשות החודש</p>'+(L.length?'<ul>'+L.map(r=>'<li class="'+(r.vac?'v':'m')+'"><span class="hk" aria-hidden="true"></span><b dir="ltr">'+r.when+'</b> '+esc(r.name)+'</li>').join('')+'</ul>':'<p class="hl-e">אין החודש חגים או חופשות מהסוגים שנבחרו.</p>')+
    (st.hol.includes('school')&&last>HOL.schoolUntil?'<p class="hl-e">חופשות בית הספר מעודכנות עד סוף שנת הלימודים תשפ״ז.</p>':'');
}
function calc(first,last){
  const lo=first-14*DAY,hi=last+14*DAY;
  const c={a:0,b:0},we={a:0,b:0},run={a:0,b:0},sh={a:99,b:99};let ho=0,cur=null,len=0,rs=0;
  // runs measured with a two-week margin, so stretches crossing the edges count in full
  const close=end=>{if(!cur||rs===lo||end>=hi||end<first||rs>last)return;run[cur]=Math.max(run[cur],len);sh[cur]=Math.min(sh[cur],len)};
  for(let t=lo;t<=hi;t+=DAY){
    const w=whoV(t);
    if(w===cur)len++;else{close(t-DAY);cur=w;len=1;rs=t}
    if(t>=first&&t<=last){c[w]++;if(isWeekend(t))we[w]++;if(w!==whoV(t-DAY))ho++}
  }
  close(hi);
  return {c,we,run,sh,ho};
}
function stats(){
  const [first,last]=range(),{c,we,run,sh,ho}=calc(first,last),tot=c.a+c.b;
  $('sa').style.flex=c.a||.001;$('sb').style.flex=c.b||.001;
  $('sa').textContent=c.a?Math.round(c.a/tot*100)+'%':'';$('sb').textContent=c.b?Math.round(c.b/tot*100)+'%':'';
  $('ca').textContent=c.a;$('cb').textContent=c.b;$('wa').textContent=we.a;$('wb').textContent=we.b;
  $('la').textContent=run.a?T.dd(run.a):'–';$('lb').textContent=run.b?T.dd(run.b):'–';
  $('ta').textContent=sh.a<99?T.dd(sh.a):'–';$('tb').textContent=sh.b<99?T.dd(sh.b):'–';
  $('ho').textContent=ho;
}

function paint(el,first){
  const t=+el.dataset.t,k=iso(t),cur=whoV(t);
  const target=brush==='t'?(first?flip(cur):dragTo):brush;
  if(first)dragTo=target;
  if(cur===target)return;
  if(st.cycle){const i=idx(t);if(target===pbase(t))delete st.tpl[i];else st.tpl[i]=target}
  else if(target===base(t))delete st.edits[k];else st.edits[k]=target;
  render();
}
// mouse paints on press and drag; touch and pen paint on tap only, so scrolling never paints
let down=false,lastEl=null,lastType='mouse';
const g=$('grid');
g.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;const el=e.target.closest('.day');if(!el||e.button)return;down=true;push();lastEl=el.dataset.t;paint(el,true)});
g.addEventListener('pointerup',e=>{lastType=e.pointerType});
g.addEventListener('click',e=>{if(lastType==='mouse'||e.detail===0)return;const el=e.target.closest('.day');if(!el)return;push();paint(el,true)});
g.addEventListener('pointermove',e=>{if(!down)return;const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.day');if(!el||el.dataset.t===lastEl)return;lastEl=el.dataset.t;paint(el,false)});
addEventListener('pointerup',()=>{down=false;lastEl=null});
g.addEventListener('keydown',e=>{const el=e.target.closest('.day');if(!el||(e.key!=='Enter'&&e.key!==' '))return;e.preventDefault();const t=el.dataset.t;push();paint(el,true);g.querySelector('[data-t="'+t+'"]')?.focus()});

// controls
document.querySelectorAll('.tap-hint').forEach(e=>e.remove());
if(!$('mhint'))$('grid').insertAdjacentHTML('beforebegin','<p class="mhint" id="mhint" aria-live="polite"></p>');
$('preset').innerHTML=Object.keys(PRE).map(k=>'<option value="'+k+'">'+T.pre[k][0]+'</option>').join('');
$('ws').innerHTML=[0,1].map(i=>'<option value="'+i+'">'+new Date(Date.UTC(2026,0,4+i)).toLocaleDateString(T.locale,{weekday:'long',timeZone:'UTC'})+'</option>').join('');
document.querySelectorAll('[data-brush]').forEach(b=>b.onclick=()=>{brush=b.dataset.brush;document.querySelectorAll('[data-brush]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('preset').onchange=e=>{push();st.preset=e.target.value;st.tpl={};st.edits={};render();track('preset-'+st.preset)};
$('prev').onclick=()=>{st.m--;if(st.m<0){st.m=11;st.y--}render()};
$('next').onclick=()=>{st.m++;if(st.m>11){st.m=0;st.y++}render()};
$('v-cal').onclick=()=>{st.cycle=false;render()};
$('v-cyc').onclick=()=>{st.cycle=true;render();track('sample-month')};
$('swap').onclick=()=>{push();st.swap=!st.swap;for(const k in st.edits)st.edits[k]=flip(st.edits[k]);for(const k in st.tpl)st.tpl[k]=flip(st.tpl[k]);render()};
$('reset').onclick=()=>{push();if(st.cycle)st.tpl={};else st.edits={};render()};
$('undo').onclick=()=>{const p=hist.pop();if(p)Object.assign(st,JSON.parse(p));$('undo').disabled=!hist.length;render()};
addEventListener('keydown',e=>{if($('m1')&&$('m1').hidden)return;if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!/INPUT|SELECT/.test(e.target.tagName)){e.preventDefault();$('undo').click()}});
$('n1').value=st.n1;$('n2').value=st.n2;$('start').value=st.start;
// same-name pairs (Mom · Mom) get a numbered suffix so the two parents stay distinguishable
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{let [x,y]=b.dataset.q.split('|');if(x===y){x+=' 1';y+=' 2'}st.n1=$('n1').value=x;st.n2=$('n2').value=y;render()});
$('n1').oninput=e=>{st.n1=e.target.value;render()};
$('n2').oninput=e=>{st.n2=e.target.value;render()};
$('start').onchange=e=>{if(!e.target.value)return;push();st.start=e.target.value;const s=new Date(parse(st.start));st.y=s.getUTCFullYear();st.m=s.getUTCMonth();render()};
$('ws').onchange=e=>{push();st.ws=+e.target.value;render();track('ws-'+st.ws)};
if(HOL){
  $('holsel').innerHTML=Object.entries(HOL.groups).map(([k,g])=>'<label class="hck"><input type="checkbox" value="'+k+'"'+(st.hol.includes(k)?' checked':'')+'>'+g.he+'</label>').join('');
  $('holsel').onchange=e=>{const v=e.target.value;st.hol=e.target.checked?[...new Set([...st.hol,v])]:st.hol.filter(x=>x!==v);render();track('hol-'+v+'-'+(e.target.checked?1:0))};
}

// share link: the whole plan lives in the #fragment, which browsers never send to a server
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
function shareURL(){return location.origin+location.pathname+'#p='+enc({a:st.n1,b:st.n2,s:st.start,k:st.ws,p:st.preset,w:st.swap?1:0,e:st.edits,h:st.hol,...(Object.keys(st.tpl).length?{t:st.tpl}:{})})}
// links made before the regular schedule existed have no t: their painted days stay date changes, as before
const okTpl=o=>{const r={};if(o&&typeof o==='object')for(const k in o)if(/^(1?\d|2[0-7])$/.test(k)&&(o[k]==='a'||o[k]==='b'))r[k]=o[k];return r};
$('share').onclick=async()=>{
  const url=shareURL();track('share');
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({title:T.title,url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);toast(T.copied)}
  catch(e){const i=document.createElement('input');i.value=url;document.body.append(i);i.select();try{document.execCommand('copy');toast(T.copiedShort)}catch(_){toast(T.copyFail);history.replaceState(null,'',url)}i.remove()}
};
if(location.hash.startsWith('#p=')){
  try{const o=dec(location.hash.slice(3));
    if(o.p&&PRE[o.p]){st.n1=o.a??st.n1;st.n2=o.b??st.n2;st.start=o.s||st.start;st.ws=o.k===0||o.k===1?o.k:st.ws;st.preset=o.p;st.swap=!!o.w;st.edits=o.e&&typeof o.e==='object'?o.e:{};st.tpl=okTpl(o.t);if(Array.isArray(o.h))st.hol=o.h;st.cycle=false;
      $('n1').value=st.n1;$('n2').value=st.n2;$('start').value=st.start;setTimeout(()=>toast(T.opened),300);track('open-shared');window.CP_SHARED_1=true}
  }catch(e){setTimeout(()=>toast(T.badLink),300)}
  history.replaceState(null,'',location.pathname+location.search);
}

// calendar export: a dialog picks the dates, whose days, and an optional name for the event titles (export.js)
$('ics').onclick=()=>{
  if(!window.CPX){toast(T.badLink);return}
  const [first]=range(),m0=st.cycle?Date.UTC(new Date(Math.max(TODAY,parse(st.start))).getUTCFullYear(),new Date(Math.max(TODAY,parse(st.start))).getUTCMonth(),1):Date.UTC(st.y,st.m,1);
  CPX.open({title:'ייצוא ליומן',intro:'כל רצף של ימים אצל אותו הורה יהפוך לאירוע של יום שלם ביומן.',
    range:{from:m0,to:CPX.monthEnd(m0)},
    groups:[{name:'days',label:'אילו ימים לייצא',type:'radio',options:[{v:'ab',label:'הימים של שני ההורים',on:true},{v:'a',label:'רק הימים אצל '+name('a'),color:'var(--c-a)'},{v:'b',label:'רק הימים אצל '+name('b'),color:'var(--c-b)'}]}],
    text:{name:'kid',label:'שם בכותרת האירוע (לא חובה)',placeholder:'למשל: בר'},
    tip:'כדאי לייבא ליומן נפרד ב-Google Calendar. כך אם משהו ישתנה, אפשר למחוק את כל הייבוא בלחיצה אחת ולייבא מחדש.',
    ok:'ייצוא',
    onOk:v=>{
      const pre=v.kid?v.kid+': ':'';
      const ev=CPX.runs(v.from,v.to,who).filter(r=>v.days==='ab'||r.v===v.days).map(r=>({s:r.s,e:r.e,title:pre+T.at+name(r.v),uid:r.v}));
      CPX.ics(T.title+(v.kid?' – '+v.kid:''),ev,'custody-'+CPX.iso(v.from)+'.ics');
      toast(T.icsDone);track('ics-'+v.days+(v.kid?'-named':''));
    }});
};
function download(blob,fn){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}

// image export, drawn on a canvas in the site's light palette; mirrors for LTR
$('png').onclick=async()=>{
  try{await Promise.all(['900 40px Rubik','700 22px Rubik','500 16px Rubik'].map(f=>document.fonts.load(f)))}catch(e){}
  const [first,last]=range(),start=first-off(first,st.ws)*DAY,rows=Math.ceil(((last-start)/DAY+1)/7);
  const W=1200,P=48,G=8,cw=(W-2*P-6*G)/7,ch=cw*.82,top=150,H=top+rows*(ch+G)+150;
  const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const x=cv.getContext('2d');x.scale(2,2);x.direction=RTL?'rtl':'ltr';
  const C={a:'#9A3B22',b:'#3E6E9E',ink:'#2B1E14',mute:'#6B5A44'};
  const S=RTL?'right':'left',E=RTL?'left':'right',sx=RTL?W-P:P,ex=RTL?P:W-P;
  const colX=col=>RTL?W-P-(col+1)*cw-col*G:P+col*(cw+G);
  const rr=(X,Y,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,w,h,r):x.rect(X,Y,w,h)};
  x.fillStyle='#FBF3E4';x.fillRect(0,0,W,H);
  x.textAlign=S;x.fillStyle=C.ink;x.font='900 40px Rubik,sans-serif';x.fillText(title(),sx,P+36);
  x.fillStyle=C.mute;x.font='500 18px Rubik,sans-serif';x.fillText(T.title,sx,P+66);
  x.textAlign='center';x.font='500 16px Rubik,sans-serif';
  wdOrder().forEach((d,i)=>x.fillText(d,colX(i)+cw/2,top-14));
  for(let i=0;i<rows*7;i++){
    const t=start+i*DAY,w=whoV(t),col=i%7,row=Math.floor(i/7),X=colX(col),Y=top+row*(ch+G);
    const inM=st.cycle||new Date(t).getUTCMonth()===new Date(first).getUTCMonth();
    x.globalAlpha=inM?1:.25;x.fillStyle=C[w];rr(X,Y,cw,ch,12);x.fill();
    if(w!==whoV(t-DAY)){x.save();rr(X,Y,cw,ch,12);x.clip();x.fillStyle=C[flip(w)];x.fillRect(RTL?X+cw-18:X,Y,18,ch);x.restore()}
    const tx=RTL?X+cw-26:X+26;
    x.fillStyle='#fff';x.textAlign=S;x.font='700 24px Rubik,sans-serif';x.fillText(st.cycle?i+1:new Date(t).getUTCDate(),tx,Y+32);
    x.font='500 15px Rubik,sans-serif';let nm=name(w);while(x.measureText(nm).width>cw-36&&nm.length>1)nm=nm.slice(0,-1);x.fillText(nm,tx,Y+ch-14);
    x.globalAlpha=1;
  }
  const {c,we}=calc(first,last);let lx=sx,ly=top+rows*(ch+G)+40;x.textAlign=S;
  ['a','b'].forEach(w=>{const dx=RTL?-9:9;x.fillStyle=C[w];x.beginPath();x.arc(lx+dx,ly-6,9,0,7);x.fill();x.fillStyle=C.ink;x.font='700 18px Rubik,sans-serif';
    const s=T.legend(name(w),c[w],we[w]),tx=lx+(RTL?-26:26);x.fillText(s,tx,ly);const step=x.measureText(s).width+96;lx+=RTL?-step:step});
  x.fillStyle=C.mute;x.font='400 14px Rubik,sans-serif';x.fillText(T.pngHand,sx,ly+34);
  x.textAlign=E;x.fillText(T.url,ex,H-30);
  cv.toBlob(b=>{download(b,'custody-'+(st.cycle?'cycle':st.y+'-'+String(st.m+1).padStart(2,'0'))+'.png');toast(T.pngDone)},'image/png');track('png');
};
$('print').onclick=()=>{track('print');print()};

// the page's count question (home.js) hands the plan to and from the several-arrangements view
window.CPS={
  get(){return JSON.parse(JSON.stringify(st))},
  load(p){Object.assign(st,{start:p.start,preset:PRE[p.preset]?p.preset:'blank',swap:!!p.swap,edits:p.edits||{},tpl:p.tpl||{},ws:p.ws===1?1:0,hol:p.hol||st.hol,cycle:!!p.cycle,y:p.y,m:p.m});
    $('start').value=st.start;if(HOL)$('holsel').querySelectorAll('input').forEach(i=>i.checked=st.hol.includes(i.value));render()},
  render,
  openSettings(){const d=$('settings');d.open=true;d.scrollIntoView({block:'start'})}
};
render();
})();
