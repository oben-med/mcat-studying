// ===== Dates =====
const START = new Date(2026,10,1); // Sun Nov 1, 2026
const NDAYS = 168;                  // through Sat Apr 17, 2027
const EXAM_IDX = NDAYS-1;
const DAY = 864e5;
const pad = n => String(n).padStart(2,"0");
const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dateOf = i => new Date(2026,10,1+i);
const idxOfDate = d => Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate()) - START)/DAY);
const todayIdx = () => idxOfDate(new Date());
const todayIso = () => isoOf(new Date());
const addDaysIso = (n) => { const d=new Date(); d.setDate(d.getDate()+n); return isoOf(d); };
const fmtLong = new Intl.DateTimeFormat("en-US",{weekday:"long",month:"short",day:"numeric"});
const fmtShort = new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"});
const fmtDow = new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short",day:"numeric"});
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);

// ===== Task builder =====
const LESSON_DAY = {};
WEEKS.forEach((w,wi)=>w.d.forEach((codes,dow)=>codes.forEach(c=>{ if(LESSON[c]) LESSON_DAY[c]=wi*7+dow; })));

function special(code){
  const k = code.split(":")[0], arg = code.slice(k.length+1);
  switch(k){
    case "SETUP": return {t:"Set up your study tools",d:"Bookmark this page on your phone and laptop (sign in to Claude on both and your progress follows you). Optional: install Anki (free on desktop, Android and AnkiWeb) and download a free MCAT deck such as MileDown's (search r/Mcat) for extra volume.",m:30,k:"Setup"};
    case "DIAG": return {t:"Diagnostic test",d:"Take a free diagnostic cold. Blueprint offers a free half-length; any free full-length works. Don't use your AAMC exams yet. Don't study for it: it's a baseline, not a verdict. Log it in Scores.",m:240,k:"Test"};
    case "RESET": return {t:"Weekly reset",d:"Rate your confidence on last week's lessons (Course tab), skim your Error Log, use Quiz me on your 2 weakest lessons, then look over this week in the Plan.",m:75,k:"Review"};
    case "HOL": return {t:`${arg}: flashcards only`,d:"Keep the streak alive, then enjoy the day.",m:0,k:"Rest"};
    case "LIGHT": return {t:"Light day: catch up or rest",d:"Clear anything in Catch-up on the Today tab. If you're caught up, rest. Full-length tomorrow means early bedtime.",m:0,k:"Rest"};
    case "MIXQ": return {t:`Mixed quiz: ${SUBJ[arg].n}`,d:`Course tab → filter to ${SUBJ[arg].n} → use Quiz me on the 3 lessons you rated lowest. Every miss goes in the Error Log.`,m:60,k:"Quiz"};
    case "UWSETUP": return {t:"Start UWorld",d:"Activate UWorld MCAT so access runs through Apr 17. Use timed, subject-specific blocks. Read every explanation, including for questions you got right.",m:20,k:"Setup"};
    case "PASS":
      if(arg==="weak") return {t:"Second pass: your 3 weakest lessons",d:"Course tab → sort by confidence. For each red or yellow lesson: reread the notes, watch one video, redo the recall cards, Quiz me, then re-rate it.",m:120,k:"Fix"};
      return {t:`Second pass: ${SUBJ[arg].n}`,d:`For every ${SUBJ[arg].n} lesson rated red or yellow (or never rated): reread the notes, watch one video, Quiz me, re-rate. Green lessons get a 5-minute skim.`,m:150,k:"Fix",subj:arg};
    case "QP": return {t:`AAMC ${arg}`,d:"Timed, about 1.5 min per question. Then review every question, log your misses in the Error Log and your score in Scores → Question bank.",m:180,k:"AAMC"};
    case "SB": return {t:`AAMC ${arg}`,d:"Timed sets. Section Bank is hard, so 60–70% is a good result. Review everything and log misses.",m:150,k:"AAMC"};
    case "FL": return {t:arg,d:(arg.includes("Sample")?"It reports percent correct instead of scaled scores, so log it as a note in the Error Log review. ":"")+"Start at your real test time, official breaks only (10 / 30 / 10 min), phone in another room. Log section scores in Scores.",m:450,k:"Full-length"};
    case "FLREV": return {t:`Review: ${arg}`,d:"Every question, right or wrong. Classify each miss (content, misread, reasoning, timing) in the Error Log. Turn content gaps into flashcards.",m:300,k:"Review"};
    case "PRAC": return {t:"UWorld: 2 timed blocks + full review",d:"Pick your two weakest subjects (Scores → Question bank shows them). Read every explanation; log misses and your % in Scores.",m:180,k:"UWorld"};
    case "REDO": return {t:"Redo every AAMC question you missed",d:"Full-lengths, Section Bank and question packs: the closest thing to the real test. Can you explain each answer now?",m:180,k:"AAMC"};
    case "SHEETS": return {t:"Build your one-page review sheets",d:"Equations, amino acids, metabolism map, and the P/S terms you keep missing. Pull from the Course notes and your Error Log.",m:180,k:"Review"};
    case "HY": return {t:`High-yield review: ${arg}`,d:"Use your one-page sheets and the Course notes. Stop by early evening.",m:150,k:"Review"};
    case "LOGI": return {t:"Light review + test-day logistics",d:"One hour of your sheets, max. Confirm the test center, route, arrival time and ID. Pack snacks, water, earplugs and layers.",m:60,k:"Prep"};
    case "REST": return {t:"Rest day: no studying",d:"Do something fun, eat a normal dinner, go to bed early. The work is done.",m:0,k:"Rest"};
    case "EXAM": return {t:"MCAT test day",d:"Eat breakfast, arrive early, take every break. One passage at a time.",m:0,k:"Exam"};
  }
  return {t:code,d:"",m:0,k:"Task"};
}

