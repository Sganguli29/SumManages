import { motion } from 'framer-motion';
import { Brain, Zap, Calendar, BarChart2, BookOpen, ArrowRight, CheckCircle, Star, Sparkles, Clock, Target } from 'lucide-react';

const features = [
  { icon: Brain, title: 'AI-Powered Planning', desc: 'Just describe your day in natural language. TimeSutra does the rest.', color: '#a855f7' },
  { icon: Zap, title: 'Pomodoro Focus Mode', desc: 'Distraction-free focus sessions with a beautiful timer and motivational quotes.', color: '#FF6B35' },
  { icon: Calendar, title: 'Smart Timeline', desc: 'Visual daily timeline that auto-adjusts when you add or complete tasks.', color: '#14b8a6' },
  { icon: BarChart2, title: 'Deep Analytics', desc: 'Understand your productivity patterns, streaks, and focus hours.', color: '#facc15' },
  { icon: BookOpen, title: 'Student Mode', desc: 'Timetable, exam countdown, assignment tracker — everything a student needs.', color: '#60a5fa' },
];

export default function LandingPage({ onEnter }) {
  return (
    <div className="min-h-screen bg-[#080814] overflow-auto relative font-sans text-slate-300">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent)', filter: 'blur(100px)' }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #FF6B35, transparent)', filter: 'blur(100px)' }} />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0" 
             style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #a855f7)' }}>
            <span className="text-white font-bold text-sm">TS</span>
          </div>
          <span className="text-white font-bold text-2xl tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>TimeSutra</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={onEnter} className="hidden md:block text-slate-400 hover:text-white transition-smooth font-medium">Log in</button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={onEnter}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl text-white text-sm font-semibold shadow-lg shadow-purple-500/20"
            style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)' }}
          >
            Open App <ArrowRight size={16} />
          </motion.button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 text-center px-6 pt-32 pb-40 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-12 text-sm font-semibold text-purple-300 backdrop-blur-md border border-purple-500/20 bg-purple-500/10 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
            <Sparkles size={16} className="text-purple-400" />
            The Ultimate Productivity AI
          </div>
          
          <h1 className="text-6xl md:text-[5.5rem] font-black text-white mb-10 leading-[1.1] tracking-tight"
            style={{ fontFamily: 'Outfit, sans-serif' }}>
            Own Your Day.<br/>
            <span style={{ background: 'linear-gradient(to right, #f97316, #a855f7, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Zero Friction.
            </span>
          </h1>
          
          <p className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed font-light">
            Just say <span className="text-purple-300 font-medium">"Study OS for 2 hours, then gym"</span>. TimeSutra generates your perfect schedule, focuses your mind, and tracks your progress.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(168,85,247,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnter}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-5 rounded-2xl text-white text-lg font-bold shadow-xl shadow-purple-500/20"
              style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)' }}
            >
              Start Planning Free <ArrowRight size={20} />
            </motion.button>
            <button className="w-full sm:w-auto px-10 py-5 rounded-2xl text-white text-lg font-medium border border-white/10 bg-white/5 hover:bg-white/10 transition-smooth backdrop-blur-sm">
              Watch Demo
            </button>
          </div>
        </motion.div>

        {/* High Fidelity App Preview instead of Skeletons */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="mt-32 relative mx-auto max-w-5xl"
        >
          {/* Outer frame */}
          <div className="rounded-[2rem] p-4 bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_0_100px_rgba(168,85,247,0.2)]">
            {/* Inner browser/app window */}
            <div className="rounded-[1.5rem] bg-[#0a0a1a] overflow-hidden border border-white/5 shadow-2xl relative">
              
              {/* Fake top bar */}
              <div className="h-12 border-b border-white/5 bg-white/[0.02] flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <div className="mx-auto bg-white/5 border border-white/5 rounded-md px-32 py-1 text-xs text-slate-500 flex items-center gap-2">
                  <Brain size={12} className="text-purple-400"/> timesutra.app
                </div>
              </div>

              {/* Fake content */}
              <div className="p-8 grid grid-cols-3 gap-8 text-left">
                <div className="col-span-2 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>Namaste, ready to own your day?</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-purple-500 rounded-full" />
                  </div>
                  
                  {/* Fake AI Input */}
                  <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center gap-4">
                    <Brain className="text-purple-400" size={24} />
                    <p className="text-slate-300 flex-1 text-sm">"Plan my day. Classes until 2PM, then DBMS study..."</p>
                    <div className="px-4 py-2 bg-gradient-to-r from-purple-500 to-orange-500 rounded-xl text-white text-xs font-bold shadow-lg">Generate</div>
                  </div>

                  {/* Fake Task List */}
                  <div className="space-y-3">
                    <div className="p-4 rounded-xl border border-white/10 bg-white/5 flex items-center gap-4">
                      <div className="w-5 h-5 rounded-full border-2 border-green-400 bg-green-400/20 flex items-center justify-center"><CheckCircle size={12} className="text-green-400"/></div>
                      <div className="flex-1">
                        <p className="text-slate-300 text-sm font-semibold line-through">Morning Lecture</p>
                        <p className="text-slate-500 text-xs mt-1">9:00 AM • 2h</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl border border-white/10 bg-white/5 border-l-2 border-l-orange-500 flex items-center gap-4">
                      <div className="w-5 h-5 rounded-full border-2 border-slate-600" />
                      <div className="flex-1">
                        <p className="text-white text-sm font-semibold">DBMS Assignment</p>
                        <p className="text-slate-400 text-xs mt-1 flex items-center gap-2">
                          <Clock size={12}/> 14:00 • 90m
                        </p>
                      </div>
                      <div className="px-3 py-1.5 rounded-lg bg-orange-500/20 text-orange-400 text-xs font-bold">High</div>
                    </div>
                  </div>
                </div>

                {/* Right side stats */}
                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center">
                    <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">Daily Progress</div>
                    <div className="w-24 h-24 rounded-full border-[6px] border-white/10 flex items-center justify-center relative">
                      <div className="absolute inset-0 rounded-full border-[6px] border-purple-500 border-r-transparent border-b-transparent transform rotate-45" />
                      <span className="text-white text-xl font-bold">45%</span>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400"><Target size={20}/></div>
                    <div>
                      <p className="text-white font-bold">12 Day</p>
                      <p className="text-slate-400 text-xs">Focus Streak</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Fade out bottom overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a1a] to-transparent" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 px-6 py-40 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Not just a to-do list.<br />A <span className="gradient-text-gold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">productivity engine.</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, boxShadow: `0 20px 60px ${f.color}20` }}
              className="rounded-[2.5rem] p-10 transition-smooth bg-white/[0.03] border border-white/10 backdrop-blur-sm"
            >
              <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-8 shadow-inner"
                style={{ background: `linear-gradient(135deg, ${f.color}20, ${f.color}10)`, border: `1px solid ${f.color}30` }}>
                <f.icon size={26} style={{ color: f.color }} />
              </div>
              <h3 className="font-bold text-white text-xl mb-3">{f.title}</h3>
              <p className="text-slate-400 text-base leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 py-40">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-[4rem] p-24 max-w-5xl mx-auto text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(255,107,53,0.1))', border: '1px solid rgba(255,255,255,0.1)' }}
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
          
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 relative z-10 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Stop planning. Start doing.
          </h2>
          <p className="text-slate-300 text-lg md:text-xl mb-10 relative z-10 max-w-xl mx-auto">
            Join thousands of students and professionals who are taking their time back with TimeSutra.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={onEnter}
            className="px-12 py-5 rounded-2xl text-white text-lg font-bold relative z-10 shadow-2xl shadow-purple-500/30"
            style={{ background: 'linear-gradient(135deg, #a855f7, #FF6B35)' }}
          >
            Create Your Free Account
          </motion.button>
        </motion.div>
      </section>
      
      {/* Footer */}
      <footer className="border-t border-white/5 py-10 text-center relative z-10">
        <p className="text-slate-500 text-sm">© 2026 TimeSutra. Designed for peak performance.</p>
      </footer>
    </div>
  );
}
