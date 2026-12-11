import React from 'react';
import { FoodRenderer } from './FoodRenderer';
import { soundEngine } from '../utils/audio';
import { Play } from 'lucide-react';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  const handleStart = () => {
    soundEngine.playTap();
    soundEngine.startMusic();
    onStart();
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-6 bg-gradient-to-b from-amber-950 via-slate-950 to-amber-950 text-white select-none overflow-hidden">
      {/* Background Decorative Sparkles */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-12 left-8 text-3xl animate-ping">✨</div>
        <div className="absolute top-24 right-10 text-2xl animate-pulse">🌟</div>
        <div className="absolute bottom-32 left-12 text-3xl animate-bounce">🍬</div>
        <div className="absolute bottom-20 right-14 text-2xl animate-pulse">✨</div>
      </div>

      {/* Top Banner / Studio Branding */}
      <div className="pt-8 flex flex-col items-center z-10">
        <span className="text-[11px] font-black uppercase tracking-[0.25em] text-amber-400/90 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/30">
          Indian Mithai & Street Food Puzzle
        </span>
      </div>

      {/* Centerpiece Logo & Hero Food Parade */}
      <div className="flex flex-col items-center my-auto z-10">
        {/* Floating Delicious Food Orbit */}
        <div className="relative w-44 h-44 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-2xl animate-pulse" />
          
          {/* Central Gulab Jamun */}
          <div className="relative z-10 transform scale-125 animate-glow">
            <FoodRenderer foodId="gulab_jamun" size={80} />
          </div>

          {/* Surrounding Orbiting Delights */}
          <div className="absolute top-0 left-4 animate-float">
            <FoodRenderer foodId="jalebi" size={44} />
          </div>
          <div className="absolute top-4 right-0 animate-float" style={{ animationDelay: '0.5s' }}>
            <FoodRenderer foodId="samosa" size={44} />
          </div>
          <div className="absolute bottom-2 left-2 animate-float" style={{ animationDelay: '1s' }}>
            <FoodRenderer foodId="laddoo" size={42} />
          </div>
          <div className="absolute bottom-0 right-4 animate-float" style={{ animationDelay: '1.5s' }}>
            <FoodRenderer foodId="kaju_katli" size={44} />
          </div>
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(245,158,11,0.5)]">
            MunchMelt
          </h1>
          <p className="text-amber-200/80 font-bold text-sm tracking-wide mt-1">
            Melt Delicious Sweets • Score Combos
          </p>
        </div>
      </div>

      {/* Tap to Play Button */}
      <div className="w-full max-w-xs pb-10 z-10 flex flex-col items-center space-y-3">
        <button
          onClick={handleStart}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-lg tracking-wider shadow-[0_10px_25px_rgba(249,115,22,0.5)] transition-all active:scale-95 flex items-center justify-center space-x-2 group cursor-pointer"
        >
          <Play size={22} className="fill-slate-950 group-hover:scale-110 transition-transform" />
          <span>TAP TO FEAST</span>
        </button>

        <span className="text-[11px] text-amber-300/60 font-medium">
          Audio & Haptics Ready • 100% Offline
        </span>
      </div>
    </div>
  );
};
