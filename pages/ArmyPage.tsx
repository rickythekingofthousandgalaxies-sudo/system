
import React, { useState } from 'react';
import { useSystem } from '../store';
import { Soul, Rank } from '../types';
import { ELITE_SHADOWS, EliteShadowTemplate } from '../constants';

const ArmyPage: React.FC<{ system: ReturnType<typeof useSystem> }> = ({ system }) => {
  const { state, extractShadow, dismissShadow } = system;
  const { army, player, souls } = state;
  const [extracting, setExtracting] = useState<Soul | null>(null);
  const [shadowName, setShadowName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [manualName, setManualName] = useState('');

  const isUnlocked = player.level >= 10;
  const armyCapacity = player.level * 2;

  if (!isUnlocked) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in duration-700">
        <div className="w-24 h-24 rounded-full border-4 border-slate-100 dark:border-purple-900/30 flex items-center justify-center mb-8">
          <span className="text-4xl">🔒</span>
        </div>
        <h1 className="text-2xl font-system font-black text-slate-900 dark:text-white tracking-tighter uppercase mb-4 italic">Domain Restricted</h1>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono italic leading-relaxed uppercase">
          "The Shadow Realm is currently inaccessible. The Monarch must reach Level 10 to Arise the souls of the fallen."
        </p>
        <div className="mt-8 px-6 py-2 bg-slate-100 dark:bg-purple-900/20 rounded-full">
          <span className="text-[10px] font-system font-black text-purple-600 dark:text-neon-purple uppercase tracking-widest">Requirement: Level 10</span>
        </div>
      </div>
    );
  }

  const handleStartExtraction = (soul: Soul) => {
    if (player.mp < 20) {
      system.addMessage("INSUFFICIENT MANA.");
      return;
    }
    setExtracting(soul);
    setShadowName('');
  };

  const handleManualManifestation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName.trim()) return;
    if (player.mp < 20) {
      system.addMessage("INSUFFICIENT MANA.");
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      extractShadow(manualName);
      setManualName('');
      setIsProcessing(false);
    }, 2000);
  };

  const checkEliteRequirements = (elite: EliteShadowTemplate) => {
    const rankWeights: Record<Rank, number> = { 'E': 1, 'D': 2, 'C': 3, 'B': 4, 'A': 5, 'S': 6, 'National Level': 7 };
    const meetsRank = rankWeights[player.rank] >= rankWeights[elite.requiredRank];
    const meetsStrength = player.stats.strength >= elite.requiredStrength;
    const meetsIntelligence = !elite.requiredIntelligence || player.stats.intelligence >= elite.requiredIntelligence;
    const meetsMana = player.mp >= elite.manaCost;
    
    return {
      canArise: meetsRank && meetsStrength && meetsIntelligence && meetsMana,
      meetsRank, meetsStrength, meetsIntelligence, meetsMana
    };
  };

  const handleEliteArise = (elite: EliteShadowTemplate) => {
    const { canArise } = checkEliteRequirements(elite);
    if (!canArise || isProcessing) return;

    const alreadyInArmy = army.some(s => s.name === elite.name);
    if (alreadyInArmy) {
      system.addMessage(`${elite.name} ALREADY SERVES IN THE LEGION.`);
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      extractShadow(elite.name, undefined, elite.manaCost);
      setIsProcessing(false);
    }, 3000);
  };

  return (
    <div className="animate-in fade-in duration-700 pb-10">
      <div className="mb-8 pt-2">
        <h1 className="text-3xl font-system font-black text-purple-900 dark:text-neon-purple tracking-tighter italic uppercase">DOMAIN</h1>
        <div className="flex justify-between items-center mt-1">
          <p className="text-[9px] text-purple-400 dark:text-slate-400 font-system tracking-[0.3em] font-black uppercase">Monarch's Shadows</p>
          <span className="text-[10px] font-system font-bold text-slate-400 dark:text-slate-500">{army.length} / {armyCapacity}</span>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl mb-8 border-purple-100 dark:border-neon-purple/20 bg-gradient-to-br from-white to-purple-50/30 dark:from-void dark:to-purple-950/20">
        <h2 className="text-[10px] text-purple-900 dark:text-neon-purple font-system mb-4 tracking-[0.2em] font-black uppercase">Shadow Manifestation</h2>
        <form onSubmit={handleManualManifestation} className="space-y-4">
          <input 
            type="text"
            placeholder="DESIGNATE IDENTIFIER"
            value={manualName}
            onChange={(e) => setManualName(e.target.value)}
            className="w-full bg-white dark:bg-void border border-slate-100 dark:border-purple-900/30 p-4 rounded-xl text-slate-900 dark:text-white text-sm font-bold focus:border-purple-600 dark:focus:border-neon-purple outline-none uppercase placeholder:text-slate-300 dark:placeholder:text-slate-700 shadow-sm"
            disabled={isProcessing}
          />
          <button 
            type="submit"
            disabled={!manualName.trim() || isProcessing}
            className="w-full metallic-gradient-purple text-white py-4 rounded-xl text-[10px] font-system font-black tracking-[0.4em] uppercase shadow-lg shadow-purple-100 dark:shadow-neon-purple/20 disabled:opacity-30"
          >
            {isProcessing ? 'SYNCHRONIZING...' : 'INITIATE ARISE'}
          </button>
        </form>
      </div>

      <div className="mb-10">
        <h2 className="text-[10px] text-slate-900 dark:text-slate-200 font-system mb-4 tracking-[0.3em] font-black uppercase px-1">Legendary Commanders</h2>
        <div className="grid grid-cols-1 gap-4">
          {ELITE_SHADOWS.map((elite) => {
            const { canArise, meetsRank, meetsStrength, meetsMana } = checkEliteRequirements(elite);
            const exists = army.some(s => s.name === elite.name);

            return (
              <div key={elite.id} className={`glass-card p-5 rounded-2xl border-l-4 transition-all ${exists ? 'border-blue-600 dark:border-neon-cyan bg-blue-50/10' : canArise ? 'border-purple-600 dark:border-neon-purple' : 'border-slate-200 dark:border-white/5 opacity-60 grayscale'}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className={`text-md font-black italic tracking-widest uppercase ${exists ? 'text-blue-600 dark:text-neon-cyan' : 'text-slate-900 dark:text-white'}`}>
                      {elite.name} {exists && "✓"}
                    </h3>
                    <p className="text-[9px] text-slate-400 dark:text-slate-400 font-mono mt-1 pr-12">{elite.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className={`text-[7px] font-system px-1.5 py-0.5 rounded border ${meetsRank ? 'border-blue-200 dark:border-neon-cyan/30 text-blue-600 dark:text-neon-cyan bg-blue-50 dark:bg-blue-900/30' : 'border-slate-100 dark:border-white/5 text-slate-300 dark:text-slate-700'}`}>RNK {elite.requiredRank}</span>
                      <span className={`text-[7px] font-system px-1.5 py-0.5 rounded border ${meetsStrength ? 'border-blue-200 dark:border-neon-cyan/30 text-blue-600 dark:text-neon-cyan bg-blue-50 dark:bg-blue-900/30' : 'border-slate-100 dark:border-white/5 text-slate-300 dark:text-slate-700'}`}>STR {elite.requiredStrength}</span>
                      <span className={`text-[7px] font-system px-1.5 py-0.5 rounded border ${meetsMana ? 'border-purple-200 dark:border-neon-purple/30 text-purple-600 dark:text-neon-purple bg-purple-50 dark:bg-purple-900/30' : 'border-slate-100 dark:border-white/5 text-slate-300 dark:text-slate-700'}`}>MP {elite.manaCost}</span>
                    </div>
                  </div>
                  
                  {!exists && (
                    <button 
                      onClick={() => handleEliteArise(elite)}
                      disabled={!canArise || isProcessing}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-[10px] transition-all active:scale-90 ${canArise ? 'metallic-gradient-purple text-white shadow-lg' : 'bg-slate-100 dark:bg-white/5 text-slate-300 dark:text-slate-800 border border-slate-100 dark:border-white/5'}`}
                    >
                      {isProcessing ? '...' : 'ARISE'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-[10px] text-slate-400 dark:text-slate-500 font-system mb-4 tracking-[0.3em] font-black uppercase px-1">The Legion</h2>
        {army.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 dark:bg-void border border-dashed border-slate-200 dark:border-purple-900/20 text-slate-400 dark:text-slate-700 text-[10px] font-system uppercase tracking-widest rounded-2xl">Void currenty empty.</div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {army.map((shadow) => (
              <div key={shadow.id} className="glass-card p-5 rounded-2xl border-l-4 border-purple-600 dark:border-neon-purple relative group transition-all hover:shadow-xl">
                <div className="absolute top-4 right-4 flex gap-3">
                   <span className="text-[8px] font-system font-black text-purple-300 dark:text-neon-purple uppercase tracking-tighter">LV {shadow.level}</span>
                   <button onClick={() => dismissShadow(shadow.id)} className="text-[10px] text-red-200 hover:text-red-500 transition-colors">✕</button>
                </div>
                <div className="flex justify-between items-center">
                   <div className="pr-12">
                      <h3 className="text-md font-black text-slate-900 dark:text-white italic tracking-widest uppercase">{shadow.name}</h3>
                      <div className="text-[8px] text-slate-400 dark:text-slate-500 font-mono mt-1 uppercase">Source: {shadow.extractedFrom}</div>
                   </div>
                   <div className="w-12 h-12 rounded-2xl bg-slate-900 dark:bg-purple-950 flex items-center justify-center shadow-lg border border-purple-800/30">
                     <span className="text-lg font-system text-white dark:text-neon-purple font-black">S</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArmyPage;
