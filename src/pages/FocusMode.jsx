import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, CheckCircle2, Circle, ChevronRight, Volume2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motivationalQuotes } from '../data/mockData';
import confetti from 'canvas-confetti';

const POMODORO = 25 * 60;
const SHORT_BREAK = 5 * 60;
const LONG_BREAK = 15 * 60;

function formatTime(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function FocusMode() {
  const { focusTask, tasks, setFocusTask, toggleTask, addNotification } = useApp();
  const [mode, setMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(POMODORO);
  const [running, setRunning] = useState(false);
  const [session, setSession] = useState(1);
  const [checkedSubs, setCheckedSubs] = useState([]);
  const [note, setNote] = useState('');
  const [quote] = useState(() => motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
  const intervalRef = useRef(null);

  const maxTime = mode === 'pomodoro' ? POMODORO : mode === 'short' ? SHORT_BREAK : LONG_BREAK;
  const pct = ((maxTime - timeLeft) / maxTime) * 100;
  const circumference = 2 * Math.PI * 90;

  const task = focusTask || tasks.find(t => !t.completed) || tasks[0];

  useEffect(() => {
    setTimeLeft(mode === 'pomodoro' ? POMODORO : mode === 'short' ? SHORT_BREAK : LONG_BREAK);
    setRunning(false);
  }, [mode]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            addNotification(mode === 'pomodoro' ? '🎉 Pomodoro complete! Take a break.' : '⏰ Break over! Back to work.', 'success');
            if (mode === 'pomodoro') setSession(s => s + 1);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, mode]);

  const handleComplete = () => {
    if (!task) return;
    toggleTask(task.id);
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    addNotification('🎊 Task completed! Amazing work!', 'success');
  };

  const toggleSub = (idx) => {
    setCheckedSubs(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
  };

  return (
    <div className="focus-bg min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center py-8 relative">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-10 floating"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent)', filter: 'blur(40px)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full opacity-10 floating"
          style={{ background: 'radial-gradient(circle, #FF6B35, transparent)', filter: 'blur(40px)', animationDelay: '3s' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8">
        
        {/* Left Column: Task Details */}
        <div className="lg:col-span-3 space-y-6">
          {task ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="glass rounded-3xl p-8"
              style={{ border: '1px solid rgba(168,85,247,0.2)' }}>
              <h2 className="text-lg font-bold text-white mb-2">{task.title}</h2>
              <p className="text-slate-400 text-sm mb-4">{task.description || 'Stay focused. You got this.'}</p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs px-2 py-1 rounded-full bg-purple-500/10 text-purple-400">{task.category}</span>
                <span className={`text-xs px-2 py-1 rounded-full bg-white/5 ${task.priority === 'urgent' ? 'text-red-400' : 'text-slate-300'}`}>{task.priority}</span>
              </div>
            </motion.div>
          ) : (
            <div className="glass rounded-3xl p-8 text-center text-slate-500 text-sm">
              No active task selected.
            </div>
          )}
        </div>

        {/* Center Column: Timer & Controls */}
        <div className="lg:col-span-6 flex flex-col items-center gap-10">
          {/* Mode selector */}
          <div className="flex items-center justify-center gap-2">
            {[{ id: 'pomodoro', label: 'Focus' }, { id: 'short', label: 'Short Break' }, { id: 'long', label: 'Long Break' }].map(m => (
              <button key={m.id} onClick={() => setMode(m.id)}
                className={`px-5 py-3 rounded-2xl text-sm font-medium transition-smooth shadow-sm ${mode === m.id ? 'text-white shadow-purple-500/20' : 'text-slate-400'}`}
                style={mode === m.id ? { background: 'linear-gradient(135deg, #a855f7, #FF6B35)' } : { background: 'rgba(255,255,255,0.05)' }}>
                {m.label}
              </button>
            ))}
          </div>

          {/* Timer */}
          <div className="relative">
            <svg width="280" height="280" viewBox="0 0 280 280">
              <circle cx="140" cy="140" r="120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
              <motion.circle
                cx="140" cy="140" r="120" fill="none"
                stroke="url(#focusGrad)" strokeWidth="12" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 120}
                strokeDashoffset={(2 * Math.PI * 120) - (pct / 100) * (2 * Math.PI * 120)}
                style={{ transform: 'rotate(-90deg)', transformOrigin: '140px 140px' }}
                transition={{ duration: 1, ease: 'linear' }}
              />
              <defs>
                <linearGradient id="focusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#FF6B35" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl font-bold text-white font-mono tracking-tight">{formatTime(timeLeft)}</span>
              <span className="text-slate-400 text-sm mt-2">Session #{session}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-6">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => { setTimeLeft(maxTime); setRunning(false); }}
              className="p-4 rounded-full glass text-slate-400 hover:text-white transition-smooth">
              <RotateCcw size={24} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => setRunning(r => !r)}
              className="w-20 h-20 rounded-full flex items-center justify-center text-white shadow-lg transition-smooth"
              style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)', boxShadow: '0 0 40px rgba(168,85,247,0.4)' }}>
              {running ? <Pause size={32} /> : <Play size={32} fill="white" className="ml-1" />}
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={handleComplete}
              className="p-4 rounded-full glass text-green-400 hover:text-green-300 transition-smooth">
              <CheckCircle2 size={24} />
            </motion.button>
          </div>

          {/* Motivational quote */}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-center text-slate-400 text-sm italic mt-4 max-w-sm">
            "{quote.text}"
            <br/><span className="text-purple-400 font-semibold text-xs not-italic mt-2 inline-block">Bas shuru kar. Momentum will follow.</span>
          </motion.p>
        </div>

        {/* Right Column: Notes & Subtasks */}
        <div className="lg:col-span-3 space-y-6">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="glass rounded-3xl p-8 h-full flex flex-col">
            
            {task?.subtasks?.length > 0 && (
              <div className="mb-8">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <CheckCircle2 size={14} /> Subtasks
                </p>
                <div className="space-y-3">
                  {task.subtasks.map((s, i) => (
                    <button key={i} onClick={() => toggleSub(i)}
                      className="flex items-start gap-3 w-full text-left group">
                      {checkedSubs.includes(i)
                        ? <CheckCircle2 size={18} className="text-green-400 flex-shrink-0 mt-0.5" />
                        : <Circle size={18} className="text-slate-500 group-hover:text-purple-400 flex-shrink-0 mt-0.5 transition-smooth" />
                      }
                      <span className={`text-sm transition-smooth leading-tight ${checkedSubs.includes(i) ? 'line-through text-slate-600' : 'text-slate-300'}`}>{s}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex-1 flex flex-col">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Scratchpad / Notes</p>
              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Jot down thoughts, distractions, or quick notes..."
                className="w-full flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none focus:border-purple-500/50 resize-none transition-smooth min-h-[150px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
