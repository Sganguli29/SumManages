import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { mockTasks } from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState(mockTasks);
  const [currentView, setCurrentView] = useState('dashboard');
  const [focusTask, setFocusTask] = useState(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [aiPlannerOpen, setAiPlannerOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [streak, setStreak] = useState(7);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
        setAiPlannerOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const addNotification = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 4000);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks(prev => {
      const next = prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
      const justCompleted = !prev.find(t => t.id === id)?.completed;
      
      if (justCompleted && next.length > 0 && next.every(t => t.completed)) {
        import('canvas-confetti').then((module) => {
          module.default({ particleCount: 200, spread: 100, origin: { y: 0.5 }, colors: ['#a855f7', '#4ade80', '#FF6B35'] });
        });
        setTimeout(() => addNotification('All tasks completed! Amazing day! 🎉', 'success'), 500);
      }
      return next;
    });
  }, [addNotification]);

  const addTask = useCallback((task) => {
    const newTask = {
      id: Date.now().toString(),
      completed: false,
      subtasks: [],
      ...task,
    };
    setTasks(prev => [...prev, newTask]);
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);



  const completedToday = tasks.filter(t => t.completed).length;
  const totalToday = tasks.length;
  const completionPct = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;

  return (
    <AppContext.Provider value={{
      tasks, setTasks,
      currentView, setCurrentView,
      focusTask, setFocusTask,
      commandPaletteOpen, setCommandPaletteOpen,
      aiPlannerOpen, setAiPlannerOpen,
      selectedDate, setSelectedDate,
      streak,
      loading, setLoading,
      notifications,
      toggleTask, addTask, updateTask, deleteTask,
      addNotification,
      completedToday, totalToday, completionPct,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
