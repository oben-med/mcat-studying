const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);
// ===== State + sync =====
const DEF = () => ({p:{lessons:{},conf:{},done:{},st:{},set:DEF_SET()}, c:{s:{},custom:[]}, l:{fl:[],qb:[],err:[]}, f:{events:[],todos:[],habits:{}}});
let S = DEF();
function normalize(k,v){ const d=DEF()[k]; const o=Object.assign({},d,v||{}); for(const key in d){ if(o[key]==null) o[key]=d[key]; } if(k==="p") o.set=Object.assign(DEF_SET(),o.set); return o; }
const LSK = "road520:";
const KEYS = ["p","c","l","f"];
function lsGet(k){ try{ const v=localStorage.getItem(LSK+k); return v?JSON.parse(v):null; }catch(e){ return null; } }
function lsSet(k){ try{ localStorage.setItem(LSK+k, JSON.stringify(S[k])); }catch(e){} }
KEYS.forEach(k=>{ const v=lsGet(k); if(v) S[k]=normalize(k,v); });

let refs = null, syncMode = "connect";
const W = {p:{},c:{},l:{},f:{}};
const confirmed = {};
function setSync(m){
  syncMode = m;
  const el = document.getElementById("sync");
  const map = {connect:["wait","Connecting…"],ok:["ok","Synced to your account"],saving:["wait","Saving…"],local:["off","Saved on this device only"],slow:["wait","Can't reach storage yet"],err:["off","Sync stopped: saving on this device"]};
  const [cls,txt] = map[m]||map.connect;
  el.className = "pill "+cls; el.innerHTML = `<i></i>${txt}`;
}
function save(k){
  lsSet(k);
  if(!refs) return;
  const w = W[k]; w.dirty = true; clearTimeout(w.t);
  setSync("saving");
  w.t = setTimeout(()=>flush(k), 700);
}
async function flush(k){
  const w = W[k];
  if(w.busy || !w.dirty || !refs || !confirmed[k]) return; // never write before the stored copy has been read
  w.dirty = false; w.busy = true;
  try{ await refs[k].set(JSON.parse(JSON.stringify(S[k]))); }
  catch(e){
    if(e && e.code==="unavailable"){ await new Promise(r=>setTimeout(r,800+Math.random()*800)); try{ await refs[k].set(JSON.parse(JSON.stringify(S[k]))); }catch(e2){ w.busy=false; setSync("err"); refs=null; return; } }
    else if(e && e.code==="quota_exceeded"){ toast("Storage is full. Delete old entries to keep syncing."); }
    else { w.busy=false; setSync("err"); refs=null; return; }
  }
  w.busy = false;
  if(w.dirty) flush(k);
  else if(KEYS.every(x=>!W[x].dirty && !W[x].busy)) setSync("ok");
}
let pendingRender = false;
function softRender(){
  const a = document.activeElement;
  if(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type!=="checkbox"){ pendingRender = true; return; }
  render();
}
document.addEventListener("focusout",()=>{ if(pendingRender){ pendingRender=false; setTimeout(render,0); } });

async function initDb(){
  const cl = window.claude;
  if(!cl || typeof cl.use!=="function"){ setSync("local"); return; }
  let db=null, user=null;
  try{ [db,user] = await Promise.all([cl.use("db"), cl.use("user")]); }catch(e){}
  if(!db || !user){ setSync("local"); return; }
  let id=null; try{ id = await user.id(); }catch(e){}
  if(!id){ setSync("local"); return; }
  const col = db.collection("data/users/"+id);
  refs = {p:col.doc("progress"), c:col.doc("cards"), l:col.doc("logs"), f:col.doc("life")};
  const slow = setTimeout(()=>{ if(syncMode==="connect") setSync("slow"); }, 10000);
  KEYS.forEach(k=>{
    refs[k].onSnapshot(snap=>{
      if(snap.metadata.hasPendingWrites || W[k].busy) return;
      const first = !confirmed[k];
      if(!snap.metadata.fromCache) confirmed[k]=true;
      if(W[k].dirty && !(first && snap.exists)){ flush(k); return; }
      if(!snap.exists){
        if(!snap.metadata.fromCache && JSON.stringify(S[k])!==JSON.stringify(DEF()[k])){ W[k].dirty=true; flush(k); }
      } else {
        W[k].dirty=false;
        const d = normalize(k, snap.data());
        if(JSON.stringify(d)!==JSON.stringify(S[k])){ S[k]=d; lsSet(k); softRender(); }
      }
      if(KEYS.every(x=>confirmed[x])){ clearTimeout(slow); if(syncMode!=="saving") setSync("ok"); }
    }, ()=>{ clearTimeout(slow); setSync("err"); refs=null; });
  });
}

// ===== Derived =====
const isDone = (iso,t) => t.lesson ? !!S.p.lessons[t.lesson] : !!S.p.done[iso+"|"+t.id];
function setDone(iso,t,v){
  if(t.lesson){ setLesson(t.lesson,v); return; }
  const key=iso+"|"+t.id;
  if(t.review){
    const st=S.p.st[t.review];
    if(v && st){ S.p.done[key]={s:st.s,next:st.next}; const s=Math.min(4,st.s+1); st.s=s; st.next=s<4?addD(todayIso(),S.p.conf[t.review]===1?Math.ceil(GAP[s]/2):GAP[s]):null; }
    else if(!v){ const prev=S.p.done[key]; if(st && prev && prev.s){ st.s=prev.s; st.next=prev.next; } delete S.p.done[key]; }
    else S.p.done[key]=1;
  } else { if(v) S.p.done[key]=t.n||1; else delete S.p.done[key]; }
  save("p");
}
function setLesson(id,v){
  if(v){ S.p.lessons[id]=todayIso(); if(!S.p.st[id]) S.p.st[id]={s:1,next:addD(todayIso(),GAP[1])}; toast(`${LESSON[id].t}: marked learned. Review in 3 days.`); }
  else { delete S.p.lessons[id]; delete S.p.st[id]; }
  save("p");
}
function streak(){
  let d=todayIso(), n=0;
  if(!S.p.done[d+"|anki"]) d=addD(d,-1);
  while(S.p.done[d+"|anki"]){ n++; d=addD(d,-1); }
  return n;
}
function deck(){
  const m = {};
  Object.keys(S.p.lessons).forEach(lid=>{ const l=LESSON[lid]; if(!l) return; l.c.forEach((qa,k)=>{ m[lid+"#"+k]={q:qa[0],a:qa[1],src:l.t,s:l.s}; }); });
  (S.c.custom||[]).forEach(c=>{ m[c.id]={q:c.q,a:c.a,src:"Your card",s:c.s||"SKL",custom:true}; });
  return m;
}
function dueIds(){
  const t = todayIso(), m = deck();
  return Object.keys(m).filter(id=>{ const st=S.c.s[id]; return !st || st.d<=t; })
    .sort((a,b)=>((S.c.s[a]||{d:""}).d).localeCompare((S.c.s[b]||{d:""}).d));
}
// ===== UI helpers =====
const view = document.getElementById("view");
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove("show"),2600); }
const subjChip = s => `<span class="subj" style="--sc:var(--s-${s})">${esc(SUBJ[s].n)}</span>`;
const CONF = ["Not rated","Don't know it","Shaky","Solid"];
const confPill = c => `<span class="conf c${c||0}">${CONF[c||0]}</span>`;
const delBtn = (kind,id) => `<button class="btn ghost small" data-act="del" data-kind="${kind}" data-id="${esc(id)}">${delArm===kind+id?"Confirm delete":"Delete"}</button>`;
const planNow = () => lessonPlan(S,todayIso());
const dayTasks = (iso,plan) => fit(tasksFor(iso,S,plan||planNow(),todayIso()), budget(iso,S.p.set,S.f.events));

function taskRow(iso,t){
  const done = isDone(iso,t), acts=[];
  if(t.lesson||t.review) acts.push(`<a class="btn small" href="#lesson-${t.lesson||t.review}">Open lesson</a>`);
  if(t.id==="anki"||t.id==="setup") acts.push(`<a class="btn small" href="#anki">Anki</a>`);
  if(t.id==="fl"||t.id==="diag"||t.id==="flrev") acts.push(`<a class="btn small" href="#scores">Scores</a>`);
  const cid = `t-${iso}-${esc(t.id)}`;
  return `<div class="task${done?" done":""}">
    <input type="checkbox" id="${cid}" data-act="task" data-iso="${iso}" data-id="${esc(t.id)}" ${done?"checked":""} ${iso>todayIso()?"disabled":""}>
    <div class="t"><label for="${cid}"><span class="kind">${esc(t.k)}</span><b>${esc(t.t)}</b></label><span class="d">${esc(t.d)}</span>${acts.length?`<div class="acts">${acts.join("")}</div>`:""}</div>
    <span class="m">${t.m?mins(t.m):""}</span></div>`;
}

