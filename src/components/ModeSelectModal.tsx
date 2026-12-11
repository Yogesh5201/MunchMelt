import React from 'react';
import { GameMode, PlayerProfile } from '../types/game';
import { soundEngine } from '../utils/audio';
import { Play, ArrowLeft, Clock, Calendar, Infinity as InfinityIcon, Sparkles } from 'lucide-react';

interface ModeSelectModalProps {
  profile: PlayerProfile;
  onSelectMode: (mode: GameMode) => void;
  onBack: () => void;
}

export const ModeSelectModal: React.FC<ModeSelectModalProps> = ({
  profile,
  onSelectMode,
  onBack,
}) => {
  const modes: {
    id: GameMode;
    title: string;
    hindiTitle: string;
    desc: string;
    icon: React.ReactNode;
    colorGrad: string;
    highScoreLabel: string;
    highScoreVal: number;
    badge?: string;
  }[] = [
    {
      id: 'classic',
      title: 'Classic Feast',
      hindiTitle: 'क्लासिक दावत',
      desc: 'The original relaxing puzzle. No timers, no pressure. Clear lines until the board fills up.',
      icon: <Sparkles size={24} className="text-amber-300" />,
      colorGrad: 'from-amber-600 to-orange-600',
      highScoreLabel: 'Best Score',
      highScoreVal: profile.stats.highScoreClassic,
      badge: 'Relaxing',
    },
    {
      id: 'timeAttack',
      title: 'Time Rush (2:00)',
      hindiTitle: 'समय चुनौती',
      desc: 'Sizzling speed rush! Race against the clock. Every cleared line adds +5 seconds fresh batch time.',
      icon: <Clock size={24} className="text-orange-300" />,
      colorGrad: 'from-orange-600 to-red-600',
      highScoreLabel: 'Record',
      highScoreVal: profile.stats.highScoreTimeAttack,
      badge: 'High Octane',
    },
    {
      id: 'daily',
      title: 'Daily Challenge',
      hindiTitle: 'दैनिक पहेली',
      desc: 'A unique handcrafted daily puzzle for today. Complete the goal to win a huge coin jackpot.',
      icon: <Calendar size={24} className="text-emerald-300" />,
      colorGrad: 'from-emerald-700 to-teal-700',
      highScoreLabel: 'Target',
      highScoreVal: 2500,
      badge: 'Daily Gift',
    },
    {
      id: 'endless',
      title: 'Endless Mithai',
      hindiTitle: 'अनंत मिष्ठान',
      desc: 'Spicy escalation! Levels up every 1,000 points, spawning golden multiplier food blocks.',
      icon: <InfinityIcon size={24} className="text-purple-300" />,
      colorGrad: 'from-purple-700 to-indigo-700',
      highScoreLabel: 'Best Score',
      highScoreVal: profile.stats.highScoreEndless,
      badge: 'Hardcore',
    },
  ];

  const handlePick = (mode: GameMode) => {
    soundEngine.playTap();
    onSelectMode(mode);
  };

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
          <h2 className="text-xl font-black text-white">Select Game Mode</h2>
          <p className="text-xs text-amber-400 font-bold">Pick your flavor of challenge</p>
        </div>
      </div>

      {/* Modes Grid */}
      <div className="flex-1 flex flex-col space-y-3 pb-6">
        {modes.map((m) => (
          <div
            key={m.id}
            onClick={() => handlePick(m.id)}
            className="group relative overflow-hidden rounded-3xl p-4 bg-stone-900/80 hover:bg-stone-800/90 border border-amber-900/40 hover:border-amber-500/50 shadow-lg cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${m.colorGrad} flex items-center justify-center shadow-md`}
                >
                  {m.icon}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-black text-base text-white">{m.title}</h3>
                    {m.badge && (
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {m.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-amber-400/80">
                    {m.hindiTitle}
                  </span>
                </div>
              </div>

              {/* High Score / Record */}
              <div className="text-right">
                <span className="text-[10px] font-bold text-stone-400 block uppercase">
                  {m.highScoreLabel}
                </span>
                <span className="text-sm font-black text-amber-300">
                  {m.highScoreVal.toLocaleString()}
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-300 mt-2 leading-relaxed">
              {m.desc}
            </p>

            <div className="mt-3 flex items-center justify-end">
              <span className="text-xs font-black text-amber-400 group-hover:translate-x-1 transition-transform flex items-center">
                Play Mode <Play size={14} className="ml-1 fill-amber-400" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
