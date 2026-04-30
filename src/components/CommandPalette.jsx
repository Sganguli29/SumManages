import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Brain, Clock, CheckSquare, Calendar, Zap, BarChart2, Settings, BookOpen, Plus, Cpu } from 'lucide-react';
import { useApp } from '../context/AppContext';

const commands = [
  { label: 'Go to Dashboard', icon: Brain, action: 'nav', target: 'dashboard', shortcut: 'G D' },
  { label: 'Open AI Planner', icon: Cpu, action: 'nav', target: 'ai-planner', shortcut: 'G A' },
  { label: 'View Timeline', icon: Clock, action: 'nav', target: 'timeline', shortcut: 'G T' },
  { label: 'My Tasks', icon: CheckSquare, action: 'nav', target: 'tasks', shortcut: 'G K' },
  { label: 'Calendar View', icon: Calendar, action: 'nav', target: 'calendar', shortcut: 'G C' },
  { label: 'Focus Mode', icon: Zap, action: 'nav', target: 'focus', shortcut: 'G F' },
  { label: 'Analytics', icon: BarChart2, action: 'nav', target: 'analytics', shortcut: 'G N' },
  { label: 'Student Mode', icon: BookOpen, action: 'nav', target: 'student', shortcut: 'G S' },
  { label: 'Settings', icon: Settings, action: 'nav', target: 'settings', shortcut: 'G ,' },
  { label: 'Add New Task', icon: Plus, action: 'nav', target: 'tasks', shortcut: 'N' },
];

export default function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen, setCurrentView, setAiPlannerOpen } = useApp();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  const filtered = commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    if (commandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setSelected(0);
    }
  }, [commandPaletteOpen]);

  useEffect(() => { setSelected(0); }, [query]);

  const execute = (cmd) => {
    if (cmd.action === 'nav') setCurrentView(cmd.target);
    setCommandPaletteOpen(false);
  };

  const handleKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
    if (e.key === 'Enter' && filtered[selected]) execute(filtered[selected]);
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandPaletteOpen(false)}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-24 cmd-overlay"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-lg mx-4 rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: 'rgba(15,12,41,0.98)',
              border: '1px solid rgba(168,85,247,0.3)',
              boxShadow: '0 0 60px rgba(168,85,247,0.2)',
            }}
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
              <Search size={18} className="text-slate-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Search commands..."
                className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-sm"
              />
              <kbd className="text-xs text-slate-600 px-1.5 py-0.5 rounded border border-slate-700">ESC</kbd>
            </div>

            {/* Results */}
            <div className="py-2 max-h-80 overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="text-center text-slate-500 py-8 text-sm">No commands found</p>
              ) : filtered.map((cmd, i) => (
                <motion.button
                  key={cmd.label}
                  whileHover={{ x: 4 }}
                  onClick={() => execute(cmd)}
                  className="w-full flex items-center gap-3 px-4 py-3 transition-smooth"
                  style={{
                    background: i === selected ? 'rgba(168,85,247,0.12)' : 'transparent',
                    borderLeft: i === selected ? '2px solid #a855f7' : '2px solid transparent',
                  }}
                >
                  <cmd.icon size={16} className="text-slate-400" />
                  <span className="text-sm text-slate-200 flex-1 text-left">{cmd.label}</span>
                  <kbd className="text-xs text-slate-600 px-1.5 py-0.5 rounded border border-slate-700">{cmd.shortcut}</kbd>
                </motion.button>
              ))}
            </div>

            <div className="px-4 py-2 border-t border-white/5 flex gap-4 text-xs text-slate-600">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