// ===== Today =====
let viewDay = null;
function vToday(){
  const today=todayIso(), set=S.p.set, iso=viewDay||today, plan=planNow();
  const tasks=dayTasks(iso,plan), main=tasks.filter(t=>!t.extra), extra=tasks.filter(t=>t.extra);
  const total=main.reduce((a,t)=>a+t.m,0), doneN=main.filter(t=>isDone(iso,t)).length;
  const tl=timeline(iso,tasks,S), ev=eventsOn(iso,S.f.events);
  const todos=S.f.todos.filter(t=> t.date===iso || (iso===today && !t.done && t.date<today));
  const left=ORDER.filter(id=>!S.p.lessons[id]).length;
  const lastFl=[...S.l.fl].sort((a,b)=>a.date.localeCompare(b.date)).pop();
  const hab=S.f.habits[iso]||[];
  const perDay=Object.values(plan).map(a=>a.length), peak=perDay.length?Math.max(...perDay):0;
  const need=main.concat(extra).filter(t=>t.lesson).length;
  return `
  <section class="hero">
    <div class="hero-l"><span class="eyebrow">${iso===today?"Today":iso<today?"Past day":"Coming up"} · ${esc(phaseOf(iso).n)}</span>
      <h1>${esc(fmtLong(iso))}</h1><p class="muted">About ${mins(budget(iso,set,S.f.events))} of study time fits this day.</p></div>
    <div class="row"><button class="btn" data-act="day" data-d="-1" aria-label="Previous day">← Prev</button><button class="btn" data-act="day" data-d="0">Today</button><button class="btn" data-act="day" data-d="1" aria-label="Next day">Next →</button></div>
  </section>
  <section class="tiles">
    <div class="tile"><span class="v">${Math.max(0,diffD(today,EXAM))}</span><span class="k">days until April 16</span></div>
    <div class="tile"><span class="v">${ORDER.length-left}<span class="muted" style="font-size:15px">/${ORDER.length}</span></span><span class="k">lessons learned</span></div>
    <div class="tile"><span class="v">${uwDone(S)}<span class="muted" style="font-size:15px">/${+set.uwTotal}</span></span><span class="k">UWorld questions · ${streak()}-day Anki streak</span></div>
    <div class="tile"><span class="v">${lastFl?flTotal(lastFl):483}</span><span class="k">${lastFl?esc(lastFl.exam):"diagnostic, Nov 13"}</span></div>
  </section>
  ${iso===today && (extra.length||peak>3)?`<p class="wk-note">${extra.length?`Today's full plan is ${mins(total+extra.reduce((a,t)=>a+t.m,0))}, more than fits. The overflow is under "If you have time". `:""}${peak>3?`You're at ${peak} lessons on some days to finish content by ${fmtShort(CONTENT_END)}. Add study hours in Settings if that's too much.`:""}</p>`:""}
  ${dumpBox()}
  <div class="grid2">
    <div class="col">
      <section class="card">
        <div class="card-h"><h2>Study plan</h2><span class="muted small num">${doneN}/${main.length} done · ${mins(total)}</span></div>
        ${main.length?`<div class="tasks">${main.map(t=>taskRow(iso,t)).join("")}</div>`:`<p class="empty">${iso<set.start?"Your plan starts "+fmtShort(set.start)+".":"Nothing scheduled."}</p>`}
        ${extra.length?`<h3>If you have time</h3><div class="tasks">${extra.map(t=>taskRow(iso,t)).join("")}</div>`:""}
      </section>
      <section class="card">
        <div class="card-h"><h2>To-dos</h2><span class="muted small">life stuff</span></div>
        <div class="tasks">${todos.map(t=>`<div class="task${t.done?" done":""}"><input type="checkbox" id="td-${t.id}" data-act="todo" data-id="${t.id}" ${t.done?"checked":""}><div class="t"><label for="td-${t.id}"><b>${esc(t.t)}</b></label>${t.date<iso?`<span class="d">from ${esc(fmtShort(t.date))}</span>`:""}</div>${delBtn("todo",t.id)}</div>`).join("")}</div>
        <form class="row" data-form="todo"><input class="in" style="flex:1;min-width:180px" name="t" placeholder="Laundry, call mom, pay rent…" aria-label="New to-do" required><button class="btn" type="submit">Add</button></form>
      </section>
    </div>
    <div class="col">
      <section class="card">
        <div class="card-h"><h2>Schedule</h2><a class="btn ghost small" href="#calendar">Add event</a></div>
        ${ev.filter(e=>!e.start).map(e=>`<p class="wk-note">${esc(e.title)} (all day)</p>`).join("")}
        ${tl.length?`<div class="tl">${tl.map(b=>`<div class="slot ${b.kind}"><span class="num">${clock(b.s)}–${clock(b.e)}</span><span>${esc(b.t)}</span></div>`).join("")}</div>`:`<p class="empty">Nothing on the clock.</p>`}
      </section>
      <section class="card"><h3>Daily basics</h3>
        <div class="tasks">${set.habits.map((h,i)=>`<div class="task"><input type="checkbox" id="hb-${i}" data-act="habit" data-iso="${iso}" data-i="${i}" ${hab.includes(h)?"checked":""}><div class="t"><label for="hb-${i}">${esc(h)}</label></div></div>`).join("")}</div></section>
    </div>
  </div>`;
}

// ===== Type it in plain words =====
function dumpBox(){
  const ready = dumpState.st==="ready";
  const line = (b,d) => `<div class="task" style="grid-template-columns:minmax(0,1fr)"><div class="t"><b>${esc(b)}</b><span class="d">${esc(d)}</span></div></div>`;
  return `<section class="card">
    <div class="card-h"><h2>Tell me what's going on</h2><span class="muted small">adds, moves or cancels</span></div>
    <textarea class="in" id="dump" rows="3" aria-label="Describe your schedule" placeholder="I work Friday 5 to 9pm. Cancel my shift on the 27th. Dentist Jan 8 at 2.">${esc(dumpText)}</textarea>
    <div class="row"><button class="btn primary" data-act="parse" ${dumpState.st==="loading"?"disabled":""}>${dumpState.st==="loading"?"Reading…":"Update my plan"}</button></div>
    ${dumpState.st==="error"?`<p class="empty">${esc(dumpState.msg)}</p>`:""}
    ${ready?`<div class="tasks">${dumpState.remove.map(e=>line("Remove: "+e.title,describe(e))).join("")}${dumpState.skip.map(k=>line("Cancel: "+k.title,fmtShort(k.date)+" only")).join("")}${dumpState.events.map(e=>line("Add: "+e.title,describe(e))).join("")}${dumpState.todos.map(t=>line("To-do: "+t.t,fmtShort(t.date))).join("")}</div>
      <div class="row"><button class="btn primary" data-act="accept">Yes, do this</button><button class="btn" data-act="discard">Discard</button></div>`:""}
  </section>`;
}

