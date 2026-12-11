import React from 'react';
import { FoodRenderer } from './FoodRenderer';
import { FOOD_DATABASE } from '../utils/foodData';

interface FoodBlockTileProps {
  foodId: string | null;
  isObstacle?: boolean;
  isSnapPreview?: boolean;
  isValidSnap?: boolean;
  previewFoodId?: string | null;
  isClearing?: boolean;
  isLineClearHighlight?: boolean;
  onClick?: () => void;
  size?: number;
}

export const FoodBlockTile: React.FC<FoodBlockTileProps> = ({
  foodId,
  isObstacle,
  isSnapPreview,
  isValidSnap = true,
  previewFoodId,
  isClearing,
  isLineClearHighlight,
  onClick,
}) => {
  const food = foodId ? FOOD_DATABASE[foodId] : null;
  const previewFood = previewFoodId ? FOOD_DATABASE[previewFoodId] : null;

  // 1. Cleared Cell Animation State
  if (isClearing) {
    return (
      <div className="w-full h-full relative rounded-lg bg-gradient-to-tr from-amber-300 via-yellow-200 to-white scale-110 shadow-[0_0_20px_rgba(255,225,100,0.9)] animate-pulse z-30 flex items-center justify-center">
        {foodId && <FoodRenderer foodId={foodId} size={32} animate />}
        <div className="absolute inset-0 bg-white/70 rounded-lg animate-ping pointer-events-none" />
      </div>
    );
  }

  // 2. Active Ghost Snap Preview State (Valid or Invalid)
  if (isSnapPreview && previewFoodId) {
    return (
      <div
        onClick={onClick}
        className={`w-full h-full relative rounded-lg flex items-center justify-center transition-all ${
          isValidSnap
            ? 'bg-amber-400/40 border-2 border-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.7)] scale-[0.98]'
            : 'bg-red-500/40 border-2 border-red-400 shadow-[0_0_12px_rgba(239,68,68,0.7)] scale-[0.98]'
        }`}
      >
        <FoodRenderer
          foodId={previewFoodId}
          size={30}
          isGhost
          isValidDrop={isValidSnap}
        />
      </div>
    );
  }

  // 3. Occupied Cell State (Placed Food Tile)
  if (foodId && food) {
    return (
      <div
        onClick={onClick}
        style={{
          background: `linear-gradient(135deg, ${food.secondaryColor} 0%, ${food.primaryColor} 100%)`,
        }}
        className={`w-full h-full relative rounded-lg p-0.5 flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_3px_6px_rgba(0,0,0,0.5)] border border-white/20 transition-transform active:scale-95 ${
          isLineClearHighlight ? 'brightness-125 ring-2 ring-yellow-400 animate-pulse' : ''
        }`}
      >
        {/* Subtle glossy 3D top shine */}
        <div className="absolute top-0.5 left-1 right-1 h-1.5 rounded-full bg-white/30 pointer-events-none" />
        <FoodRenderer foodId={foodId} size={30} />
      </div>
    );
  }

  // 4. Obstacle Pot State
  if (isObstacle) {
    return (
      <div
        onClick={onClick}
        className="w-full h-full relative rounded-lg bg-gradient-to-b from-stone-800 to-amber-950 p-1 flex items-center justify-center border border-amber-700/60 shadow-inner"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow">
          <ellipse cx="50" cy="84" rx="28" ry="7" fill="#260C02" opacity="0.5" />
          <circle cx="50" cy="52" r="32" fill="#873600" stroke="#5D2600" strokeWidth="3" />
          <ellipse cx="50" cy="24" rx="18" ry="8" fill="#BA4A00" stroke="#5D2600" strokeWidth="2.5" />
          <path d="M 32 50 Q 50 62 68 50" stroke="#5D2600" strokeWidth="3" fill="none" />
          <ellipse cx="44" cy="44" rx="6" ry="3" fill="#F5B041" opacity="0.6" />
        </svg>
      </div>
    );
  }

  // 5. Empty Board Inset Cell
  return (
    <div
      onClick={onClick}
      className={`w-full h-full relative rounded-lg flex items-center justify-center transition-colors bg-stone-900/80 border border-amber-900/30 hover:border-amber-700/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] ${
        isLineClearHighlight
          ? 'bg-amber-500/20 border-amber-400/60 ring-1 ring-amber-400/40 animate-pulse'
          : ''
      }`}
    >
      {/* Delicate engraved brass/terracotta center pin */}
      <div className="w-1.5 h-1.5 rounded-full bg-amber-500/20 shadow-sm pointer-events-none" />
    </div>
  );
};