function tasksFor(i){
  if(i<0||i>=NDAYS) return [];
  const wk = Math.floor(i/7)+1, dow = i%7, w = WEEKS[wk-1], codes = w.d[dow];
  const out = [];
  const nLessons = codes.filter(c=>LESSON[c]).length;
  const finals = wk===6||wk===7;
  codes.forEach(c=>{
    if(LESSON[c]){
      const l = LESSON[c];
      out.push({id:c,lesson:c,t:l.t,k:SUBJ[l.s].n,subj:l.s,
        d: finals ? "Finals week: notes + recall cards only. Add the video if you have time." : "Notes → video → recall cards → Quiz me → rate your confidence.",
        m: finals?45:(nLessons>1?75:90)});
    } else { const s = special(c); out.push(Object.assign({id:c},s)); }
  });
  const isExam = codes.includes("EXAM"), isRest = codes.includes("REST");
  if(!isExam && !isRest){
    const hol = codes.some(c=>c.startsWith("HOL"));
    out.push({id:"cards",t:"Flashcards: clear today's Review deck",d:"Review tab. Non-negotiable, even on light days. Add Anki reviews if you use a deck.",m:hol?20:40,k:"Daily",cards:true});
  }
  const busy = codes.some(c=>/^(FL:|FLREV|DIAG|HOL|LIGHT|QP:CARS|REST|EXAM|LOGI|HY)/.test(c));
  if(!busy && dow!==0){
    let cars=null;
    if(finals){ if(dow===1||dow===3||dow===5) cars={t:"CARS: 1 passage",d:"Jack Westin's free daily passage. Untimed. Then explain every answer choice.",m:20}; }
    else if(wk<=10) cars={t:"CARS: 1 passage",d:"Jack Westin's free daily passage. Untimed for now. Map each paragraph in 5 words, then explain every answer choice.",m:25};
    else if(wk<=14) cars={t:"CARS: 2 passages, timed",d:"About 10 minutes each (Jack Westin or UWorld CARS). Review every answer, right or wrong.",m:45};
    else if(wk<=23) cars={t:"CARS: 3 passages, timed",d:"AAMC CARS packs first, then UWorld or Jack Westin. 10 minutes each. Review every answer.",m:60};
    if(cars) out.push(Object.assign({id:"cars",k:"CARS"},cars));
  }
  if(wk>=11 && wk<=14 && dow>=1 && dow<=5){
    const l = codes.find(c=>LESSON[c]); const ps = codes.find(c=>c.startsWith("PASS:"));
    let subj = l ? SUBJ[LESSON[l].s].n : (ps && ps!=="PASS:weak" ? SUBJ[ps.slice(5)].n : "your weakest subject");
    if(l && LESSON[l].s==="SKL") subj = "Psych/Soc (research-heavy)";
    out.push({id:"uw",t:`UWorld: 1 timed block (~25 Q), ${subj}`,d:"Then read every explanation. Log misses in the Error Log and your % in Scores.",m:75,k:"UWorld"});
  }
  return out;
}
const ALL_TASKS = Array.from({length:NDAYS},(_,i)=>tasksFor(i));

// ===== State + sync =====
const DEF = () => ({p:{done:{},conf:{},lessons:{}}, c:{s:{},custom:[]}, l:{fl:[],qb:[],err:[]}});
let S = DEF();
function normalize(k,v){ const d=DEF()[k]; const o=Object.assign({},d,v||{}); for(const key in d){ if(o[key]==null) o[key]=d[key]; } return o; }
const LSK = "road520:";
function lsGet(k){ try{ const v=localStorage.getItem(LSK+k); return v?JSON.parse(v):null; }catch(e){ return null; } }
function lsSet(k){ try{ localStorage.setItem(LSK+k, JSON.stringify(S[k])); }catch(e){} }
["p","c","l"].forEach(k=>{ const v=lsGet(k); if(v) S[k]=normalize(k,v); });

