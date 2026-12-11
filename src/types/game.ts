export type GameMode = 'classic' | 'timeAttack' | 'daily' | 'challenge' | 'endless';

export type Screen = 
  | 'splash'
  | 'menu'
  | 'modeSelect'
  | 'worldMap'
  | 'game'
  | 'collection'
  | 'shop'
  | 'achievements'
  | 'stats'
  | 'settings';

export type FoodCategory = 'sweet' | 'snack' | 'chaat' | 'dessert';
export type FoodRarity = 'common' | 'delicacy' | 'royal' | 'legendary';

export interface FoodItem {
  id: string;
  name: string;
  hindiName: string;
  category: FoodCategory;
  rarity: FoodRarity;
  region: string;
  description: string;
  flavorProfile: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  unlockCondition: string;
  unlockRequirementScore?: number;
}

export type BoardThemeId = 'terracotta' | 'royal_brass' | 'marigold' | 'ivory_palace';

export interface BoardTheme {
  id: BoardThemeId;
  name: string;
  description: string;
  cost: number;
  bgGradient: string;
  gridBg: string;
  cellBorder: string;
  cellEmptyBg: string;
  accentGlow: string;
}

export interface GridCell {
  foodId: string | null;
  clearing?: boolean;
  clearProgress?: number;
  isObstacle?: boolean;
  obstacleType?: 'pot' | 'ice';
  obstacleHp?: number;
  isBonus?: boolean;
  bonusMultiplier?: number;
}

export interface BlockPiece {
  id: string;
  shape: number[][]; // 2D matrix e.g. [[1,1],[1,1]]
  foodId: string;
  width: number;
  height: number;
  color: string;
}

export type PowerUpType = 
  | 'chutneyBlast' 
  | 'sweetBomb' 
  | 'spiceShuffle' 
  | 'goldenPlate' 
  | 'extraBite' 
  | 'foodMagnet';

export interface PowerUpInfo {
  type: PowerUpType;
  name: string;
  hindiName: string;
  description: string;
  icon: string;
  cost: number;
  color: string;
}

export interface LevelObjective {
  type: 'score' | 'lines' | 'foodClear' | 'breakObstacles';
  target: number;
  targetFoodId?: string;
  current: number;
}

export interface GameLevel {
  id: number;
  worldId: number;
  worldName: string;
  levelNumber: number;
  title: string;
  description: string;
  movesAllowed?: number;
  timeAllowedSeconds?: number;
  objectives: LevelObjective[];
  initialObstacles?: { row: number; col: number; type: 'pot' | 'ice'; hp: number }[];
  starScores: [number, number, number];
  rewardCoins: number;
}

export interface WorldInfo {
  id: number;
  name: string;
  hindiName: string;
  tagline: string;
  description: string;
  bannerGradient: string;
  accentColor: string;
  levelsCount: number;
  unlockStarsRequired: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  currentProgress: number;
  maxProgress: number;
  rewardCoins: number;
  completed: boolean;
  claimed: boolean;
}

export interface PlayerStats {
  gamesPlayed: number;
  totalLinesCleared: number;
  highScoreClassic: number;
  highScoreTimeAttack: number;
  highScoreEndless: number;
  highestCombo: number;
  highestStreak: number;
  totalScoreAllTime: number;
  powerUpsUsed: number;
  foodsCollectedCount: Record<string, number>;
}

export interface PlayerProfile {
  coins: number;
  selectedTheme: BoardThemeId;
  unlockedThemes: BoardThemeId[];
  unlockedFoods: string[];
  powerUps: Record<PowerUpType, number>;
  levelStars: Record<number, number>; // levelId -> stars (1-3)
  dailyStreak: number;
  lastDailyClaimDate: string | null; // YYYY-MM-DD
  achievementsClaimed: string[];
  stats: PlayerStats;
  settings: {
    soundVolume: number;
    musicVolume: number;
    hapticsEnabled: boolean;
    mobileFrameView: boolean;
  };
}

export interface FloatingScore {
  id: string;
  text: string;
  x: number;
  y: number;
  color: string;
  scale: number;
  subText?: string;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  shape: 'circle' | 'sparkle' | 'shard';
}
