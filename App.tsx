import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { BarChart3, BookOpen, Check, ChevronDown, CircleHelp, Clock3, Flame, Flag, Lock, Pause, Play, Plus, Settings2, ShieldCheck, Target, TimerReset, Trophy, Users, X } from "lucide-react";

type Session = { id: string; label: string; minutes: number; date: string };
const presets = [25, 45, 60];
const initialTasks = ["Review lecture notes", "Finish problem set", "Read assigned chapter"];

export default function App() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [duration, setDuration] = useState(25);
  const [running, setRunning] = useState(false);
  const [task, setTask] = useState("Deep work");
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [sessions, setSessions] = useState<Session[]>(() => { try { return JSON.parse(localStorage.getItem("focusrank-sessions") || "[]"); } catch { return []; } });
  const [tab, setTab] = useState("Overview");
  const [showSettings, setShowSettings] = useState(false);
  const [sound, setSound] = useState(true);
  const [dailyGoal, setDailyGoal] = useState(120);
  const [groupEnabled, setGroupEnabled] = useState(false);
  const [toast, setToast] = useState("");
  const [completed, setCompleted] = useState<string[]>([]);
  useEffect(() => { localStorage.setItem("focusrank-sessions", JSON.stringify(sessions)); }, [sessions]);
  useEffect(() => { if (!running) return; const t = window.setInterval(() => setSeconds(s => { if (s <= 1) { setRunning(false); const entry = { id: String(Date.now()), label: task, minutes: duration, date: new Date().toISOString().slice(0,10) }; setSessions(old => [entry, ...old]); setToast("Focus session complete — nicely done."); window.setTimeout(() => setToast(""), 3500); return duration * 60; } return s - 1; }), 1000); return () => window.clearInterval(t); }, [running, duration, task]);
  const today = new Date().toISOString().slice(0,10);
  const todayMinutes = sessions.filter(s => s.date === today).reduce((a,s) => a+s.minutes, 0);
  const weekMinutes = sessions.reduce((a,s) => a+s.minutes, 0);
  const progress = Math.min(100, Math.round(todayMinutes / dailyGoal * 100));
  const mm = String(Math.floor(seconds / 60)).padStart(2,"0"), ss = String(seconds % 60).padStart(2,"0");
  const week = useMemo(() => Array.from({length:7},(_,i) => { const d = new Date(); d.setDate(d.getDate() - (6-i)); const key=d.toISOString().slice(0,10); return { label:d.toLocaleDateString(undefined,{weekday:"short"}), mins:sessions.filter(s=>s.date===key).reduce((a,s)=>a+s.minutes,0) }; }),[sessions]);
  const finish = () => { setRunning(false); setSessions(old => [{id:String(Date.now()),label:task,minutes:Math.max(1,Math.floor((duration*60-seconds)/60)),date:today},...old]); setSeconds(duration*60); setToast("Session saved."); window.setTimeout(()=>setToast(""),2500); };
  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><div className="brand-mark"><Target size={20}/></div><span>focus<span className="brand-accent">rank</span></span></div>
      <div className="workspace-label">WORKSPACE</div><nav>{["Overview","Focus timer","Analytics","Study groups"].map((item,i)=><button key={item} className={tab===item?"nav-item active":"nav-item"} onClick={()=>setTab(item)}>{[<BarChart3/>,<Clock3/>,<Trophy/>,<Users/>][i]}<span>{item}</span>{item==="Study groups"&&<span className="nav-lock"><Lock size={12}/></span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="tip-card"><div className="tip-icon"><ShieldCheck size={17}/></div><strong>Your focus, your data.</strong><p>Study sessions stay on this device unless you choose to connect an account.</p></div><button className="nav-item" onClick={()=>setShowSettings(true)}><Settings2 size={18}/><span>Settings</span></button><div className="profile"><div className="avatar">S</div><div><strong>Student</strong><small>Personal workspace</small></div><ChevronDown size={16}/></div></div>
    </aside>
    <main className="main-content"><header className="topbar"><div><span className="crumb">Workspace</span><span className="crumb-sep">/</span><strong>{tab}</strong></div><div className="top-actions"><span className="privacy-pill"><Lock size={13}/> Private by default</span><button className="icon-btn" aria-label="Settings" onClick={()=>setShowSettings(true)}><Settings2 size={18}/></button><div className="avatar small">S</div></div></header>
      <div className="page-wrap"><div className="welcome-row"><div><div className="eyebrow">YOUR STUDY SPACE</div><h1>{tab==="Overview"?"Make time for what matters.":tab}</h1><p className="subhead">A little focused progress adds up. Let’s make this session count.</p></div><div className="date-chip">{new Date().toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"})}</div></div>
      <section className="stats-grid"><div className="stat-card"><div className="stat-top"><span>Focused today</span><Clock3 size={17}/></div><div className="stat-number">{Math.floor(todayMinutes/60)}h {todayMinutes%60}m</div><div className="stat-foot"><span className="positive">Your time, well spent</span></div></div><div className="stat-card"><div className="stat-top"><span>Daily goal</span><Target size={17}/></div><div className="stat-number">{progress}%</div><div className="mini-progress"><i style={{width:progress+"%"}}/></div><div className="stat-foot">{todayMinutes} of {dailyGoal} minutes</div></div><div className="stat-card"><div className="stat-top"><span>Total focus time</span><Flame size={17}/></div><div className="stat-number">{Math.floor(weekMinutes/60)}h {weekMinutes%60}m</div><div className="stat-foot">Across saved sessions</div></div></section>
      <div className="content-grid"><section className="panel timer-panel"><div className="panel-heading"><div><div className="eyebrow">STAY IN THE ZONE</div><h2>Focus timer</h2></div><span className="live-tag"><span/> {running?"IN SESSION":"READY WHEN YOU ARE"}</span></div>
        <div className="timer-area"><div className="timer-ring" style={{"--progress":(1-seconds/(duration*60))*100+"%"} as CSSProperties & { "--progress": string }}><div className="timer-inner"><div className="timer-label">{running?"FOCUSING ON":"READY TO FOCUS"}</div><div className="timer-digits">{mm}<span>:</span>{ss}</div><div className="timer-task">{task}</div></div></div></div>
        <div className="preset-row">{presets.map(p=><button key={p} className={duration===p?"preset active":"preset"} onClick={()=>{setDuration(p);setSeconds(p*60);setRunning(false)}}>{p} min</button>)}</div>
        <div className="timer-controls"><button className="primary-btn" onClick={()=>setRunning(!running)}>{running?<><Pause size={17}/> Pause session</>:<><Play size={17} fill="currentColor"/> Start focusing</>}</button><button className="secondary-btn" onClick={()=>{setRunning(false);setSeconds(duration*60)}}><TimerReset size={17}/></button></div>
        <div className="task-select"><label htmlFor="task">CURRENT TASK</label><select id="task" value={task} onChange={e=>setTask(e.target.value)}><option>Deep work</option>{tasks.map(t=><option key={t}>{t}</option>)}</select></div>
        {running&&<button className="finish-link" onClick={finish}>Finish and save session</button>}
      </section>
      <section className="right-column"><div className="panel tasks-panel"><div className="panel-heading"><div><div className="eyebrow">ONE STEP AT A TIME</div><h2>Study checklist</h2></div><span className="count-badge">{completed.length}/{tasks.length}</span></div><div className="task-list">{tasks.map(t=><button key={t} className={"task-row "+(completed.includes(t)?"task-done":"")} onClick={()=>setCompleted(old=>old.includes(t)?old.filter(x=>x!==t):[...old,t])}><span className="check-circle">{completed.includes(t)&&<Check size={13}/>}</span><span>{t}</span></button>)}</div><form className="add-task" onSubmit={e=>{e.preventDefault();if(newTask.trim()){setTasks(old=>[...old,newTask.trim()]);setNewTask("")}}}><input value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="Add a study task..." aria-label="New study task"/><button aria-label="Add task"><Plus size={18}/></button></form></div>
      <div className="panel chart-panel"><div className="panel-heading"><div><div className="eyebrow">CONSISTENCY OVER INTENSITY</div><h2>Recent focus</h2></div><span className="chart-period">7 days</span></div><div className="bar-chart">{week.map((d,i)=><div className="bar-col" key={d.label+i}><div className="bar-track"><div className="bar-fill" style={{height:Math.max(4,Math.min(100,d.mins/120*100))+"%"}}/></div><span>{d.label}</span></div>)}</div><div className="chart-caption"><span className="legend-dot"/>{Math.round(week.reduce((a,d)=>a+d.mins,0)/7)} min daily average</div></div></section></div>
      <section className="bottom-row"><div className="quote-card"><div className="quote-icon"><BookOpen size={19}/></div><div><strong>Small steps. Real momentum.</strong><p>You don’t need a perfect study day. Just begin with the next 25 minutes.</p></div></div><div className="group-card"><div className="group-icon"><Users size={20}/></div><div className="group-copy"><strong>Study together, privately</strong><p>Private groups and shared leaderboards are optional.</p></div><button className="outline-btn" onClick={()=>{setGroupEnabled(!groupEnabled);setToast(groupEnabled?"Group preview turned off.":"Private group preview enabled.");window.setTimeout(()=>setToast(""),2500)}}>{groupEnabled?"Enabled":"Explore"} <ChevronDown size={14}/></button></div></section>
      <footer>FocusRank <span>·</span> Built for calmer, more intentional study sessions <span>·</span> <button onClick={()=>setShowSettings(true)}>Privacy & settings</button></footer>
      </div>
    </main>
    {showSettings&&<div className="modal-backdrop" onClick={()=>setShowSettings(false)}><div className="settings-modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">PERSONALIZE YOUR SPACE</div><h2>Settings</h2></div><button className="icon-btn" onClick={()=>setShowSettings(false)}><X size={19}/></button></div><label className="setting-line"><span><strong>Daily focus goal</strong><small>Minutes you’d like to spend studying</small></span><select value={dailyGoal} onChange={e=>setDailyGoal(Number(e.target.value))}><option value={60}>1 hour</option><option value={120}>2 hours</option><option value={180}>3 hours</option><option value={240}>4 hours</option></select></label><label className="setting-line"><span><strong>Session sound</strong><small>Completion notification preference</small></span><input type="checkbox" checked={sound} onChange={e=>setSound(e.target.checked)}/></label><div className="privacy-note"><ShieldCheck size={18}/><p><strong>Privacy first</strong><br/>This version stores focus sessions in your browser’s local storage. No account or public profile is created.</p></div><button className="primary-btn full" onClick={()=>setShowSettings(false)}>Save settings</button></div></div>}
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}
