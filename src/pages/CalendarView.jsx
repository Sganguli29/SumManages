import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function CalendarView() {
  const { tasks, selectedDate, setSelectedDate, setCurrentView } = useApp();
  const [viewDate, setViewDate] = useState(new Date());

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const today = new Date();
  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  const isSelected = (d) => d && d === selectedDate.getDate() && month === selectedDate.getMonth() && year === selectedDate.getFullYear();

  const getTasksForDay = (d) => {
    if (!d) return [];
    return tasks.filter(t => {
      const taskDate = new Date(year, month, d);
      const today = new Date();
      return taskDate.toDateString() === today.toDateString();
    });
  };

  const selectedDayTasks = tasks.filter(t => {
    const sel = new Date(year, month, selectedDate.getDate());
    const now = new Date();
    return sel.toDateString() === now.toDateString();
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto items-start">
      <div className="lg:col-span-8 space-y-6">
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Calendar</h1>

      <div className="glass rounded-3xl p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-white">{MONTHS[month]} {year}</h2>
          <div className="flex gap-2">
            <button onClick={prevMonth} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-smooth">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => setViewDate(new Date())} className="px-3 py-1.5 rounded-xl text-xs text-purple-400 bg-purple-500/10 hover:bg-purple-500/20 transition-smooth">
              Today
            </button>
            <button onClick={nextMonth} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-smooth">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map(d => (
            <div key={d} className="text-center text-xs text-slate-500 font-medium py-1">{d}</div>
          ))}
        </div>

        {/* Cells */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((d, i) => {
            const dayTasks = getTasksForDay(d);
            return (
              <motion.button
                key={i}
                whileHover={d ? { scale: 1.05 } : {}}
                whileTap={d ? { scale: 0.95 } : {}}
                onClick={() => d && setSelectedDate(new Date(year, month, d))}
                className={`relative aspect-square rounded-xl flex flex-col items-center justify-center transition-smooth ${!d ? 'pointer-events-none' : ''}`}
                style={{
                  background: isSelected(d) ? 'linear-gradient(135deg, #a855f7, #FF6B35)' : isToday(d) ? 'rgba(168,85,247,0.15)' : d ? 'rgba(255,255,255,0.03)' : 'transparent',
                  border: isToday(d) && !isSelected(d) ? '1px solid rgba(168,85,247,0.4)' : '1px solid transparent',
                }}
              >
                {d && (
                  <>
                    <span className={`text-sm font-medium ${isSelected(d) ? 'text-white' : isToday(d) ? 'text-purple-400' : 'text-slate-300'}`}>{d}</span>
                    {dayTasks.length > 0 && (
                      <div className="flex gap-0.5 mt-0.5">
                        {dayTasks.slice(0, 3).map((_, ti) => (
                          <div key={ti} className="w-1 h-1 rounded-full bg-purple-400" />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      </div>

      {/* Right side context panel */}
      <div className="hidden lg:flex lg:col-span-4 flex-col h-full space-y-6 sticky top-24">
        {/* Selected day tasks */}
        <div className="glass rounded-3xl p-8">
          <h3 className="font-semibold text-white mb-3 text-sm">
            Tasks for {selectedDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}
          </h3>
          {selectedDayTasks.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-slate-500 text-sm">No tasks for this day</p>
              <button onClick={() => setCurrentView('tasks')} className="mt-2 text-xs text-purple-400 hover:text-purple-300">
                + Add Task
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {selectedDayTasks.map(t => (
                <div key={t.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: t.completed ? '#4ade80' : '#a855f7' }} />
                  <span className={`text-sm flex-1 ${t.completed ? 'line-through text-slate-500' : 'text-white'}`}>{t.title}</span>
                  <span className="text-xs text-slate-500 font-mono">{t.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Deadlines Panel */}
        <div className="glass rounded-3xl p-8">
          <h3 className="font-semibold text-white mb-3 text-sm flex items-center gap-2">
            <span className="text-red-400">🔴</span> Upcoming Deadlines
          </h3>
          <div className="space-y-3 mt-4">
            {tasks.filter(t => !t.completed).slice(0, 3).map((t, i) => (
              <div key={i} className="flex flex-col gap-1 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                <p className="text-sm text-white">{t.title}</p>
                <span className="text-xs text-red-400">Due: Tomorrow, {t.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