let refs = null, syncMode = "connect";
const W = {p:{},c:{},l:{}};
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
  if(w.busy || !w.dirty || !refs) return;
  w.dirty = false; w.busy = true;
  try{ await refs[k].set(JSON.parse(JSON.stringify(S[k]))); }
  catch(e){
    if(e && e.code==="unavailable"){ await new Promise(r=>setTimeout(r,800+Math.random()*800)); try{ await refs[k].set(JSON.parse(JSON.stringify(S[k]))); }catch(e2){ w.busy=false; setSync("err"); refs=null; return; } }
    else if(e && e.code==="quota_exceeded"){ toast("Storage is full. Delete old Error Log entries to keep syncing."); }
    else { w.busy=false; setSync("err"); refs=null; return; }
  }
  w.busy = false;
  if(w.dirty) flush(k);
  else if(!W.p.dirty && !W.c.dirty && !W.l.dirty && !W.p.busy && !W.c.busy && !W.l.busy) setSync("ok");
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
  refs = {p:col.doc("progress"), c:col.doc("cards"), l:col.doc("logs")};
  const slow = setTimeout(()=>{ if(syncMode==="connect") setSync("slow"); }, 10000);
  ["p","c","l"].forEach(k=>{
    refs[k].onSnapshot(snap=>{
      if(!snap.metadata.fromCache){ confirmed[k]=true; }
      if(snap.metadata.hasPendingWrites || W[k].busy || W[k].dirty) return;
      if(!snap.exists){
        if(!snap.metadata.fromCache){
          const local = JSON.stringify(S[k]) !== JSON.stringify(DEF()[k]);
          if(local){ W[k].dirty=true; flush(k); }
        }
      } else {
        const d = normalize(k, snap.data());
        if(JSON.stringify(d)!==JSON.stringify(S[k])){ S[k]=d; lsSet(k); softRender(); }
      }
      if(confirmed.p && confirmed.c && confirmed.l){ clearTimeout(slow); if(syncMode!=="saving") setSync("ok"); }
    }, err=>{ clearTimeout(slow); setSync("err"); refs=null; });
  });
}

// ===== Derived =====
function isDone(i,t){
  if(t.lesson) return !!S.p.lessons[t.lesson];
  return !!S.p.done[isoOf(dateOf(i))+"|"+t.id];
}
function setDone(i,t,v){
  if(t.lesson){
    if(v){ S.p.lessons[t.lesson] = todayIso(); toast(`Lesson done: ${LESSON[t.lesson].c.length} cards added to your Review deck`); }
    else delete S.p.lessons[t.lesson];
  } else {
    const key = isoOf(dateOf(i))+"|"+t.id;
    if(v) S.p.done[key]=1; else delete S.p.done[key];
  }
  save("p");
}
function streak(){
  let i = todayIdx(); let n=0;
  const doneOn = j => !!S.p.done[isoOf(dateOf(j))+"|cards"];
  if(!doneOn(i)) i--;
  while(i>=0 && doneOn(i)){ n++; i--; }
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
function catchUp(){
  const ti = Math.min(todayIdx(), NDAYS); const out=[];
  for(let i=Math.max(0,ti-14); i<ti; i++){
    ALL_TASKS[i].forEach(t=>{ if(t.cards||t.m===0) return; if(!isDone(i,t)) out.push({i,t}); });
  }
  return out;
}
function planProgress(upTo){
  let n=0,d=0;
  for(let i=0;i<=Math.min(upTo,NDAYS-1);i++) ALL_TASKS[i].forEach(t=>{ if(t.m===0&&!t.cards) return; n++; if(isDone(i,t)) d++; });
  return {n,d};
}

// ===== UI helpers =====
const view = document.getElementById("view");
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove("show"),2600); }
const subjChip = s => `<span class="subj" style="--sc:var(--s-${s})">${esc(SUBJ[s].n)}</span>`;
const CONF = ["Not rated","Don't know it","Shaky","Solid"];
const confPill = c => `<span class="conf c${c||0}">${CONF[c||0]}</span>`;
const mins = m => m>=60 ? `${Math.floor(m/60)}h${m%60?` ${m%60}m`:""}` : `${m}m`;

function taskRow(i,t){
  const done = isDone(i,t);
  const acts = [];
  if(t.lesson) acts.push(`<a class="btn small" href="#lesson-${t.lesson}">Open lesson</a>`);
  if(t.cards) acts.push(`<a class="btn small" href="#review">Review cards${dueIds().length?` (${dueIds().length})`:""}</a>`);
  if(t.id==="SETUP"||t.k==="Full-length"||t.id==="DIAG") acts.push(`<a class="btn small" href="#${t.id==="SETUP"?"guide":"scores"}">${t.id==="SETUP"?"How it works":"Log score"}</a>`);
  return `<div class="task${done?" done":""}">
    <input type="checkbox" id="t-${i}-${esc(t.id)}" data-act="task" data-i="${i}" data-id="${esc(t.id)}" ${done?"checked":""} aria-label="${esc(t.t)}">
    <div class="t"><label for="t-${i}-${esc(t.id)}"><span class="kind">${esc(t.k)}</span><b>${esc(t.t)}</b></label><span class="d">${esc(t.d)}</span>${acts.length?`<div class="acts">${acts.join("")}</div>`:""}</div>
    <span class="m">${t.m?mins(t.m):""}</span></div>`;
}

