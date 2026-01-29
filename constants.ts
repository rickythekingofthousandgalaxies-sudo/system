
import { Player, Quest, Achievement, Skill, Rank } from './types';

export interface EliteShadowTemplate {
  id: string;
  name: string;
  requiredRank: Rank;
  requiredStrength: number;
  requiredIntelligence?: number;
  manaCost: number;
  description: string;
}

export const ELITE_SHADOWS: EliteShadowTemplate[] = [
  {
    id: 'igris',
    name: 'IGRIS',
    requiredRank: 'B',
    requiredStrength: 40,
    manaCost: 50,
    description: 'The Red Knight. Commander of the Blood-Red Knights.'
  },
  {
    id: 'tank',
    name: 'TANK',
    requiredRank: 'C',
    requiredStrength: 30,
    manaCost: 30,
    description: 'The alpha of the Ice Bears. Massive physical durability.'
  },
  {
    id: 'iron',
    name: 'IRON',
    requiredRank: 'B',
    requiredStrength: 45,
    manaCost: 40,
    description: 'A heavy-armored tank. Defensive specialist.'
  },
  {
    id: 'tusk',
    name: 'TUSK',
    requiredRank: 'A',
    requiredStrength: 20,
    requiredIntelligence: 50,
    manaCost: 100,
    description: 'High Orc Shaman. Master of gravitational and shield magic.'
  },
  {
    id: 'beru',
    name: 'BERU',
    requiredRank: 'S',
    requiredStrength: 80,
    requiredIntelligence: 60,
    manaCost: 200,
    description: 'The Ant King. Unmatched speed and predatory instinct.'
  },
  {
    id: 'bellion',
    name: 'BELLION',
    requiredRank: 'National Level',
    requiredStrength: 120,
    manaCost: 500,
    description: 'The Grand Marshal. The strongest shadow in the Monarch\'s army.'
  }
];

export const INITIAL_PLAYER: Player = {
  name: "NEW PLAYER",
  level: 1,
  rank: 'E',
  exp: 0,
  nextLevelExp: 100,
  hp: 40,
  maxHp: 40,
  mp: 2,
  maxMp: 2,
  fatigue: 0,
  stats: {
    strength: 4,
    agility: 4,
    endurance: 4,
    intelligence: 4,
    willpower: 4,
    discipline: 4,
    spiritualEnergy: 0,
    focus: 4,
  }
};

export const DEFAULT_DAILY_QUESTS: Quest[] = [
  {
    id: 'd1',
    title: 'PHYSICAL CONDITIONING',
    description: '100 push-ups, 100 sit-ups, 100 squats, 10km run.',
    type: 'DAILY',
    difficulty: 'E',
    xpReward: 25,
    statRewards: { strength: 1, endurance: 1 },
    penalty: 'Penalty Zone Activation',
    isCompleted: false,
    isDaily: true,
  },
  {
    id: 'd2',
    title: 'MENTAL FORTIFICATION',
    description: '60 minutes of deep study/reading.',
    type: 'DAILY',
    difficulty: 'E',
    xpReward: 25,
    statRewards: { intelligence: 1, willpower: 1 },
    penalty: 'Discipline Drain',
    isCompleted: false,
    isDaily: true,
  },
  {
    id: 'd3',
    title: 'SPIRITUAL ALIGNMENT',
    description: '15 minutes of meditation.',
    type: 'DAILY',
    difficulty: 'E',
    xpReward: 15,
    statRewards: { spiritualEnergy: 1, discipline: 1 },
    penalty: 'Mana Stagnation',
    isCompleted: false,
    isDaily: true,
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'a1', title: 'IRON WILL', description: '7 day quest streak.', isUnlocked: false, statBoost: { willpower: 5 } },
  { id: 'a2', title: 'APEX FOCUS', description: '100 hours in Focus Mode.', isUnlocked: false, statBoost: { focus: 10 } },
];

export const INITIAL_SKILLS: Skill[] = [
  { id: 's1', name: 'MENTAL RESISTANCE', description: 'Reduces Fatigue gain by 10%.', level: 1, type: 'PASSIVE' },
];

export const STORAGE_KEY = 'SYSTEM_MONARCH_FINAL_V1';
