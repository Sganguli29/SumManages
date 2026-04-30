import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, AlertTriangle, CheckCircle, Calendar, FlaskConical } from 'lucide-react';
import { mockTimetable, mockExams, mockAssignments } from '../data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const TABS = ['Timetable', 'Exams', 'Assignments', 'Study Planner'];

function ExamCountdown({ exam }) {
  const urgency = exam.daysLeft <= 5 ? 'text-red-400' : exam.daysLeft <= 10 ? 'text-yellow-400' : 'text-green-400';
  return (
    <motion.div whileHover={{ y: -2 }} className="glass rounded-2xl p-4 transition-smooth"
      style={{ borderLeft: `3px solid ${exam.daysLeft <= 5 ? '#f87171' : exam.daysLeft <= 10 ? '#facc15' : '#4ade80'}` }}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-white">{exam.subject}</h3>
        <span className={`font-bold text-lg ${urgency}`}>{exam.daysLeft}d</span>
      </div>
      <p className="text-slate-400 text-xs mb-3">
        {new Date(exam.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}
      </p>
      <div className="flex gap-1 flex-wrap">
        {exam.syllabus.map((s, i) => (
          <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-slate-400">{s}</span>
        ))}
      </div>
      {/* Progress bar (mock) */}
      <div className="mt-3 bg-white/5 rounded-full h-1.5">
        <motion.div className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #a855f7, #14b8a6)' }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(5, 100 - exam.daysLeft * 4)}%` }}
          transition={{ duration: 1 }} />
      </div>
    </motion.div>
  );
}

export default function Student() {
  const [tab, setTab] = useState('Timetable');
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long' });

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10 max-w-5xl mx-auto">
      <motion.div variants={item} className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #3b82f6, #a855f7)' }}>
          <BookOpen size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Student Mode</h1>
          <p className="text-slate-400 text-sm">Your academic command center</p>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={item} className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-smooth flex-shrink-0 ${tab === t ? 'text-white' : 'text-slate-400 bg-white/5'}`}
            style={tab === t ? { background: 'linear-gradient(135deg, #3b82f6, #a855f7)' } : {}}>
            {t}
          </button>
        ))}
      </motion.div>

      {/* Timetable */}
      {tab === 'Timetable' && (
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
          {mockTimetable.map((day) => (
            <motion.div key={day.day} variants={item}
              className="glass rounded-3xl p-6 transition-smooth"
              style={{ border: day.day === today ? '1px solid rgba(168,85,247,0.4)' : '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center gap-2 mb-3">
                <span className={`font-semibold text-sm ${day.day === today ? 'text-purple-400' : 'text-white'}`}>
                  {day.day}
                </span>
                {day.day === today && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30">Today</span>
                )}
              </div>
              <div className="flex gap-2 flex-wrap">
                {day.subjects.map((s, i) => (
                  <span key={i} className="text-xs px-3 py-1.5 rounded-xl cat-study">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Exam Countdown */}
      {tab === 'Exams' && (
        <motion.div variants={container} initial="hidden" animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockExams.map((exam) => (
            <motion.div key={exam.subject} variants={item}>
              <ExamCountdown exam={exam} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Assignments */}
      {tab === 'Assignments' && (
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
          {mockAssignments.map((a, i) => (
            <motion.div key={i} variants={item} whileHover={{ y: -2 }}
              className="glass rounded-3xl p-6 flex items-center gap-6 transition-smooth">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${a.status === 'submitted' ? 'bg-green-400' : a.status === 'in-progress' ? 'bg-yellow-400' : 'bg-red-400'}`} />
              <div className="flex-1">
                <h3 className="font-semibold text-white text-sm">{a.title}</h3>
                <p className="text-xs text-slate-400">{a.subject} · Due {new Date(a.due).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${a.status === 'submitted' ? 'bg-green-400/10 text-green-400 border border-green-400/20' : a.status === 'in-progress' ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20' : 'bg-red-400/10 text-red-400 border border-red-400/20'}`}>
                {a.status}
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Study Planner */}
      {tab === 'Study Planner' && (
        <motion.div variants={item} className="glass rounded-3xl p-10 text-center">
          <div className="text-5xl mb-3">📚</div>
          <h2 className="text-lg font-bold text-white mb-2">Subject-wise Study Planner</h2>
          <p className="text-slate-400 text-sm mb-4">Go to the AI Planner and type something like:<br />"Make a 7-day study plan for DBMS exam"</p>
          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
            {['DBMS', 'DSA', 'OS', 'ML', 'CN'].map(s => (
              <div key={s} className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/5 border border-white/10">
                <span className="text-sm text-white">{s}</span>
                <div className="w-16 bg-white/10 rounded-full h-1.5">
                  <div className="h-full rounded-full bg-purple-500" style={{ width: `${Math.random() * 70 + 20}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
