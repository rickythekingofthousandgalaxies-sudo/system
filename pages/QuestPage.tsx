
import React, { useState } from 'react';
import { useSystem } from '../store';
import { Rank, QuestType } from '../types';

const QuestPage: React.FC<{ system: ReturnType<typeof useSystem> }> = ({ system }) => {
  const { state, completeQuest, addCustomQuest, removeQuest } = system;
  const [isAdding, setIsAdding] = useState(false);
  
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<QuestType>('CUSTOM');
  const [newDiff, setNewDiff] = useState<Rank>('E');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addCustomQuest({
      title: newTitle.toUpperCase(),
      type: newType,
      difficulty: newDiff,
      xpReward: 50,
      statRewards: { discipline: 1 },
      isDaily: newType === 'DAILY',
    });
    setNewTitle('');
    setIsAdding(false);
  };

  const activeQuests = state.quests.filter(q => !q.isCompleted);
  const completedQuests = state.quests.filter(q => q.isCompleted);

  return (
    <div className="animate-in slide-in-from-right duration-500 pb-10">
      <div className="flex justify-between items-center mb-6 pt-2">
        <h1 className="text-3xl font-system font-black text-slate-900 dark:text-white tracking-tighter italic">MISSIONS</h1>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isAdding ? 'bg-slate-900 dark:bg-purple-600 text-white rotate-45' : 'bg-purple-600 dark:bg-purple-500 text-white'}`}
        >
          <span className="text-xl">+</span>
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="glass-card p-6 rounded-2xl mb-8 animate-in slide-in-from-top duration-300">
          <div className="space-y-4">
            <div>
              <label className="block text-[8px] font-system font-black text-slate-400 dark:text-slate-600 mb-1 uppercase">Objective Name</label>
              <input 
                type="text" 
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="MISSION TITLE"
                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 p-4 rounded-xl text-slate-900 dark:text-white text-sm font-bold focus:border-purple-600 outline-none uppercase placeholder:text-slate-300 dark:placeholder:text-slate-800"
                required
              />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-[8px] font-system font-black text-slate-400 dark:text-slate-600 mb-1 uppercase">Protocol</label>
                <select 
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as QuestType)}
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 p-4 rounded-xl text-slate-900 dark:text-white text-sm font-bold focus:border-purple-600 outline-none"
                >
                  <option value="DAILY">DAILY</option>
                  <option value="WEEKLY">WEEKLY</option>
                  <option value="CUSTOM">CUSTOM</option>
                  <option value="EMERGENCY">EMG</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-[8px] font-system font-black text-slate-400 dark:text-slate-600 mb-1 uppercase">Rank</label>
                <select 
                  value={newDiff}
                  onChange={(e) => setNewDiff(e.target.value as Rank)}
                  className="w-full bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 p-4 rounded-xl text-slate-900 dark:text-white text-sm font-bold focus:border-purple-600 outline-none"
                >
                  <option value="E">E</option><option value="D">D</option><option value="C">C</option>
                  <option value="B">B</option><option value="A">A</option><option value="S">S</option>
                </select>
              </div>
            </div>
            <button type="submit" className="w-full metallic-gradient-purple text-white font-system py-4 rounded-xl text-[10px] font-black tracking-[0.4em] uppercase shadow-lg shadow-purple-200 dark:shadow-purple-900/40">
              REGISTER MISSION
            </button>
          </div>
        </form>
      )}

      {state.penaltyMode && (
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-500/20 p-5 rounded-2xl mb-8 flex items-center gap-4 animate-pulse">
          <div className="text-red-600 dark:text-red-500 font-system font-black text-xs">! WARNING !</div>
          <div className="text-[10px] text-red-900 dark:text-red-300 font-bold leading-tight">System Penalty Active: Daily objectives missed. Recovery mandated.</div>
        </div>
      )}

      <div className="space-y-4">
        <div className="text-[10px] font-system text-slate-400 dark:text-slate-600 mb-2 tracking-[0.2em] font-black uppercase px-1">Active Directives</div>
        <div className="space-y-4">
          {activeQuests.map(q => (
            <div key={q.id} className="glass-card p-5 rounded-2xl group hover:shadow-xl transition-all">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-[8px] font-system font-black bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded uppercase">{q.type}</span>
                  <span className="text-[8px] font-system font-black bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded uppercase">RNK {q.difficulty}</span>
                </div>
                <button onClick={() => removeQuest(q.id)} className="text-slate-200 dark:text-slate-800 hover:text-red-500 transition-all">✕</button>
              </div>
              <h3 className="text-md font-black text-slate-900 dark:text-white uppercase mb-2">{q.title}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{q.description}</p>
              
              <div className="flex justify-between items-center pt-2 border-t border-slate-50 dark:border-white/5">
                <div className="text-[9px] font-bold text-blue-600 dark:text-blue-400">+{q.xpReward} XP</div>
                <button 
                  onClick={() => completeQuest(q.id)}
                  className="bg-slate-900 dark:bg-purple-600 text-white px-6 py-2 rounded-full text-[9px] font-system font-black tracking-widest hover:bg-purple-600 dark:hover:bg-purple-500 transition-all active:scale-90"
                >
                  COMPLETE
                </button>
              </div>
            </div>
          ))}
          {activeQuests.length === 0 && (
            <div className="text-center py-12 bg-slate-50 dark:bg-white/5 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-700 text-[10px] font-system uppercase tracking-widest">
              Monarch is clear. No active missions.
            </div>
          )}
        </div>
      </div>

      {completedQuests.length > 0 && (
        <div className="mt-10 opacity-50">
           <div className="text-[10px] font-system text-slate-400 dark:text-slate-700 mb-4 tracking-[0.2em] font-black uppercase px-1">Cleared</div>
           <div className="space-y-2">
              {completedQuests.slice(-3).map(q => (
                <div key={q.id} className="bg-slate-100 dark:bg-white/5 p-4 rounded-xl flex justify-between items-center grayscale">
                   <div className="text-[11px] font-bold text-slate-400 dark:text-slate-700 line-through uppercase">{q.title}</div>
                   <div className="text-[9px] font-system text-slate-300 dark:text-slate-800 font-black">ARCHIVED</div>
                </div>
              ))}
           </div>
        </div>
      )}
    </div>
  );
};

export default QuestPage;
