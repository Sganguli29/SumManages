import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingUp, Zap, Target, Flame, Clock, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockWeeklyData, mockCategoryData } from '../data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass px-3 py-2 rounded-xl text-xs border border-white/10">
      <p className="text-slate-300 font-medium">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

export default function Analytics() {
  const { tasks, streak, completedToday, totalToday } = useApp();
  const missedToday = tasks.filter(t => !t.completed && t.priority === 'urgent').length;

  const stats = [
    { label: 'Completed Today', value: completedToday, icon: Target, color: '#4ade80' },
    { label: 'Weekly Focus Hrs', value: '38.2h', icon: Zap, color: '#a855f7' },
    { label: 'Missed Tasks', value: missedToday, icon: Clock, color: '#f87171' },
    { label: 'Day Streak', value: `${streak}d`, icon: Flame, color: '#FF6B35' },
    { label: 'Best Focus Time', value: '8–10 PM', icon: Award, color: '#facc15' },
    { label: 'Avg Daily Tasks', value: '9.2', icon: TrendingUp, color: '#14b8a6' },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-10 max-w-6xl mx-auto">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Analytics</h1>
        <p className="text-slate-400 text-sm">Your productivity insights</p>
      </motion.div>

      {/* Stats grid */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {stats.map(s => (
          <motion.div key={s.label} whileHover={{ y: -3, boxShadow: `0 8px 30px ${s.color}22` }}
            className="glass rounded-3xl p-6 flex items-center gap-4 transition-smooth">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${s.color}20` }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-slate-400">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly focus hours — line chart */}
        <motion.div variants={item} className="glass rounded-3xl p-8">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp size={16} className="text-purple-400" /> Weekly Focus Hours
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={mockWeeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="hours" stroke="#a855f7" strokeWidth={2.5} dot={{ fill: '#a855f7', r: 4 }} name="Hours" activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Completed vs missed — bar chart */}
        <motion.div variants={item} className="glass rounded-3xl p-8">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Target size={16} className="text-teal-400" /> Tasks This Week
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockWeeklyData} barSize={12} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="completed" fill="#a855f7" radius={[4, 4, 0, 0]} name="Completed" />
              <Bar dataKey="missed" fill="#f87171" radius={[4, 4, 0, 0]} name="Missed" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category distribution — pie */}
        <motion.div variants={item} className="glass rounded-3xl p-8 lg:col-span-2">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Zap size={16} className="text-orange-400" /> Time by Category
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <ResponsiveContainer width="100%" height={220} className="max-w-xs">
              <PieChart>
                <Pie data={mockCategoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                  paddingAngle={3} dataKey="value">
                  {mockCategoryData.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-3 flex-1">
              {mockCategoryData.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-sm text-slate-300">{d.name}</span>
                  <span className="text-sm font-bold ml-auto" style={{ color: d.color }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
