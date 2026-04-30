import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Moon, Globe, Palette, Shield, Info, ExternalLink, Calendar } from 'lucide-react';

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={`relative w-12 h-6 rounded-full transition-smooth ${checked ? 'bg-purple-500' : 'bg-white/10'}`}>
      <motion.div animate={{ x: checked ? 22 : 2 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow" />
    </button>
  );
}

function SettingRow({ icon: Icon, label, desc, children }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 flex-shrink-0">
          <Icon size={16} className="text-slate-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-white">{label}</p>
          {desc && <p className="text-xs text-slate-500">{desc}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    reminders: true,
    darkMode: true,
    studentMode: true,
    weekStart: 'Monday',
    pomoDuration: 25,
    googleCalendar: false,
    focusSound: true,
    language: 'English',
  });

  const toggle = (key) => setSettings(p => ({ ...p, [key]: !p[key] }));
  const set = (key, val) => setSettings(p => ({ ...p, [key]: val }));

  const handleGoogleCalendar = () => {
    // In a real app, this would trigger Google OAuth flow
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=YOUR_CLIENT_ID&redirect_uri=${encodeURIComponent(window.location.origin)}&response_type=code&scope=https://www.googleapis.com/auth/calendar&access_type=offline`;
    // For demo, just toggle
    toggle('googleCalendar');
    alert('Google Calendar integration: In a real deployment, this would open OAuth. Add your Google API credentials to enable this feature.');
  };

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>Settings</h1>
        <p className="text-slate-400 text-sm">Customize your TimeSutra experience</p>
      </div>

      {/* Google Calendar Integration */}
      <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(66,133,244,0.3)', background: 'rgba(66,133,244,0.05)' }}>
        <div className="flex items-center gap-3 mb-3">
          <Calendar size={20} className="text-blue-400" />
          <h2 className="font-semibold text-white">Google Calendar</h2>
          {settings.googleCalendar && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-400/15 text-green-400 border border-green-400/25">Connected</span>
          )}
        </div>
        <p className="text-slate-400 text-sm mb-4">
          Connect your Google Calendar to sync tasks, set reminders, and never miss a deadline.
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGoogleCalendar}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: settings.googleCalendar ? 'rgba(239,68,68,0.2)' : 'linear-gradient(135deg, #4285F4, #34A853)' }}
        >
          <ExternalLink size={15} />
          {settings.googleCalendar ? 'Disconnect Google Calendar' : 'Connect Google Calendar'}
        </motion.button>
        <p className="text-xs text-slate-600 mt-2">
          Requires Google OAuth credentials in production. Reminders will be sent to your Google Calendar.
        </p>
      </div>

      {/* Notifications */}
      <div className="glass rounded-2xl p-5">
        <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
          <Bell size={16} className="text-purple-400" /> Notifications
        </h2>
        <SettingRow icon={Bell} label="Push Notifications" desc="Get notified for tasks and reminders">
          <Toggle checked={settings.notifications} onChange={() => toggle('notifications')} />
        </SettingRow>
        <SettingRow icon={Bell} label="Task Reminders" desc="Remind before each task starts">
          <Toggle checked={settings.reminders} onChange={() => toggle('reminders')} />
        </SettingRow>
        <SettingRow icon={Bell} label="Focus Sound" desc="Play ambient sounds during focus sessions">
          <Toggle checked={settings.focusSound} onChange={() => toggle('focusSound')} />
        </SettingRow>
      </div>

      {/* Appearance */}
      <div className="glass rounded-2xl p-5">
        <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
          <Palette size={16} className="text-pink-400" /> Appearance
        </h2>
        <SettingRow icon={Moon} label="Dark Mode" desc="Always on — crafted for focus">
          <Toggle checked={settings.darkMode} onChange={() => toggle('darkMode')} />
        </SettingRow>
        <SettingRow icon={Globe} label="Language">
          <select value={settings.language} onChange={e => set('language', e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-sm text-white outline-none">
            {['English', 'हिंदी', 'Hinglish'].map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </SettingRow>
      </div>

      {/* Productivity */}
      <div className="glass rounded-2xl p-5">
        <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
          <Shield size={16} className="text-teal-400" /> Productivity
        </h2>
        <SettingRow icon={Shield} label="Student Mode" desc="Show timetable, exams, assignments">
          <Toggle checked={settings.studentMode} onChange={() => toggle('studentMode')} />
        </SettingRow>
        <SettingRow icon={Shield} label="Pomodoro Duration" desc="Minutes per focus session">
          <select value={settings.pomoDuration} onChange={e => set('pomoDuration', Number(e.target.value))}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-sm text-white outline-none">
            {[15, 20, 25, 30, 45, 60].map(v => <option key={v} value={v}>{v} min</option>)}
          </select>
        </SettingRow>
        <SettingRow icon={Shield} label="Week Starts" desc="">
          <select value={settings.weekStart} onChange={e => set('weekStart', e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-sm text-white outline-none">
            {['Monday', 'Sunday'].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </SettingRow>
      </div>

      {/* About */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #a855f7)' }}>
            <span className="text-white font-bold text-sm">TS</span>
          </div>
          <div>
            <p className="font-bold text-white">TimeSutra v1.0</p>
            <p className="text-xs text-slate-500">AI-powered productivity for students</p>
          </div>
        </div>
      </div>
    </div>
  );
}
