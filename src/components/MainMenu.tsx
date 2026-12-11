import React from 'react';
import { PlayerProfile, Screen, GameMode } from '../types/game';
import { soundEngine } from '../utils/audio';
import { FoodRenderer } from './FoodRenderer';
import { 
  Play, 
  Map, 
  BookOpen, 
  ShoppingBag, 
  Trophy, 
  BarChart2, 
  Settings as SettingsIcon, 
  Gift, 
  Coins, 
  Sparkles,
  Flame,
  ChevronRight
} from 'lucide-react';

interface MainMenuProps {
  profile: PlayerProfile;
  totalStars: number;
  hasUnclaimedDaily: boolean;
  hasUnclaimedAchievements: boolean;
  onNavigate: (screen: Screen) => void;
  onQuickStart: (mode: GameMode) => void;
  onOpenDaily: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  profile,
  totalStars,
  hasUnclaimedDaily,
  hasUnclaimedAchievements,
  onNavigate,
  onQuickStart,
  onOpenDaily,
}) => {
  const handleAction = (cb: () => void) => {
    soundEngine.playTap();
    cb();
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-b from-amber-950 via-slate-950 to-stone-950 text-white select-none overflow-y-auto">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between z-10 pt-2 pb-3">
        {/* Logo and Tagline */}
        <div className="flex items-center space-x-2">
          <FoodRenderer foodId="gulab_jamun" size={34} />
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tight bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
              MunchMelt
            </span>
            <span className="text-[10px] text-amber-400/80 font-bold -mt-1">
              Indian Mithai Puzzle
            </span>
          </div>
        </div>

        {/* Right: Coins + Daily Gift + Settings */}
        <div className="flex items-center space-x-2">
          {/* Daily Gift Button */}
          <button
            onClick={() => handleAction(onOpenDaily)}
            className="relative p-2 rounded-xl bg-amber-950/80 hover:bg-amber-900 border border-amber-600/50 text-amber-300 transition-transform active:scale-95 shadow"
            title="Daily Reward"
          >
            <Gift size={18} className={hasUnclaimedDaily ? 'animate-bounce text-amber-400' : ''} />
            {hasUnclaimedDaily && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            )}
          </button>

          {/* Coin Counter */}
          <button
            onClick={() => handleAction(() => onNavigate('shop'))}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-amber-950/80 border border-amber-600/50 hover:border-amber-400 transition-all active:scale-95 shadow"
          >
            <Coins size={16} className="text-amber-400 fill-amber-400" />
            <span className="font-black text-xs text-amber-200">
              {profile.coins.toLocaleString()}
            </span>
          </button>

          {/* Settings */}
          <button
            onClick={() => handleAction(() => onNavigate('settings'))}
            className="p-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700/60 text-stone-300 transition-transform active:scale-95 shadow"
            title="Settings"
          >
            <SettingsIcon size={18} />
          </button>
        </div>
      </div>

      {/* Main Action Hub */}
      <div className="flex-1 flex flex-col justify-center space-y-3.5 my-auto z-10 py-2">
        {/* 1. Classic Mode Hero Banner */}
        <button
          onClick={() => handleAction(() => onQuickStart('classic'))}
          className="relative w-full overflow-hidden rounded-3xl p-4.5 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 hover:from-amber-500 hover:to-orange-500 border-2 border-amber-400/50 shadow-[0_8px_25px_rgba(249,115,22,0.4)] text-left transition-all active:scale-[0.98] group cursor-pointer"
        >
          <div className="absolute -right-4 -bottom-6 opacity-25 group-hover:opacity-40 transition-opacity">
            <FoodRenderer foodId="jalebi" size={130} />
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex flex-col">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-slate-950/60 text-amber-300">
                  Most Popular
                </span>
                <span className="text-xs text-amber-200 font-bold">
                  Best: {profile.stats.highScoreClassic.toLocaleString()}
                </span>
              </div>
              <h2 className="text-2xl font-black text-white tracking-wide">
                Classic Feast
              </h2>
              <p className="text-xs text-amber-100/90 font-medium max-w-[200px] mt-0.5">
                Relax & clear rows and columns with delicious sweets.
              </p>
            </div>

            <div className="w-12 h-12 rounded-2xl bg-white text-orange-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Play size={24} className="fill-orange-600 ml-0.5" />
            </div>
          </div>
        </button>

        {/* 2. Challenge Campaign World Map Button */}
        <button
          onClick={() => handleAction(() => onNavigate('worldMap'))}
          className="relative w-full overflow-hidden rounded-3xl p-4 bg-gradient-to-r from-purple-900/90 via-indigo-950/90 to-purple-950/90 hover:border-purple-500/60 border border-purple-700/40 shadow-xl text-left transition-all active:scale-[0.98] group cursor-pointer"
        >
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center shadow">
                <Map size={22} className="text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <h3 className="text-base font-black text-white">
                    World Adventures
                  </h3>
                  <span className="text-[11px] font-black text-amber-300 flex items-center">
                    ★ {totalStars}/75
                  </span>
                </div>
                <p className="text-xs text-purple-200/80 font-medium">
                  5 Themed Worlds • 25 Handcrafted Levels
                </p>
              </div>
            </div>

            <ChevronRight size={20} className="text-purple-300 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>

        {/* 3. Game Mode Selector Banner */}
        <button
          onClick={() => handleAction(() => onNavigate('modeSelect'))}
          className="relative w-full overflow-hidden rounded-3xl p-4 bg-gradient-to-r from-stone-900 via-amber-950/50 to-stone-900 hover:border-amber-600/60 border border-amber-900/40 shadow-lg text-left transition-all active:scale-[0.98] group cursor-pointer"
        >
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center shadow">
                <Flame size={22} className="text-slate-950 fill-slate-950" />
              </div>
              <div className="flex flex-col">
                <h3 className="text-base font-black text-white">
                  All Game Modes
                </h3>
                <p className="text-xs text-stone-300 font-medium">
                  Time Attack • Daily Challenge • Endless Mode
                </p>
              </div>
            </div>

            <ChevronRight size={20} className="text-amber-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </div>

      {/* Bottom Navigation Grid: Collection, Shop, Achievements, Stats */}
      <div className="grid grid-cols-4 gap-2 pt-2 z-10">
        {/* Food Collection Book */}
        <button
          onClick={() => handleAction(() => onNavigate('collection'))}
          className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 border border-amber-900/30 transition-transform active:scale-95 shadow group"
        >
          <div className="relative mb-1">
            <BookOpen size={20} className="text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-2 text-[9px] font-black px-1 rounded-full bg-amber-500 text-slate-950">
              {profile.unlockedFoods.length}/20
            </span>
          </div>
          <span className="text-[10px] font-bold text-stone-300 truncate">
            Cookbook
          </span>
        </button>

        {/* Bazaar Shop */}
        <button
          onClick={() => handleAction(() => onNavigate('shop'))}
          className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 border border-amber-900/30 transition-transform active:scale-95 shadow group"
        >
          <ShoppingBag size={20} className="text-amber-400 mb-1 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold text-stone-300 truncate">
            Bazaar Shop
          </span>
        </button>

        {/* Achievements */}
        <button
          onClick={() => handleAction(() => onNavigate('achievements'))}
          className="relative flex flex-col items-center justify-center p-2.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 border border-amber-900/30 transition-transform active:scale-95 shadow group"
        >
          <Trophy size={20} className="text-amber-400 mb-1 group-hover:scale-110 transition-transform" />
          {hasUnclaimedAchievements && (
            <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-red-500 animate-ping" />
          )}
          <span className="text-[10px] font-bold text-stone-300 truncate">
            Trophies
          </span>
        </button>

        {/* Statistics */}
        <button
          onClick={() => handleAction(() => onNavigate('stats'))}
          className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 border border-amber-900/30 transition-transform active:scale-95 shadow group"
        >
          <BarChart2 size={20} className="text-amber-400 mb-1 group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-bold text-stone-300 truncate">
            Records
          </span>
        </button>
      </div>
    </div>
  );
};
