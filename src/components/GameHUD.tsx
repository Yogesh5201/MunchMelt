import React from 'react';
import { GameMode, GameLevel } from '../types/game';
import { Pause, Flame, Coins, Clock, Trophy } from 'lucide-react';

interface GameHUDProps {
  mode: GameMode;
  level: GameLevel | null;
  score: number;
  highScore: number;
  streak: number;
  movesLeft?: number;
  timeLeftSeconds?: number;
  coins: number;
  onPause: () => void;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  mode,
  level,
  score,
  highScore,
  streak,
  movesLeft,
  timeLeftSeconds,
  coins,
  onPause,
}) => {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const getModeTitle = () => {
    if (mode === 'challenge' && level) {
      return `W${level.worldId} • L${level.levelNumber}`;
    }
    if (mode === 'classic') return 'Classic';
    if (mode === 'timeAttack') return 'Time Rush';
    if (mode === 'daily') return 'Daily';
    if (mode === 'endless') return 'Endless';
    return 'MunchMelt';
  };

  return (
    <div className="w-full max-w-[420px] mx-auto px-3 pt-2 pb-1 select-none shrink-0">
      <div className="flex items-center justify-between">
        {/* Left: Pause + Mode Pill */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={onPause}
            className="w-8 h-8 rounded-full bg-stone-900/90 hover:bg-stone-800 border border-amber-600/50 flex items-center justify-center text-amber-300 transition-transform active:scale-90 shadow-md cursor-pointer"
            title="Pause Game"
          >
            <Pause size={15} />
          </button>

          <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-stone-900/80 border border-amber-900/40 text-amber-300/90">
            {getModeTitle()}
          </span>

          {/* Time or Moves Left */}
          {mode === 'timeAttack' && timeLeftSeconds !== undefined && (
            <div
              className={`flex items-center space-x-1 px-2 py-0.5 rounded-full font-black text-xs shadow-inner ${
                timeLeftSeconds <= 15
                  ? 'bg-red-600 text-white animate-pulse'
                  : 'bg-orange-950/80 text-orange-300 border border-orange-500/40'
              }`}
            >
              <Clock size={11} />
              <span>{formatTime(timeLeftSeconds)}</span>
            </div>
          )}

          {mode === 'challenge' && movesLeft !== undefined && (
            <div
              className={`px-2 py-0.5 rounded-full font-black text-xs ${
                movesLeft <= 5
                  ? 'bg-red-600 text-white animate-bounce'
                  : 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
              }`}
            >
              <span>{movesLeft} Moves</span>
            </div>
          )}
        </div>

        {/* Center: Hero Score Counter with Trophy Best */}
        <div className="flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-white leading-none tracking-tight drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)]">
            {score.toLocaleString()}
          </span>
          <div className="flex items-center space-x-1 text-[9px] font-bold text-amber-400/80 mt-0.5">
            <Trophy size={9} className="text-amber-400" />
            <span>BEST: {Math.max(score, highScore).toLocaleString()}</span>
          </div>
        </div>

        {/* Right: Streak Flame & Coins */}
        <div className="flex items-center space-x-1.5">
          {streak > 1 && (
            <div className="flex items-center space-x-0.5 px-2 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 font-black text-[10px] animate-pulse shadow-md">
              <Flame size={12} className="fill-slate-950" />
              <span>{streak}x</span>
            </div>
          )}

          <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-950/80 border border-amber-500/50 text-amber-300 font-black text-xs shadow-inner">
            <Coins size={13} className="text-amber-400 fill-amber-400" />
            <span>{coins.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
