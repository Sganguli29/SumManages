import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, Plus, Zap, RefreshCw, Flame, ChevronRight,
  Clock, Target, TrendingUp, AlertTriangle, Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fadeUp = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

/* ── Completion Ring ─────────────────────────────────────────── */
function CompletionRing({ pct }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg width="130" height="130" viewBox="0 0 130 130">
      <defs>
        <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
      <circle cx="65" cy="65" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
      <motion.circle
        cx="65" cy="65" r={r} fill="none"
        stroke="url(#rg)" strokeWidth="10" strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        style={{ transform: 'rotate(-90deg)', transformOrigin: '65px 65px' }}
      />
      <text x="65" y="60" textAnchor="middle" fill="white" fontSize="24" fontWeight="800">{pct}%</text>
      <text x="65" y="76" textAnchor="middle" fill="#64748b" fontSize="11">complete</text>
    </svg>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 5)  return 'Shubh Ratri 🌙';
  if (h < 12) return 'Suprabhat ☀️';
  if (h < 17) return 'Namaste 🙏';
  if (h < 20) return 'Shubh Sandhya 🌆';
  return 'Shubh Ratri 🌙';
}

/* ── Stat card ──────────────────────────────────────────────── */
function StatCard({ icon, label, value, color, sub }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -3, boxShadow: `0 12px 40px ${color}22` }}
      className="rounded-2xl p-4 flex items-center gap-4 transition-smooth"
      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}18` }}>
        <span className="text-2xl leading-none">{icon}</span>
      </div>
      <div className="min-w-0">
        <p className="text-xl font-bold text-white leading-none">{value}</p>
        <p className="text-xs text-slate-400 mt-0.5">{label}</p>
        {sub && <p className="text-xs mt-0.5" style={{ color }}>{sub}</p>}
      </div>
    </motion.div>
  );
}

/* ── Quick action button ────────────────────────────────────── */
function QuickBtn({ label, icon: Icon, color, onClick }) {
  return (
    <motion.button
      whileHover={{ x: 3 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-smooth"
      style={{ background: `${color}0d`, border: `1px solid ${color}25` }}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}22` }}>
        <Icon size={15} style={{ color }} />
      </div>
      <span className="text-sm font-medium flex-1" style={{ color }}>{label}</span>
      <ChevronRight size={14} className="text-slate-600" />
    </motion.button>
  );
}

/* ── Task row ───────────────────────────────────────────────── */
const priColor = { urgent: '#ef4444', high: '#f97316', medium: '#eab308', low: '#22c55e' };
const catColor = {
  study: '#a78bfa', college: '#60a5fa', work: '#2dd4bf', fitness: '#4ade80',
  personal: '#f472b6', project: '#fb923c', exam: '#f87171', break: '#94a3b8',
};

function TaskRow({ task, onToggle, onFocus }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      className="flex items-center gap-3 py-3 group hover:bg-white/5 px-2 -mx-2 rounded-xl transition-smooth"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className="w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-smooth"
        style={{ borderColor: task.completed ? '#4ade80' : 'rgba(255,255,255,0.2)', background: task.completed ? '#4ade8020' : 'transparent' }}
      >
        {task.completed && <span className="text-green-400 text-xs">✓</span>}
      </button>

      {/* Color dot */}
      <div className="w-1.5 h-8 rounded-full flex-shrink-0"
        style={{ background: priColor[task.priority] || '#a855f7' }} />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium leading-tight truncate ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
          {task.title}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs font-mono text-slate-400">{task.time}</span>
          <span className="text-xs text-slate-600">·</span>
          <span className="text-xs text-slate-400">{task.duration}m</span>
          <span className="text-xs px-1.5 py-0.5 rounded-md"
            style={{ background: `${catColor[task.category]}18`, color: catColor[task.category] }}>
            {task.category}
          </span>
        </div>
      </div>

      {/* Focus btn */}
      <button
        onClick={() => onFocus(task)}
        className="transition-smooth text-xs text-slate-400 hover:text-purple-300 p-1.5 rounded-lg hover:bg-purple-500/20"
        title="Focus Mode"
      >
        <Zap size={16} />
      </button>
    </motion.div>
  );
}

