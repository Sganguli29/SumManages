import { motion } from 'framer-motion';
import {
  LayoutDashboard, Brain, Clock, CheckSquare, Calendar, Zap, BarChart2,
  Settings, BookOpen, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { id: 'dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'ai-planner',  icon: Brain,            label: 'AI Planner' },
  { id: 'timeline',    icon: Clock,            label: 'Timeline' },
  { id: 'tasks',       icon: CheckSquare,      label: 'Tasks' },
  { id: 'calendar',    icon: Calendar,         label: 'Calendar' },
  { id: 'focus',       icon: Zap,              label: 'Focus' },
  { id: 'analytics',   icon: BarChart2,        label: 'Analytics' },
  { id: 'student',     icon: BookOpen,         label: 'Student' },
  { id: 'settings',    icon: Settings,         label: 'Settings' },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { currentView, setCurrentView } = useApp();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
      className="hidden md:flex flex-col fixed left-0 top-0 h-full z-40 overflow-hidden flex-shrink-0"
      style={{
        background: 'rgba(8,8,20,0.98)',
        borderRight: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 flex-shrink-0"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #a855f7)' }}
        >
          <span className="text-white font-bold text-xs">TS</span>
        </div>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.05 }}
            className="font-bold text-base text-white whitespace-nowrap overflow-hidden"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            TimeSutra
          </motion.span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto overflow-x-hidden">
        {navItems.map(({ id, icon: Icon, label }) => {
          const active = currentView === id;
          return (
            <motion.button
              key={id}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCurrentView(id)}
              title={collapsed ? label : undefined}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-smooth relative group"
              style={{
                background: active ? 'rgba(168,85,247,0.18)' : 'transparent',
                border: active ? '1px solid rgba(168,85,247,0.35)' : '1px solid transparent',
                color: active ? '#c084fc' : '#64748b',
              }}
            >
              <Icon size={18} className="flex-shrink-0" />

              {!collapsed && (
                <span className="text-sm font-medium whitespace-nowrap leading-none">
                  {label}
                </span>
              )}

              {/* Active bar */}
              {active && (
                <motion.div
                  layoutId="activeBar"
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-purple-400"
                />
              )}

              {/* Tooltip when collapsed */}
              {collapsed && (
                <div className="absolute left-full ml-3 px-2.5 py-1 rounded-lg text-xs font-medium text-white whitespace-nowrap
                  opacity-0 group-hover:opacity-100 pointer-events-none z-50 transition-opacity duration-150"
                  style={{ background: 'rgba(20,20,40,0.97)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  {label}
                </div>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="px-2 py-3 flex-shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 rounded-xl text-slate-600 hover:text-slate-300 hover:bg-white/5 transition-smooth"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </motion.aside>
  );
}
