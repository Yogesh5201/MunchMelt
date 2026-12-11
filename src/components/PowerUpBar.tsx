import React from 'react';
import { PowerUpType } from '../types/game';
import { POWER_UPS_CONFIG } from '../utils/levelsData';
import { X, Sparkles } from 'lucide-react';

interface PowerUpBarProps {
  powerUpCounts: Record<PowerUpType, number>;
  activePowerUp: PowerUpType | null;
  onActivate: (type: PowerUpType) => void;
  onCancel: () => void;
  onBuyQuick: (type: PowerUpType) => void;
}

export const PowerUpBar: React.FC<PowerUpBarProps> = ({
  powerUpCounts,
  activePowerUp,
  onActivate,
  onCancel,
  onBuyQuick,
}) => {
  return (
    <div className="w-full max-w-[420px] mx-auto px-2 py-1 select-none shrink-0">
      {/* Active Targeting Banner with Cancel Button */}
      {activePowerUp && (
        <div className="mb-1.5 p-2 rounded-2xl bg-gradient-to-r from-amber-500/30 via-orange-500/30 to-amber-500/30 border border-amber-400/80 backdrop-blur-md flex items-center justify-between shadow-lg animate-pulse">
          <div className="flex items-center space-x-2">
            <span className="text-xl">
              {POWER_UPS_CONFIG.find((p) => p.type === activePowerUp)?.icon}
            </span>
            <div className="flex flex-col">
              <span className="text-[11px] font-black text-amber-200 uppercase tracking-wide">
                Targeting Active
              </span>
              <span className="text-[10px] text-white font-bold leading-tight">
                {activePowerUp === 'chutneyBlast' && 'Tap any cell on the board to dissolve it!'}
                {activePowerUp === 'sweetBomb' && 'Tap anywhere to explode a 3×3 square!'}
                {activePowerUp === 'goldenPlate' && 'Tap any row or column to clear the full line!'}
              </span>
            </div>
          </div>

          <button
            onClick={onCancel}
            className="p-1.5 rounded-xl bg-red-600/90 hover:bg-red-500 text-white font-black text-xs flex items-center space-x-1 shadow transition-transform active:scale-95 cursor-pointer"
          >
            <X size={14} />
            <span>Cancel</span>
          </button>
        </div>
      )}

      {/* Power-up Hotbar Grid */}
      <div className="grid grid-cols-6 gap-1.5">
        {POWER_UPS_CONFIG.map((p) => {
          const count = powerUpCounts[p.type] || 0;
          const isActive = activePowerUp === p.type;

          const handleClick = () => {
            if (isActive) {
              onCancel();
            } else if (count > 0) {
              onActivate(p.type);
            } else {
              onBuyQuick(p.type);
            }
          };

          return (
            <button
              key={p.type}
              onClick={handleClick}
              className={`relative flex flex-col items-center justify-center p-1.5 rounded-2xl transition-all duration-150 select-none touch-manipulation cursor-pointer ${
                isActive
                  ? 'bg-amber-400 text-slate-950 scale-105 shadow-[0_0_15px_rgba(251,191,36,0.9)] ring-2 ring-white'
                  : 'bg-gradient-to-b from-stone-900/90 to-stone-950/90 hover:from-stone-800 hover:to-stone-900 border border-amber-800/40 shadow-md active:scale-95'
              }`}
            >
              {/* Illustrated Icon */}
              <span className="text-lg leading-none my-0.5">{p.icon}</span>

              {/* Title */}
              <span className="text-[9px] font-black truncate max-w-full leading-tight tracking-tight">
                {p.name.split(' ')[0]}
              </span>

              {/* Quantity Badge */}
              <div
                className={`absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full text-[8px] font-black flex items-center justify-center shadow-md ${
                  count > 0
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-stone-700 text-amber-300 border border-amber-500/40'
                }`}
              >
                {count > 0 ? count : '+'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
