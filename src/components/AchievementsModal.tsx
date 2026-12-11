import React from 'react';
import { PlayerProfile, Achievement } from '../types/game';
import { INITIAL_ACHIEVEMENTS } from '../utils/levelsData';
import { soundEngine } from '../utils/audio';
import confetti from 'canvas-confetti';
import { ArrowLeft, Trophy, Coins, CheckCircle2 } from 'lucide-react';

interface AchievementsModalProps {
  profile: PlayerProfile;
  totalStars: number;
  onUpdateProfile: (updated: PlayerProfile) => void;
  onBack: () => void;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  profile,
  totalStars,
  onUpdateProfile,
  onBack,
}) => {
  // Compute progress for each achievement dynamically
  const achievements: Achievement[] = INITIAL_ACHIEVEMENTS.map((ach) => {
    let current = 0;
    if (ach.id === 'first_bite') current = Math.min(1, profile.stats.totalLinesCleared);
    if (ach.id === 'double_dip') current = profile.stats.highestCombo >= 2 ? 1 : 0;
    if (ach.id === 'triple_treat') current = profile.stats.highestCombo >= 3 ? 1 : 0;
    if (ach.id === 'combo_king') current = Math.min(4, profile.stats.highestStreak);
    if (ach.id === 'sweet_tooth') current = Math.min(100, profile.stats.gamesPlayed * 10);
    if (ach.id === 'chaat_lover') current = Math.min(50, profile.stats.totalLinesCleared);
    if (ach.id === 'line_master_100') current = Math.min(100, profile.stats.totalLinesCleared);
    if (ach.id === 'power_hungry') current = Math.min(10, profile.stats.powerUpsUsed);
    if (ach.id === 'high_roller_classic') current = Math.min(3000, profile.stats.highScoreClassic);
    if (ach.id === 'time_dasher') current = Math.min(2000, profile.stats.highScoreTimeAttack);
    if (ach.id === 'world1_master') current = Math.min(15, totalStars);
    if (ach.id === 'collector_beginner') current = Math.min(8, profile.unlockedFoods.length);

    const completed = current >= ach.maxProgress;
    const claimed = profile.achievementsClaimed.includes(ach.id);

    return {
      ...ach,
      currentProgress: current,
      completed,
      claimed,
    };
  });

  const handleClaim = (ach: Achievement) => {
    soundEngine.playCoin();
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
    });

    const updated: PlayerProfile = {
      ...profile,
      coins: profile.coins + ach.rewardCoins,
      achievementsClaimed: [...profile.achievementsClaimed, ach.id],
    };
    onUpdateProfile(updated);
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
            <h2 className="text-xl font-black text-white">Trophies & Feats</h2>
            <p className="text-xs text-amber-400 font-bold">Earn Mithai Coins for Master Clears</p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 font-black text-xs shadow">
          <Trophy size={14} className="text-amber-400" />
          <span>
            {achievements.filter((a) => a.completed).length} / {achievements.length}
          </span>
        </div>
      </div>

      {/* Achievements List */}
      <div className="flex-1 space-y-2.5 pb-6">
        {achievements.map((ach) => {
          const pct = Math.min(100, Math.round((ach.currentProgress / ach.maxProgress) * 100));

          return (
            <div
              key={ach.id}
              className={`rounded-2xl p-3.5 border transition-all ${
                ach.claimed
                  ? 'bg-stone-950/60 border-stone-800/40 opacity-70'
                  : ach.completed
                  ? 'bg-amber-950/40 border-amber-500/60 shadow-[0_0_12px_rgba(251,191,36,0.2)]'
                  : 'bg-stone-900/80 border-stone-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-11 h-11 rounded-xl bg-stone-800 flex items-center justify-center text-2xl shadow">
                    {ach.icon}
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-white">{ach.title}</h4>
                    <p className="text-xs text-stone-300">{ach.description}</p>
                  </div>
                </div>

                {/* Claim or Status Button */}
                <div>
                  {ach.claimed ? (
                    <span className="text-[10px] font-black uppercase text-emerald-400 flex items-center space-x-1">
                      <CheckCircle2 size={12} />
                      <span>Claimed</span>
                    </span>
                  ) : ach.completed ? (
                    <button
                      onClick={() => handleClaim(ach)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs flex items-center space-x-1 shadow-lg animate-pulse transition-transform active:scale-95 cursor-pointer"
                    >
                      <Coins size={12} className="fill-slate-950" />
                      <span>+{ach.rewardCoins}</span>
                    </button>
                  ) : (
                    <div className="flex items-center space-x-1 text-xs font-black text-amber-300">
                      <Coins size={12} className="text-amber-400" />
                      <span>+{ach.rewardCoins}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3 flex items-center space-x-2">
                <div className="flex-1 h-2 rounded-full bg-stone-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-[10px] font-bold text-stone-400 w-12 text-right">
                  {ach.currentProgress}/{ach.maxProgress}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
