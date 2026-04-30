import { motion } from 'framer-motion';
import { GripVertical, Clock, CheckCircle2, Circle, AlertCircle, Repeat, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const priorityClass = { urgent: 'badge-urgent', high: 'badge-high', medium: 'badge-medium', low: 'badge-low' };
const categoryClass = {
  study: 'cat-study', college: 'cat-college', work: 'cat-work', fitness: 'cat-fitness',
  personal: 'cat-personal', project: 'cat-project', exam: 'cat-exam', break: 'cat-break',
};
const energyColors = { high: '#4ade80', medium: '#facc15', low: '#f87171' };

export default function TaskCard({ task, showDrag = true, compact = false }) {
  const { toggleTask, deleteTask, setCurrentView, setFocusTask } = useApp();

  const handleFocus = () => {
    setFocusTask(task);
    setCurrentView('focus');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(168,85,247,0.12)' }}
      className="glass glass-hover rounded-2xl p-4 relative group transition-smooth"
      style={{
        borderLeft: task.completed ? '3px solid rgba(74,222,128,0.5)' : '3px solid rgba(168,85,247,0.4)',
        opacity: task.completed ? 0.7 : 1,
      }}
    >
      <div className="flex items-start gap-3">
        {/* Drag handle */}
        {showDrag && (
          <div className="drag-handle mt-1 flex-shrink-0">
            <GripVertical size={16} className="text-slate-600" />
          </div>
        )}

        {/* Checkbox */}
        <button
          onClick={() => toggleTask(task.id)}
          className="mt-0.5 flex-shrink-0 transition-smooth hover:scale-110"
        >
          {task.completed
            ? <CheckCircle2 size={20} className="text-green-400" />
            : <Circle size={20} className="text-slate-500 hover:text-purple-400" />
          }
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className={`font-semibold text-sm leading-tight ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityClass[task.priority]}`}>
                {task.priority}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <span className={`text-xs px-2 py-0.5 rounded-full ${categoryClass[task.category]}`}>
              {task.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Clock size={11} />
              {task.time} · {task.duration}m
            </span>
            {task.energyLevel && (
              <span className="flex items-center gap-1 text-xs" style={{ color: energyColors[task.energyLevel] }}>
                ⚡ {task.energyLevel}
              </span>
            )}
            {task.deadline && (
              <span className="flex items-center gap-1 text-xs text-red-400">
                <AlertCircle size={11} />
                {new Date(task.deadline).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
              </span>
            )}
          </div>

          {!compact && task.subtasks?.length > 0 && (
            <div className="mt-2 flex gap-1 flex-wrap">
              {task.subtasks.slice(0, 3).map((s, i) => (
                <span key={i} className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-full">
                  {s}
                </span>
              ))}
              {task.subtasks.length > 3 && (
                <span className="text-xs text-slate-600">+{task.subtasks.length - 3} more</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Actions on hover */}
      <div className="absolute right-3 top-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
        <button
          onClick={handleFocus}
          className="p-1.5 rounded-lg text-purple-400 hover:bg-purple-400/10 transition-smooth"
          title="Focus"
        >
          <motion.div whileHover={{ scale: 1.1 }}>⚡</motion.div>
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="p-1.5 rounded-lg text-red-400 hover:bg-red-400/10 transition-smooth"
          title="Delete"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}
