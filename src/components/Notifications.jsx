import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const icons = { success: CheckCircle, info: Info, warning: AlertTriangle };
const colors = { success: '#4ade80', info: '#60a5fa', warning: '#facc15' };

export default function Notifications() {
  const { notifications } = useApp();
  return (
    <div className="fixed top-4 right-4 z-[200] space-y-2 w-80 pointer-events-none">
      <AnimatePresence>
        {notifications.map(n => {
          const Icon = icons[n.type] || Info;
          const color = colors[n.type] || '#60a5fa';
          return (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              className="glass rounded-xl px-4 py-3 flex items-start gap-3 pointer-events-auto"
              style={{ border: `1px solid ${color}30`, boxShadow: `0 4px 20px ${color}15` }}
            >
              <Icon size={16} style={{ color, flexShrink: 0, marginTop: 2 }} />
              <p className="text-sm text-slate-200 flex-1">{n.msg}</p>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
