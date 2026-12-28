// ===== Dates (all as YYYY-MM-DD strings) =====
const EXAM = "2027-04-16";
const CONTENT_END = "2027-01-31";
const pad = n => String(n).padStart(2,"0");
const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dateOf = s => { const [y,m,d]=s.split("-").map(Number); return new Date(y,m-1,d); };
const addD = (s,n) => { const d=dateOf(s); d.setDate(d.getDate()+n); return isoOf(d); };
const diffD = (a,b) => Math.round((dateOf(b)-dateOf(a))/864e5);
const dowOf = s => dateOf(s).getDay();
const todayIso = () => isoOf(new Date());
const fmtLong = s => dateOf(s).toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"});
const fmtShort = s => dateOf(s).toLocaleDateString("en-US",{month:"short",day:"numeric"});
const toMin = t => { const [h,m]=String(t).split(":").map(Number); return h*60+(m||0); };
const clock = m => { const h=Math.floor(m/60)%24; return `${h%12||12}:${pad(Math.round(m%60))}${h<12?"a":"p"}`; };
const mins = m => m>=60 ? `${Math.floor(m/60)}h${Math.round(m%60)?` ${Math.round(m%60)}m`:""}` : `${Math.round(m)}m`;

const DEF_SET = () => ({start:"2026-12-22", hDay:7, hEnd:6, hWork:4, lightDow:5, wake:"08:00", bed:"23:00",
  habits:["Sleep 8 hours","Move for 30 minutes","Eat real meals"], ankiMin:90, ankiStyle:"short", deck:"full", uwTotal:3000, uwExtra:0});

const FULLS = {"2027-01-16":"Blueprint full-length 1","2027-01-30":"Blueprint full-length 2","2027-02-13":"Blueprint full-length 3",
  "2027-02-20":"AAMC Sample Test","2027-02-27":"AAMC Practice Exam 1","2027-03-06":"AAMC Practice Exam 2","2027-03-13":"AAMC Practice Exam 3",
  "2027-03-20":"AAMC Practice Exam 4","2027-03-27":"AAMC Practice Exam 5","2027-04-03":"AAMC Practice Exam 6"};
const HOLIDAYS = {"2026-12-25":"Christmas","2027-01-01":"New Year's Day"};
const ONCE = {
  "2026-12-22":[["reg","Confirm your April 16 seat","Check your AAMC registration. If you aren't registered, do it today.",15],["setup","Set up Anki","Get AnKing MCAT through AnkiHub and copy the settings in the Anki tab.",45],["uwbuy","Buy UWorld","Get access that lasts through April 16.",15],["outline","Skim the AAMC outline","What's on the MCAT Exam? PDF. It is linked in the Content tab.",30]],
  "2026-12-24":[["diag","Re-read your diagnostic misses","Your 483 half-length: for each miss, note content, misread or reasoning. Log the big ones in Scores.",60]],
  "2027-01-18":[["buy","Get the AAMC Official Prep bundle","Practice exams, Section Banks and question packs. Check the Fee Assistance Program first.",15]]
};
const phaseOf = iso => iso<=CONTENT_END ? {n:"Content sprint",k:1}
  : iso<="2027-02-19" ? {n:"Finish content + practice",k:2}
  : iso<="2027-04-10" ? {n:"AAMC material",k:3}
  : iso<EXAM ? {n:"Taper",k:4} : {n:"Test day",k:4};

