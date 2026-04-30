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
    <div className="space-y-10 max-w-5xl mx-auto">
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
          {/* Hour lines */}
          {HOURS.map((h, i) => (
            <div key={h} className="absolute left-0 right-0 flex items-start" style={{ top: `${i * 80}px` }}>
              <span className="text-xs text-slate-600 w-14 flex-shrink-0 pt-0 font-mono">
                {h > 12 ? `${h - 12}:00 PM` : h === 12 ? '12:00 PM' : `${h}:00 AM`}
              </span>
              <div className="flex-1 border-t border-white/5" />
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
  );
}
