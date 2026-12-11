import React, { useState, useEffect } from 'react';
import { Screen, GameMode, GameLevel, PlayerProfile } from './types/game';
import { loadProfile, saveProfile, checkFoodUnlocks } from './utils/storage';
import { soundEngine } from './utils/audio';
import { LEVELS_DATA, INITIAL_ACHIEVEMENTS } from './utils/levelsData';

// Screens
import { SplashScreen } from './components/SplashScreen';
import { MainMenu } from './components/MainMenu';
import { ModeSelectModal } from './components/ModeSelectModal';
import { WorldMapModal } from './components/WorldMapModal';
import { FoodCollectionModal } from './components/FoodCollectionModal';
import { ShopModal } from './components/ShopModal';
import { AchievementsModal } from './components/AchievementsModal';
import { StatsModal } from './components/StatsModal';
import { SettingsModal } from './components/SettingsModal';
import { DailyRewardModal } from './components/DailyRewardModal';
import { GameScreen } from './components/GameScreen';

export function App() {
  const [profile, setProfile] = useState<PlayerProfile>(() => loadProfile());
  const [screen, setScreen] = useState<Screen>('splash');
  const [activeMode, setActiveMode] = useState<GameMode>('classic');
  const [activeLevel, setActiveLevel] = useState<GameLevel | null>(null);
  const [showDailyModal, setShowDailyModal] = useState<boolean>(false);

  // Initialize sound settings on mount
  useEffect(() => {
    soundEngine.setVolumes(profile.settings.soundVolume, profile.settings.musicVolume);
  }, []);

  const handleUpdateProfile = (updated: PlayerProfile) => {
    setProfile(updated);
    saveProfile(updated);
  };

  // Total stars calculated across all levels
  const totalStars = Object.values(profile.levelStars).reduce((sum, s) => sum + s, 0);

  // Daily gift check
  const today = new Date().toISOString().split('T')[0];
  const hasUnclaimedDaily = profile.lastDailyClaimDate !== today;

  // Unclaimed achievements check
  const hasUnclaimedAchievements = INITIAL_ACHIEVEMENTS.some((ach) => {
    let current = 0;
    if (ach.id === 'first_bite') current = profile.stats.totalLinesCleared;
    if (ach.id === 'double_dip') current = profile.stats.highestCombo >= 2 ? 1 : 0;
    if (ach.id === 'triple_treat') current = profile.stats.highestCombo >= 3 ? 1 : 0;
    if (ach.id === 'combo_king') current = profile.stats.highestStreak;
    if (ach.id === 'sweet_tooth') current = profile.stats.gamesPlayed * 10;
    if (ach.id === 'chaat_lover') current = profile.stats.totalLinesCleared;
    if (ach.id === 'line_master_100') current = profile.stats.totalLinesCleared;
    if (ach.id === 'power_hungry') current = profile.stats.powerUpsUsed;
    if (ach.id === 'high_roller_classic') current = profile.stats.highScoreClassic;
    if (ach.id === 'time_dasher') current = profile.stats.highScoreTimeAttack;
    if (ach.id === 'world1_master') current = totalStars;
    if (ach.id === 'collector_beginner') current = profile.unlockedFoods.length;

    const completed = current >= ach.maxProgress;
    const claimed = profile.achievementsClaimed.includes(ach.id);
    return completed && !claimed;
  });

  // Launch into a game
  const startGame = (mode: GameMode, level: GameLevel | null = null) => {
    setActiveMode(mode);
    setActiveLevel(level);
    setScreen('game');
  };

  // Render current screen
  const renderScreenContent = () => {
    switch (screen) {
      case 'splash':
        return <SplashScreen onStart={() => setScreen('menu')} />;

      case 'menu':
        return (
          <MainMenu
            profile={profile}
            totalStars={totalStars}
            hasUnclaimedDaily={hasUnclaimedDaily}
            hasUnclaimedAchievements={hasUnclaimedAchievements}
            onNavigate={(nextScreen) => setScreen(nextScreen)}
            onQuickStart={(mode) => startGame(mode)}
            onOpenDaily={() => setShowDailyModal(true)}
          />
        );

      case 'modeSelect':
        return (
          <ModeSelectModal
            profile={profile}
            onSelectMode={(mode) => startGame(mode)}
            onBack={() => setScreen('menu')}
          />
        );

      case 'worldMap':
        return (
          <WorldMapModal
            profile={profile}
            totalStars={totalStars}
            onSelectLevel={(lvl) => startGame('challenge', lvl)}
            onBack={() => setScreen('menu')}
          />
        );

      case 'collection':
        return (
          <FoodCollectionModal
            profile={profile}
            onBack={() => setScreen('menu')}
          />
        );

      case 'shop':
        return (
          <ShopModal
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={() => setScreen('menu')}
          />
        );

      case 'achievements':
        return (
          <AchievementsModal
            profile={profile}
            totalStars={totalStars}
            onUpdateProfile={handleUpdateProfile}
            onBack={() => setScreen('menu')}
          />
        );

      case 'stats':
        return (
          <StatsModal
            profile={profile}
            totalStars={totalStars}
            onBack={() => setScreen('menu')}
          />
        );

      case 'settings':
        return (
          <SettingsModal
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBack={() => setScreen('menu')}
          />
        );

      case 'game':
        return (
          <GameScreen
            mode={activeMode}
            level={activeLevel}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onBackToMenu={() => setScreen('menu')}
            onNextLevel={() => {
              if (activeLevel) {
                const nextLevel = LEVELS_DATA.find((l) => l.id === activeLevel.id + 1);
                if (nextLevel) {
                  startGame('challenge', nextLevel);
                } else {
                  setScreen('worldMap');
                }
              }
            }}
          />
        );

      default:
        return <SplashScreen onStart={() => setScreen('menu')} />;
    }
  };

  const isMobileFrame = profile.settings.mobileFrameView;

  return (
    <div className="w-screen h-[100dvh] max-h-[100dvh] flex items-center justify-center bg-stone-950 overflow-hidden font-game">
      {/* Container: If mobileFrame is active, wrap in sleek smartphone bezel */}
      {isMobileFrame ? (
        <div className="relative w-[390px] h-[844px] max-h-[96dvh] rounded-[48px] p-3 bg-stone-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_30px_rgba(245,158,11,0.2)] border-4 border-stone-700 flex flex-col overflow-hidden">
          {/* Dynamic Island / Notch */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-50 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-stone-800 mr-2" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-950/80" />
          </div>

          {/* Screen Content inside Bezel */}
          <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-slate-950">
            {renderScreenContent()}
          </div>
        </div>
      ) : (
        /* Full Responsive View (Fits any mobile screen natively or scales centered on desktop) */
        <div className="relative w-full h-full max-h-[100dvh] max-w-md mx-auto overflow-hidden bg-slate-950 shadow-2xl flex flex-col">
          {renderScreenContent()}
        </div>
      )}

      {/* Daily Reward Modal Overlay */}
      {showDailyModal && (
        <DailyRewardModal
          profile={profile}
          onClaim={(updated) => {
            handleUpdateProfile(updated);
            setShowDailyModal(false);
          }}
          onClose={() => setShowDailyModal(false)}
        />
      )}
    </div>
  );
}

export default App;
