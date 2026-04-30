import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import CommandPalette from './components/CommandPalette';
import Notifications from './components/Notifications';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AIPlanner from './pages/AIPlanner';
import Timeline from './pages/Timeline';
import Tasks from './pages/Tasks';
import CalendarView from './pages/CalendarView';
import FocusMode from './pages/FocusMode';
import Analytics from './pages/Analytics';
import Student from './pages/Student';
import Settings from './pages/Settings';
import { Search, Bell } from 'lucide-react';

const pageMap = {
  dashboard: Dashboard,
  'ai-planner': AIPlanner,
  timeline: Timeline,
  tasks: Tasks,
  calendar: CalendarView,
  focus: FocusMode,
  analytics: Analytics,
  student: Student,
  settings: Settings,
};

function AppLayout() {
  const { currentView, setCommandPaletteOpen } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const PageComponent = pageMap[currentView] || Dashboard;
  const sidebarWidth = sidebarCollapsed ? 72 : 240;

  return (
    <div className="min-h-screen bg-animated flex">
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #FF6B35, transparent)', filter: 'blur(60px)' }} />
      </div>

      {/* Sidebar — desktop only */}
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

      {/* Main column */}
      <div
        className="flex flex-col flex-1 min-w-0 relative z-10"
        style={{ marginLeft: `${sidebarWidth}px`, transition: 'margin-left 0.3s ease' }}
      >
        {/* Top bar */}
        <header
          className="sticky top-0 z-30 flex items-center justify-between px-6 h-14 flex-shrink-0"
          style={{ background: 'rgba(10,10,26,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          {/* Mobile logo */}
          <div className="md:hidden flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #FF6B35, #a855f7)' }}>
              <span className="text-white font-bold text-xs">TS</span>
            </div>
            <span className="font-bold text-white text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>TimeSutra</span>
          </div>
          <div className="hidden md:block" />

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-slate-400 hover:text-white transition-smooth text-xs"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <Search size={13} />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden sm:inline text-xs px-1.5 py-0.5 rounded border border-slate-700 text-slate-600">Ctrl K</kbd>
            </button>
            <button className="relative p-2 rounded-xl text-slate-400 hover:text-white transition-smooth"
              style={{ background: 'rgba(255,255,255,0.06)' }}>
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-purple-400" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 pb-28 md:pb-12 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            >
              <PageComponent />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden">
        <MobileNav />
      </div>

      <CommandPalette />
      <Notifications />
    </div>
  );
}

export default function App() {
  const [showLanding, setShowLanding] = useState(true);

  if (showLanding) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}