// ===== Life events =====
const EV_TYPES = {class:"Class",work:"Work",appt:"Appointment",personal:"Personal",off:"Day off / away"};
function occurs(ev,iso){
  if((ev.skip||[]).includes(iso)) return false;
  if(ev.rep!=="weekly") return ev.date===iso;
  return iso>=ev.date && iso<=(ev.until||EXAM) && (ev.days||[]).includes(dowOf(iso));
}
const eventsOn = (iso,events) => events.filter(e=>occurs(e,iso)).sort((a,b)=>String(a.start||"").localeCompare(String(b.start||"")));
function targetHours(iso,set){
  const wknd = dowOf(iso)===0||dowOf(iso)===6;
  let h = wknd ? +set.hEnd : +set.hDay;
  if(dowOf(iso)===+set.lightDow) h/=2;
  return h;
}
// Study minutes that really fit: your target, capped by what the day's events leave free.
function budget(iso,set,events){
  const ev = eventsOn(iso,events);
  const own = set.dayH && set.dayH[iso]; // hours set for this one day
  if(own!=null) return Math.max(0, Math.min(own*60, toMin(set.bed)-toMin(set.wake)));
  if(ev.some(e=>e.type==="off")) return 30;
  const busy = ev.reduce((a,e)=> a + (e.start&&e.end ? Math.max(0,toMin(e.end)-toMin(e.start)) : 0),0);
  const free = toMin(set.bed)-toMin(set.wake)-busy-150; // meals, getting ready, winding down
  const worked = ev.filter(e=>e.type==="work"&&e.start&&e.end).reduce((a,e)=>a+Math.max(0,toMin(e.end)-toMin(e.start)),0);
  // Work days get a lighter load: your work-day hours, or half that after a shift of 9 hours or more.
  const cap = worked>=540 ? set.hWork*30 : worked>=240 ? set.hWork*60 : Infinity;
  return Math.max(0, Math.min(targetHours(iso,set)*60, free, cap));
}

// ===== Lesson order: biochem first, psych/soc and skills mixed in =====
function lessonOrder(){
  const ids = f => LESSONS.filter(f).map(l=>l.id);
  const early = ["bio-cell","bio-divide","bio-gen"];
  const main = [...ids(l=>l.s==="BC"), ...early, ...ids(l=>l.s==="GC"), ...ids(l=>l.s==="BIO"&&!early.includes(l.id)), ...ids(l=>l.s==="PHY"), ...ids(l=>l.s==="OC")];
  const side = [...ids(l=>l.s==="SKL"), ...ids(l=>l.s==="PS")];
  return [...main.map((id,i)=>[(i+.5)/main.length,id]), ...side.map((id,i)=>[(i+.5)/side.length-.001,id])]
    .sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
}
const ORDER = lessonOrder();

// Unfinished lessons are spread over the remaining content days, so a missed day rolls forward by itself.
function lessonPlan(S,today){
  const set=S.p.set, from = today>set.start?today:set.start;
  const left = ORDER.filter(id=>!S.p.lessons[id] || S.p.lessons[id]>=from);
  const to = from<=CONTENT_END ? CONTENT_END : addD(from,13);
  const days=[]; let total=0;
  for(let d=from; d<=to && d<EXAM; d=addD(d,1)){
    if(FULLS[d]||FULLS[addD(d,-1)]||HOLIDAYS[d]) continue;
    const w = Math.max(0,budget(d,set,S.f.events)-90); // room left after Anki and CARS
    if(w>0){ total+=w; days.push([d,total]); }
  }
  const map={}; let j=0;
  left.forEach((id,i)=>{
    if(!days.length) return;
    const at=(i+.5)/left.length*total;
    while(j<days.length-1 && days[j][1]<at) j++;
    (map[days[j][0]] = map[days[j][0]]||[]).push(id);
  });
  return map;
}

// ===== Content review ladder: Learned -> Practiced -> Reviewed -> Solid =====
const STAGES = ["Not started","Learned","Practiced","Reviewed","Solid"];
const GAP = [0,3,10,21,0]; // days until the next review after reaching each stage
const stageOf = (S,id) => S.p.st[id] ? S.p.st[id].s : (S.p.lessons[id]?1:0);

