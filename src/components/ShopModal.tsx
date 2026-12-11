import React, { useState } from 'react';
import { PlayerProfile, PowerUpType, BoardThemeId } from '../types/game';
import { POWER_UPS_CONFIG } from '../utils/levelsData';
import { BOARD_THEMES } from '../utils/foodData';
import { soundEngine } from '../utils/audio';
import { ArrowLeft, ShoppingBag, Coins, Check, Sparkles } from 'lucide-react';

interface ShopModalProps {
  profile: PlayerProfile;
  onUpdateProfile: (updated: PlayerProfile) => void;
  onBack: () => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'powerups' | 'themes'>('powerups');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 2000);
  };

  const buyPowerUp = (type: PowerUpType, amount: number, cost: number) => {
    if (profile.coins < cost) {
      soundEngine.playTap();
      showToast('Not enough Mithai Coins! Clear lines to earn more.');
      return;
    }

    soundEngine.playCoin();
    const updated: PlayerProfile = {
      ...profile,
      coins: profile.coins - cost,
      powerUps: {
        ...profile.powerUps,
        [type]: (profile.powerUps[type] || 0) + amount,
      },
    };
    onUpdateProfile(updated);
    showToast(`Purchased +${amount} ${type}!`);
  };

  const buyOrEquipTheme = (themeId: BoardThemeId) => {
    const theme = BOARD_THEMES[themeId];
    if (!theme) return;

    const alreadyUnlocked = profile.unlockedThemes.includes(themeId);

    if (alreadyUnlocked) {
      soundEngine.playTap();
      const updated: PlayerProfile = {
        ...profile,
        selectedTheme: themeId,
      };
      onUpdateProfile(updated);
      showToast(`Equipped ${theme.name}!`);
      return;
    }

    if (profile.coins < theme.cost) {
      soundEngine.playTap();
      showToast(`Need ${theme.cost} coins to unlock this Royal Theme!`);
      return;
    }

    soundEngine.playCoin();
    const updated: PlayerProfile = {
      ...profile,
      coins: profile.coins - theme.cost,
      unlockedThemes: [...profile.unlockedThemes, themeId],
      selectedTheme: themeId,
    };
    onUpdateProfile(updated);
    showToast(`Unlocked & equipped ${theme.name}!`);
  };

  return (
    <div className="relative w-full h-full flex flex-col p-4 bg-gradient-to-b from-stone-950 via-slate-950 to-stone-950 text-white select-none overflow-y-auto">
      {/* Toast Notification */}
      {feedbackMsg && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-2xl bg-amber-500 text-slate-950 font-black text-xs shadow-2xl z-50 animate-bounce">
          {feedbackMsg}
        </div>
      )}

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
            <h2 className="text-xl font-black text-white">Bazaar Shop</h2>
            <p className="text-xs text-amber-400 font-bold">Power-ups & Royal Board Themes</p>
          </div>
        </div>

        {/* Coin Balance */}
        <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 font-black text-xs shadow">
          <Coins size={14} className="text-amber-400 fill-amber-400" />
          <span>{profile.coins.toLocaleString()}</span>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex rounded-2xl bg-stone-900 p-1 mb-4 border border-stone-800">
        <button
          onClick={() => {
            soundEngine.playTap();
            setActiveTab('powerups');
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'powerups'
              ? 'bg-amber-500 text-slate-950 font-black shadow'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          Special Power-ups
        </button>
        <button
          onClick={() => {
            soundEngine.playTap();
            setActiveTab('themes');
          }}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'themes'
              ? 'bg-amber-500 text-slate-950 font-black shadow'
              : 'text-stone-400 hover:text-white'
          }`}
        >
          Board Thali Themes
        </button>
      </div>

      {/* Power-ups View */}
      {activeTab === 'powerups' && (
        <div className="flex-1 space-y-2.5 pb-6">
          {POWER_UPS_CONFIG.map((p) => {
            const count = profile.powerUps[p.type] || 0;
            return (
              <div
                key={p.type}
                className="rounded-2xl p-3.5 bg-stone-900/80 border border-amber-900/30 flex items-center justify-between shadow"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-stone-800 flex items-center justify-center text-2xl shadow">
                    {p.icon}
                  </div>
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <h4 className="font-black text-sm text-white">{p.name}</h4>
                      <span className="text-[10px] font-bold text-amber-400">
                        ({p.hindiName})
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-300 max-w-[210px] line-clamp-1 mt-0.5">
                      {p.description}
                    </p>
                    <span className="text-[10px] text-stone-400 font-bold block mt-1">
                      In Pantry: <strong className="text-amber-300">{count}</strong>
                    </span>
                  </div>
                </div>

                {/* Buy Button */}
                <button
                  onClick={() => buyPowerUp(p.type, 3, p.cost)}
                  className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs flex items-center space-x-1 shadow transition-transform active:scale-95 cursor-pointer"
                >
                  <Coins size={12} className="fill-slate-950" />
                  <span>{p.cost}</span>
                  <span className="text-[10px] opacity-75 font-normal">(+3)</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Board Themes View */}
      {activeTab === 'themes' && (
        <div className="flex-1 space-y-3 pb-6">
          {Object.values(BOARD_THEMES).map((theme) => {
            const isUnlocked = profile.unlockedThemes.includes(theme.id);
            const isEquipped = profile.selectedTheme === theme.id;

            return (
              <div
                key={theme.id}
                className={`rounded-2xl p-4 border transition-all ${
                  isEquipped
                    ? 'bg-amber-950/40 border-amber-500/80 shadow-[0_0_15px_rgba(251,191,36,0.2)]'
                    : 'bg-stone-900/80 border-stone-800'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-black text-sm text-white">{theme.name}</h4>
                    <p className="text-xs text-stone-300 mt-0.5">{theme.description}</p>
                  </div>

                  {/* Equipped Pill */}
                  {isEquipped && (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 flex items-center space-x-1 shadow">
                      <Check size={12} />
                      <span>Equipped</span>
                    </span>
                  )}
                </div>

                {/* Action button */}
                <div className="flex items-center justify-end mt-3">
                  {!isEquipped && (
                    <button
                      onClick={() => buyOrEquipTheme(theme.id)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center space-x-1 shadow ${
                        isUnlocked
                          ? 'bg-stone-800 hover:bg-stone-700 text-amber-300 border border-amber-600/50'
                          : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950'
                      }`}
                    >
                      {isUnlocked ? (
                        <span>Equip Theme</span>
                      ) : (
                        <>
                          <Coins size={12} className="fill-slate-950" />
                          <span>Unlock for {theme.cost.toLocaleString()}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
