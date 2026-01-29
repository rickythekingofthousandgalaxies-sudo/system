
import React from 'react';
import { useSystem } from '../store';

const SkillsPage: React.FC<{ system: ReturnType<typeof useSystem> }> = ({ system }) => {
  const { state } = system;

  return (
    <div className="animate-in fade-in duration-700 pb-10">
      <h1 className="text-3xl font-system font-black text-slate-900 tracking-tighter italic mb-1 uppercase">REPOSITORY</h1>
      <p className="text-[9px] text-slate-400 font-system tracking-[0.3em] mb-10 uppercase font-black">Monarch Abilities</p>

      <div className="grid grid-cols-1 gap-4">
        {state.skills.map((skill) => (
          <div key={skill.id} className="glass-card p-6 rounded-2xl group hover:shadow-xl transition-all relative overflow-hidden border-slate-100">
            <div className="absolute top-0 right-0 p-3 text-[8px] font-system text-blue-600 bg-blue-50 rounded-bl-xl font-black uppercase tracking-tighter">LV {skill.level}</div>
            <div className="flex items-center gap-4 mb-4">
               <div className="w-12 h-12 rounded-xl border border-slate-100 flex items-center justify-center text-slate-900 font-system font-black text-lg shadow-sm group-hover:bg-purple-600 group-hover:text-white transition-all">
                  {skill.name[0]}
               </div>
               <div>
                  <h3 className="text-sm font-black text-slate-900 tracking-widest uppercase">{skill.name}</h3>
                  <span className="text-[9px] text-blue-500 font-system font-black uppercase tracking-widest">{skill.type}</span>
               </div>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-mono italic">{skill.description}</p>
          </div>
        ))}
        
        {/* Placeholder for locked skills */}
        {[1, 2].map(i => (
          <div key={i} className="bg-slate-50 border border-slate-100 p-6 rounded-2xl opacity-40">
            <div className="flex items-center gap-4 mb-4">
               <div className="w-12 h-12 rounded-xl border border-dashed border-slate-300 flex items-center justify-center text-slate-300 font-system text-lg">
                  ?
               </div>
               <div>
                  <h3 className="text-sm font-black text-slate-300 tracking-widest uppercase">Locked Ability</h3>
                  <span className="text-[9px] text-slate-200 font-system uppercase tracking-widest">Requirement Not Met</span>
               </div>
            </div>
            <p className="text-[10px] text-slate-300 font-mono italic">Increase Player Level or complete hidden quests to unlock.</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-[10px] text-slate-900 font-system mb-4 tracking-[0.3em] font-black uppercase px-1">Unlockable Trophies</h2>
        <div className="grid grid-cols-1 gap-3">
           {state.achievements.map(a => (
              <div key={a.id} className={`glass-card p-5 rounded-2xl border flex justify-between items-center transition-all ${a.isUnlocked ? 'border-purple-200 bg-purple-50/20' : 'border-slate-50 grayscale opacity-50'}`}>
                 <div>
                    <div className="text-xs font-black text-slate-900 uppercase tracking-widest">{a.title}</div>
                    <div className="text-[9px] text-slate-400 font-mono mt-0.5 uppercase">{a.description}</div>
                 </div>
                 <div className={`text-[9px] font-system font-black tracking-widest ${a.isUnlocked ? 'text-purple-600' : 'text-slate-300'} uppercase`}>
                    {a.isUnlocked ? 'MANIFESTED' : 'HIDDEN'}
                 </div>
              </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;
