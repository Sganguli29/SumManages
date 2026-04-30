import { motion, AnimatePresence } from 'framer-motion';
import { Home, Brain, Clock, CheckSquare, Calendar, Zap, BarChart2, BookOpen, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { id: 'dashboard', icon: Home, label: 'Home' },
  { id: 'ai-planner', icon: Brain, label: 'AI' },
  { id: 'timeline', icon: Clock, label: 'Today' },
  { id: 'tasks', icon: CheckSquare, label: 'Tasks' },
  { id: 'focus', icon: Zap, label: 'Focus' },
  { id: 'analytics', icon: BarChart2, label: 'Stats' },
];

export default function MobileNav() {
  const { currentView, setCurrentView } = useApp();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 mobile-nav px-2 pb-safe">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ id, icon: Icon, label }) => {
          const active = currentView === id;
          return (
            <motion.button
              key={id}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentView(id)}
              className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl relative"
            >
              {active && (
                <motion.div
                  layoutId="mobileActive"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)' }}
                />
              )}
              <Icon size={20} color={active ? '#a855f7' : '#64748b'} />
              <span className="text-xs" style={{ color: active ? '#a855f7' : '#64748b' }}>{label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