/* ── Dashboard ──────────────────────────────────────────────── */
export default function Dashboard() {
  const {
    tasks, completionPct, completedToday, totalToday, streak,
    setCurrentView, toggleTask, setFocusTask,
  } = useApp();

  const [promptText, setPromptText] = useState('');
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const upcoming = tasks.filter(t => !t.completed).slice(0, 5);
  const urgent   = tasks.filter(t => (t.priority === 'urgent' || t.priority === 'high') && !t.completed);

  const handlePrompt = (e) => {
    e.preventDefault();
    if (promptText.trim()) setCurrentView('ai-planner');
  };

  const handleFocus = (task) => {
    setFocusTask(task);
    setCurrentView('focus');
  };

  const todayStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-10 max-w-6xl mx-auto">

      {/* ── Header ── */}
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-slate-400 text-sm mb-1">{todayStr}</p>
          <h1 className="text-3xl font-black text-white leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            {getGreeting()},<br />
            <span style={{ background: 'linear-gradient(135deg, #f97316, #a855f7, #14b8a6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              ready to own your day?
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl flex-shrink-0"
          style={{ background: 'rgba(255,107,53,0.12)', border: '1px solid rgba(255,107,53,0.25)' }}>
          <Flame size={18} style={{ color: '#FF6B35' }} />
          <span className="text-white font-bold text-lg">{streak}</span>
          <span className="text-slate-400 text-sm">day streak</span>
        </div>
      </motion.div>

      {/* ── Stats row ── */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon="✅" label="Completed today" value={`${completedToday}/${totalToday}`} color="#4ade80" />
        <StatCard icon="⚡" label="Focus hours" value="4.5h" color="#a855f7" sub="This week: 38h" />
        <StatCard icon="🔥" label="Day streak" value={`${streak}d`} color="#FF6B35" sub="Keep going!" />
        <StatCard icon="⏳" label="Pending" value={totalToday - completedToday} color="#facc15" />
      </motion.div>

      {/* ── Two-column content ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left column */}
        <div className="space-y-8">
          {/* Progress ring */}
          <motion.div variants={fadeUp}
            className="rounded-2xl p-5 flex flex-col items-center gap-2"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Today's Progress</p>
            <CompletionRing pct={completionPct} />
            <p className="text-sm text-slate-400">{completedToday} of {totalToday} tasks done</p>
          </motion.div>

          {/* Quick actions */}
          <motion.div variants={fadeUp}
            className="rounded-2xl p-4"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Quick Actions</p>
            <div className="space-y-2">
              <QuickBtn label="Plan My Day" icon={Brain} color="#a855f7" onClick={() => setCurrentView('ai-planner')} />
              <QuickBtn label="Add Task" icon={Plus} color="#14b8a6" onClick={() => setCurrentView('tasks')} />
              <QuickBtn label="Start Focus" icon={Zap} color="#f97316" onClick={() => setCurrentView('focus')} />
              <QuickBtn label="Reschedule" icon={RefreshCw} color="#facc15" onClick={() => setCurrentView('ai-planner')} />
            </div>
          </motion.div>
        </div>

        {/* Right column (2-wide) */}
        <div className="lg:col-span-2 space-y-8">

          {/* AI prompt box */}
          <motion.div variants={fadeUp}
            className="rounded-3xl p-8"
            style={{ background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.2)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Brain size={16} className="text-purple-400" />
              <span className="text-sm font-semibold text-purple-300">AI Planner</span>
              <span className="ml-auto text-xs text-slate-600">powered by TimeSutra AI</span>
            </div>
            <form onSubmit={handlePrompt} className="flex gap-2">
              <input
                value={promptText}
                onChange={e => setPromptText(e.target.value)}
                placeholder='e.g. "College 9–4, gym at 6, DBMS study for 2 hrs"'
                className="flex-1 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-smooth"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(168,85,247,0.5)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
              />
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                type="submit"
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-sm font-semibold flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #a855f7, #f97316)' }}
              >
                <Send size={14} /> Plan
              </motion.button>
            </form>
            <div className="flex gap-2 mt-3 flex-wrap">
              {['Plan my day', 'Study plan for DBMS', 'Night routine', 'Break big task'].map(s => (
                <button key={s}
                  onClick={() => { setPromptText(s); setCurrentView('ai-planner'); }}
                  className="text-xs text-slate-500 hover:text-purple-400 px-2 py-1 rounded-lg hover:bg-purple-500/10 transition-smooth"
                  style={{ background: 'rgba(255,255,255,0.04)' }}>
                  {s}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Upcoming tasks */}
          <motion.div variants={fadeUp}
            className="rounded-3xl p-8"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white flex items-center gap-2 text-sm">
                <Clock size={15} className="text-teal-400" /> Upcoming Tasks
              </h3>
              <button onClick={() => setCurrentView('tasks')}
                className="text-xs text-purple-400 hover:text-purple-300 transition-smooth">
                View all →
              </button>
            </div>

            <AnimatePresence>
              {upcoming.length === 0 ? (
                <p className="text-slate-500 text-sm py-4 text-center">All done for today! 🎉</p>
              ) : upcoming.map(t => (
                <TaskRow key={t.id} task={t} onToggle={toggleTask} onFocus={handleFocus} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Overload warning */}
          {urgent.length > 0 && (
            <motion.div variants={fadeUp}
              className="rounded-2xl p-4 flex items-center gap-3"
              style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)' }}>
              <AlertTriangle size={18} className="text-red-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-red-400">Overload Warning</p>
                <p className="text-xs text-red-300/70">{urgent.length} urgent tasks still need attention</p>
              </div>
              <button onClick={() => setCurrentView('tasks')}
                className="text-xs text-red-400 px-3 py-1.5 rounded-lg flex-shrink-0 transition-smooth"
                style={{ border: '1px solid rgba(239,68,68,0.3)' }}>
                Review
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
