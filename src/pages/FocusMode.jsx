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

      <div className="relative z-10 w-full max-w-3xl mx-auto space-y-10 px-4">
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
        <div className="flex flex-col items-center gap-10">
          <div className="relative">
            <svg width="220" height="220" viewBox="0 0 220 220">
              <circle cx="110" cy="110" r="90" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
              <motion.circle
                cx="110" cy="110" r="90" fill="none"
                stroke="url(#focusGrad)" strokeWidth="10" strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - (pct / 100) * circumference}
                style={{ transform: 'rotate(-90deg)', transformOrigin: '110px 110px' }}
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
              <span className="text-5xl font-bold text-white font-mono">{formatTime(timeLeft)}</span>
              <span className="text-slate-400 text-sm mt-1">Session #{session}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => { setTimeLeft(maxTime); setRunning(false); }}
              className="p-3 rounded-full glass text-slate-400 hover:text-white">
              <RotateCcw size={20} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => setRunning(r => !r)}
              className="w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg"
              style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)', boxShadow: '0 0 30px rgba(168,85,247,0.4)' }}>
              {running ? <Pause size={26} /> : <Play size={26} fill="white" />}
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={handleComplete}
              className="p-3 rounded-full glass text-green-400 hover:text-green-300">
              <CheckCircle2 size={20} />
            </motion.button>
          </div>
        </div>

        {/* Current task */}
        {task && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="glass rounded-3xl p-8"
            style={{ border: '1px solid rgba(168,85,247,0.2)' }}>
            <h2 className="text-lg font-bold text-white mb-1">{task.title}</h2>
            <p className="text-slate-400 text-sm mb-4">{task.description || 'Stay focused. You got this.'}</p>

            {task.subtasks?.length > 0 && (
              <div className="space-y-3 mt-6">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Subtasks</p>
                {task.subtasks.map((s, i) => (
                  <button key={i} onClick={() => toggleSub(i)}
                    className="flex items-center gap-2 w-full text-left group">
                    {checkedSubs.includes(i)
                      ? <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                      : <Circle size={16} className="text-slate-500 group-hover:text-purple-400 flex-shrink-0 transition-smooth" />
                    }
                    <span className={`text-sm transition-smooth ${checkedSubs.includes(i) ? 'line-through text-slate-600' : 'text-slate-300'}`}>{s}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-8">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Notes</p>
              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Jot down thoughts..."
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 outline-none focus:border-purple-500/50 resize-none transition-smooth"
              />
            </div>
          </motion.div>
        )}

        {/* Motivational quote */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="text-center text-slate-500 text-sm italic">
          "{quote.text}"
        </motion.p>
      </div>
    </div>
  );
}
