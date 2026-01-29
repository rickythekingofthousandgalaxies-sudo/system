
import React from 'react';
import { useSystem } from '../store';

const StatsPage: React.FC<{ system: ReturnType<typeof useSystem> }> = ({ system }) => {
  const { state } = system;
  const { player } = state;

  return (
    <div className="animate-in fade-in duration-500 pb-10">
      <h1 className="text-3xl font-system font-black text-slate-900 dark:text-white tracking-tighter italic mb-8 pt-2">ATTRIBUTES</h1>
      
      <div className="space-y-8">
        <div className="glass-card p-6 rounded-2xl">
          <div className="text-[9px] text-purple-600 dark:text-purple-400 font-system mb-6 tracking-[0.3em] font-black uppercase border-b border-slate-100 dark:border-white/5 pb-2">Core Parameters</div>
          <div className="space-y-5">
            {Object.entries(player.stats).map(([key, val]) => (
              <div key={key} className="relative">
                <div className="flex justify-between items-end mb-1.5 px-1">
                  <span className="font-system text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest">{key}</span>
                  <span className="font-system text-lg font-black text-slate-900 dark:text-slate-100 italic">{val}</span>
                </div>
                <div className="h-1 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full metallic-gradient-blue transition-all duration-1000 ease-out" 
                    style={{ width: `${Math.min(100, ((val as number) / 100) * 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-purple-900 dark:from-slate-950 dark:to-monarch-purple shadow-purple-900/20">
          <div className="text-[9px] text-purple-200 dark:text-purple-300 font-system mb-4 uppercase tracking-[0.2em] font-black opacity-60">Monarch Profile</div>
          <div className="space-y-3 font-system">
            <div className="flex justify-between items-center text-[11px] border-b border-white/5 pb-2">
              <span className="text-slate-400 dark:text-slate-500 uppercase font-black">Class</span>
              <span className="text-white font-black">Shadow Sovereign</span>
            </div>
            <div className="flex justify-between items-center text-[11px] border-b border-white/5 pb-2">
              <span className="text-slate-400 dark:text-slate-500 uppercase font-black">Title</span>
              <span className="text-blue-400 font-black">Apex Growth</span>
            </div>
            <div className="flex justify-between items-center text-[11px] border-b border-white/5 pb-2">
              <span className="text-slate-400 dark:text-slate-500 uppercase font-black">Status</span>
              <span className="text-green-400 font-black">Evolving</span>
            </div>
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-400 dark:text-slate-500 uppercase font-black">Reputation</span>
              <span className="text-purple-400 font-black">National Level</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-purple-50 dark:bg-purple-900/10 rounded-2xl border border-purple-100 dark:border-purple-500/10">
          <div className="text-[10px] text-purple-900 dark:text-purple-400 font-system mb-2 uppercase font-black tracking-widest">Growth Note</div>
          <p className="text-[11px] text-purple-700/70 dark:text-purple-300/50 leading-relaxed font-mono italic">
            "Power is not found, it is taken. Every repetition, every hour of study, every focused minute compounds into the Monarch's eventual ascension."
          </p>
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
