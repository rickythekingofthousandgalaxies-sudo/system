
export type Rank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'National Level';

export interface Stats {
  strength: number;
  agility: number;
  endurance: number;
  intelligence: number;
  willpower: number;
  discipline: number;
  spiritualEnergy: number;
  focus: number;
}

export type QuestType = 'DAILY' | 'WEEKLY' | 'EMERGENCY' | 'CUSTOM' | 'PENALTY';

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: QuestType;
  difficulty: Rank;
  xpReward: number;
  statRewards: Partial<Stats>;
  penalty: string;
  isCompleted: boolean;
  isDaily: boolean;
  lastCompletedAt?: string; // ISO String
}

export interface Player {
  name: string;
  level: number;
  rank: Rank;
  exp: number;
  nextLevelExp: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  fatigue: number;
  stats: Stats;
}

export interface Shadow {
  id: string;
  name: string;
  rank: string;
  extractedFrom: string;
  date: string;
  level: number;
}

export interface Soul {
  id: string;
  title: string;
  difficulty: Rank;
  timestamp: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  isUnlocked: boolean;
  statBoost: Partial<Stats>;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  level: number;
  type: 'PASSIVE' | 'ACTIVE';
}

export interface SystemState {
  player: Player;
  quests: Quest[];
  achievements: Achievement[];
  skills: Skill[];
  army: Shadow[];
  souls: Soul[];
  history: { date: string; message: string }[];
  penaltyMode: boolean;
  relapseCount: number;
  theme: 'light' | 'dark';
}
