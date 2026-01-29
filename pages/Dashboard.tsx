
import React, { useState, useEffect } from 'react';
import StatBar from '../components/StatBar';
import { useSystem } from '../store';

interface Props {
  system: ReturnType<typeof useSystem>;
}

const Dashboard: React.FC<Props> = ({ system }) => {
  const { state, changeName } = system;
  const { player, history } = state;
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(player.name);

  // Sync tempName when player.name changes from system
  useEffect(() => {
    setTempName(player.name);
  }, [player.name]);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      changeName(tempName);
      setIsEditingName(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-6 pt-2">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <h2 className="text-purple-600 dark:text-neon-purple font-system text-[10px] tracking-[0.4em] mb-1 font-black uppercase">Monarch System</h2>
            {isEditingName ? (
              <form onSubmit={handleNameSubmit} className="flex items-center">
                <input 
                  autoFocus
                  className="bg-slate-50 dark:bg-void border-b-2 border-purple-600 dark:border-neon-purple text-3xl font-system font-black text-slate-900 dark:text-white italic outline-none w-full uppercase py-1"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  onBlur={handleNameSubmit}
                />
              </form>
            ) : (
              <h1 
                onClick={() => setIsEditingName(true)}
                className="text-4xl font-system font-black tracking-tighter text-slate-900 dark:text-white italic cursor-pointer hover:text-purple-600 dark:hover:text-neon-purple transition-colors uppercase break-words leading-tight"
              >
                {player.name}
              </h1>
            )}
            <div className="flex gap-4 mt-2">
              <span className="text-[11px] font-system font-black text-blue-700 dark:text-neon-cyan tracking-widest bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded uppercase">LVL {player.level}</span>
              <span className="text-[11px] font-system font-black text-purple-700 dark:text-neon-purple tracking-widest bg-purple-50 dark:bg-purple-900/30 px-2 py-0.5 rounded uppercase">RANK {player.rank}</span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[9px] text-slate-400 dark:text-slate-400 font-system tracking-[0.3em] font-black uppercase">Vitality Metrics</span>
            <div className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${player.fatigue > 70 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
              <span className={`text-[10px] font-system font-bold uppercase ${player.fatigue > 70 ? 'text-red-500' : 'text-slate-500 dark:text-slate-400'}`}>Fatigue: {player.fatigue}%</span>
            </div>
          </div>
          <StatBar label="Health" current={player.hp} max={player.maxHp} color="metallic-gradient-blue" />
          <StatBar label="Mana" current={player.mp} max={player.maxMp} color="metallic-gradient-purple" />
          <StatBar label="Exp" current={player.exp} max={player.nextLevelExp} color="bg-slate-800 dark:bg-slate-400" sublabel="XP" />
        </div>
      </header>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {Object.entries(player.stats).slice(0, 4).map(([stat, val]) => (
          <div key={stat} className="glass-card p-3 rounded-xl flex flex-col items-center justify-center transition-colors">
            <div className="text-[7px] text-slate-400 dark:text-slate-400 font-system font-black uppercase tracking-tighter">{stat.slice(0, 3)}</div>
            <div className="text-sm font-system font-black text-slate-900 dark:text-white mt-1">{val}</div>
          </div>
        ))}
      </div>

      <div className="mb-6">
         <div className="text-[10px] text-slate-900 dark:text-slate-200 font-system mb-3 tracking-[0.3em] font-black uppercase px-1">System Logs</div>
         <div className="bg-slate-50 dark:bg-purple-950/20 border border-slate-100 dark:border-purple-900/30 rounded-2xl p-4 h-32 overflow-y-auto space-y-2 transition-colors">
            {history.slice(0, 10).map((h, i) => (
              <div key={i} className="flex gap-3 text-[10px] font-mono leading-tight">
                <span className="text-slate-300 dark:text-slate-600 shrink-0">{new Date(h.date).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
                <span className={i === 0 ? "text-purple-700 dark:text-neon-purple font-bold" : "text-slate-500 dark:text-slate-400"}>{h.message}</span>
              </div>
            ))}
         </div>
      </div>

      <div>
         <div className="text-[10px] text-slate-900 dark:text-slate-200 font-system mb-3 tracking-[0.3em] font-black uppercase px-1">Critical Missions</div>
         <div className="space-y-3">
            {state.quests.filter(q => !q.isCompleted).slice(0, 2).map(quest => (
                <div key={quest.id} className="glass-card p-5 rounded-2xl flex justify-between items-center hover:scale-[1.02] transition-all active:scale-95 cursor-pointer border-l-4 border-l-purple-600 dark:border-l-neon-purple">
                    <div>
                        <div className="text-[8px] font-system font-black text-blue-600 dark:text-neon-cyan uppercase tracking-widest">{quest.type} // RNK {quest.difficulty}</div>
                        <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase mt-1">{quest.title}</h3>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-slate-400 dark:text-slate-200">›</div>
                </div>
            ))}
            {state.quests.filter(q => !q.isCompleted).length === 0 && (
                <p className="text-center py-6 text-[10px] text-slate-400 dark:text-slate-600 uppercase italic font-black tracking-widest">Awaiting Command...</p>
            )}
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
