import React from 'react';
import { PlayerProfile } from '../types/game';
import { soundEngine } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Gift, Coins, Check, X, Sparkles } from 'lucide-react';
import { FoodRenderer } from './FoodRenderer';

interface DailyRewardModalProps {
  profile: PlayerProfile;
  onClaim: (updated: PlayerProfile) => void;
  onClose: () => void;
}

export const DailyRewardModal: React.FC<DailyRewardModalProps> = ({
  profile,
  onClaim,
  onClose,
}) => {
  const today = new Date().toISOString().split('T')[0];
  const alreadyClaimed = profile.lastDailyClaimDate === today;

  const currentDayIndex = (profile.dailyStreak % 7); // 0 to 6

  const rewards = [
    { day: 1, label: '100 Coins', icon: '💰', coins: 100 },
    { day: 2, label: '+2 Chutney Blast', icon: '🍃', powerUp: 'chutneyBlast', count: 2 },
    { day: 3, label: '250 Coins', icon: '💰', coins: 250 },
    { day: 4, label: '+2 Sweet Bomb', icon: '💣', powerUp: 'sweetBomb', count: 2 },
    { day: 5, label: '500 Coins', icon: '💰', coins: 500 },
    { day: 6, label: '+2 Golden Plate', icon: '✨', powerUp: 'goldenPlate', count: 2 },
    { day: 7, label: '1,000 Coins + Ghewar', icon: '👑', coins: 1000, unlockFood: 'ghewar' },
  ];

  const handleClaimReward = () => {
    if (alreadyClaimed) return;

    soundEngine.playVictory();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
    });

    const reward = rewards[currentDayIndex];
    let updatedCoins = profile.coins + (reward.coins || 0);
    const updatedPowerUps = { ...profile.powerUps };
    if (reward.powerUp) {
      const pKey = reward.powerUp as keyof typeof updatedPowerUps;
      updatedPowerUps[pKey] = (updatedPowerUps[pKey] || 0) + (reward.count || 1);
    }
    const updatedUnlockedFoods = [...profile.unlockedFoods];
    if (reward.unlockFood && !updatedUnlockedFoods.includes(reward.unlockFood)) {
      updatedUnlockedFoods.push(reward.unlockFood);
    }

    const updatedProfile: PlayerProfile = {
      ...profile,
      coins: updatedCoins,
      powerUps: updatedPowerUps,
      unlockedFoods: updatedUnlockedFoods,
      dailyStreak: profile.dailyStreak + 1,
      lastDailyClaimDate: today,
    };

    onClaim(updatedProfile);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-stone-900 via-amber-950/40 to-stone-900 border-2 border-amber-500/50 p-5 shadow-2xl text-white select-none">
        {/* Close Button */}
        <button
          onClick={() => {
            soundEngine.playTap();
            onClose();
          }}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-800 text-stone-400 hover:text-white"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="text-center mt-2 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 mx-auto flex items-center justify-center shadow-lg mb-2">
            <Gift size={28} className="text-slate-950" />
          </div>
          <h3 className="text-2xl font-black text-white">Daily Halwai Gift</h3>
          <p className="text-xs text-amber-300 font-bold">
            Day {currentDayIndex + 1} of 7 • Keep the streak alive!
          </p>
        </div>

        {/* 7-Day Reward Grid */}
        <div className="grid grid-cols-4 gap-2 mb-5">
          {rewards.map((r, idx) => {
            const isPast = idx < currentDayIndex;
            const isToday = idx === currentDayIndex;

            return (
              <div
                key={r.day}
                className={`p-2 rounded-2xl flex flex-col items-center justify-center text-center relative border transition-all ${
                  r.day === 7 ? 'col-span-2' : ''
                } ${
                  isToday && !alreadyClaimed
                    ? 'bg-amber-500/25 border-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)] animate-pulse'
                    : isPast || (isToday && alreadyClaimed)
                    ? 'bg-stone-950/60 border-stone-800 opacity-60'
                    : 'bg-stone-900/80 border-stone-800'
                }`}
              >
                <span className="text-[10px] font-bold text-stone-400 mb-1">
                  Day {r.day}
                </span>

                <span className="text-xl mb-1">{r.icon}</span>

                <span className="text-[10px] font-black text-amber-200 line-clamp-1">
                  {r.label}
                </span>

                {(isPast || (isToday && alreadyClaimed)) && (
                  <div className="absolute inset-0 bg-slate-950/70 rounded-2xl flex items-center justify-center">
                    <Check size={20} className="text-emerald-400 font-bold" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <button
          onClick={handleClaimReward}
          disabled={alreadyClaimed}
          className={`w-full py-3.5 rounded-2xl font-black text-sm tracking-wide shadow-lg transition-all active:scale-95 flex items-center justify-center space-x-2 ${
            alreadyClaimed
              ? 'bg-stone-800 text-stone-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 cursor-pointer shadow-[0_8px_20px_rgba(249,115,22,0.4)]'
          }`}
        >
          {alreadyClaimed ? (
            <span>Claimed Today (Come back tomorrow!)</span>
          ) : (
            <>
              <Sparkles size={18} />
              <span>CLAIM TODAY'S REWARD</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
