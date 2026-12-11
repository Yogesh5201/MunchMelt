import React, { useState } from 'react';
import { WorldInfo, GameLevel, PlayerProfile } from '../types/game';
import { WORLDS_DATA, LEVELS_DATA } from '../utils/levelsData';
import { soundEngine } from '../utils/audio';
import { ArrowLeft, Star, Lock, ChevronRight, Play } from 'lucide-react';

interface WorldMapModalProps {
  profile: PlayerProfile;
  totalStars: number;
  onSelectLevel: (level: GameLevel) => void;
  onBack: () => void;
}

export const WorldMapModal: React.FC<WorldMapModalProps> = ({
  profile,
  totalStars,
  onSelectLevel,
  onBack,
}) => {
  const [selectedWorldId, setSelectedWorldId] = useState<number>(1);

  const selectedWorld = WORLDS_DATA.find((w) => w.id === selectedWorldId) || WORLDS_DATA[0];
  const worldLevels = LEVELS_DATA.filter((l) => l.worldId === selectedWorldId);

  const isWorldUnlocked = (world: WorldInfo) => totalStars >= world.unlockStarsRequired;

  const isLevelUnlocked = (level: GameLevel) => {
    if (!isWorldUnlocked(selectedWorld)) return false;
    if (level.id === 1) return true;
    // Unlocked if previous level has >= 1 star
    const prevLevelStars = profile.levelStars[level.id - 1] || 0;
    return prevLevelStars > 0;
  };

  const handleLevelClick = (level: GameLevel) => {
    if (!isLevelUnlocked(level)) {
      soundEngine.playTap();
      return;
    }
    soundEngine.playTap();
    onSelectLevel(level);
  };

  return (
    <div className="relative w-full h-full flex flex-col p-4 bg-gradient-to-b from-stone-950 via-slate-950 to-stone-950 text-white select-none overflow-y-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-3 pt-2">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              soundEngine.playTap();
              onBack();
            }}
            className="p-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-white"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-xl font-black text-white">World Adventures</h2>
            <p className="text-xs text-amber-400 font-bold">25 Handcrafted Puzzles</p>
          </div>
        </div>

        {/* Total Stars Pill */}
        <div className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/50 text-amber-300 font-black text-xs shadow">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          <span>{totalStars} / 75</span>
        </div>
      </div>

      {/* World Selector Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none mb-3">
        {WORLDS_DATA.map((w) => {
          const unlocked = isWorldUnlocked(w);
          const isSelected = selectedWorldId === w.id;

          return (
            <button
              key={w.id}
              onClick={() => {
                soundEngine.playTap();
                setSelectedWorldId(w.id);
              }}
              className={`flex-shrink-0 px-3.5 py-2 rounded-2xl font-bold text-xs flex items-center space-x-1.5 transition-all ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 shadow-md font-black scale-105'
                  : 'bg-stone-900/90 text-stone-300 border border-stone-800 hover:border-amber-700/50'
              }`}
            >
              {!unlocked && <Lock size={12} className="opacity-70" />}
              <span>{w.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected World Header Card */}
      <div
        className={`relative overflow-hidden rounded-3xl p-4 mb-4 bg-gradient-to-r ${selectedWorld.bannerGradient} border border-white/20 shadow-xl`}
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-black uppercase tracking-wider bg-black/40 px-2.5 py-0.5 rounded-full text-white/90">
              World {selectedWorld.id}
            </span>
            <span className="text-xs font-bold text-white/80">
              {selectedWorld.hindiName}
            </span>
          </div>
          <h3 className="text-2xl font-black text-white">{selectedWorld.name}</h3>
          <p className="text-xs text-white/90 font-medium mt-0.5">{selectedWorld.tagline}</p>
          <p className="text-[11px] text-white/75 mt-2 leading-relaxed">{selectedWorld.description}</p>
        </div>

        {!isWorldUnlocked(selectedWorld) && (
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center z-20">
            <Lock size={32} className="text-amber-400 mb-2" />
            <h4 className="font-black text-base text-white">World Locked</h4>
            <p className="text-xs text-amber-300 font-bold mt-1">
              Collect {selectedWorld.unlockStarsRequired} Stars to enter (You have {totalStars})
            </p>
          </div>
        )}
      </div>

      {/* Levels List in Selected World */}
      <div className="flex-1 space-y-2.5 pb-6">
        {worldLevels.map((lvl) => {
          const unlocked = isLevelUnlocked(lvl);
          const starsEarned = profile.levelStars[lvl.id] || 0;

          return (
            <div
              key={lvl.id}
              onClick={() => handleLevelClick(lvl)}
              className={`rounded-2xl p-3.5 border transition-all select-none ${
                unlocked
                  ? 'bg-stone-900/90 hover:bg-stone-800/90 border-amber-900/40 hover:border-amber-500/60 shadow cursor-pointer active:scale-[0.98]'
                  : 'bg-stone-950/40 border-stone-800/40 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow ${
                      unlocked
                        ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950'
                        : 'bg-stone-800 text-stone-500'
                    }`}
                  >
                    {unlocked ? lvl.levelNumber : <Lock size={16} />}
                  </div>

                  <div>
                    <h4 className="font-black text-sm text-white">{lvl.title}</h4>
                    <p className="text-[11px] text-stone-300 line-clamp-1">
                      {lvl.description}
                    </p>
                  </div>
                </div>

                {/* Stars Display & Play Arrow */}
                <div className="flex flex-col items-end space-y-1">
                  <div className="flex items-center space-x-0.5">
                    {[1, 2, 3].map((starIdx) => (
                      <Star
                        key={starIdx}
                        size={14}
                        className={
                          starIdx <= starsEarned
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-stone-700'
                        }
                      />
                    ))}
                  </div>

                  {unlocked && (
                    <span className="text-[10px] font-black text-amber-400 flex items-center">
                      Play <ChevronRight size={12} className="ml-0.5" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