// ===== UWorld: whatever is left, spread over the days to Mar 31 =====
const UW_END = "2027-03-31";
const uwDone = (S,before) => Object.entries(S.p.done).reduce((a,[k,v])=> a + (k.endsWith("|uw") && (!before||k<before) ? +v||0 : 0), +S.p.set.uwExtra||0);
const uwDay = d => !FULLS[d] && !FULLS[addD(d,-1)] && !HOLIDAYS[d];
function uwTarget(iso,S,today){
  if(iso<today) return +S.p.done[iso+"|uw"]||0;
  if(iso>UW_END || !uwDay(iso)) return 0;
  if(S.p.done[iso+"|uw"]) return +S.p.done[iso+"|uw"];
  const left = +S.p.set.uwTotal - uwDone(S,today);
  // Bigger share on days with time to spare: days off, and after content is finished.
  const weight = d => Math.max(20, budget(d,S.p.set,S.f.events) - 140 - (d<=CONTENT_END?150:0) - (d>="2027-02-20"?120:0));
  let total=0; for(let d=today>S.p.set.start?today:S.p.set.start; d<=UW_END; d=addD(d,1)) if(uwDay(d)) total+=weight(d);
  return left>0 && total ? Math.ceil(left*weight(iso)/total) : 0;
}

// ===== The day's tasks =====
function tasksFor(iso,S,plan,today){
  const set=S.p.set, out=[];
  if(iso<set.start || iso>EXAM) return out;
  const add=(id,k,t,d,m,x)=>out.push(Object.assign({id,k,t,d,m},x||{}));
  const ph=phaseOf(iso).k;
  const anki = () => add("anki","Anki","Anki: all reviews, then new cards","Reviews first. New cards only from topics you've learned.",+set.ankiMin);
  if(iso===EXAM){ add("exam","Exam","MCAT test day","Eat breakfast, arrive early, take every break.",0); return out; }
  if(iso===addD(EXAM,-1)){ add("rest","Rest","No studying","Pack your ID and snacks. Sleep on your test-day schedule.",0); return out; }
  if(HOLIDAYS[iso]){ anki(); add("cars","CARS","Jack Westin: daily passage","Holiday or not, keep the streak.",20); return out; }
  // One-time tasks stay on today's list until they're checked off.
  const doneOn = id => Object.keys(S.p.done).find(k=>k.endsWith("|"+id));
  // Missed ones are spread out, one a day, so a backlog never lands all at once.
  let next=today;
  Object.entries(ONCE).forEach(([day,list])=>list.forEach(([id,t,d,m])=>{
    const k=doneOn(id);
    if(k){ if(k.startsWith(iso+"|")) add(id,"Do once",t,d,m); return; }
    let on=day>next?day:next;
    while(HOLIDAYS[on]) on=addD(on,1);
    next=addD(on,1);
    if(iso===on) add(id,"Do once",t,d,m);
  }));
  if(FULLS[iso]){ add("fl","Full-length",FULLS[iso],"Start at your real test time, official breaks only, phone in another room. Log your scores.",450); return out; }
  anki();
  if(FULLS[addD(iso,-1)]){ add("flrev","Review",`Review: ${FULLS[addD(iso,-1)]}`,"Every question, right or wrong. Log each miss and why.",240); return out; }
  if(ph===4){
    add("sheets","Review","Your one-page sheets","Equations, amino acids, metabolism map, P/S terms. Nothing new.",75);
    add("cars","CARS","Jack Westin: daily passage + 1 more","Stay warm. No full-lengths.",30);
    return out;
  }
  const past = iso<today;
  const lessons = past ? ORDER.filter(id=>S.p.lessons[id]===iso) : (plan[iso]||[]);
  lessons.forEach(id=>add("L:"+id,SUBJ[LESSON[id].s].n,LESSON[id].t,`${readText(id)}${notesText(id)?` (${notesText(id)})`:""}. Then recall cards, Quiz me, and unsuspend this topic in Anki.`,LESSON[id].s==="SKL"&&!KAP[id]?30:75,{lesson:id}));
  // Reviews: everything overdue lands on today; future days show what falls due then.
  const due = Object.keys(S.p.st).filter(id=>{
    if(!LESSON[id]) return false;
    if(S.p.done[iso+"|R:"+id]) return true;
    const n=S.p.st[id].next;
    return n && (iso===today ? n<=iso : iso>today && n===iso);
  }).slice(0,6);
  due.forEach(id=>add("R:"+id,"Content review",`Review: ${LESSON[id].t}`,"Recall from memory first, then check the notes. Do a few questions.",20,{review:id}));
  if(budget(iso,set,S.f.events)<=150) add("cars","CARS","Jack Westin: daily passage","Busy day: one passage, reviewed properly.",20);
  else add("cars","CARS","Jack Westin: daily passage + 2 more","Say the author's main point before reading the questions, then review every answer.",50);
  const uw = uwTarget(iso,S,today);
  if(uw) add("uw","UWorld",`UWorld: ${uw} questions + review`, ph===1 ? "Untimed, on topics you've covered. Read every explanation and log misses." : "Timed. Review every question, right or wrong.", Math.round(uw*3.2), {n:uw});
  if(ph===3){
    const sets=["Bio/Biochem Section Bank","Chem/Phys Section Bank","Psych/Soc Section Bank","AAMC question pack","AAMC CARS pack","Error log redo"];
    add("q","AAMC",sets[Math.max(0,diffD("2027-02-20",iso))%sets.length],"Timed, then review every question.",120);
  }
  return out;
}

