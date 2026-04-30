import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, CheckCircle2, Circle, Trash2, Zap, Clock, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CATS = ['all','study','college','work','fitness','personal','project','exam','break'];
const PRIS = ['all','urgent','high','medium','low'];

const priColor   = { urgent:'#ef4444', high:'#f97316', medium:'#eab308', low:'#22c55e' };
const priLabel   = { urgent:'🔴 Urgent', high:'🟠 High', medium:'🟡 Medium', low:'🟢 Low' };
const catColors  = {
  study:'#a78bfa', college:'#60a5fa', work:'#2dd4bf', fitness:'#4ade80',
  personal:'#f472b6', project:'#fb923c', exam:'#f87171', break:'#94a3b8',
};

/* ── Add Task Modal ── */
function AddModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    title:'', time:'09:00', duration:60, priority:'medium',
    category:'study', energyLevel:'medium', deadline:'', description:'',
  });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl p-6 space-y-4"
        style={{ background: '#12122a', border: '1px solid rgba(168,85,247,0.35)' }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Add New Task</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-smooth">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3">
          <input
            required value={form.title}
            onChange={e => set('title', e.target.value)}
            placeholder="Task title..."
            className="w-full rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
          />

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs text-slate-400 mb-1 block">Start time</span>
              <input type="time" value={form.time} onChange={e => set('time', e.target.value)}
                className="w-full rounded-xl px-3 py-2 text-sm text-white outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }} />
            </label>
            <label className="block">
              <span className="text-xs text-slate-400 mb-1 block">Duration (min)</span>
              <input type="number" value={form.duration} onChange={e => set('duration', +e.target.value)}
                className="w-full rounded-xl px-3 py-2 text-sm text-white outline-none"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }} />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs text-slate-400 mb-1 block">Priority</span>
              <select value={form.priority} onChange={e => set('priority', e.target.value)}
                className="w-full rounded-xl px-3 py-2 text-sm text-white outline-none"
                style={{ background: '#1a1a3e', border: '1px solid rgba(255,255,255,0.1)' }}>
                {['urgent','high','medium','low'].map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-xs text-slate-400 mb-1 block">Category</span>
              <select value={form.category} onChange={e => set('category', e.target.value)}
                className="w-full rounded-xl px-3 py-2 text-sm text-white outline-none"
                style={{ background: '#1a1a3e', border: '1px solid rgba(255,255,255,0.1)' }}>
                {['study','college','work','fitness','personal','project','exam','break'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-xs text-slate-400 mb-1 block">Deadline (optional)</span>
            <input type="datetime-local" value={form.deadline} onChange={e => set('deadline', e.target.value)}
              className="w-full rounded-xl px-3 py-2 text-sm text-white outline-none"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }} />
          </label>
        </div>

        <div className="flex gap-2 pt-1">
          <button type="button" onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm text-slate-400 transition-smooth"
            style={{ background: 'rgba(255,255,255,0.05)' }}>
            Cancel
          </button>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={() => { if (form.title.trim()) { onAdd(form); onClose(); } }}
            className="flex-1 py-2.5 rounded-xl text-sm text-white font-semibold"
            style={{ background: 'linear-gradient(135deg, #a855f7, #f97316)' }}>
            Add Task
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Task Card ── */
function TaskCard({ task, onToggle, onDelete, onFocus }) {
  const pColor = priColor[task.priority] || '#a855f7';
  const cColor = catColors[task.category] || '#a855f7';

  return (
    <motion.div
      layout
      onClick={() => onSelect && onSelect(task)}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      whileHover={{ boxShadow: `0 4px 24px ${pColor}15` }}
      className={`rounded-3xl p-6 group task-card cursor-pointer ${task.priority === 'urgent' && !task.completed ? 'glow-border' : ''}`}
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: task.priority === 'urgent' && !task.completed ? undefined : `1px solid rgba(255,255,255,0.08)`,
        borderLeft: `3px solid ${pColor}`,
        opacity: task.completed ? 0.65 : 1,
      }}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className="mt-0.5 flex-shrink-0 transition-smooth"
        >
          {task.completed
            ? <CheckCircle2 size={20} className="text-green-400" />
            : <Circle size={20} className="text-slate-500 hover:text-purple-400 transition-smooth" />}
        </button>

        {/* Body */}
        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm leading-snug ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>
            {task.title}
          </p>

          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {/* Category pill */}
            <span className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{ background: `${cColor}18`, color: cColor }}>
              {task.category}
            </span>
            {/* Priority pill */}
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium priority-${task.priority}`}>
              {task.priority === 'urgent' ? '🔴' : task.priority === 'high' ? '🟠' : task.priority === 'medium' ? '🟡' : '🟢'} {task.priority}
            </span>
            {/* Time */}
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Clock size={11} /> {task.time} · {task.duration}m
            </span>
            {/* Deadline */}
            {task.deadline && (
              <span className="flex items-center gap-1 text-xs text-red-400">
                <AlertCircle size={11} />
                {new Date(task.deadline).toLocaleDateString('en-IN', { day:'numeric', month:'short' })}
              </span>
            )}
          </div>

          {/* Subtasks preview */}
          {task.subtasks?.length > 0 && (
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {task.subtasks.slice(0, 3).map((s, i) => (
                <span key={i} className="text-xs text-slate-500 px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.05)' }}>
                  {s}
                </span>
              ))}
              {task.subtasks.length > 3 && (
                <span className="text-xs text-slate-600">+{task.subtasks.length - 3}</span>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0 pt-1">
          <button onClick={() => onFocus(task)}
            className="p-2 rounded-lg text-slate-400 hover:text-purple-400 hover:bg-purple-400/10 transition-smooth"
            title="Focus on this">
            <Zap size={16} />
          </button>
          <button className="p-2 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-400/10 transition-smooth" title="Snooze">
            <Clock size={16} />
          </button>
          <button className="p-2 rounded-lg text-slate-400 hover:text-orange-400 hover:bg-orange-400/10 transition-smooth" title="Reschedule">
            <AlertCircle size={16} />
          </button>
          <button onClick={() => onDelete(task.id)}
            className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-smooth"
            title="Delete task">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function TaskDetailPanel({ task, onToggle, onDelete, onFocus }) {
  if (!task) {
    return (
      <div className="glass rounded-3xl p-8 text-center h-full flex flex-col items-center justify-center">
        <div className="text-4xl mb-4 opacity-50">✨</div>
        <h3 className="text-white font-medium mb-1">No task selected</h3>
        <p className="text-sm text-slate-500">Select a task from the list to view its details</p>
      </div>
    );
  }

  const pColor = priColor[task.priority] || '#a855f7';
  return (
    <div className="glass rounded-3xl p-8 sticky top-24 flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-4">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium priority-${task.priority}`}>
          {task.priority === 'urgent' ? '🔴' : task.priority === 'high' ? '🟠' : task.priority === 'medium' ? '🟡' : '🟢'} {task.priority}
        </span>
        <button onClick={() => onDelete(task.id)} className="p-2 text-slate-500 hover:text-red-400 transition-smooth">
          <Trash2 size={16} />
        </button>
      </div>

      <h2 className={`text-xl font-bold mb-2 ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>{task.title}</h2>
      
      <div className="space-y-4 my-6 flex-1 overflow-y-auto pr-2">
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <Clock size={16} className="text-purple-400" />
          <span>{task.time} ({task.duration} mins)</span>
        </div>
        {task.deadline && (
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <AlertCircle size={16} className="text-red-400" />
            <span>Deadline: {new Date(task.deadline).toLocaleDateString()}</span>
          </div>
        )}
        {task.subtasks?.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Subtasks</p>
            <div className="space-y-2">
              {task.subtasks.map((s, i) => (
                <div key={i} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">•</span> {s}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-white/10 space-y-3">
        <button onClick={() => onFocus(task)}
          className="w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2"
          style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)' }}>
          <Zap size={18} /> Start Focus Session
        </button>
        <button onClick={() => onToggle(task.id)}
          className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 border transition-smooth ${task.completed ? 'border-slate-600 text-slate-400 hover:text-white hover:border-slate-500' : 'border-green-500/50 text-green-400 hover:bg-green-500/10'}`}>
          {task.completed ? <X size={18} /> : <CheckCircle2 size={18} />}
          {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
        </button>
      </div>
    </div>
  );
}

