import React from 'react';
import { soundEngine } from '../utils/audio';
import { Play, RotateCcw, Home, Settings as SettingsIcon } from 'lucide-react';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onSettings: () => void;
  onHome: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  onResume,
  onRestart,
  onSettings,
  onHome,
}) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-xs rounded-3xl bg-gradient-to-b from-stone-900 via-amber-950/40 to-stone-900 border-2 border-amber-500/50 p-6 shadow-2xl text-white select-none text-center animate-in zoom-in-95 duration-150">
        <h3 className="text-2xl font-black text-white mb-1">Game Paused</h3>
        <p className="text-xs text-amber-300 font-bold mb-6">Take a breath, chai is hot!</p>

        <div className="space-y-3">
          {/* Resume */}
          <button
            onClick={() => {
              soundEngine.playTap();
              onResume();
            }}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-sm flex items-center justify-center space-x-2 shadow-lg transition-transform active:scale-95 cursor-pointer"
          >
            <Play size={18} className="fill-slate-950" />
            <span>RESUME FEAST</span>
          </button>

          {/* Restart */}
          <button
            onClick={() => {
              soundEngine.playTap();
              onRestart();
            }}
            className="w-full py-3 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-bold text-xs flex items-center justify-center space-x-2 transition-transform active:scale-95 cursor-pointer"
          >
            <RotateCcw size={16} />
            <span>Restart Game</span>
          </button>

          {/* Settings */}
          <button
            onClick={() => {
              soundEngine.playTap();
              onSettings();
            }}
            className="w-full py-3 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-bold text-xs flex items-center justify-center space-x-2 transition-transform active:scale-95 cursor-pointer"
          >
            <SettingsIcon size={16} />
            <span>Settings</span>
          </button>

          {/* Exit to Menu */}
          <button
            onClick={() => {
              soundEngine.playTap();
              onHome();
            }}
            className="w-full py-3 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-400 hover:text-white font-bold text-xs flex items-center justify-center space-x-2 transition-transform active:scale-95 cursor-pointer"
          >
            <Home size={16} />
            <span>Main Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
};
