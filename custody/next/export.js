// Shared by the custody tools: an options dialog (calendar export, print) and an .ics builder.
// Everything runs in the browser; nothing is sent anywhere.
window.CPX=(()=>{
const DAY=864e5;
const iso=t=>new Date(t).toISOString().slice(0,10);
const parse=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const addM=(t,n)=>{const d=new Date(t);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,d.getUTCDate())};
const monthEnd=t=>{const d=new Date(t);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)};

let dlg=null;
function ensure(){
  if(dlg)return dlg;
  dlg=document.createElement('dialog');dlg.className='cpx';dlg.setAttribute('dir',document.documentElement.dir||'rtl');
  (document.querySelector('main.cp')||document.body).append(dlg);
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()}); // tap outside closes
  return dlg;
}

// o: {title, intro, range:{from,to}|null, groups:[{name,label,type:'radio'|'check',options:[{v,label,on,color}]}], text:{name,label,placeholder,value}|null, tip, ok, onOk(vals)}
function open(o){
  const d=ensure();
  const quick=o.range?'<div class="cpx-q" role="group" aria-label="טווח מהיר">'+[['m','החודש שמוצג'],['3','3 חודשים'],['12','שנה']].map(([v,l])=>'<button type="button" class="cbtn" data-q="'+v+'">'+l+'</button>').join('')+'</div>':'';
  d.innerHTML='<form method="dialog" class="cpx-f" novalidate>'+
    '<h2>'+esc(o.title)+'</h2>'+(o.intro?'<p class="cpx-i">'+esc(o.intro)+'</p>':'')+
    (o.range?'<fieldset><legend>טווח תאריכים</legend>'+quick+'<div class="cpx-r"><label>מתאריך<input type="date" name="from" value="'+iso(o.range.from)+'"></label><label>עד תאריך<input type="date" name="to" value="'+iso(o.range.to)+'"></label></div></fieldset>':'')+
    (o.groups||[]).map(g=>'<fieldset><legend>'+esc(g.label)+'</legend>'+g.options.map(op=>'<label class="cpx-o"><input type="'+(g.type==='radio'?'radio':'checkbox')+'" name="'+g.name+'" value="'+esc(op.v)+'"'+(op.on?' checked':'')+'>'+(op.color?'<i style="background:'+op.color+'"></i>':'')+'<span>'+esc(op.label)+'</span></label>').join('')+'</fieldset>').join('')+
    (o.text?'<label class="cpx-t">'+esc(o.text.label)+'<input name="'+o.text.name+'" maxlength="24" placeholder="'+esc(o.text.placeholder||'')+'" value="'+esc(o.text.value||'')+'"></label>':'')+
    (o.tip?'<p class="cpx-tip">'+esc(o.tip)+'</p>':'')+
    '<p class="cpx-err" aria-live="polite" aria-atomic="true"></p>'+
    '<div class="cpx-b"><button type="button" class="cbtn" value="cancel" data-x>ביטול</button><button type="submit" class="cbtn primary" value="ok">'+esc(o.ok)+'</button></div></form>';
  const f=d.querySelector('form'),err=d.querySelector('.cpx-err');
  f.addEventListener('input',()=>err.textContent='');
  d.querySelector('[data-x]').onclick=()=>d.close();
  d.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{
    const q=b.dataset.q,s=q==='m'?o.range.from:parse(f.from.value||iso(o.range.from));
    f.from.value=iso(s);f.to.value=iso(q==='m'?o.range.to:addM(s,+q)-DAY);err.textContent='';
  });
  f.onsubmit=e=>{
    e.preventDefault();
    const v={};
    if(o.range){
      if(!f.from.value||!f.to.value){err.textContent='צריך לבחור תאריך התחלה ותאריך סיום.';return}
      v.from=parse(f.from.value);v.to=parse(f.to.value);
      if(v.to<v.from){err.textContent='תאריך הסיום צריך להיות אחרי תאריך ההתחלה.';return}
      if(v.to>addM(v.from,24)){err.textContent='אפשר לייצא עד שנתיים בבת אחת.';return}
    }
    for(const g of o.groups||[]){
      const sel=[...f.querySelectorAll('[name="'+g.name+'"]:checked')].map(x=>x.value);
      if(!sel.length){err.textContent='צריך לבחור לפחות אפשרות אחת ב"'+g.label+'".';return}
      v[g.name]=g.type==='radio'?sel[0]:sel;
    }
    if(o.text)v[o.text.name]=f[o.text.name].value.trim();
    d.close();o.onOk(v);
  };
  d.showModal();
  (d.querySelector('[data-q]')||d.querySelector('input'))?.focus();
}

// stretches of equal value between from and to (inclusive): [{s,e,v}] with e exclusive
function runs(from,to,fn){
  const out=[];let s=from,cur=fn(from);
  for(let t=from+DAY;t<=to+DAY;t+=DAY){const w=t<=to?fn(t):Symbol();if(w!==cur){out.push({s,e:t,v:cur});s=t;cur=w}}
  return out;
}
// one all-day event per stretch; TRANSPARENT so it never blocks the calendar as busy
function ics(calName,events,file){
  const f=t=>iso(t).replace(/-/g,''),stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const clean=s=>String(s).replace(/[\\;,]/g,m=>'\\'+m).replace(/\n/g,' ');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//vickatz.com//custody planner//HE','CALSCALE:GREGORIAN','X-WR-CALNAME:'+clean(calName)];
  events.forEach((ev,i)=>L.push('BEGIN:VEVENT','UID:'+f(ev.s)+'-'+i+'-'+(ev.uid||'cp')+'@vickatz.com','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+f(ev.s),'DTEND;VALUE=DATE:'+f(ev.e),'SUMMARY:'+clean(ev.title),'TRANSP:TRANSPARENT','END:VEVENT'));
  L.push('END:VCALENDAR');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar;charset=utf-8'}));a.download=file||'custody-plan.ics';
  document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
  return events.length;
}
return {open,runs,ics,monthEnd,iso,parse};
})();
