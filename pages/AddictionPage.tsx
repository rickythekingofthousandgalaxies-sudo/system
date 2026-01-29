
import React from 'react';
import { useSystem } from '../store';

const AddictionPage: React.FC<{ system: ReturnType<typeof useSystem> }> = ({ system }) => {
  const { state, addRelapse } = system;

  const getRank = (discipline: number) => {
    if (discipline < 10) return 'F';
    if (discipline < 25) return 'E';
    if (discipline < 50) return 'D';
    if (discipline < 75) return 'C';
    if (discipline < 100) return 'B';
    return 'A';
  };

  return (
    <div className="animate-in fade-in duration-700">
      <h1 className="text-3xl font-system font-black text-slate-900 dark:text-white tracking-tighter italic mb-1 uppercase">CONTROL</h1>
      <p className="text-[9px] text-slate-400 dark:text-slate-400 font-system tracking-[0.3em] mb-10 uppercase font-black">Discipline Module</p>

      <div className="space-y-6">
        <div className="glass-card p-8 rounded-2xl text-center border-slate-100 dark:border-neon-purple/20 bg-gradient-to-br from-white to-slate-50 dark:from-void dark:to-purple-950/30">
          <div className="text-[10px] text-slate-400 dark:text-slate-400 font-system mb-4 tracking-widest uppercase font-black">Discipline Rank</div>
          <div className="text-7xl font-system font-black text-purple-700 dark:text-neon-purple mb-6 italic tracking-tighter shadow-neon-purple/20">
            {getRank(state.player.stats.discipline)}
          </div>
          <div className="text-[10px] text-blue-600 dark:text-neon-cyan font-system tracking-widest bg-blue-50 dark:bg-blue-900/30 py-1.5 px-3 rounded-full inline-block font-black uppercase">
            STREAK ACTIVE
          </div>
        </div>

        <button 
          onClick={addRelapse}
          className="w-full glass-card p-6 rounded-2xl border-slate-100 dark:border-red-500/20 flex justify-between items-center group hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-100 transition-all active:scale-95"
        >
          <div className="text-left">
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase group-hover:text-red-600">REPORT RELAPSE</h3>
            <p className="text-[9px] text-slate-400 dark:text-slate-400 font-mono mt-1 uppercase">Stats decrease // Fatigue increase</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-white/10 flex items-center justify-center text-slate-300 group-hover:text-red-500 transition-all font-black">✕</div>
        </button>

        <div className="p-6 bg-slate-900 dark:bg-purple-950/40 rounded-2xl border border-transparent dark:border-purple-900/20">
          <h3 className="text-[10px] font-system text-blue-400 dark:text-neon-cyan mb-2 font-black uppercase tracking-widest">System Warning</h3>
          <p className="text-[11px] text-slate-400 dark:text-slate-300 leading-relaxed font-mono italic">
            "Every relapse strengthens the shadow of the past. To reach the throne, the Player must prioritize internal absolute control above all temporary desires."
          </p>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-[10px] text-slate-900 dark:text-slate-200 font-system mb-4 tracking-[0.3em] font-black uppercase px-1">Integrity Logs</h2>
        <div className="bg-slate-50 dark:bg-void border border-slate-100 dark:border-purple-900/20 rounded-2xl p-6 h-48 overflow-y-auto">
          {state.relapseCount === 0 ? (
            <div className="text-center py-10 text-slate-300 dark:text-slate-700 text-[10px] font-system uppercase tracking-[0.5em] font-black italic">No breaches recorded.</div>
          ) : (
            <div className="space-y-4">
              <div className="text-[11px] text-red-600 dark:text-red-400 font-black uppercase animate-pulse">
                {state.relapseCount} SYSTEM BREACHES DETECTED.
              </div>
              <div className="h-px bg-red-100 dark:bg-red-900/30 w-full"></div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono italic">
                Maintenance required. Complete quests to restore discipline parameter.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddictionPage;
