
import { useState, useEffect, useCallback } from 'react';
import { SystemState, Player, Quest, Stats, Shadow, Soul } from './types';
import { INITIAL_PLAYER, DEFAULT_DAILY_QUESTS, INITIAL_ACHIEVEMENTS, INITIAL_SKILLS, STORAGE_KEY, ELITE_SHADOWS } from './constants';

export const useSystem = () => {
  const [state, setState] = useState<SystemState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      player: INITIAL_PLAYER,
      quests: DEFAULT_DAILY_QUESTS,
      achievements: INITIAL_ACHIEVEMENTS,
      skills: INITIAL_SKILLS,
      army: [],
      souls: [],
      history: [{ date: new Date().toISOString(), message: "SYSTEM SYNCHRONIZED. PLAYER RECOGNIZED." }],
      penaltyMode: false,
      relapseCount: 0,
      theme: 'light',
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    // Apply theme class to document
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  const addMessage = useCallback((msg: string) => {
    setState(prev => ({
      ...prev,
      history: [{ date: new Date().toISOString(), message: msg }, ...prev.history].slice(0, 50)
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState(prev => {
      const newTheme = prev.theme === 'light' ? 'dark' : 'light';
      addMessage(`SYSTEM PHASE SHIFT: ${newTheme.toUpperCase()} MODE ACTIVATED.`);
      return { ...prev, theme: newTheme };
    });
  }, [addMessage]);

  const changeName = useCallback((newName: string) => {
    setState(prev => ({
      ...prev,
      player: { ...prev.player, name: newName.toUpperCase() }
    }));
    addMessage(`PLAYER NAME RE-REGISTERED: ${newName.toUpperCase()}`);
  }, [addMessage]);

  const levelUp = useCallback((player: Player): Player => {
    const newLevel = player.level + 1;
    const nextExp = Math.floor(player.nextLevelExp * 1.5);
    addMessage(`LEVEL INCREASED. LEVEL ${newLevel} REACHED.`);
    
    const updatedStats = { ...player.stats };
    Object.keys(updatedStats).forEach((key) => {
      (updatedStats as any)[key] += 2;
    });

    const newRank: Player['rank'] = 
      newLevel >= 100 ? 'National Level' :
      newLevel >= 80 ? 'S' :
      newLevel >= 60 ? 'A' :
      newLevel >= 40 ? 'B' :
      newLevel >= 25 ? 'C' :
      newLevel >= 10 ? 'D' : player.rank;

    return {
      ...player,
      level: newLevel,
      rank: newRank,
      exp: 0,
      nextLevelExp: nextExp,
      maxHp: player.maxHp + 20,
      maxMp: player.maxMp + 10,
      hp: player.maxHp + 20,
      mp: player.maxMp + 10,
      stats: updatedStats
    };
  }, [addMessage]);

  const extractShadow = useCallback((shadowName: string, soulId?: string, cost?: number) => {
    setState(prev => {
      let sourceTitle = "MANUAL MANIFESTATION";
      if (soulId) {
        const soul = prev.souls.find(s => s.id === soulId);
        if (soul) sourceTitle = soul.title;
      }
      
      const mpCost = cost !== undefined ? cost : 20;
      if (prev.player.mp < mpCost) {
        addMessage("INSUFFICIENT MANA FOR EXTRACTION.");
        return prev;
      }

      const armyCapacity = prev.player.level * 2;
      if (prev.army.length >= armyCapacity) {
        addMessage("ARMY CAPACITY REACHED. DISMISS SOLDIERS TO ARISE NEW ONES.");
        return prev;
      }

      const isElite = ELITE_SHADOWS.find(s => s.name === shadowName.toUpperCase());

      const newShadow: Shadow = {
        id: Math.random().toString(36).substr(2, 9),
        name: shadowName.toUpperCase(),
        rank: isElite ? isElite.requiredRank : 'SOLDIER',
        extractedFrom: sourceTitle,
        date: new Date().toISOString(),
        level: 1,
      };

      const updatedPlayer = { ...prev.player, mp: prev.player.mp - mpCost };
      const updatedSouls = soulId ? prev.souls.filter(s => s.id !== soulId) : prev.souls;

      addMessage(`"ARISE." ${isElite ? 'ELITE ' : ''}SHADOW EXTRACTED: ${newShadow.name}`);
      return {
        ...prev,
        player: updatedPlayer,
        army: [...prev.army, newShadow],
        souls: updatedSouls
      };
    });
  }, [addMessage]);

  const completeQuest = useCallback((questId: string) => {
    setState(prev => {
      const quest = prev.quests.find(q => q.id === questId);
      if (!quest || quest.isCompleted) return prev;

      let updatedQuests = prev.quests.map(q => 
        q.id === questId ? { ...q, isCompleted: true, lastCompletedAt: new Date().toISOString() } : q
      );

      let updatedPlayer = { ...prev.player };
      
      Object.entries(quest.statRewards).forEach(([stat, value]) => {
        (updatedPlayer.stats as any)[stat] += (value as number);
      });

      updatedPlayer.exp += quest.xpReward;
      if (updatedPlayer.exp >= updatedPlayer.nextLevelExp) {
        updatedPlayer = levelUp(updatedPlayer);
      }

      const newSoul: Soul = {
        id: Math.random().toString(36).substr(2, 9),
        title: quest.title,
        difficulty: quest.difficulty,
        timestamp: new Date().toISOString()
      };

      addMessage(`QUEST COMPLETED: ${quest.title}`);
      
      return { 
        ...prev, 
        player: updatedPlayer, 
        quests: updatedQuests,
        souls: [...prev.souls, newSoul].slice(-10)
      };
    });
  }, [levelUp, addMessage]);

  const addRelapse = useCallback(() => {
    setState(prev => {
      const updatedPlayer = { ...prev.player };
      updatedPlayer.stats.discipline = Math.max(0, updatedPlayer.stats.discipline - 2);
      updatedPlayer.fatigue = Math.min(100, updatedPlayer.fatigue + 10);
      addMessage("RELAPSE DETECTED. DISCIPLINE DECREASED. FATIGUE INCREASED.");
      return { ...prev, player: updatedPlayer, relapseCount: prev.relapseCount + 1 };
    });
  }, [addMessage]);

  const resetDailies = useCallback(() => {
    setState(prev => {
      const uncompletedDailies = prev.quests.filter(q => q.isDaily && !q.isCompleted);
      const isPenalty = uncompletedDailies.length > 0;
      
      if (isPenalty) addMessage("PENALTY ACTIVATED. DAILY OBJECTIVES MISSED.");

      return {
        ...prev,
        penaltyMode: isPenalty,
        quests: prev.quests.map(q => q.isDaily ? { ...q, isCompleted: false } : q)
      };
    });
  }, [addMessage]);

  const addCustomQuest = useCallback((quest: Partial<Quest>) => {
    const newQuest: Quest = {
      id: Math.random().toString(36).substr(2, 9),
      title: (quest.title || 'UNNAMED QUEST').toUpperCase(),
      description: quest.description || '',
      type: quest.type || 'CUSTOM',
      difficulty: quest.difficulty || 'E',
      xpReward: quest.xpReward || 20,
      statRewards: quest.statRewards || {},
      penalty: quest.penalty || 'No direct penalty',
      isCompleted: false,
      isDaily: quest.isDaily || false,
    };
    setState(prev => ({ ...prev, quests: [...prev.quests, newQuest] }));
    addMessage("CUSTOM QUEST ACCEPTED.");
  }, [addMessage]);

  const removeQuest = useCallback((id: string) => {
    setState(prev => ({ ...prev, quests: prev.quests.filter(q => q.id !== id) }));
  }, []);

  const dismissShadow = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      army: prev.army.filter(s => s.id !== id)
    }));
    addMessage("SHADOW RETURNED TO THE VOID.");
  }, [addMessage]);

  return { 
    state, 
    completeQuest, 
    addRelapse, 
    resetDailies, 
    addCustomQuest, 
    removeQuest,
    addMessage,
    changeName,
    extractShadow,
    dismissShadow,
    toggleTheme
  };
};