// Mark which tasks don't fit in the day's study time.
function fit(tasks,limit){
  const rank = t => t.id==="anki"?0 : t.k==="Full-length"||t.id==="flrev"||t.k==="Do once"?1 : t.id==="cars"?1.5 : t.lesson?2 : t.review?3 : t.id==="uw"?3.5 : 6;
  let used=0;
  return tasks.map((t,i)=>[rank(t),i,t]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(([r,,t])=>{
    const extra = r>1 && used+t.m>limit+20;
    if(!extra) used+=t.m;
    return Object.assign({extra},t);
  });
}

// Lay the day out on the clock around events and meals.
function timeline(iso,tasks,S){
  const set=S.p.set, wake=toMin(set.wake), bed=toMin(set.bed);
  const fixed = eventsOn(iso,S.f.events).filter(e=>e.start&&e.end).map(e=>({s:toMin(e.start),e:toMin(e.end),t:e.title,kind:"event"}));
  [[750,"Lunch"],[1110,"Dinner"]].forEach(([s,t])=>{ if(s>=wake && s+45<=bed && !fixed.some(f=>f.s<s+45&&f.e>s)) fixed.push({s,e:s+45,t,kind:"meal"}); });
  fixed.sort((a,b)=>a.s-b.s);
  const gaps=[]; let cur=wake+45;
  fixed.forEach(f=>{ if(f.s-cur>=20) gaps.push([cur,f.s]); cur=Math.max(cur,f.e); });
  if(bed-30-cur>=20) gaps.push([cur,bed-30]);
  const blocks=[]; let g=0;
  const first = t => t.id==="setup"?-1 : t.id==="anki"?0 : t.id==="cars"?1 : 2; // Anki and CARS while fresh
  tasks.filter(t=>!t.extra&&t.m).sort((a,b)=>first(a)-first(b)).forEach(t=>{
    let need=t.m;
    while(need>0 && g<gaps.length){
      const [s,e]=gaps[g], len=Math.min(need,e-s,120);
      if(len<Math.min(20,need)){ g++; continue; }
      blocks.push({s,e:s+len,t:t.t+(len<need||need<t.m?" (part)":""),kind:"study",task:t});
      need-=len; gaps[g][0]=s+len+10;
      if(need<20 && len<t.m) need=0; // no tiny leftover blocks
    }
  });
  return [...fixed,...blocks].sort((a,b)=>a.s-b.s);
}
