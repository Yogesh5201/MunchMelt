import { PlayerProfile, PowerUpType } from '../types/game';
import { FOOD_DATABASE } from './foodData';

const STORAGE_KEY = 'munch_melt_player_profile_v1';

export const DEFAULT_PROFILE: PlayerProfile = {
  coins: 250,
  selectedTheme: 'terracotta',
  unlockedThemes: ['terracotta'],
  unlockedFoods: ['gulab_jamun', 'jalebi', 'laddoo', 'barfi', 'samosa', 'dhokla', 'pakora'],
  powerUps: {
    chutneyBlast: 2,
    sweetBomb: 1,
    spiceShuffle: 2,
    goldenPlate: 1,
    extraBite: 1,
    foodMagnet: 1,
  },
  levelStars: {},
  dailyStreak: 0,
  lastDailyClaimDate: null,
  achievementsClaimed: [],
  stats: {
    gamesPlayed: 0,
    totalLinesCleared: 0,
    highScoreClassic: 0,
    highScoreTimeAttack: 0,
    highScoreEndless: 0,
    highestCombo: 0,
    highestStreak: 0,
    totalScoreAllTime: 0,
    powerUpsUsed: 0,
    foodsCollectedCount: {},
  },
  settings: {
    soundVolume: 0.8,
    musicVolume: 0.4,
    hapticsEnabled: true,
    mobileFrameView: false,
  },
};

export function loadProfile(): PlayerProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      powerUps: { ...DEFAULT_PROFILE.powerUps, ...(parsed.powerUps || {}) },
      stats: { ...DEFAULT_PROFILE.stats, ...(parsed.stats || {}) },
      settings: { ...DEFAULT_PROFILE.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: PlayerProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save MunchMelt profile', e);
  }
}

// Check if any foods should be automatically unlocked based on current stats/scores
export function checkFoodUnlocks(profile: PlayerProfile): { updatedProfile: PlayerProfile; newUnlockedFoods: string[] } {
  const newUnlocked: string[] = [];
  const currentUnlocked = new Set(profile.unlockedFoods);

  Object.values(FOOD_DATABASE).forEach((food) => {
    if (!currentUnlocked.has(food.id)) {
      let shouldUnlock = false;

      if (food.unlockRequirementScore) {
        if (profile.stats.highScoreClassic >= food.unlockRequirementScore) {
          shouldUnlock = true;
        }
      }

      if (food.id === 'rasmalai' && profile.stats.totalLinesCleared >= 30) shouldUnlock = true;
      if (food.id === 'momos' && profile.stats.totalLinesCleared >= 50) shouldUnlock = true;
      if (food.id === 'kachori' && profile.stats.highestCombo >= 3) shouldUnlock = true;
      if (food.id === 'pakora' && profile.stats.highestStreak >= 4) shouldUnlock = true;
      if (food.id === 'pav_bhaji' && profile.stats.powerUpsUsed >= 5) shouldUnlock = true;
      if (food.id === 'chole_bhature' && profile.stats.highScoreTimeAttack >= 2000) shouldUnlock = true;
      if (food.id === 'modak' && (profile.levelStars[3] || 0) >= 1) shouldUnlock = true;
      if (food.id === 'vada_pav' && (profile.levelStars[6] || 0) >= 1) shouldUnlock = true;
      if (food.id === 'kulfi' && (profile.levelStars[12] || 0) >= 1) shouldUnlock = true;
      if (food.id === 'falooda' && (profile.levelStars[18] || 0) >= 1) shouldUnlock = true;

      if (shouldUnlock) {
        currentUnlocked.add(food.id);
        newUnlocked.push(food.id);
      }
    }
  });

  if (newUnlocked.length > 0) {
    const updated = {
      ...profile,
      unlockedFoods: Array.from(currentUnlocked),
    };
    saveProfile(updated);
    return { updatedProfile: updated, newUnlockedFoods: newUnlocked };
  }

  return { updatedProfile: profile, newUnlockedFoods: [] };
}
