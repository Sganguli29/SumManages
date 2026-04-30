import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Send, Sparkles, CheckCircle, AlertTriangle, Coffee, ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockPromptExamples } from '../data/mockData';

const mockAIResponse = (prompt) => ({
  summary: `Based on your prompt, here's your optimized schedule for today:`,
  extractedTasks: [
    { title: 'College Classes', time: '09:00', duration: 420, category: 'college', priority: 'high' },
    { title: 'DBMS Study Session', time: '17:00', duration: 90, category: 'study', priority: 'urgent' },
    { title: 'Short Break', time: '18:30', duration: 15, category: 'break', priority: 'low' },
    { title: 'Gym Session', time: '19:00', duration: 60, category: 'fitness', priority: 'medium' },
    { title: 'OS Revision', time: '20:30', duration: 60, category: 'study', priority: 'high' },
    { title: 'Night Wind-down', time: '22:30', duration: 30, category: 'personal', priority: 'low' },
  ],
  warnings: ['Your schedule is packed — consider a 15-min break between study sessions'],
  breaks: ['5:30 PM: 15-min snack break', '8:00 PM: 10-min stretching'],
  tips: ['Start with DBMS right after college while focus is fresh', 'Use Pomodoro for OS revision'],
  priority: ['DBMS Study (urgent deadline)', 'OS Revision', 'Gym Session'],
});

function TypingIndicator() {
  return (
    <div className="flex items-end gap-1 px-4 py-3">
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="w-2 h-2 rounded-full bg-purple-400"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

function AIMessage({ plan, onApply }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="glass rounded-3xl p-8 space-y-6"
      style={{ border: '1px solid rgba(168,85,247,0.2)', boxShadow: '0 0 30px rgba(168,85,247,0.08)' }}
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)' }}>
          <Brain size={14} className="text-white" />
        </div>
        <span className="font-semibold text-purple-400 text-sm">TimeSutra AI</span>
        <Sparkles size={14} className="text-yellow-400 ml-1" />
      </div>

      <p className="text-slate-300 text-sm">{plan.summary}</p>

      {/* Tasks */}
      <div>
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Suggested Schedule</h4>
        <div className="space-y-2">
          {plan.extractedTasks.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5">
              <span className="text-xs font-mono text-purple-400 w-12 flex-shrink-0">{t.time}</span>
              <span className="text-sm text-white flex-1">{t.title}</span>
              <span className="text-xs text-slate-500">{t.duration}m</span>
              <span className={`text-xs px-2 py-0.5 rounded-full cat-${t.category}`}>{t.category}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Warnings */}
      {plan.warnings.length > 0 && (
        <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: 'rgba(234,179,8,0.08)', border: '1px solid rgba(234,179,8,0.2)' }}>
          <AlertTriangle size={16} className="text-yellow-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            {plan.warnings.map((w, i) => <p key={i} className="text-xs text-yellow-300">{w}</p>)}
          </div>
        </div>
      )}

      {/* Breaks */}
      <div>
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
          <Coffee size={12} /> Recommended Breaks
        </h4>
        <div className="flex gap-2 flex-wrap">
          {plan.breaks.map((b, i) => (
            <span key={i} className="text-xs px-2.5 py-1 rounded-full text-teal-300 bg-teal-400/10 border border-teal-400/20">{b}</span>
          ))}
        </div>
      </div>

      {/* Priority */}
      <div>
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Priority Order</h4>
        {plan.priority.map((p, i) => (
          <div key={i} className="flex items-center gap-2 py-1">
            <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: i === 0 ? '#ef4444' : i === 1 ? '#f97316' : '#eab308', color: 'black' }}>{i + 1}</span>
            <span className="text-xs text-slate-300">{p}</span>
          </div>
        ))}
      </div>

      {/* Apply button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onApply}
        className="w-full py-3 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2"
        style={{ background: 'linear-gradient(135deg, #a855f7, #14b8a6)' }}
      >
        <Calendar size={16} />
        Apply to Calendar
      </motion.button>
    </motion.div>
  );
}

export default function AIPlanner() {
  const { addNotification, setCurrentView, addTask } = useApp();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentPlan, setCurrentPlan] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isTyping]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1800));
    const plan = mockAIResponse(userMsg);
    setCurrentPlan(plan);
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'ai', plan }]);
  };

  const handleApply = () => {
    if (!currentPlan) return;
    currentPlan.extractedTasks.forEach(t => addTask({ ...t, deadline: null, subtasks: [], description: '' }));
    addNotification('Schedule applied to your calendar! 🎉', 'success');
    setCurrentView('timeline');
  };

  const handleExample = (ex) => { setInput(ex); inputRef.current?.focus(); };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-5rem)] max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)' }}>
          <Brain size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>AI Planner</h1>
          <p className="text-xs text-slate-400">Describe your day in natural language</p>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4 pr-1">
        {/* Welcome */}
        {messages.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="glass rounded-3xl p-10 text-center"
              style={{ border: '1px solid rgba(168,85,247,0.15)' }}>
              <div className="text-5xl mb-3">🧠</div>
              <h2 className="text-xl font-bold text-white mb-2">TimeSutra AI is ready</h2>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                Tell me about your day, your tasks, your schedule — and I'll create a smart, balanced plan for you.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Try these prompts:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {mockPromptExamples.map((ex, i) => (
                  <motion.button key={i} whileHover={{ y: -2, borderColor: 'rgba(168,85,247,0.4)' }}
                    onClick={() => handleExample(ex)}
                    className="text-left p-3 rounded-xl text-sm text-slate-300 transition-smooth"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <Sparkles size={12} className="text-purple-400 inline mr-1" />
                    {ex}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Messages */}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'user' ? (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                className="max-w-[80%] px-4 py-3 rounded-2xl rounded-tr-sm text-white text-sm"
                style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.3), rgba(255,107,53,0.3))', border: '1px solid rgba(168,85,247,0.3)' }}>
                {msg.text}
              </motion.div>
            ) : (
              <div className="w-full max-w-2xl">
                <AIMessage plan={msg.plan} onApply={handleApply} />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="glass rounded-2xl w-24" style={{ border: '1px solid rgba(168,85,247,0.2)' }}>
            <TypingIndicator />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-2 pt-4 border-t border-white/5">
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Describe your tasks, schedule, or ask AI to plan your day..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-purple-500/50 transition-smooth"
        />
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} type="submit"
          disabled={!input.trim() || isTyping}
          className="px-4 py-3 rounded-xl text-white disabled:opacity-40"
          style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)' }}>
          <Send size={18} />
        </motion.button>
      </form>
    </div>
  );
}
