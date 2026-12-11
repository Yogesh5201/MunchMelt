import React from 'react';
import { GameMode, GameLevel } from '../types/game';
import { soundEngine } from '../utils/audio';
import { RotateCcw, Home, Play, Star, Coins, Award } from 'lucide-react';
import { FoodRenderer } from './FoodRenderer';

interface GameOverModalProps {
  mode: GameMode;
  level: GameLevel | null;
  score: number;
  highScore: number;
  isNewHigh: boolean;
  isVictory: boolean;
  starsEarned: number;
  coinsEarned: number;
  onReplay: () => void;
  onNextLevel?: () => void;
  onHome: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  mode,
  level,
  score,
  highScore,
  isNewHigh,
  isVictory,
  starsEarned,
  coinsEarned,
  onReplay,
  onNextLevel,
  onHome,
}) => {
  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-xs rounded-3xl bg-gradient-to-b from-stone-900 via-amber-950/50 to-stone-900 border-2 border-amber-500/50 p-6 shadow-2xl text-white select-none text-center animate-in zoom-in-95 duration-200">
        {/* Top Avatar Illustration */}
        <div className="w-20 h-20 mx-auto -mt-1 mb-2 flex items-center justify-center animate-bounce">
          <FoodRenderer foodId={isVictory ? 'jalebi' : 'gulab_jamun'} size={68} />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-black text-white">
          {isVictory ? 'Sweet Victory!' : 'Tawa is Full!'}
        </h3>
        <p className="text-xs text-amber-300 font-bold mb-4">
          {isVictory
            ? 'Deliciously completed!'
            : 'No more pieces fit on the board.'}
        </p>

        {/* Challenge Mode Stars */}
        {mode === 'challenge' && level && (
          <div className="flex items-center justify-center space-x-2 mb-4">
            {[1, 2, 3].map((starIdx) => (
              <Star
                key={starIdx}
                size={28}
                className={`transition-all ${
                  starIdx <= starsEarned
                    ? 'text-amber-400 fill-amber-400 animate-spin-slow scale-110 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]'
                    : 'text-stone-700'
                }`}
              />
            ))}
          </div>
        )}

        {/* Score & Coin Breakdown Card */}
        <div className="p-3.5 rounded-2xl bg-stone-900/90 border border-amber-900/40 mb-5 space-y-2 text-center">
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">
              Final Score
            </span>
            <div className="flex items-center justify-center space-x-1.5">
              <span className="text-3xl font-black text-white">
                {score.toLocaleString()}
              </span>
              {isNewHigh && (
                <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 animate-pulse">
                  NEW RECORD!
                </span>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-stone-800 flex items-center justify-around text-xs">
            <div>
              <span className="text-[10px] text-stone-400 font-medium block">
                Best Score
              </span>
              <span className="font-black text-amber-200">
                {highScore.toLocaleString()}
              </span>
            </div>

            <div className="border-l border-stone-800 pl-4">
              <span className="text-[10px] text-stone-400 font-medium block">
                Coins Won
              </span>
              <div className="flex items-center justify-center space-x-1 font-black text-amber-300">
                <Coins size={12} className="fill-amber-400 text-amber-400" />
                <span>+{coinsEarned}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          {isVictory && onNextLevel && (
            <button
              onClick={() => {
                soundEngine.playTap();
                onNextLevel();
              }}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm flex items-center justify-center space-x-2 shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              <Play size={18} className="fill-slate-950" />
              <span>NEXT LEVEL</span>
            </button>
          )}

          <button
            onClick={() => {
              soundEngine.playTap();
              onReplay();
            }}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center space-x-2 shadow-lg transition-transform active:scale-95 cursor-pointer"
          >
            <RotateCcw size={18} />
            <span>PLAY AGAIN</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playTap();
              onHome();
            }}
            className="w-full py-2.5 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-400 hover:text-white font-bold text-xs flex items-center justify-center space-x-2 transition-transform active:scale-95 cursor-pointer"
          >
            <Home size={15} />
            <span>Main Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
};
