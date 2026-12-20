// Holidays and school vacations for the custody planner (/custody/ and /custody/layers/).
// Kept inside the site on purpose: nothing is fetched from an outside service.
// Update once a year: add the new school year's vacations (Ministry of Education calendar)
// and the next Hebrew year's holidays, then raise ?v=N where this file is loaded.
// Row format: [group, first day, last day (or '' for one day), Hebrew name, English name]
// Muslim dates depend on the sighting of the moon, so they are estimates (marked "approx").
(()=>{
const G={
  jewish:{he:'חגים יהודיים',en:'Jewish holidays'},
  school:{he:'חופשות בית ספר',en:'School vacations (Israel)',vac:1},
  muslim:{he:'חגים מוסלמיים',en:'Muslim holidays',approx:1},
  christian:{he:'חגים נוצריים',en:'Christian holidays'},
  druze:{he:'חגים דרוזיים',en:'Druze holidays'}
};
const D=[
// Jewish, 5787 (2026-27)
['jewish','2026-09-11','','ערב ראש השנה','Rosh Hashanah eve'],
['jewish','2026-09-12','2026-09-13','ראש השנה','Rosh Hashanah'],
['jewish','2026-09-21','','יום כיפור','Yom Kippur'],
['jewish','2026-09-26','','סוכות','Sukkot'],
['jewish','2026-10-03','','שמחת תורה','Simchat Torah'],
['jewish','2026-12-05','2026-12-12','חנוכה','Hanukkah'],
['jewish','2027-01-23','','ט״ו בשבט','Tu BiShvat'],
['jewish','2027-03-23','','פורים','Purim'],
['jewish','2027-04-21','','ליל הסדר','Passover Seder'],
['jewish','2027-04-22','','פסח','Passover'],
['jewish','2027-04-28','','שביעי של פסח','Last day of Passover'],
['jewish','2027-05-11','','יום הזיכרון','Memorial Day'],
['jewish','2027-05-12','','יום העצמאות','Independence Day'],
['jewish','2027-05-25','','ל״ג בעומר','Lag BaOmer'],
['jewish','2027-06-11','','שבועות','Shavuot'],
['jewish','2027-08-12','','תשעה באב','Tisha B’Av'],
// Jewish, 5788 (2027-28)
['jewish','2027-10-01','','ערב ראש השנה','Rosh Hashanah eve'],
['jewish','2027-10-02','2027-10-03','ראש השנה','Rosh Hashanah'],
['jewish','2027-10-11','','יום כיפור','Yom Kippur'],
['jewish','2027-10-16','','סוכות','Sukkot'],
['jewish','2027-10-23','','שמחת תורה','Simchat Torah'],
['jewish','2027-12-25','2028-01-01','חנוכה','Hanukkah'],
['jewish','2028-02-12','','ט״ו בשבט','Tu BiShvat'],
['jewish','2028-03-12','','פורים','Purim'],
['jewish','2028-04-10','','ליל הסדר','Passover Seder'],
['jewish','2028-04-11','','פסח','Passover'],
['jewish','2028-04-17','','שביעי של פסח','Last day of Passover'],
['jewish','2028-05-01','','יום הזיכרון','Memorial Day'],
['jewish','2028-05-02','','יום העצמאות','Independence Day'],
['jewish','2028-05-14','','ל״ג בעומר','Lag BaOmer'],
['jewish','2028-05-31','','שבועות','Shavuot'],
['jewish','2028-08-01','','תשעה באב','Tisha B’Av'],
// Jewish, 5789 (autumn 2028)
['jewish','2028-09-20','','ערב ראש השנה','Rosh Hashanah eve'],
['jewish','2028-09-21','2028-09-22','ראש השנה','Rosh Hashanah'],
['jewish','2028-09-30','','יום כיפור','Yom Kippur'],
['jewish','2028-10-05','','סוכות','Sukkot'],
['jewish','2028-10-12','','שמחת תורה','Simchat Torah'],
['jewish','2028-12-13','2028-12-20','חנוכה','Hanukkah'],
// School vacations, Ministry of Education, תשפ"ז (2026-27), primary schools
['school','2026-09-11','2026-09-13','חופשת ראש השנה','Rosh Hashanah break'],
['school','2026-09-20','2026-10-03','חופשת יום כיפור וסוכות','Yom Kippur and Sukkot break'],
['school','2026-12-06','2026-12-12','חופשת חנוכה','Hanukkah break'],
['school','2027-03-23','2027-03-24','חופשת פורים','Purim break'],
['school','2027-04-13','2027-04-28','חופשת פסח','Passover break'],
['school','2027-05-12','','יום העצמאות','Independence Day'],
['school','2027-06-10','2027-06-11','חופשת שבועות','Shavuot break'],
['school','2027-07-01','2027-08-31','החופש הגדול (יסודי וגנים)','Summer vacation (primary)'],
// Muslim (estimates)
['muslim','2027-02-08','','תחילת הרמדאן','Ramadan begins'],
['muslim','2027-03-10','2027-03-12','עיד אל-פיטר','Eid al-Fitr'],
['muslim','2027-05-17','2027-05-20','עיד אל-אדחא','Eid al-Adha'],
['muslim','2027-06-06','','ראש השנה ההיג׳רית','Islamic New Year'],
['muslim','2027-08-15','','מולד הנביא','Mawlid'],
['muslim','2028-01-28','','תחילת הרמדאן','Ramadan begins'],
['muslim','2028-02-27','2028-02-29','עיד אל-פיטר','Eid al-Fitr'],
['muslim','2028-05-05','2028-05-08','עיד אל-אדחא','Eid al-Adha'],
['muslim','2028-05-25','','ראש השנה ההיג׳רית','Islamic New Year'],
['muslim','2028-08-03','','מולד הנביא','Mawlid'],
// Christian (Western and Orthodox)
['christian','2026-12-25','','חג המולד','Christmas'],
['christian','2027-01-07','','חג המולד (אורתודוקסי)','Orthodox Christmas'],
['christian','2027-03-26','','יום שישי הטוב','Good Friday'],
['christian','2027-03-28','','פסחא','Easter'],
['christian','2027-04-30','','יום שישי הטוב (אורתודוקסי)','Orthodox Good Friday'],
['christian','2027-05-02','','פסחא (אורתודוקסי)','Orthodox Easter'],
['christian','2027-12-25','','חג המולד','Christmas'],
['christian','2028-01-07','','חג המולד (אורתודוקסי)','Orthodox Christmas'],
['christian','2028-04-14','','יום שישי הטוב','Good Friday'],
['christian','2028-04-16','','פסחא (מערבי ואורתודוקסי)','Easter (Western and Orthodox)'],
['christian','2028-12-25','','חג המולד','Christmas'],
// Druze
['druze','2026-09-10','','חג הנביא סבלאן','Nabi Sabalan'],
['druze','2027-01-25','','חג אל-ח׳דר','Al-Khadr'],
['druze','2027-04-25','2027-04-28','זיארת הנביא שועייב','Nabi Shu’ayb'],
['druze','2027-05-17','2027-05-20','עיד אל-אדחא','Eid al-Adha'],
['druze','2027-09-10','','חג הנביא סבלאן','Nabi Sabalan'],
['druze','2028-01-25','','חג אל-ח׳דר','Al-Khadr'],
['druze','2028-04-25','2028-04-28','זיארת הנביא שועייב','Nabi Shu’ayb'],
['druze','2028-05-05','2028-05-08','עיד אל-אדחא','Eid al-Adha'],
['druze','2028-09-10','','חג הנביא סבלאן','Nabi Sabalan']
];
const DAY=864e5,P=s=>{const [y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const ROWS=D.map(([g,a,b,he,en])=>({g,a:P(a),b:P(b||a),he,en}));
const lang=document.documentElement.lang==='en'?'en':'he';
const nm=r=>r[lang]+(G[r.g].approx?(lang==='en'?' (approx.)':' (משוער)'):'');
// one day: names of holidays (first day of a range only) and whether a vacation covers it
function day(t,groups){
  const out={tags:[],vac:false,mark:false};
  for(const r of ROWS){if(!groups.includes(r.g)||t<r.a||t>r.b)continue;
    if(G[r.g].vac)out.vac=true;else{out.mark=true;if(t===r.a&&!out.tags.includes(r[lang]))out.tags.push(r[lang])}}
  return out;
}
// the list under the calendar: everything that touches [first,last], holidays before vacations, by date
function list(first,last,groups){
  const loc=lang==='en'?'en-US':'he-IL',f=t=>new Date(t).toLocaleDateString(loc,{day:'numeric',month:'numeric',timeZone:'UTC'});
  const seen=new Set();
  return ROWS.filter(r=>groups.includes(r.g)&&r.b>=first&&r.a<=last)
    .sort((x,y)=>x.a-y.a)
    .filter(r=>{const k=r.a+'|'+r[lang];if(seen.has(k))return false;seen.add(k);return true})
    .map(r=>({vac:!!G[r.g].vac,when:r.a===r.b?f(r.a):(lang==='he'?f(r.a)+'–'+f(r.b):f(r.a)+'–'+f(r.b)),name:nm(r),g:r.g}));
}
const last=ROWS.filter(r=>r.g==='school').reduce((m,r)=>Math.max(m,r.b),0);
window.CPH={groups:G,day,list,schoolUntil:last,DAY};
})();