// ===== Views =====
let viewIdx = null;
function vToday(){
  const ti = todayIdx();
  if(viewIdx===null) viewIdx = Math.max(0,Math.min(ti,NDAYS-1));
  const i = viewIdx, d = dateOf(i), wk = Math.floor(i/7)+1, w = WEEKS[wk-1], ph = PHASES[w.p];
  const tasks = ALL_TASKS[i];
  const total = tasks.reduce((a,t)=>a+t.m,0), doneN = tasks.filter(t=>isDone(i,t)).length;
  const label = i===ti ? "Today" : (ti<0 && i===0 ? "Your plan starts tomorrow" : (i<ti?"Past day":"Coming up"));
  const due = dueIds().length, lessonsDone = Object.keys(S.p.lessons).filter(k=>LESSON[k]).length;
  const lastFl = [...S.l.fl].sort((a,b)=>a.date.localeCompare(b.date)).pop();
  const cu = catchUp();
  const pp = planProgress(Math.max(ti,0));
  return `
  <section class="hero">
    <div class="hero-l">
      <span class="eyebrow">${esc(label)} · Week ${wk} · Phase ${w.p}: ${esc(ph.n)}</span>
      <h1>${esc(fmtLong.format(d))}</h1>
      <p class="muted">Day ${i+1} of ${NDAYS} · ${esc(w.t)}</p>
    </div>
    <div class="row">
      <button class="btn" data-act="day" data-d="-1" ${i<=0?"disabled":""} aria-label="Previous day">← Prev</button>
      <button class="btn" data-act="day" data-d="0">Today</button>
      <button class="btn" data-act="day" data-d="1" ${i>=NDAYS-1?"disabled":""} aria-label="Next day">Next →</button>
    </div>
  </section>
  <section class="tiles">
    <div class="tile"><span class="v">${streak()}</span><span class="k">day flashcard streak</span></div>
    <div class="tile"><span class="v">${due}</span><span class="k">cards due now</span></div>
    <div class="tile"><span class="v">${lessonsDone}<span class="muted" style="font-size:15px">/${LESSONS.length}</span></span><span class="k">lessons completed</span></div>
    <div class="tile"><span class="v">${lastFl?flTotal(lastFl):"–"}</span><span class="k">${lastFl?esc(lastFl.exam):"latest practice test"}</span></div>
  </section>
  <div class="grid2">
    <section class="card">
      <div class="card-h"><h2>${i===ti?"Today's plan":"Plan for this day"}</h2><span class="muted small num">${doneN}/${tasks.length} done · ~${mins(total)}</span></div>
      ${w.note?`<p class="wk-note">${esc(w.note)}</p>`:""}
      <div class="tasks">${tasks.map(t=>taskRow(i,t)).join("")}</div>
    </section>
    <div style="display:flex;flex-direction:column;gap:18px;min-width:0">
      <section class="card">
        <div class="card-h"><h2>Catch-up</h2><span class="muted small">last 14 days</span></div>
        ${cu.length? `<p class="muted small">Unchecked tasks from earlier days. Do lessons first; skip old CARS/UWorld if you're short on time.</p><div class="tasks">${cu.slice(0,10).map(x=>`<div class="day"><h4>${esc(fmtDow.format(dateOf(x.i)))}</h4>${taskRow(x.i,x.t)}</div>`).join("")}</div>${cu.length>10?`<p class="muted small">+${cu.length-10} more in the Plan tab.</p>`:""}`
          : `<p class="empty">${ti<=0?"Nothing yet. Your plan starts Nov 1.":"You're caught up. Nice."}</p>`}
      </section>
      <section class="card">
        <div class="card-h"><h3>Plan progress</h3><span class="num small">${pp.n?Math.round(pp.d/pp.n*100):0}%</span></div>
        <div class="bar"><span style="width:${pp.n?pp.d/pp.n*100:0}%"></span></div>
        <p class="muted small">${pp.d} of ${pp.n} tasks scheduled so far are done. ${esc(ph.d)}</p>
      </section>
    </div>
  </div>`;
}

function vPlan(){
  const ti = todayIdx(), curWk = Math.max(0,Math.min(Math.floor(ti/7),23));
  const band = WEEKS.map((w,k)=>`<span title="Week ${k+1}" style="background:${k===curWk?"var(--accent)":w.p===1?"var(--s-BC)":w.p===2?"var(--s-GC)":w.p===3?"var(--s-OC)":"var(--s-BIO)"};opacity:${k===curWk?1:.45}"></span>`).join("");
  const all = planProgress(NDAYS-1);
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">24 weeks · Nov 1 → Apr 17</span><h1>Your plan</h1>
  <p class="muted">${all.d} of ${all.n} tasks done. Weeks are Sunday to Saturday; full-lengths fall on Saturdays.</p></div></section>
  <section class="card">
    <div class="phase-band">${band}</div>
    <div class="row small muted" style="gap:16px">${Object.entries(PHASES).map(([k,p])=>`<span><b style="color:var(--ink)">Phase ${k}: ${esc(p.n)}</b> · ${esc(p.d)}</span>`).join("")}</div>
  </section>
  ${WEEKS.map((w,k)=>{
    let n=0,d=0; for(let i=k*7;i<k*7+7;i++) ALL_TASKS[i].forEach(t=>{ if(t.m===0&&!t.cards) return; n++; if(isDone(i,t)) d++; });
    return `<details class="week" ${k===curWk?"open":""}>
      <summary><span class="wk-n">WEEK<b>${k+1}</b></span>
        <span class="wk-t"><b>${esc(w.t)}</b><span class="ph">${esc(fmtShort.format(dateOf(k*7)))} – ${esc(fmtShort.format(dateOf(k*7+6)))} · Phase ${w.p}: ${esc(PHASES[w.p].n)}</span></span>
        <span class="wk-prog"><span class="num">${d}/${n}</span><span class="bar"><span style="width:${n?d/n*100:0}%"></span></span></span></summary>
      <div class="wk-body">${w.note?`<p class="wk-note">${esc(w.note)}</p>`:""}
      ${[0,1,2,3,4,5,6].map(dw=>{ const i=k*7+dw; return `<div class="day${i===ti?" is-today":""}"><h4>${esc(fmtDow.format(dateOf(i)))}${i===ti?" · today":""}</h4><div class="tasks">${ALL_TASKS[i].map(t=>taskRow(i,t)).join("")}</div></div>`; }).join("")}
      </div></details>`;
  }).join("")}`;
}