/* ── Tasks Page ── */
export default function Tasks() {
  const { tasks, addTask, toggleTask, deleteTask, setCurrentView, setFocusTask } = useApp();
  const [catFilter, setCatFilter] = useState('all');
  const [priFilter, setPriFilter] = useState('all');
  const [search, setSearch]       = useState('');
  const [showDone, setShowDone]   = useState(true);
  const [showAdd, setShowAdd]     = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const filtered = tasks.filter(t => {
    if (catFilter !== 'all' && t.category !== catFilter) return false;
    if (priFilter !== 'all' && t.priority !== priFilter) return false;
    if (!showDone && t.completed) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const pending = filtered.filter(t => !t.completed);
  const done    = filtered.filter(t => t.completed);

  const handleFocus = (task) => {
    setFocusTask(task);
    setCurrentView('focus');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-start">
      <div className="lg:col-span-2 space-y-5">


      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>My Tasks</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            <span className="text-white font-medium">{pending.length}</span> pending ·{' '}
            <span className="text-green-400 font-medium">{done.length}</span> completed
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #a855f7, #f97316)' }}>
          <Plus size={16} /> Add Task
        </motion.button>
      </div>

      {/* Filters */}
      <div className="rounded-3xl p-6 space-y-4"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-full rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-smooth"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
          />
        </div>

        {/* Category filters */}
        <div className="flex gap-1.5 flex-wrap">
          {CATS.map(c => (
            <button key={c} onClick={() => setCatFilter(c)}
              className="text-xs px-3 py-1.5 rounded-xl capitalize transition-smooth"
              style={{
                background: catFilter === c ? (catColors[c] ? `${catColors[c]}22` : 'rgba(168,85,247,0.2)') : 'rgba(255,255,255,0.05)',
                color: catFilter === c ? (catColors[c] || '#a855f7') : '#64748b',
                border: catFilter === c ? `1px solid ${catColors[c] || '#a855f7'}44` : '1px solid transparent',
              }}>
              {c}
            </button>
          ))}
        </div>

        {/* Priority + show done */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex gap-1.5 flex-wrap">
            {PRIS.map(p => (
              <button key={p} onClick={() => setPriFilter(p)}
                className="text-xs px-3 py-1.5 rounded-xl capitalize transition-smooth"
                style={{
                  background: priFilter === p ? `${priColor[p] || '#a855f7'}1a` : 'rgba(255,255,255,0.05)',
                  color: priFilter === p ? (priColor[p] || '#a855f7') : '#64748b',
                  border: priFilter === p ? `1px solid ${priColor[p] || '#a855f7'}33` : '1px solid transparent',
                }}>
                {p}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none flex-shrink-0">
            <input type="checkbox" checked={showDone} onChange={e => setShowDone(e.target.checked)}
              className="accent-purple-500 w-3.5 h-3.5" />
            Show completed
          </label>
        </div>
      </div>

      {/* Task list */}
      {pending.length > 0 && (
        <div className="space-y-4 mt-6">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider px-1 mb-2">
            Pending — {pending.length}
          </p>
          <AnimatePresence>
            {pending.map(t => (
              <TaskCard key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} onFocus={handleFocus} onSelect={setSelectedTask} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {showDone && done.length > 0 && (
        <div className="space-y-4 mt-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider px-1 mb-2">
            Completed — {done.length}
          </p>
          <AnimatePresence>
            {done.map(t => (
              <TaskCard key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} onFocus={handleFocus} onSelect={setSelectedTask} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {filtered.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="rounded-2xl p-12 text-center"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="text-5xl mb-3">🎯</div>
          <p className="text-white font-semibold mb-1">No tasks match your filters</p>
          <p className="text-slate-500 text-sm">Try adjusting filters or add a new task</p>
        </motion.div>
      )}

      <AnimatePresence>
        {showAdd && <AddModal onClose={() => setShowAdd(false)} onAdd={addTask} />}
      </AnimatePresence>
      </div>
      <div className="hidden lg:block lg:col-span-1 h-full">
        <TaskDetailPanel task={selectedTask} onToggle={toggleTask} onDelete={deleteTask} onFocus={handleFocus} />
      </div>
    </div>
  );
}
