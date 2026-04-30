import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Clock, Zap } from 'lucide-react';

const categoryColors = {
  study: '#a78bfa', college: '#60a5fa', work: '#2dd4bf', fitness: '#4ade80',
  personal: '#f472b6', project: '#fb923c', exam: '#f87171', break: '#94a3b8',
};

const timeToMinutes = (time) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

const START_HOUR = 7;
const HOURS = Array.from({ length: 18 }, (_, i) => START_HOUR + i);

export default function Timeline() {
  const { tasks, setFocusTask, setCurrentView } = useApp();

  const sortedTasks = [...tasks].sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const nowOffset = ((nowMinutes - START_HOUR * 60) / 60) * 80;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto items-start">
      <div className="lg:col-span-8 space-y-6">
        <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Today's Timeline</h1>
          <p className="text-slate-400 text-sm">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <div className="flex items-center gap-2 glass px-3 py-2 rounded-xl">
          <Clock size={16} className="text-purple-400" />
          <span className="text-white font-mono font-semibold">
            {now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
          </span>
        </div>
      </div>

      <div className="glass rounded-3xl p-6 md:p-10 overflow-hidden">
        <div className="relative" style={{ minHeight: `${HOURS.length * 80}px` }}>
          {/* Hour lines and Free Blocks */}
          {HOURS.map((h, i) => (
            <div key={h} className="absolute left-0 right-0 flex items-start" style={{ top: `${i * 80}px` }}>
              <span className="text-xs text-slate-600 w-14 flex-shrink-0 pt-0 font-mono">
                {h > 12 ? `${h - 12}:00 PM` : h === 12 ? '12:00 PM' : `${h}:00 AM`}
              </span>
              <div className="flex-1 border-t border-white/5 relative">
                <button 
                  onClick={() => setCurrentView('ai-planner')}
                  className="absolute top-2 left-2 right-2 h-[60px] rounded-xl border border-dashed border-white/10 bg-white/[0.01] hover:bg-white/[0.03] hover:border-purple-500/30 transition-smooth flex items-center justify-center group"
                >
                  <span className="text-xs font-medium text-slate-600 group-hover:text-purple-400 transition-smooth">
                    + Free block — want to fit something here?
                  </span>
                </button>
              </div>
            </div>
          ))}

          {/* Current time indicator */}
          {nowMinutes >= START_HOUR * 60 && nowMinutes <= (START_HOUR + HOURS.length) * 60 && (
            <motion.div
              className="absolute left-14 right-0 flex items-center z-20"
              style={{ top: `${nowOffset}px` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0 pulse-glow" />
              <div className="flex-1 border-t border-red-400/50 border-dashed" />
              <span className="text-xs text-red-400 ml-1 whitespace-nowrap">Now</span>
            </motion.div>
          )}

          {/* Tasks */}
          {sortedTasks.map((task) => {
            const taskMinutes = timeToMinutes(task.time);
            if (taskMinutes < START_HOUR * 60) return null;
            const top = ((taskMinutes - START_HOUR * 60) / 60) * 80;
            const height = Math.max((task.duration / 60) * 80, 36);
            const color = categoryColors[task.category] || '#a78bfa';

            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ x: 4, boxShadow: `0 4px 20px ${color}33` }}
                onClick={() => { setFocusTask(task); setCurrentView('focus'); }}
                className="absolute left-16 right-0 rounded-xl px-3 py-2 cursor-pointer transition-smooth"
                style={{
                  top: `${top + 4}px`,
                  height: `${height - 6}px`,
                  background: `${color}18`,
                  border: `1px solid ${color}40`,
                  borderLeft: `3px solid ${color}`,
                  opacity: task.completed ? 0.5 : 1,
                }}
              >
                <div className="flex items-center gap-2 h-full">
                  <div>
                    <p className="text-xs font-semibold text-white leading-tight line-clamp-1"
                      style={{ textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? '#64748b' : 'white' }}>
                      {task.title}
                    </p>
                    {height > 45 && (
                      <p className="text-xs text-slate-500 mt-0.5">{task.time} · {task.duration}m</p>
                    )}
                  </div>
                  {!task.completed && (
                    <button onClick={(e) => { e.stopPropagation(); setFocusTask(task); setCurrentView('focus'); }}
                      className="ml-auto flex-shrink-0 p-1 rounded-lg hover:bg-white/10">
                      <Zap size={12} style={{ color }} />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      </div>
      
      {/* Right side context panel */}
      <div className="hidden lg:flex lg:col-span-4 flex-col h-full space-y-6 sticky top-24">
        <div className="glass rounded-3xl p-8">
          <h2 className="text-xl font-bold text-white mb-2">Backlog & Unscheduled</h2>
          <p className="text-sm text-slate-400 mb-6">Tasks without a specific time slot</p>
          
          <div className="space-y-3">
            {tasks.filter(t => !t.completed).slice(0, 4).map(t => (
              <div key={t.id} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-purple-500/30 transition-smooth cursor-pointer group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-white group-hover:text-purple-400 transition-smooth">{t.title}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full priority-${t.priority}`}>
                    {t.priority}
                  </span>
                </div>
                <span className="text-xs text-slate-500">{t.duration} mins • {t.category}</span>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-3 rounded-xl border border-dashed border-white/20 text-sm text-slate-400 hover:text-white hover:border-white/50 transition-smooth">
            + Add to Backlog
          </button>
        </div>
        
        <div className="glass rounded-3xl p-8 bg-purple-500/5 border-purple-500/20">
          <div className="flex items-center gap-3 mb-2">
            <Zap size={18} className="text-purple-400" />
            <h3 className="font-semibold text-white">Smart Suggestion</h3>
          </div>
          <p className="text-sm text-slate-300">You have a 2-hour free block at 1 PM. Consider moving your "OS Revision" here to avoid an evening overload.</p>
          <button className="mt-4 px-4 py-2 rounded-lg bg-purple-500/20 text-purple-300 text-sm font-medium hover:bg-purple-500/30 transition-smooth">
            Apply Suggestion
          </button>
        </div>
      </div>
    </div>
  );
}