// ===== Calendar =====
let calMonth=null, calSel=null, dumpText="", dumpState={st:"idle"};
function vCalendar(){
  const today=todayIso(); calSel=calSel||today; calMonth=calMonth||calSel.slice(0,7);
  const first=calMonth+"-01", start=addD(first,-dowOf(first)), plan=planNow();
  const cells=[];
  for(let i=0;i<42;i++){
    const d=addD(start,i); if(i>=35 && d.slice(0,7)!==calMonth) break;
    const ev=eventsOn(d,S.f.events), tk=tasksFor(d,S,plan,today), n=tk.filter(t=>t.lesson).length;
    const tag=d===EXAM?`<b class="tg exam">MCAT</b>`:FULLS[d]?`<b class="tg fl">Full-length</b>`:n?`<span class="tg">${n} lesson${n>1?"s":""}</span>`:"";
    cells.push(`<button class="cell${d.slice(0,7)!==calMonth?" out":""}${d===today?" today":""}" data-act="sel" data-iso="${d}" aria-pressed="${d===calSel}" aria-label="${esc(fmtLong(d))}">
      <span class="num">${dateOf(d).getDate()}</span>${tag}${ev.slice(0,2).map(e=>`<span class="ev">${esc(e.title)}</span>`).join("")}${ev.length>2?`<span class="ev">+${ev.length-2}</span>`:""}</button>`);
  }
  const sel=eventsOn(calSel,S.f.events), tasks=dayTasks(calSel,plan);
  const title=dateOf(first).toLocaleDateString("en-US",{month:"long",year:"numeric"});
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Now → April 16</span><h1>Calendar</h1><p class="muted">Add your classes, shifts and plans. Study time moves around them.</p></div></section>
  <section class="card">
    <div class="card-h"><h2>${esc(title)}</h2><div class="row"><button class="btn small" data-act="month" data-d="-1" aria-label="Previous month">←</button><button class="btn small" data-act="month" data-d="1" aria-label="Next month">→</button></div></div>
    <div class="cal">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=>`<span class="dow">${d}</span>`).join("")}${cells.join("")}</div>
  </section>
  ${dumpBox()}
  <div class="grid2 even">
    <section class="card">
      <div class="card-h"><h2>${esc(fmtLong(calSel))}</h2><button class="btn small" data-act="openday">Open day</button></div>
      ${sel.length?`<div class="tasks">${sel.map(e=>`<div class="task" style="grid-template-columns:minmax(0,1fr) auto"><div class="t"><b>${esc(e.title)}</b><span class="d">${esc(describe(e))}</span></div><div class="row">${e.rep==="weekly"?`<button class="btn small" data-act="skip" data-id="${e.id}">Skip this day</button>`:""}${delBtn("event",e.id)}</div></div>`).join("")}</div>`:`<p class="empty">No events.</p>`}
      <h3>Study that day</h3>
      ${tasks.length?`<ul class="notes small">${tasks.map(t=>`<li>${esc(t.t)}${t.m?` <span class="muted">(${mins(t.m)}${t.extra?", optional":""})</span>`:""}</li>`).join("")}</ul>`:`<p class="empty">Nothing.</p>`}
    </section>
    <section class="card">
      <h2>Add an event</h2>
      <form class="f" data-form="event">
        <label class="fl" for="et1" style="grid-column:1/-1">What<input class="in" id="et1" name="title" required></label>
        <label class="fl" for="ety">Type<select class="in" id="ety" name="type">${Object.entries(EV_TYPES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></label>
        <label class="fl" for="ed1">Date<input class="in" type="date" id="ed1" name="date" value="${calSel}" required></label>
        <label class="fl" for="es1">Start<input class="in" type="time" id="es1" name="start"></label>
        <label class="fl" for="ee1">End<input class="in" type="time" id="ee1" name="end"></label>
        <fieldset style="grid-column:1/-1"><legend class="small muted">Repeats weekly on (leave empty for one time)</legend><div class="row">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d,i)=>`<label class="chip"><input type="checkbox" name="d${i}"> ${d}</label>`).join("")}</div></fieldset>
        <label class="fl" for="eu1">Repeat until<input class="in" type="date" id="eu1" name="until"></label>
        <button class="btn primary" type="submit">Add event</button>
      </form>
    </section>
  </div>`;
}
const describe = e => [EV_TYPES[e.type]||"Event", e.rep==="weekly"?`every ${(e.days||[]).map(d=>["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d]).join(", ")}${e.until?" until "+fmtShort(e.until):""}`:fmtShort(e.date), e.start&&e.end?`${clock(toMin(e.start))}–${clock(toMin(e.end))}`:""].filter(Boolean).join(" · ");
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s||"");
const isTime = s => /^\d{2}:\d{2}$/.test(s||"");
function cleanEvent(e){
  if(!e || !e.title || !isDate(e.date)) return null;
  const days=Array.isArray(e.days)?e.days.map(Number).filter(d=>d>=0&&d<=6):[];
  return {id:uid(),title:String(e.title).slice(0,80),type:EV_TYPES[e.type]?e.type:"personal",date:e.date,
    start:isTime(e.start)?e.start:"",end:isTime(e.end)?e.end:"",rep:days.length?"weekly":"none",days,until:isDate(e.until)?e.until:""};
}
async function parseDump(){
  if(!dumpText.trim()) return;
  const s=await getSample();
  if(!s){ dumpState={st:"error",msg:"This needs Claude access. Open the page on claude.ai while signed in, or use the form below."}; render(); return; }
  dumpState={st:"loading"}; render();
  const today=todayIso();
  const current=S.f.events.filter(e=>e.rep==="weekly"||e.date>=today).slice(0,80).map(e=>({id:e.id,title:e.title,date:e.date,start:e.start,end:e.end,days:e.days,until:e.until}));
  const prompt=`Turn this description of someone's schedule into JSON. Today is ${today} (${fmtLong(today)}). Their exam is ${EXAM}.
Events already on the calendar: ${JSON.stringify(current)}
Text: """${dumpText.slice(0,3000)}"""
Return ONLY: {"events":[{"title":"","type":"class|work|appt|personal|off","date":"YYYY-MM-DD","start":"HH:MM","end":"HH:MM","days":[],"until":"YYYY-MM-DD"}],"todos":[{"t":"","date":"YYYY-MM-DD"}],"remove":["id"],"skip":[{"id":"","date":"YYYY-MM-DD"}]}
Rules: repeating weekly items use days (0=Sunday .. 6=Saturday), with date = first occurrence. One-off items use days: []. Leave start/end/until as "" if unknown; if only a start time is given, end one hour later. Trips and full days away use type "off", one event per day. Errands and deadlines are todos. Times are 24-hour.
To cancel or delete a one-off event, or a whole weekly series, put its id in remove. To cancel one date of a weekly event, use skip. To move or change an event, remove or skip the old one and add the new one. Never add an event that is already on the calendar.`;
  try{
    let v=null;
    if(typeof s.json==="function"){ try{ v=await s.json(prompt); }catch(err){ if(err&&err.code==="not_granted") throw err; } }
    if(!v){ const r=await s(prompt); v=parseJSON(r&&r.text); }
    const events=((v&&v.events)||[]).map(cleanEvent).filter(Boolean);
    const todos=((v&&v.todos)||[]).filter(t=>t&&t.t).map(t=>({id:uid(),t:String(t.t).slice(0,120),date:isDate(t.date)?t.date:today,done:false}));
    const byId=id=>S.f.events.find(e=>e.id===id);
    const remove=((v&&v.remove)||[]).map(byId).filter(Boolean);
    const skip=((v&&v.skip)||[]).filter(k=>k&&byId(k.id)&&isDate(k.date)).map(k=>({id:k.id,date:k.date,title:byId(k.id).title}));
    dumpState = events.length||todos.length||remove.length||skip.length ? {st:"ready",events,todos,remove,skip} : {st:"error",msg:"I couldn't find anything to change in that. Try adding days and times."};
  }catch(err){
    dumpState={st:"error",msg:err&&err.code==="not_granted"?"Claude access wasn't granted. Press the button again to allow it, or use the form below.":"That didn't work. Try again in a minute, or use the form below."};
  }
  if(route()==="calendar"||route()==="today") render();
}

// ===== Content review =====
let courseFilter="all";
function vContent(){
  const subs=["BC","BIO","GC","OC","PHY","PS","SKL"];
  const ls=ORDER.map(id=>LESSON[id]).filter(l=>courseFilter==="all"||l.s===courseFilter);
  const bars=subs.map(s=>{ const L2=LESSONS.filter(l=>l.s===s), c=[0,0,0,0,0]; L2.forEach(l=>c[stageOf(S,l.id)]++);
    const seg=(n,o)=>n?`<span style="width:${n/L2.length*100}%;background:var(--good);opacity:${o}"></span>`:"";
    return `<div class="mrow"><span>${subjChip(s)}</span><span class="stack">${seg(c[4],1)}${seg(c[3],.7)}${seg(c[2],.5)}${seg(c[1],.3)}</span><span class="num small muted">${L2.length-c[0]}/${L2.length}</span></div>`; }).join("");
  const counts=[0,0,0,0,0]; ORDER.forEach(id=>counts[stageOf(S,id)]++);
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Content review stages</span><h1>Content</h1>
  <p class="muted">Each topic climbs: Learned → Practiced (3 days later) → Reviewed (10 days) → Solid (21 days). Reviews appear in your plan by themselves.</p></div></section>
  <section class="tiles five">${STAGES.map((n,i)=>`<div class="tile"><span class="v">${counts[i]}</span><span class="k">${n}</span></div>`).join("")}</section>
  <div class="grid2">
    <section class="card">
      <div class="chips" role="group" aria-label="Filter by subject"><button class="chip" data-act="cf" data-v="all" aria-pressed="${courseFilter==="all"}">All</button>${subs.map(s=>`<button class="chip" data-act="cf" data-v="${s}" aria-pressed="${courseFilter===s}">${esc(SUBJ[s].n)}</button>`).join("")}</div>
      <div class="lessons">${ls.map(l=>`<div class="lrow" style="--sc:var(--s-${l.s})"><span class="stripe"></span>
        <span class="lt"><a href="#lesson-${l.id}"><b>${esc(l.t)}</b></a><span class="small muted">${esc(readText(l.id))}${S.p.st[l.id]&&S.p.st[l.id].next?" · review "+fmtShort(S.p.st[l.id].next):""}</span></span>
        <select class="in stage" data-act="stage" data-id="${l.id}" aria-label="Stage for ${esc(l.t)}">${STAGES.map((n,i)=>`<option value="${i}" ${stageOf(S,l.id)===i?"selected":""}>${n}</option>`).join("")}</select></div>`).join("")}</div>
    </section>
    <section class="card"><h3>Progress by subject</h3><div class="mastery">${bars}</div><p class="muted small">Darker green means a later stage. Already know something well from class? Set its stage here and the plan skips it.</p></section>
  </div>
  <section class="card">
    <div class="card-h"><h2>AAMC outline</h2><a class="btn small" href="${AAMC_PDF}" target="_blank" rel="noopener">Official PDF</a></div>
    <p class="muted small">Every content category on the exam and how many of its topics you've learned. The percentage is your Nov 13 diagnostic. Short titles: check the PDF for the exact wording and subtopics.</p>
    <div class="tbl-wrap"><table><thead><tr><th>Category</th><th>Covers</th><th class="n">Learned</th></tr></thead><tbody>${OUTLINE.map(([c,t,ids],i)=>{ const list=ids.split(" "), n=list.filter(x=>stageOf(S,x)>0).length, fc=parseInt(c,10), head=i===0||parseInt(OUTLINE[i-1][0],10)!==fc;
      return `${head?`<tr><th colspan="3">Foundational concept ${fc} · diagnostic ${DIAG_FC[fc]}%</th></tr>`:""}<tr><td class="num">${c}</td><td style="white-space:normal">${esc(t)}</td><td class="n" style="color:${n===list.length?"var(--good)":n?"var(--warn)":"var(--muted)"}">${n}/${list.length}</td></tr>`; }).join("")}</tbody></table></div>
  </section>`;
}

// ===== Anki chooser =====
const DECKS = {
  lean:{n:"MileDown only",cards:2900,why:"The smallest well-known full deck. Every card can be seen several times before April. Psych/Soc is thinner, so read P/S lessons carefully."},
  combo:{n:"MileDown + Mr. Pankow (Psych/Soc)",cards:5150,why:"MileDown keeps the sciences short, and Mr. Pankow covers Psych/Soc, where memorizing pays most."},
  full:{n:"AnKing MCAT",cards:6200,why:"Still updated and folds in the Pankow Psych/Soc cards. It's large, so it only works with real time every day."}
};
function pickDeck(set){ if(DECKS[set.deck]) return set.deck; const m=+set.ankiMin; return m<=45?"lean":(m>=90&&set.ankiStyle==="detailed")?"full":"combo"; }
function vAnki(){
  const set=S.p.set, key=pickDeck(set), d=DECKS[key], today=todayIso(), plan=planNow();
  const daysNew=Math.max(1,diffD(today,"2027-03-15")), perDay=Math.ceil(d.cards/daysNew), est=Math.round(perDay*1.5);
  const topics=[...new Set((plan[today]||[]).concat(ORDER.filter(id=>S.p.lessons[id]===today)))].map(id=>LESSON[id].t);
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Deck and settings</span><h1>Anki</h1><p class="muted">Stick with one deck. Switching decks is how people lose weeks.</p></div></section>
  <div class="grid2">
    <div class="col">
      <section class="card">
        <label class="fl" for="adk">Your deck<select class="in" id="adk" data-act="set" data-k="deck">${Object.entries(DECKS).map(([k,v])=>`<option value="${k}" ${key===k?"selected":""}>${v.n}</option>`).join("")}</select></label>
        <label class="fl" for="am">Minutes for Anki on a normal day<select class="in" id="am" data-act="set" data-k="ankiMin">${[30,45,60,75,90,120].map(v=>`<option value="${v}" ${+set.ankiMin===v?"selected":""}>${mins(v)}</option>`).join("")}</select></label>
      </section>
      <section class="card pick"><span class="eyebrow">Your deck</span><h2>${d.n}</h2><p>${d.why}</p>
        <p class="small"><b class="num">~${d.cards.toLocaleString("en-US")}</b> cards · <b class="num">~${perDay}</b> new per day to see them all by Mar 15 · roughly <b class="num">${mins(est)}</b> a day at that pace</p>
        ${est>+set.ankiMin?`<p class="wk-note">That's more than your ${mins(+set.ankiMin)}. At your time, plan on about ${Math.floor(+set.ankiMin/1.5)} new cards a day and unsuspend weak topics first.</p>`:""}
        <p class="muted small">Card counts are approximate and change between versions. The time estimate is a rule of thumb.</p></section>
    </div>
    <div class="col">
      <section class="card"><h3>Unsuspend today</h3>${topics.length?`<ul class="notes small">${topics.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:`<p class="muted small">No new topics today. Just do your reviews.</p>`}</section>
      <section class="card"><h3>Set it up (once)</h3><ol class="steps">
        <li>Install Anki from <a href="https://apps.ankiweb.net" target="_blank" rel="noopener">apps.ankiweb.net</a> and make a free AnkiWeb account.</li>
        <li>Install the AnkiHub add-on, sign in, subscribe to AnKing MCAT and sync.</li>
        <li>In Browse, select the whole deck and suspend it.</li>
        <li>After each chapter, find its Kaplan tag in Browse and unsuspend those cards.</li>
        <li>Every day: reviews first, then new cards. Use only Again and Good.</li></ol></section>
      <section class="card"><h3>Settings</h3><p class="muted small">Click the gear next to the deck, then Options.</p>
        <div class="tbl-wrap"><table><tbody>${[["FSRS","On"],["Desired retention","0.90"],["New cards/day","40 in week 1, then 60"],["Maximum reviews/day","9999"],["Learning steps","15m"],["Relearning steps","15m"],["Insertion order","Sequential"],["New/review order","Show after reviews"],["Bury (all three)","On"],["Leech action","Tag only"],["Optimize FSRS","At 1,000 reviews, then monthly"],["Maximum interval","40 days, from Mar 1"]].map(([k,v])=>`<tr><td>${k}</td><td><b>${v}</b></td></tr>`).join("")}</tbody></table></div></section>
      <section class="card"><h3>Your own cards</h3><p class="muted small">For things you keep missing, the built-in deck also works.</p><a class="btn" href="#review">Open the card deck${dueIds().length?` (${dueIds().length} due)`:""}</a></section>
    </div>
  </div>`;
}

// ===== Settings =====
function vSettings(){
  const s=S.p.set;
  const num=(k,l)=>`<label class="fl" for="s-${k}">${l}<input class="in num" type="number" min="0" max="12" step="0.5" id="s-${k}" data-act="set" data-k="${k}" value="${+s[k]}"></label>`;
  const inp=(k,l,t)=>`<label class="fl" for="s-${k}">${l}<input class="in" type="${t}" id="s-${k}" data-act="set" data-k="${k}" value="${esc(s[k])}"></label>`;
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Make it yours</span><h1>Settings</h1><p class="muted">The whole plan recalculates when you change these.</p></div></section>
  <div class="grid2 even">
    <section class="card"><h2>Study hours per day</h2><div class="f">${num("hDay","Weekday")}${num("hEnd","Weekend")}${num("hWork","Work day")}</div>
      <div class="f"><label class="fl" for="s-light">Half day<select class="in" id="s-light" data-act="set" data-k="lightDow">${["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map((d,i)=>`<option value="${i}" ${+s.lightDow===i?"selected":""}>${d}</option>`).join("")}<option value="-1" ${+s.lightDow===-1?"selected":""}>None</option></select></label></div></section>
    <section class="card"><h2>UWorld</h2><div class="f"><label class="fl" for="s-uwTotal">Questions in the bank<input class="in num" type="number" id="s-uwTotal" data-act="set" data-k="uwTotal" value="${+s.uwTotal}"></label><label class="fl" for="s-uwExtra">Done outside the checklist<input class="in num" type="number" id="s-uwExtra" data-act="set" data-k="uwExtra" value="${+s.uwExtra}"></label></div><p class="muted small">Check your real total inside UWorld. The daily number is what is left, spread to Mar 31, with more on days off.</p></section>
    <section class="card"><h2>Your day</h2><div class="f">${inp("wake","Wake up","time")}${inp("bed","Bed","time")}</div>
      <label class="fl" for="s-hab">Daily basics, one per line<textarea class="in" id="s-hab" data-act="set" data-k="habits">${esc(s.habits.join("\n"))}</textarea></label></section>
    <section class="card"><h2>How it works</h2><ul class="notes small">
      <li>Unfinished lessons are spread over the days left until ${fmtShort(CONTENT_END)}, biochem first. Miss a day and they move forward.</li>
      <li>Blueprint full-lengths: Jan 16, Jan 30, Feb 13. AAMC exams: Saturdays from Feb 20 to Apr 3.</li>
      <li>Check where you stand on Mar 21. If your AAMC average is well under your goal, think about a later date while you still can.</li></ul></section>
    <section class="card"><h2>Backup</h2><div class="row"><button class="btn" data-act="backup">Copy backup code</button></div>
      <form data-form="restore" class="f" style="grid-template-columns:1fr"><label class="fl" for="rb">Restore from backup code<textarea class="in" id="rb" name="code"></textarea></label><button class="btn" type="submit">Restore</button></form></section>
  </div>`;
}
const QZ = {};
function vLesson(id){
  const l = LESSON[id]; if(!l) return `<p>Lesson not found. <a href="#content">Back to Content</a></p>`;
  const done = !!S.p.lessons[id], conf = S.p.conf[id]||0;
  const yt = "https://www.youtube.com/results?search_query="+encodeURIComponent("Khan Academy MCAT "+l.t.replace(/[:,]/g," "));
  const res = [`<li><b>Read: ${esc(readText(id))}</b>${chapters(id).length?` <span class="muted small">(${chapters(id).map(c=>esc(c.t)).join("; ")})</span>`:""}</li>`, `<li><a href="${yt}" target="_blank" rel="noopener">Watch: Khan Academy MCAT videos on this topic</a> <span class="muted small">(free, YouTube search)</span></li>`];
  if(l.s==="PS") res.push(`<li>You have no Kaplan P/S book, so use the free Khan Academy videos plus the Pankow cards.</li>`);
  if(id==="skl-cars") res.push(`<li><a href="https://jackwestin.com/" target="_blank" rel="noopener">Jack Westin</a>: a free CARS passage every day.</li>`);
  const qz = QZ[id]||{st:"idle"};
  return `
  <a class="btn ghost" href="#content">← Content</a>
  <section class="lesson-head">
    <span class="eyebrow" style="color:var(--s-${l.s})">${esc(SUBJ[l.s].n)} · ${STAGES[stageOf(S,id)]}</span>
    <h1>${esc(l.t)}</h1>
    <div class="row">${confPill(conf)} ${done?`<span class="conf c3">Completed</span>`:""}
      <button class="btn ${done?"":"primary"}" data-act="lessondone" data-id="${id}">${done?"Mark not complete":"Mark lesson complete (+"+l.c.length+" cards)"}</button></div>
  </section>
  <div class="grid2">
    <div style="display:flex;flex-direction:column;gap:18px;min-width:0">
      <section class="card"><h2>High-yield notes</h2><ul class="notes">${l.n.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>
      <section class="card" id="quiz"><div class="card-h"><h2>Quiz me</h2><span class="muted small">MCAT-style, written fresh by Claude each time</span></div>
        ${quizBody(id,qz)}</section>
    </div>
    <div style="display:flex;flex-direction:column;gap:18px;min-width:0">
      <section class="card"><h3>How to do this lesson</h3><ol class="steps">
        <li>Read the notes once (10 min).</li><li>Watch a video on anything that didn't click.</li>
        <li>Close the notes. Answer the recall cards out loud.</li><li>Quiz me. Put misses in the Error Log.</li><li>Rate your confidence, then mark the lesson complete.</li></ol></section>
      <section class="card"><h3>Watch and read</h3><ul class="notes small">${res.join("")}</ul></section>
      <section class="card"><h3>Recall check</h3><p class="muted small">Answer in your head first, then tap to check.</p>
        <div class="recall">${l.c.map(qa=>`<button class="flip" data-act="flip"><span>${esc(qa[0])}</span><span class="a">${esc(qa[1])}</span></button>`).join("")}</div></section>
      <section class="card"><h3>How well do you know this?</h3>
        <div class="confbtns">${[1,2,3].map(c=>`<button class="btn c${c}" data-act="conf" data-id="${id}" data-v="${c}" aria-pressed="${conf===c}">${CONF[c]}</button>`).join("")}</div></section>
    </div>
  </div>`;
}
function quizBody(id,qz){
  if(sampleAvail===false) return `<p class="empty">Quiz me needs Claude access in this view. Open this page on claude.ai while signed in.</p>`;
  if(qz.st==="loading") return `<p class="empty">Writing 4 questions for you…</p>`;
  if(qz.st==="error") return `<p class="empty">${esc(qz.msg||"Couldn't write questions this time.")}</p><button class="btn" data-act="quiz" data-id="${id}">Try again</button>`;
  if(qz.st!=="ready") return `<p class="muted small">Four questions (2 passage-based, 2 discrete) at real MCAT difficulty. The first time, Claude asks your permission.</p><button class="btn primary" data-act="quiz" data-id="${id}">Quiz me on this lesson</button>`;
  const score = qz.qs.filter((q,k)=>qz.pick[k]===q.answer).length, answered = Object.keys(qz.pick).length;
  return qz.qs.map((q,k)=>{
    const p = qz.pick[k];
    return `<div class="q"><span class="small muted">Question ${k+1}</span><div class="stem">${esc(q.stem)}</div>
      ${q.choices.map((c,j)=>`<button class="opt ${p!=null?(j===q.answer?"right":(j===p?"wrong":"")):""}" data-act="pick" data-id="${id}" data-q="${k}" data-j="${j}" ${p!=null?"disabled":""}>${"ABCD"[j]}. ${esc(c)}</button>`).join("")}
      ${p!=null?`<div class="exp">${p===q.answer?"<b>Correct.</b> ":"<b>Not quite.</b> "}${esc(q.explanation)}</div>${p!==q.answer?`<button class="btn small" data-act="q2err" data-id="${id}" data-q="${k}">Add to Error Log</button>`:""}`:""}
    </div>`;
  }).join("") + `<div class="row"><span class="num">${score}/${answered} correct</span><button class="btn" data-act="quiz" data-id="${id}">New questions</button></div>`;
}

let rv = {q:null, show:false, prefill:null};
function nextIvl(st,g){
  st = st||{i:0,e:2.5,r:0};
  if(g===1) return 0;
  if(g===2) return Math.max(1,Math.round((st.i||1)*1.2));
  if(g===3) return st.r===0?1:st.r===1?3:Math.round(st.i*st.e);
  return st.r===0?3:Math.round(Math.max(st.i,1)*st.e*1.3);
}
function vReview(){
  const m = deck();
  if(!rv.q) rv.q = dueIds();
  rv.q = rv.q.filter(id=>m[id]);
  const id = rv.q[0], c = id && m[id];
  const total = Object.keys(m).length;
  const week = Object.keys(m).filter(k=>{ const s=S.c.s[k]; return !s || s.d<=addDaysIso(7); }).length;
  const pf = rv.prefill||{};
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Spaced repetition</span><h1>Review</h1>
  <p class="muted">${rv.q.length} left in this session · ${total} cards in your deck · ${week} due within 7 days</p></div></section>
  <div class="grid2">
    <section class="card">
    ${c ? `<div class="fc"><span class="small muted">${subjChip(c.s)} · ${esc(c.src)}</span><div class="qq">${esc(c.q)}</div>
        ${rv.show?`<div class="aa">${esc(c.a)}</div>`:""}</div>
      ${rv.show?`<div class="grades">${[[1,"Again"],[2,"Hard"],[3,"Good"],[4,"Easy"]].map(([g,n])=>{ const iv=nextIvl(S.c.s[id],g); return `<button class="btn" data-act="grade" data-g="${g}">${n}<small>${iv===0?"now":iv+"d"}</small></button>`; }).join("")}</div>
        <p class="muted small" style="text-align:center">Keys: 1 Again · 2 Hard · 3 Good · 4 Easy</p>`
      :`<button class="btn primary" data-act="reveal">Show answer <span class="small" style="opacity:.75">(space)</span></button>`}`
    : `<div class="fc"><div class="qq">${total?"All caught up for today.":"Your deck is empty for now."}</div>
       <p class="muted">${total?"Come back tomorrow. Cards return right before you'd forget them.":"Cards unlock when you mark a lesson complete. Start with today's lesson."}</p>
       <div class="row" style="justify-content:center"><a class="btn" href="#today">Back to Today</a>${total?`<button class="btn" data-act="restudy">Study ahead (next 3 days)</button>`:""}</div></div>`}
    </section>
    <section class="card">
      <h3>Add your own card</h3>
      <p class="muted small">Turn every Error Log miss into a card. One fact per card.</p>
      <form class="f" data-form="card" style="grid-template-columns:1fr">
        <label class="fl" for="cq">Question<textarea class="in" id="cq" name="q" required>${esc(pf.q||"")}</textarea></label>
        <label class="fl" for="ca">Answer<textarea class="in" id="ca" name="a" required>${esc(pf.a||"")}</textarea></label>
        <label class="fl" for="cs">Subject<select class="in" id="cs" name="s">${Object.keys(SUBJ).map(s=>`<option value="${s}" ${pf.s===s?"selected":""}>${esc(SUBJ[s].n)}</option>`).join("")}</select></label>
        <button class="btn primary" type="submit">Add card</button>
      </form>
      ${(S.c.custom||[]).length?`<p class="muted small">${S.c.custom.length} custom cards.</p>`:""}
    </section>
  </div>`;
}

const EXAMS = ["Diagnostic","AAMC Sample Test","AAMC Practice Exam 1","AAMC Practice Exam 2","AAMC Practice Exam 3","AAMC Practice Exam 4","AAMC Practice Exam 5","AAMC Practice Exam 6","Other full-length"];
const flTotal = f => (+f.cp)+(+f.cars)+(+f.bb)+(+f.ps);
let delArm = null;
function flChart(list){
  if(list.length===0) return `<p class="empty">No scores yet. Add your Nov 13 diagnostic as the first data point.</p>`;
  const W2=640,H=230,pl=40,pr=16,pt=16,pb=34;
  const tot = list.map(flTotal);
  const lo = Math.min(495, Math.floor((Math.min(...tot)-3)/5)*5), hi = 528;
  const x = k => list.length===1 ? (pl+(W2-pl-pr)/2) : pl + k*(W2-pl-pr)/(list.length-1);
  const y = v => pt + (hi-v)*(H-pt-pb)/(hi-lo);
  const ticks=[]; for(let v=Math.ceil(lo/5)*5; v<=hi; v+=5) ticks.push(v);
  const pts = tot.map((v,k)=>`${x(k)},${y(v)}`).join(" ");
  const area = `${x(0)},${y(lo)} ${pts} ${x(tot.length-1)},${y(lo)}`;
  return `<div class="chart"><svg viewBox="0 0 ${W2} ${H}" role="img" aria-label="Full-length totals over time">
    ${ticks.map(v=>`<line x1="${pl}" x2="${W2-pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--mono)">${v}</text>`).join("")}
    <line x1="${pl}" x2="${W2-pr}" y1="${y(528)}" y2="${y(528)}" stroke="var(--hi)" stroke-width="2" stroke-dasharray="6 5"/>
    <text x="${W2-pr}" y="${y(528)-6}" text-anchor="end" font-size="11" font-weight="600" fill="var(--hi)">Goal 528</text>
    ${tot.length>1?`<polygon points="${area}" fill="var(--accent)" opacity=".10"/>`:""}
    <polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>
    ${tot.map((v,k)=>`<circle cx="${x(k)}" cy="${y(v)}" r="${k===tot.length-1?5.5:3.5}" fill="${k===tot.length-1?"var(--accent)":"var(--surface)"}" stroke="var(--accent)" stroke-width="2"/>${k===tot.length-1?`<text x="${x(k)}" y="${y(v)-10}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)" font-family="var(--mono)">${v}</text>`:""}`).join("")}
    ${list.map((f,k)=>`<text x="${x(k)}" y="${H-12}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${esc(f.exam.replace("AAMC Practice Exam ","PE").replace("AAMC Sample Test","Sample").replace("Diagnostic","Diag").replace("Other full-length","FL"))}</text>`).join("")}
  </svg></div>`;
}
function vScores(){
  const fl = [...S.l.fl].sort((a,b)=>a.date.localeCompare(b.date));
  const subs = ["BC","BIO","GC","OC","PHY","PS","CARS"];
  const sname = s => s==="CARS"?"CARS":SUBJ[s].n;
  const agg = {}; S.l.qb.forEach(r=>{ agg[r.subj]=agg[r.subj]||{n:0,c:0}; agg[r.subj].n+=+r.n; agg[r.subj].c+=+r.c; });
  const sec = v => { const n=+v; const col = n>=130?"var(--good)":n>=127?"var(--warn)":"var(--bad)"; return `<td class="n" style="color:${col}">${n}</td>`; };
  const del = delBtn;
  const today = todayIso();
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Goal: 528 · 132 per section</span><h1>Scores</h1>
  <p class="muted">Log every full-length, every question block and every miss. The patterns tell you what to study next.</p></div></section>
  <section class="card">
    <div class="card-h"><h2>Full-lengths</h2><span class="muted small">Sections are 118–132</span></div>
    ${flChart(fl)}
    <form class="f" data-form="fl">
      <label class="fl" for="fd">Date<input class="in" type="date" id="fd" name="date" value="${today}" required></label>
      <label class="fl" for="fe">Exam<select class="in" id="fe" name="exam">${EXAMS.map(e=>`<option>${esc(e)}</option>`).join("")}</select></label>
      ${[["cp","Chem/Phys"],["cars","CARS"],["bb","Bio/Biochem"],["ps","Psych/Soc"]].map(([k,n])=>`<label class="fl" for="f-${k}">${n}<input class="in num" type="number" min="118" max="132" id="f-${k}" name="${k}" required></label>`).join("")}
      <button class="btn primary" type="submit">Add score</button>
    </form>
    ${fl.length?`<div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Exam</th><th class="n">C/P</th><th class="n">CARS</th><th class="n">B/B</th><th class="n">P/S</th><th class="n">Total</th><th></th></tr></thead><tbody>
      ${fl.slice().reverse().map(f=>`<tr><td>${esc(f.date)}</td><td>${esc(f.exam)}</td>${sec(f.cp)}${sec(f.cars)}${sec(f.bb)}${sec(f.ps)}<td class="n"><b>${flTotal(f)}</b></td><td>${del("fl",f.id)}</td></tr>`).join("")}
    </tbody></table></div>`:""}
  </section>
  <div class="grid2 even">
    <section class="card">
      <h2>Question bank</h2>
      <form class="f" data-form="qb">
        <label class="fl" for="qd">Date<input class="in" type="date" id="qd" name="date" value="${today}" required></label>
        <label class="fl" for="qs">Source<select class="in" id="qs" name="src"><option>UWorld</option><option>AAMC Question Pack</option><option>AAMC Section Bank</option><option>Jack Westin</option><option>Quiz me</option><option>Other</option></select></label>
        <label class="fl" for="qj">Subject<select class="in" id="qj" name="subj">${subs.map(s=>`<option value="${s}">${esc(sname(s))}</option>`).join("")}</select></label>
        <label class="fl" for="qn">Questions<input class="in num" type="number" min="1" id="qn" name="n" required></label>
        <label class="fl" for="qc">Correct<input class="in num" type="number" min="0" id="qc" name="c" required></label>
        <button class="btn primary" type="submit">Log block</button>
      </form>
      ${Object.keys(agg).length?`<div class="mastery">${subs.filter(s=>agg[s]).map(s=>{ const p=Math.round(agg[s].c/agg[s].n*100); const col=p>=75?"var(--good)":p>=65?"var(--warn)":"var(--bad)"; return `<div class="mrow"><span class="small">${esc(sname(s))}</span><span class="bar"><span style="width:${p}%;background:${col}"></span></span><span class="num small" style="text-align:right">${p}%</span></div>`; }).join("")}</div>
      <p class="muted small">Weakest subject: <b>${esc(sname(Object.keys(agg).sort((a,b)=>agg[a].c/agg[a].n-agg[b].c/agg[b].n)[0]))}</b>. UWorld averages around 70% are typical for strong scorers; under 65% means go back to content.</p>
      <div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Source</th><th>Subject</th><th class="n">Score</th><th></th></tr></thead><tbody>
      ${S.l.qb.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,8).map(r=>`<tr><td>${esc(r.date)}</td><td>${esc(r.src)}</td><td>${esc(sname(r.subj))}</td><td class="n">${r.c}/${r.n}</td><td>${del("qb",r.id)}</td></tr>`).join("")}</tbody></table></div>`
      :`<p class="empty">Log each UWorld block or AAMC pack here to see your % by subject.</p>`}
    </section>
    <section class="card">
      <h2>Error log</h2>
      <form class="f" data-form="err">
        <label class="fl" for="ed">Date<input class="in" type="date" id="ed" name="date" value="${today}" required></label>
        <label class="fl" for="es">Source<input class="in" id="es" name="src" placeholder="UWorld #, FL2 Q14…"></label>
        <label class="fl" for="ej">Subject<select class="in" id="ej" name="subj">${subs.map(s=>`<option value="${s}">${esc(sname(s))}</option>`).join("")}</select></label>
        <label class="fl" for="ew">Why I missed it<select class="in" id="ew" name="why"><option>Content gap</option><option>Misread</option><option>Reasoning</option><option>Timing</option></select></label>
        <label class="fl" for="et" style="grid-column:1/-1">Topic<input class="in" id="et" name="topic" required placeholder="e.g. Competitive vs mixed inhibition"></label>
        <label class="fl" for="ex" style="grid-column:1/-1">What I'll remember next time<textarea class="in" id="ex" name="fix" required placeholder="The rule, in one sentence"></textarea></label>
        <button class="btn primary" type="submit">Add to log</button>
      </form>
      ${S.l.err.length?(()=>{ const why={}; S.l.err.forEach(e=>why[e.why]=(why[e.why]||0)+1);
        return `<p class="small muted">${Object.entries(why).map(([k,v])=>`${esc(k)}: <b class="num" style="color:var(--ink)">${v}</b>`).join(" · ")}</p>
        <div class="tasks">${S.l.err.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,12).map(e=>`<div class="task" style="grid-template-columns:minmax(0,1fr) auto"><div class="t"><b>${esc(e.topic)}</b><span class="d">${esc(e.fix)}</span><span class="small muted">${esc(e.date)} · ${esc(sname(e.subj))} · ${esc(e.why)}${e.src?" · "+esc(e.src):""}</span></div>
          <div class="row" style="flex-direction:column;align-items:flex-end;gap:2px"><button class="btn small" data-act="err2card" data-id="${e.id}">Make card</button>${del("err",e.id)}</div></div>`).join("")}</div>`; })()
      :`<p class="empty">Every missed question goes here. This log is how you find your blind spots.</p>`}
    </section>
  </div>`;
}

let sampleAvail = null, chat = [], chatBusy = false;
function weakContext(){
  const weak = LESSONS.filter(l=>S.p.conf[l.id]===1).map(l=>l.t).slice(0,8);
  const shaky = LESSONS.filter(l=>S.p.conf[l.id]===2).map(l=>l.t).slice(0,8);
  const errs = S.l.err.slice(-6).map(e=>`${e.topic} (${e.why})`);
  return `Lessons the student rated "don't know it": ${weak.join("; ")||"none yet"}. Rated "shaky": ${shaky.join("; ")||"none yet"}. Recent misses: ${errs.join("; ")||"none yet"}.`;
}
function vTutor(){
  if(sampleAvail===false) return `<section class="hero"><div class="hero-l"><span class="eyebrow">Ask anything</span><h1>Tutor</h1></div></section><p class="empty">The tutor needs Claude access in this view. Open this page on claude.ai while signed in.</p>`;
  const sugg = ["Explain the Bohr effect like I've never seen it","Quiz me on amino acid pKas, one at a time","I keep mixing up SN1 and SN2. Help me fix that","Give me a mnemonic for the anterior pituitary hormones","Walk me through a CARS passage strategy with a short example","What should I review this week based on my weak spots?"];
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Your free private tutor</span><h1>Tutor</h1>
  <p class="muted">Ask for explanations, mnemonics, or a quiz. It knows your diagnostic and which lessons you've marked as weak. The conversation isn't saved.</p></div></section>
  <section class="card">
    <div class="chat" id="chat">${chat.length?chat.map(m=>`<div class="msg ${m.role==="user"?"u":"a"}">${esc(m.shown||m.content)}</div>`).join(""):`<div class="chips">${sugg.map(s=>`<button class="chip" data-act="ask" data-v="${esc(s)}">${esc(s)}</button>`).join("")}</div>`}</div>
    <form data-form="chat" class="row" style="align-items:flex-end">
      <label class="fl" for="ci" style="flex:1;min-width:200px">Your question<textarea class="in" id="ci" name="q" rows="2" placeholder="Ask about any MCAT topic…" ${chatBusy?"disabled":""}></textarea></label>
      <button class="btn primary" type="submit" ${chatBusy?"disabled":""}>${chatBusy?"Thinking…":"Send"}</button>
      ${chat.length?`<button class="btn" type="button" data-act="clearchat">New chat</button>`:""}
    </form>
  </section>`;
}

// ===== Router =====
function route(){ return (location.hash||"#today").slice(1)||"today"; }
const VIEWS = {today:vToday,calendar:vCalendar,content:vContent,anki:vAnki,review:vReview,scores:vScores,tutor:vTutor,settings:vSettings};
function render(){
  const r=route(), tab=r.startsWith("lesson-")?"content":r==="review"?"anki":r;
  document.querySelectorAll("#tabs a").forEach(a=>{ if(a.getAttribute("href")==="#"+tab) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  document.getElementById("daysLeft").textContent = Math.max(0,diffD(todayIso(),EXAM));
  view.innerHTML = r.startsWith("lesson-") ? vLesson(r.slice(7)) : (VIEWS[r]||vToday)();
  const ch=document.getElementById("chat"); if(ch) ch.scrollTop=ch.scrollHeight;
}
let lastRoute=route();
window.addEventListener("hashchange",()=>{
  const r=route();
  if(r==="review"&&lastRoute!=="review"){ rv.q=null; rv.show=false; }
  if(r!==lastRoute) window.scrollTo(0,0);
  lastRoute=r; delArm=null; render();
});

// ===== Actions =====
view.addEventListener("input",e=>{ if(e.target.id==="dump"){ dumpText=e.target.value; window.claude?.hot?.snapshot(()=>({dumpText})); } });
view.addEventListener("change",e=>{
  const el=e.target, a=el.dataset.act;
  if(a==="task"){ const iso=el.dataset.iso, t=dayTasks(iso).find(x=>x.id===el.dataset.id) || (el.dataset.id.startsWith("L:")?{id:el.dataset.id,lesson:el.dataset.id.slice(2)}:null);
    if(t){ setDone(iso,t,el.checked); render(); } }
  else if(a==="todo"){ const t=S.f.todos.find(x=>x.id===el.dataset.id); if(t){ t.done=el.checked; save("f"); render(); } }
  else if(a==="habit"){ const h=S.p.set.habits[+el.dataset.i], iso=el.dataset.iso; const l=(S.f.habits[iso]||[]).filter(x=>x!==h); if(el.checked) l.push(h); S.f.habits[iso]=l;
    Object.keys(S.f.habits).sort().slice(0,-60).forEach(k=>delete S.f.habits[k]); save("f"); }
  else if(a==="stage"){ const id=el.dataset.id, s=+el.value;
    if(s===0){ delete S.p.lessons[id]; delete S.p.st[id]; }
    else { if(!S.p.lessons[id]) S.p.lessons[id]=addD(todayIso(),-1); S.p.st[id]={s,next:s<4?addD(todayIso(),GAP[s]):null}; }
    save("p"); render(); }
  else if(a==="set"){ const k=el.dataset.k; let v=el.value;
    if(k==="habits") v=v.split("\n").map(x=>x.trim()).filter(Boolean).slice(0,8);
    else if(el.type==="number"){ v=Math.min(k.startsWith("uw")?10000:12,Math.max(0,+v||0)); }
    else if((el.type==="date"||el.type==="time") && !v) return;
    S.p.set[k]=v; save("p"); softRender(); }
});
view.addEventListener("click",async e=>{
  const el=e.target.closest("[data-act]"); if(!el || /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return;
  const a=el.dataset.act;
  if(a==="day"){ const d=+el.dataset.d; viewDay = d===0?null:addD(viewDay||todayIso(),d); render(); }
  else if(a==="month"){ const d=dateOf(calMonth+"-01"); d.setMonth(d.getMonth()+ +el.dataset.d); calMonth=isoOf(d).slice(0,7); render(); }
  else if(a==="sel"){ calSel=el.dataset.iso; calMonth=calSel.slice(0,7); render(); }
  else if(a==="openday"){ viewDay=calSel; location.hash="#today"; }
  else if(a==="skip"){ const ev=S.f.events.find(x=>x.id===el.dataset.id); if(ev){ ev.skip=(ev.skip||[]).concat(calSel); save("f"); render(); } }
  else if(a==="parse"){ parseDump(); }
  else if(a==="accept"){ const gone=new Set(dumpState.remove.map(e=>e.id)); S.f.events=S.f.events.filter(e=>!gone.has(e.id));
    dumpState.skip.forEach(k=>{ const ev=S.f.events.find(e=>e.id===k.id); if(ev) ev.skip=(ev.skip||[]).concat(k.date); });
    S.f.events.push(...dumpState.events); S.f.todos.push(...dumpState.todos); save("f"); dumpState={st:"idle"}; dumpText=""; toast("Plan updated"); render(); }
  else if(a==="discard"){ dumpState={st:"idle"}; render(); }
  else if(a==="cf"){ courseFilter=el.dataset.v; render(); }
  else if(a==="flip"){ el.classList.toggle("open"); }
  else if(a==="conf"){ S.p.conf[el.dataset.id]=+el.dataset.v; save("p"); render(); }
  else if(a==="lessondone"){ const id=el.dataset.id; setLesson(id,!S.p.lessons[id]); render(); }
  else if(a==="del"){ const kind=el.dataset.kind, id=el.dataset.id, key=kind+id; if(delArm!==key){ delArm=key; render(); return; }
    if(kind==="event"){ S.f.events=S.f.events.filter(x=>x.id!==id); save("f"); } else if(kind==="todo"){ S.f.todos=S.f.todos.filter(x=>x.id!==id); save("f"); } else { S.l[kind]=S.l[kind].filter(x=>x.id!==id); save("l"); }
    delArm=null; render(); }
  else if(a==="reveal"){ rv.show=true; render(); }
  else if(a==="grade"){ grade(+el.dataset.g); }
  else if(a==="restudy"){ const lim=addDaysIso(3), m=deck(); rv.q=Object.keys(m).filter(k=>S.c.s[k]&&S.c.s[k].d<=lim); rv.show=false; render(); }
  else if(a==="quiz"){ runQuiz(el.dataset.id); }
  else if(a==="pick"){ const q=QZ[el.dataset.id]; q.pick[+el.dataset.q]=+el.dataset.j; const qq=q.qs[+el.dataset.q];
    S.l.qb.push({id:uid(),date:todayIso(),src:"Quiz me",subj:LESSON[el.dataset.id].s==="SKL"?"PS":LESSON[el.dataset.id].s,n:1,c:(+el.dataset.j===qq.answer)?1:0}); compactQuiz(); save("l"); render(); }
  else if(a==="q2err"){ const l=LESSON[el.dataset.id], q=QZ[el.dataset.id].qs[+el.dataset.q];
    S.l.err.push({id:uid(),date:todayIso(),src:"Quiz me",subj:l.s==="SKL"?"PS":l.s,why:"Content gap",topic:l.t,fix:q.explanation.slice(0,400)}); save("l"); el.disabled=true; el.textContent="Added"; toast("Added to your Error Log"); }
  else if(a==="err2card"){ const er=S.l.err.find(x=>x.id===el.dataset.id); rv.prefill={q:er.topic+": what's the key point?",a:er.fix,s:er.subj==="CARS"?"SKL":er.subj}; location.hash="#review"; }
  else if(a==="ask"){ sendChat(el.dataset.v); }
  else if(a==="clearchat"){ chat=[]; render(); }
  else if(a==="backup"){ try{ await navigator.clipboard.writeText(btoa(unescape(encodeURIComponent(JSON.stringify(S))))); toast("Backup code copied"); }catch(err){ toast("Couldn't copy. Your browser blocked the clipboard."); } }
});
function compactQuiz(){
  // keep Quiz me logs from growing forever: merge per day+subject
  const m={}, rest=[];
  S.l.qb.forEach(r=>{ if(r.src!=="Quiz me"){ rest.push(r); return; } const k=r.date+r.subj; if(!m[k]) m[k]={id:r.id,date:r.date,src:"Quiz me",subj:r.subj,n:0,c:0}; m[k].n+=+r.n; m[k].c+=+r.c; });
  S.l.qb = rest.concat(Object.values(m));
}
view.addEventListener("submit",e=>{
  e.preventDefault();
  const f = e.target, fd = Object.fromEntries(new FormData(f).entries()), kind = f.dataset.form;
  if(kind==="todo"){ const t=fd.t.trim(); if(t){ S.f.todos.push({id:uid(),t,date:viewDay||todayIso(),done:false}); S.f.todos=S.f.todos.filter(x=>!x.done||x.date>=addD(todayIso(),-30)); save("f"); render(); } }
  else if(kind==="event"){ const days=[0,1,2,3,4,5,6].filter(i=>fd["d"+i]); const ev=cleanEvent(Object.assign({},fd,{days}));
    if(!ev){ toast("Give it a name and a date"); return; }
    if(ev.start && ev.end && ev.end<=ev.start){ toast("End time has to be after start time"); return; }
    S.f.events.push(ev); save("f"); calSel=ev.date; calMonth=ev.date.slice(0,7); toast("Event added"); render(); }
  else if(kind==="fl"){ S.l.fl.push({id:uid(),date:fd.date,exam:fd.exam,cp:+fd.cp,cars:+fd.cars,bb:+fd.bb,ps:+fd.ps}); save("l"); toast("Score saved"); render(); }
  else if(kind==="qb"){ if(+fd.c>+fd.n){ toast("Correct can't be more than questions"); return; } S.l.qb.push({id:uid(),date:fd.date,src:fd.src,subj:fd.subj,n:+fd.n,c:+fd.c}); save("l"); toast("Block logged"); render(); }
  else if(kind==="err"){ S.l.err.push({id:uid(),date:fd.date,src:fd.src,subj:fd.subj,why:fd.why,topic:fd.topic,fix:fd.fix}); if(S.l.err.length>600) S.l.err=S.l.err.slice(-600); save("l"); toast("Added to your Error Log"); render(); }
  else if(kind==="card"){ S.c.custom=S.c.custom||[]; S.c.custom.push({id:"u"+uid(),q:fd.q,a:fd.a,s:fd.s}); rv.prefill=null; save("c"); rv.q=null; toast("Card added; it's due today"); render(); }
  else if(kind==="chat"){ if(fd.q && fd.q.trim()) sendChat(fd.q.trim()); }
  else if(kind==="restore"){ try{ const v=JSON.parse(decodeURIComponent(escape(atob(fd.code.trim())))); KEYS.forEach(k=>{ if(v[k]){ S[k]=normalize(k,v[k]); save(k); } }); toast("Progress restored"); render(); }catch(err){ toast("That code didn't work. Copy the whole code and try again."); } }
});
document.addEventListener("keydown",e=>{
  if(route()!=="review") return;
  if(/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(document.activeElement.tagName) && e.key===" ") return;
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
  if(e.key===" " && !rv.show && rv.q && rv.q.length){ e.preventDefault(); rv.show=true; render(); }
  else if(rv.show && ["1","2","3","4"].includes(e.key)) grade(+e.key);
});
function grade(g){
  const id = rv.q && rv.q[0]; if(!id) return;
  const st = Object.assign({i:0,e:2.5,r:0}, S.c.s[id]||{});
  const iv = nextIvl(S.c.s[id],g);
  if(g===1){ st.r=0; st.i=0; st.e=Math.max(1.3,st.e-0.2); }
  else { st.i=iv; st.r=(st.r||0)+1; if(g===2) st.e=Math.max(1.3,st.e-0.15); if(g===4) st.e=st.e+0.15; }
  st.d = addDaysIso(iv);
  S.c.s[id] = st;
  rv.q.shift(); if(g===1) rv.q.push(id);
  rv.show = false;
  save("c"); render();
}

// ===== Claude: quiz + tutor =====
async function getSample(){
  const cl = window.claude; if(!cl || typeof cl.use!=="function") return null;
  try{ return await cl.use("sample"); }catch(e){ return null; }
}
function parseJSON(t){ if(!t) return null; const s=t.indexOf("{"), e=t.lastIndexOf("}"); if(s<0||e<0) return null; try{ return JSON.parse(t.slice(s,e+1)); }catch(err){ return null; } }
async function runQuiz(id){
  const l = LESSON[id]; QZ[id]={st:"loading"}; render();
  const s = await getSample();
  if(!s){ sampleAvail=false; QZ[id]={st:"idle"}; render(); return; }
  const prompt = `You write MCAT practice questions that match AAMC style and difficulty for a student aiming for a 528.
Topic: ${l.t} (${SUBJ[l.s].n}).
Key facts the student just studied:
- ${l.n.join("\n- ")}

Write exactly 4 multiple-choice questions:
- Questions 1 and 2: passage-based. Start the stem with a short passage (3 to 5 sentences describing an experiment, figure result, or scenario), then ask a question that requires applying the concept, not recalling a definition.
- Questions 3 and 4: discrete questions that test reasoning with the key facts.
- 4 answer choices each, one clearly correct, wrong choices built on common misconceptions.
- Explanation: 2 to 4 sentences saying why the answer is right and why the most tempting wrong choice is wrong.
- Plain text only. No markdown, no LaTeX; write formulas inline like Km or H2O.
Return ONLY JSON in this shape: {"questions":[{"stem":"...","choices":["...","...","...","..."],"answer":0,"explanation":"..."}]} where answer is the 0-based index of the correct choice.`;
  try{
    let v = null;
    if(typeof s.json==="function"){ try{ v = await s.json(prompt); }catch(err){ if(err && err.code==="not_granted") throw err; v=null; } }
    if(!v || !v.questions){ const r = await s(prompt); v = parseJSON(r && r.text); }
    const qs = (v && Array.isArray(v.questions) ? v.questions : []).filter(q=>q && q.stem && Array.isArray(q.choices) && q.choices.length===4 && Number.isInteger(+q.answer) && +q.answer>=0 && +q.answer<4).map(q=>({stem:String(q.stem),choices:q.choices.map(String),answer:+q.answer,explanation:String(q.explanation||"")}));
    if(!qs.length) throw {message:"The questions came back in a broken format. Try again."};
    sampleAvail = true; QZ[id] = {st:"ready",qs,pick:{}};
  }catch(err){
    if(err && err.code==="not_granted"){ QZ[id]={st:"error",msg:"Claude access wasn't granted. You can allow it next time you press the button."}; }
    else if(err && err.code==="rate_limited"){ QZ[id]={st:"error",msg:"Too many requests right now. Wait a minute and try again."}; }
    else QZ[id]={st:"error",msg:(err&&err.message)||"Couldn't write questions this time."};
  }
  if(route()==="lesson-"+id) render();
}
async function sendChat(text){
  if(chatBusy) return;
  const s = await getSample();
  if(!s){ sampleAvail=false; render(); return; }
  const first = chat.length===0;
  const content = first ? `You are a warm, sharp MCAT tutor for a pre-med student aiming for a 528 on April 16, 2027. They have taken courses up through biochemistry but remember little of it. Their Nov 13 diagnostic was 483 (C/P 121, CARS 121, B/B 118, P/S 123); teach for long-term retention. Be concise (under 200 words unless they ask for more). Explain with intuition first, then the testable rule. Often end with one quick question that makes them retrieve what you just taught. Use plain text with short paragraphs or simple dashes; no markdown headers, tables or LaTeX. ${weakContext()}\n\nStudent: ${text}` : text;
  chat.push({role:"user",content,shown:text});
  chat.push({role:"assistant",content:""});
  chatBusy = true; render();
  const msgs = chat.slice(0,-1).map(m=>({role:m.role,content:m.content}));
  try{
    const r = await s(msgs,{cache:false,onText:({text})=>{ chat[chat.length-1].content=text; const el=document.querySelector("#chat .msg.a:last-child"); if(el){ el.textContent=text; const c=document.getElementById("chat"); c.scrollTop=c.scrollHeight; } }});
    chat[chat.length-1].content = (r && r.text) || chat[chat.length-1].content || "(no answer)";
    sampleAvail = true;
  }catch(err){
    chat[chat.length-1].content = err && err.code==="not_granted" ? "Claude access wasn't granted. Send again to get the permission prompt." : err && err.code==="rate_limited" ? "Too many requests right now. Wait a minute and try again." : "Something went wrong. Try again.";
    if(err && err.text) chat[chat.length-1].content = err.text;
  }
  chatBusy = false;
  if(route()==="tutor") render();
}

// ===== Boot =====
function boot(d){ if(d&&d.dumpText) dumpText=d.dumpText; render(); initDb(); }
if(window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
