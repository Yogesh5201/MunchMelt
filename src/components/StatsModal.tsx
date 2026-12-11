import React from 'react';
import { PlayerProfile } from '../types/game';
import { soundEngine } from '../utils/audio';
import { ArrowLeft, BarChart2, Flame, Award, Zap, Sparkles } from 'lucide-react';

interface StatsModalProps {
  profile: PlayerProfile;
  totalStars: number;
  onBack: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  profile,
  totalStars,
  onBack,
}) => {
  const s = profile.stats;

  const statCards = [
    { label: 'Total Games Played', val: s.gamesPlayed, icon: <Sparkles size={16} /> },
    { label: 'Total Lines Cleared', val: s.totalLinesCleared, icon: <Zap size={16} /> },
    { label: 'Campaign Stars', val: `${totalStars} / 75`, icon: <Award size={16} /> },
    { label: 'Highest Combo', val: s.highestCombo > 0 ? `${s.highestCombo}x` : '1x', icon: <Flame size={16} /> },
    { label: 'Best Melt Streak', val: s.highestStreak > 0 ? `${s.highestStreak} Moves` : '-', icon: <Flame size={16} /> },
    { label: 'Classic Best Score', val: s.highScoreClassic.toLocaleString(), icon: <Award size={16} /> },
    { label: 'Time Attack Best', val: s.highScoreTimeAttack.toLocaleString(), icon: <Award size={16} /> },
    { label: 'Endless Best Score', val: s.highScoreEndless.toLocaleString(), icon: <Award size={16} /> },
    { label: 'Power-ups Used', val: s.powerUpsUsed, icon: <Zap size={16} /> },
  ];

  return (
    <div className="relative w-full h-full flex flex-col p-4 bg-gradient-to-b from-stone-950 via-slate-950 to-stone-950 text-white select-none overflow-y-auto">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-4 pt-2">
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
          <h2 className="text-xl font-black text-white">Player Records</h2>
          <p className="text-xs text-amber-400 font-bold">Your Halwai Legend Career</p>
        </div>
      </div>

      {/* Grid of stats */}
      <div className="grid grid-cols-2 gap-2.5 pb-6">
        {statCards.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-2xl bg-stone-900/80 border border-amber-900/30 flex flex-col justify-between shadow"
          >
            <div className="flex items-center space-x-1.5 text-amber-400 text-xs font-bold mb-1 opacity-80">
              {item.icon}
              <span className="truncate">{item.label}</span>
            </div>
            <span className="text-lg font-black text-white">{item.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