let courseFilter = "all", courseSort = "plan";
function vCourse(){
  const subs = ["BC","GC","PS","PHY","OC","BIO","SKL"];
  let ls = LESSONS.filter(l=>courseFilter==="all"||l.s===courseFilter);
  if(courseSort==="plan") ls = ls.sort((a,b)=>LESSON_DAY[a.id]-LESSON_DAY[b.id]);
  else ls = ls.sort((a,b)=>((S.p.conf[a.id]||0)-(S.p.conf[b.id]||0)) || (LESSON_DAY[a.id]-LESSON_DAY[b.id]));
  const mastery = subs.map(s=>{
    const L2 = LESSONS.filter(l=>l.s===s); const c=[0,0,0,0];
    L2.forEach(l=>c[S.p.conf[l.id]||0]++);
    const seg = (n,col)=> n?`<span style="width:${n/L2.length*100}%;background:${col}"></span>`:"";
    return `<div class="mrow"><span>${subjChip(s)}</span><span class="stack">${seg(c[3],"var(--good)")}${seg(c[2],"var(--warn)")}${seg(c[1],"var(--bad)")}</span><span class="num small muted" style="text-align:right">${c[3]}/${L2.length}</span></div>`;
  }).join("");
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">${LESSONS.length} lessons · free resources</span><h1>Course</h1>
  <p class="muted">Every lesson has high-yield notes, a video, recall cards and a Quiz me button. Rate your confidence after each one; your weakest lessons come back in second-pass days.</p></div></section>
  <div class="grid2">
    <section class="card">
      <div class="chips" role="group" aria-label="Filter by subject">
        <button class="chip" data-act="cf" data-v="all" aria-pressed="${courseFilter==="all"}">All</button>
        ${subs.map(s=>`<button class="chip" data-act="cf" data-v="${s}" aria-pressed="${courseFilter===s}">${esc(SUBJ[s].n)}</button>`).join("")}
      </div>
      <div class="row small"><span class="muted">Sort:</span>
        <button class="chip" data-act="cs" data-v="plan" aria-pressed="${courseSort==="plan"}">Plan order</button>
        <button class="chip" data-act="cs" data-v="conf" aria-pressed="${courseSort==="conf"}">Weakest first</button></div>
      <div class="lessons">${ls.map(l=>`<a class="lrow" href="#lesson-${l.id}" style="--sc:var(--s-${l.s})"><span class="stripe"></span>
        <span class="lt"><b>${S.p.lessons[l.id]?"✓ ":""}${esc(l.t)}</b><span class="small muted">${esc(SUBJ[l.s].n)} · Week ${Math.floor(LESSON_DAY[l.id]/7)+1}, ${esc(fmtShort.format(dateOf(LESSON_DAY[l.id])))}</span></span>
        ${confPill(S.p.conf[l.id])}</a>`).join("")}</div>
    </section>
    <section class="card">
      <h3>Confidence by subject</h3>
      <div class="mastery">${mastery}</div>
      <p class="muted small">Green = solid, yellow = shaky, red = don't know it. Aim for all green by mid-February. Rate honestly: it decides what you review.</p>
    </section>
  </div>`;
}

const QZ = {};
function vLesson(id){
  const l = LESSON[id]; if(!l) return `<p>Lesson not found. <a href="#course">Back to Course</a></p>`;
  const di = LESSON_DAY[id], done = !!S.p.lessons[id], conf = S.p.conf[id]||0;
  const yt = "https://www.youtube.com/results?search_query="+encodeURIComponent("Khan Academy MCAT "+l.t.replace(/[:,]/g," "));
  const res = [`<li><a href="${yt}" target="_blank" rel="noopener">Watch: Khan Academy MCAT videos on this topic</a> <span class="muted small">(free, YouTube search)</span></li>`];
  if(SUBJ[l.s].book) res.push(`<li><a href="${SUBJ[l.s].book[1]}" target="_blank" rel="noopener">Read: ${esc(SUBJ[l.s].book[0])}</a> <span class="muted small">(free textbook; use the chapter on this topic)</span></li>`);
  if(l.s==="PS") res.push(`<li>Read: the free Khan Academy Psych/Soc summary (the "300-page document"; search r/Mcat). <a href="https://openstax.org/details/books/introduction-sociology-3e" target="_blank" rel="noopener">OpenStax Sociology 3e</a> for sociology topics.</li>`);
  if(id==="skl-cars") res.push(`<li><a href="https://jackwestin.com/" target="_blank" rel="noopener">Jack Westin</a>: a free CARS passage every day.</li>`);
  const qz = QZ[id]||{st:"idle"};
  return `
  <a class="btn ghost" href="#course">← Course</a>
  <section class="lesson-head">
    <span class="eyebrow" style="color:var(--s-${l.s})">${esc(SUBJ[l.s].n)} · Week ${Math.floor(di/7)+1} · ${esc(fmtLong.format(dateOf(di)))}</span>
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
  if(list.length===0) return `<p class="empty">No scores yet. Your diagnostic on Nov 7 is the first data point.</p>`;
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
    <line x1="${pl}" x2="${W2-pr}" y1="${y(520)}" y2="${y(520)}" stroke="var(--hi)" stroke-width="2" stroke-dasharray="6 5"/>
    <text x="${W2-pr}" y="${y(520)-6}" text-anchor="end" font-size="11" font-weight="600" fill="var(--hi)">Goal 520</text>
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
  const del = (kind,id) => `<button class="btn ghost small" data-act="del" data-kind="${kind}" data-id="${id}">${delArm===kind+id?"Confirm delete":"Delete"}</button>`;
  const today = todayIso();
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Goal: 520 · 130 per section</span><h1>Scores</h1>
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
  <p class="muted">Ask for explanations, mnemonics, or a quiz. It knows which lessons you've marked as weak. The conversation isn't saved.</p></div></section>
  <section class="card">
    <div class="chat" id="chat">${chat.length?chat.map(m=>`<div class="msg ${m.role==="user"?"u":"a"}">${esc(m.shown||m.content)}</div>`).join(""):`<div class="chips">${sugg.map(s=>`<button class="chip" data-act="ask" data-v="${esc(s)}">${esc(s)}</button>`).join("")}</div>`}</div>
    <form data-form="chat" class="row" style="align-items:flex-end">
      <label class="fl" for="ci" style="flex:1;min-width:200px">Your question<textarea class="in" id="ci" name="q" rows="2" placeholder="Ask about any MCAT topic…" ${chatBusy?"disabled":""}></textarea></label>
      <button class="btn primary" type="submit" ${chatBusy?"disabled":""}>${chatBusy?"Thinking…":"Send"}</button>
      ${chat.length?`<button class="btn" type="button" data-act="clearchat">New chat</button>`:""}
    </form>
  </section>`;
}

function vGuide(){
  return `
  <section class="hero"><div class="hero-l"><span class="eyebrow">Read this first</span><h1>How this course works</h1>
  <p class="muted">A free prep course built around how memory actually works, for someone who has always crammed.</p></div></section>
  <div class="grid2 even guide">
    <section class="card"><h2>Do these this week</h2><ul>
      <li><b>Register for April 17 now.</b> It's a real AAMC test date, and spring seats go fast. <a href="https://students-residents.aamc.org/applying-medical-school/article/mcat-testing-calendar-score-release-dates/" target="_blank" rel="noopener">AAMC test calendar</a></li>
      <li><b>Check the AAMC Fee Assistance Program.</b> If you qualify, it cuts the registration fee and gives you the AAMC Official Prep materials for free.</li>
      <li><b>Open this page on your phone and laptop</b> while signed in to Claude. Your checkmarks, cards and scores sync to your account (see the pill at the top).</li>
      <li><b>Do the Nov 1 lesson</b>, then the diagnostic on Saturday Nov 7.</li></ul></section>
    <section class="card"><h2>The daily rhythm</h2><ul>
      <li><b>Every day:</b> flashcards (30–45 min). This is what replaces cramming.</li>
      <li><b>School weeks:</b> about 2.5–3.5 h: one lesson, flashcards, one CARS passage.</li>
      <li><b>Finals (Dec 6–19, adjust if yours differ):</b> about 1–1.5 h, light P/S reading.</li>
      <li><b>Winter break:</b> 4–6 h days. This is where you catch up fast.</li>
      <li><b>From Jan 10:</b> add a UWorld block on weekdays.</li>
      <li><b>From Feb 13:</b> AAMC full-length most Saturdays, full review Sundays.</li></ul></section>
    <section class="card"><h2>What to buy, and when</h2><ul>
      <li><b>Free now:</b> Khan Academy MCAT videos (YouTube), OpenStax textbooks, Jack Westin's daily CARS passage, r/Mcat, Anki decks. Plus everything on this page.</li>
      <li><b>AAMC Official Prep</b> (buy by mid-January): the Sample Test and Practice Exam 1 are free; Practice Exams 2–6, the question packs (Bio ×2, Chem, Phys, CARS ×2) and Section Bank Vols 1–2 cost money. These are the most important things you'll buy.</li>
      <li><b>UWorld</b>: activate around Jan 10 for access through Apr 17 (about 14 weeks).</li>
      <li>If money is tight, rank them: AAMC full-lengths, then Section Bank, then UWorld, then question packs.</li></ul></section>
    <section class="card"><h2>Rules for a recovering crammer</h2><ul>
      <li><b>Never skip flashcards.</b> Ten minutes on a bad day still beats zero.</li>
      <li><b>Test before you feel ready.</b> Retrieval is the studying; rereading is not.</li>
      <li><b>Rate confidence honestly.</b> Red and yellow lessons come back in second-pass days.</li>
      <li><b>Every miss goes in the Error Log</b> with why you missed it. Then make it a card.</li>
      <li><b>Fall behind? Don't restart.</b> Use Catch-up. Lessons first; old CARS and UWorld blocks can be skipped.</li></ul></section>
    <section class="card"><h2>What a path to 520 looks like</h2>
      <p>Rough checkpoints, not promises: a diagnostic in the 490s–500s is normal before content. With content done and honest review, people often reach the low 510s on the first AAMC exams in February and climb into the high 510s–520s by Practice Exams 4–6.</p>
      <p>The biggest gains come from reviewing full-lengths deeply, not from taking more of them. If you're under 510 by early March, tell the Tutor your section scores and ask it to help you re-plan.</p></section>
    <section class="card"><h2>Backup</h2>
      <p class="muted small">Progress syncs to your Claude account. If the top pill says "this device only", copy a backup code now and then and paste it on your other device.</p>
      <div class="row"><button class="btn" data-act="backup">Copy backup code</button></div>
      <form data-form="restore" class="f" style="grid-template-columns:1fr"><label class="fl" for="rb">Restore from backup code<textarea class="in" id="rb" name="code" placeholder="Paste the code here"></textarea></label><button class="btn" type="submit">Restore</button></form></section>
  </div>`;
}

// ===== Router =====
function route(){ const h=(location.hash||"#today").slice(1); return h||"today"; }
function render(){
  const r = route();
  const tab = r.startsWith("lesson-") ? "course" : r;
  document.querySelectorAll("#tabs a").forEach(a=>{ if(a.getAttribute("href")==="#"+tab) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  const due = dueIds().length, b = document.getElementById("dueBadge");
  b.hidden = !due; b.textContent = due;
  document.getElementById("daysLeft").textContent = Math.max(0, EXAM_IDX - todayIdx());
  const html = r.startsWith("lesson-") ? vLesson(r.slice(7))
    : r==="plan"?vPlan(): r==="course"?vCourse(): r==="review"?vReview(): r==="scores"?vScores(): r==="tutor"?vTutor(): r==="guide"?vGuide(): vToday();
  view.innerHTML = html;
  const ch = document.getElementById("chat"); if(ch) ch.scrollTop = ch.scrollHeight;
}
let lastRoute = route();
window.addEventListener("hashchange",()=>{
  const r = route();
  if(r==="review" && lastRoute!=="review"){ rv.q=null; rv.show=false; }
  if(r!==lastRoute) window.scrollTo(0,0);
  lastRoute = r; render();
});

// ===== Actions =====
view.addEventListener("change",e=>{
  const el = e.target;
  if(el.dataset.act==="task"){
    const i=+el.dataset.i, t=ALL_TASKS[i].find(x=>x.id===el.dataset.id);
    if(t){ setDone(i,t,el.checked); render(); }
  }
});
view.addEventListener("click",async e=>{
  const el = e.target.closest("[data-act]"); if(!el || el.dataset.act==="task") return;
  const a = el.dataset.act;
  if(a==="day"){ const d=+el.dataset.d; viewIdx = d===0?Math.max(0,Math.min(todayIdx(),NDAYS-1)):Math.max(0,Math.min(NDAYS-1,viewIdx+d)); render(); }
  else if(a==="cf"){ courseFilter=el.dataset.v; render(); }
  else if(a==="cs"){ courseSort=el.dataset.v; render(); }
  else if(a==="flip"){ el.classList.toggle("open"); }
  else if(a==="conf"){ S.p.conf[el.dataset.id]=+el.dataset.v; save("p"); render(); }
  else if(a==="lessondone"){ const id=el.dataset.id; if(S.p.lessons[id]) delete S.p.lessons[id]; else { S.p.lessons[id]=todayIso(); toast(`${LESSON[id].c.length} cards added to your Review deck`); } save("p"); render(); }
  else if(a==="reveal"){ rv.show=true; render(); }
  else if(a==="grade"){ grade(+el.dataset.g); }
  else if(a==="restudy"){ const lim=addDaysIso(3), m=deck(); rv.q=Object.keys(m).filter(k=>S.c.s[k]&&S.c.s[k].d<=lim); rv.show=false; render(); }
  else if(a==="quiz"){ runQuiz(el.dataset.id); }
  else if(a==="pick"){ const q=QZ[el.dataset.id]; q.pick[+el.dataset.q]=+el.dataset.j; const qq=q.qs[+el.dataset.q];
    S.l.qb.push({id:uid(),date:todayIso(),src:"Quiz me",subj:LESSON[el.dataset.id].s==="SKL"?"PS":LESSON[el.dataset.id].s,n:1,c:(+el.dataset.j===qq.answer)?1:0}); compactQuiz(); save("l"); render(); }
  else if(a==="q2err"){ const l=LESSON[el.dataset.id], q=QZ[el.dataset.id].qs[+el.dataset.q];
    S.l.err.push({id:uid(),date:todayIso(),src:"Quiz me",subj:l.s==="SKL"?"PS":l.s,why:"Content gap",topic:l.t,fix:q.explanation.slice(0,400)}); save("l"); el.disabled=true; el.textContent="Added"; toast("Added to your Error Log"); }
  else if(a==="del"){ const key=el.dataset.kind+el.dataset.id; if(delArm!==key){ delArm=key; render(); return; } S.l[el.dataset.kind]=S.l[el.dataset.kind].filter(x=>x.id!==el.dataset.id); delArm=null; save("l"); render(); }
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
  if(kind==="fl"){ S.l.fl.push({id:uid(),date:fd.date,exam:fd.exam,cp:+fd.cp,cars:+fd.cars,bb:+fd.bb,ps:+fd.ps}); save("l"); toast("Score saved"); render(); }
  else if(kind==="qb"){ if(+fd.c>+fd.n){ toast("Correct can't be more than questions"); return; } S.l.qb.push({id:uid(),date:fd.date,src:fd.src,subj:fd.subj,n:+fd.n,c:+fd.c}); save("l"); toast("Block logged"); render(); }
  else if(kind==="err"){ S.l.err.push({id:uid(),date:fd.date,src:fd.src,subj:fd.subj,why:fd.why,topic:fd.topic,fix:fd.fix}); if(S.l.err.length>600) S.l.err=S.l.err.slice(-600); save("l"); toast("Added to your Error Log"); render(); }
  else if(kind==="card"){ S.c.custom=S.c.custom||[]; S.c.custom.push({id:"u"+uid(),q:fd.q,a:fd.a,s:fd.s}); rv.prefill=null; save("c"); rv.q=null; toast("Card added; it's due today"); render(); }
  else if(kind==="chat"){ if(fd.q && fd.q.trim()) sendChat(fd.q.trim()); }
  else if(kind==="restore"){ try{ const v=JSON.parse(decodeURIComponent(escape(atob(fd.code.trim())))); ["p","c","l"].forEach(k=>{ if(v[k]){ S[k]=normalize(k,v[k]); save(k); } }); toast("Progress restored"); render(); }catch(err){ toast("That code didn't work. Copy the whole code and try again."); } }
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
  // mark today's flashcard task done when the session is cleared
  const ti = todayIdx();
  if(rv.q.length===0 && ti>=0 && ti<NDAYS){ S.p.done[todayIso()+"|cards"]=1; save("p"); toast("Deck cleared. Today's flashcards are checked off."); }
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
  const prompt = `You write MCAT practice questions that match AAMC style and difficulty for a student aiming for a 520.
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
  const content = first ? `You are a warm, sharp MCAT tutor for a pre-med student aiming for a 520 on April 17, 2027. They're taking biochemistry now and have always crammed, so they forget things; teach for long-term retention. Be concise (under 200 words unless they ask for more). Explain with intuition first, then the testable rule. Often end with one quick question that makes them retrieve what you just taught. Use plain text with short paragraphs or simple dashes; no markdown headers, tables or LaTeX. ${weakContext()}\n\nStudent: ${text}` : text;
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
render();
initDb();
(async()=>{ const s = await getSample(); if(s===null && window.claude){ sampleAvail=false; if(["tutor"].includes(route())||route().startsWith("lesson-")) render(); } else if(s) sampleAvail=true; })();
