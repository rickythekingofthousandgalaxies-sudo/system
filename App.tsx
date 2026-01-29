
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useSystem } from './store';
import Dashboard from './pages/Dashboard';
import StatsPage from './pages/StatsPage';
import QuestPage from './pages/QuestPage';
import FocusPage from './pages/FocusPage';
import AddictionPage from './pages/AddictionPage';
import SkillsPage from './pages/SkillsPage';
import ArmyPage from './pages/ArmyPage';

const Sidebar = ({ playerLevel }: { playerLevel: number }) => {
  const location = useLocation();
  const isArmyUnlocked = playerLevel >= 10;
  
  const links = [
    { path: '/', label: 'HOME' },
    { path: '/stats', label: 'STATS' },
    { path: '/quests', label: 'QUESTS' },
    { path: '/focus', label: 'FOCUS' },
    { path: '/addiction', label: 'CTRL' },
    { path: '/army', label: 'ARMY', locked: !isArmyUnlocked },
    { path: '/skills', label: 'SKILLS' },
  ];

  return (
    <nav className="w-full h-20 bg-white/95 dark:bg-void/95 backdrop-blur-xl border-t border-slate-100 dark:border-white/5 flex justify-around items-center px-2 pb-safe sticky bottom-0 z-50 transition-colors">
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          className={`flex flex-col items-center justify-center transition-all flex-1 h-full relative ${
            location.pathname === link.path 
              ? 'text-purple-700 dark:text-purple-400' 
              : link.locked ? 'text-slate-200 dark:text-slate-800 cursor-not-allowed' : 'text-slate-300 dark:text-slate-600 hover:text-slate-500'
          }`}
          onClick={(e) => link.locked && e.preventDefault()}
        >
          <span className="font-system text-[6px] md:text-[8px] tracking-[0.1em] font-black uppercase text-center leading-none">
            {link.label}
          </span>
          {link.locked && (
            <span className="absolute -top-1 right-2 text-[6px] text-slate-300 dark:text-slate-800 font-bold">🔒</span>
          )}
          {location.pathname === link.path && (
            <div className="w-4 h-0.5 bg-purple-600 dark:bg-purple-400 mt-1 rounded-full shadow-[0_0_8px_rgba(76,29,149,0.3)]"></div>
          )}
        </Link>
      ))}
    </nav>
  );
};

const App: React.FC = () => {
  const system = useSystem();
  const [isSyncing, setIsSyncing] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsSyncing(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isSyncing) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white dark:bg-void text-purple-900 dark:text-purple-400 p-10 text-center transition-colors">
        <div className="font-system text-2xl font-black mb-8 tracking-[0.4em] uppercase italic">System 2.0</div>
        <div className="w-64 h-1 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-purple-700 dark:bg-purple-500 animate-[loading_2s_ease-in-out_infinite]"></div>
        </div>
        <div className="mt-8 text-[10px] text-slate-400 dark:text-slate-600 font-system uppercase tracking-[0.3em]">Calibrating Neural Interface...</div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <Router>
      <div className={`min-h-screen bg-slate-50 dark:bg-black flex flex-col md:py-8 transition-colors`}>
        <div id="app-container" className="flex flex-col shadow-2xl relative bg-white dark:bg-void transition-colors">
          
          <div className="h-12 w-full bg-white dark:bg-void flex justify-between items-center px-6 pt-2 shrink-0 border-b border-slate-50 dark:border-white/5 transition-colors">
             <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse"></div>
                <span className="text-[10px] font-system font-black text-slate-900 dark:text-slate-100 tracking-widest uppercase">System Online</span>
             </div>
             <div className="flex items-center gap-4">
                <button 
                   onClick={system.toggleTheme}
                   className="text-[10px] font-system font-black text-slate-400 hover:text-purple-500 transition-colors uppercase tracking-widest"
                >
                  {system.state.theme === 'light' ? 'Void Mode' : 'Light Mode'}
                </button>
                <div className="text-[10px] font-mono text-slate-400 hidden sm:block">
                  {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase()}
                </div>
             </div>
          </div>

          <main className="flex-1 p-6 overflow-y-auto scroll-smooth">
            <Routes>
              <Route path="/" element={<Dashboard system={system} />} />
              <Route path="/stats" element={<StatsPage system={system} />} />
              <Route path="/quests" element={<QuestPage system={system} />} />
              <Route path="/focus" element={<FocusPage system={system} />} />
              <Route path="/addiction" element={<AddictionPage system={system} />} />
              <Route path="/army" element={<ArmyPage system={system} />} />
              <Route path="/skills" element={<SkillsPage system={system} />} />
            </Routes>
          </main>
          
          <Sidebar playerLevel={system.state.player.level} />
        </div>
      </div>
    </Router>
  );
};

export default App;
