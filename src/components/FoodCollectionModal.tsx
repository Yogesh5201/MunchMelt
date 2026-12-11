import React, { useState } from 'react';
import { FoodItem, FoodCategory, PlayerProfile } from '../types/game';
import { FOOD_DATABASE } from '../utils/foodData';
import { FoodRenderer } from './FoodRenderer';
import { soundEngine } from '../utils/audio';
import { ArrowLeft, BookOpen, Lock, Sparkles, X, MapPin } from 'lucide-react';

interface FoodCollectionModalProps {
  profile: PlayerProfile;
  onBack: () => void;
}

export const FoodCollectionModal: React.FC<FoodCollectionModalProps> = ({
  profile,
  onBack,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [inspectFood, setInspectFood] = useState<FoodItem | null>(null);

  const allFoods = Object.values(FOOD_DATABASE);
  const unlockedSet = new Set(profile.unlockedFoods);

  const filteredFoods = allFoods.filter((f) => {
    if (selectedCategory === 'all') return true;
    return f.category === selectedCategory;
  });

  const getRarityBadge = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.8)]';
      case 'royal':
        return 'bg-purple-600 text-white border-purple-400';
      case 'delicacy':
        return 'bg-emerald-600 text-white border-emerald-400';
      default:
        return 'bg-stone-700 text-stone-200 border-stone-600';
    }
  };

  const handleCardClick = (food: FoodItem) => {
    soundEngine.playTap();
    setInspectFood(food);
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
            <h2 className="text-xl font-black text-white">Mithai Cookbook</h2>
            <p className="text-xs text-amber-400 font-bold">The Indian Food Encyclopedia</p>
          </div>
        </div>

        {/* Progress badge */}
        <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 font-black text-xs shadow">
          <BookOpen size={14} className="text-amber-400" />
          <span>{profile.unlockedFoods.length} / {allFoods.length}</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none mb-3">
        {[
          { id: 'all', label: 'All Items' },
          { id: 'sweet', label: 'Mithai (Sweets)' },
          { id: 'snack', label: 'Crispy Snacks' },
          { id: 'chaat', label: 'Street Chaat' },
          { id: 'dessert', label: 'Desserts & Shakes' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              soundEngine.playTap();
              setSelectedCategory(tab.id);
            }}
            className={`flex-shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === tab.id
                ? 'bg-amber-500 text-slate-950 font-black shadow'
                : 'bg-stone-900/80 text-stone-300 border border-stone-800 hover:border-amber-700/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Food Items Grid */}
      <div className="flex-1 grid grid-cols-2 gap-3 pb-6">
        {filteredFoods.map((food) => {
          const isUnlocked = unlockedSet.has(food.id);
          const collectedCount = profile.stats.foodsCollectedCount[food.id] || 0;

          return (
            <div
              key={food.id}
              onClick={() => handleCardClick(food)}
              className={`relative overflow-hidden rounded-2xl p-3 border transition-all cursor-pointer active:scale-95 flex flex-col items-center text-center ${
                isUnlocked
                  ? 'bg-stone-900/90 hover:bg-stone-800/90 border-amber-900/40 hover:border-amber-500/60 shadow-lg'
                  : 'bg-stone-950/60 border-stone-800/40 opacity-70'
              }`}
            >
              {/* Rarity Tag */}
              <span
                className={`absolute top-2 left-2 text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full border ${getRarityBadge(
                  food.rarity
                )}`}
              >
                {food.rarity}
              </span>

              {/* Food Illustration */}
              <div className="my-2 h-16 flex items-center justify-center">
                {isUnlocked ? (
                  <FoodRenderer foodId={food.id} size={56} />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-stone-800 flex items-center justify-center text-stone-600">
                    <Lock size={22} />
                  </div>
                )}
              </div>

              {/* Title & Hindi Subtitle */}
              <h3 className="font-black text-sm text-white line-clamp-1">
                {isUnlocked ? food.name : '???'}
              </h3>
              <span className="text-[10px] font-bold text-amber-400">
                {isUnlocked ? food.hindiName : 'Locked Secret'}
              </span>

              {/* Bottom Condition or Progress */}
              <div className="mt-2 w-full pt-1.5 border-t border-stone-800/80 flex items-center justify-between text-[10px] text-stone-400">
                <span>{isUnlocked ? 'Times Placed' : 'How to Unlock'}</span>
                <span className="font-black text-amber-300">
                  {isUnlocked ? collectedCount : 'Tap to View'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Gourmet Detail Card Modal */}
      {inspectFood && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-gradient-to-b from-stone-900 via-amber-950/40 to-stone-900 border-2 border-amber-500/50 p-5 shadow-2xl text-white animate-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={() => {
                soundEngine.playTap();
                setInspectFood(null);
              }}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-800 text-stone-400 hover:text-white"
            >
              <X size={18} />
            </button>

            {/* Food Avatar */}
            <div className="flex flex-col items-center text-center mt-2">
              <div className="w-24 h-24 mb-3 flex items-center justify-center animate-glow">
                {unlockedSet.has(inspectFood.id) ? (
                  <FoodRenderer foodId={inspectFood.id} size={84} />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-stone-800 flex items-center justify-center text-stone-600">
                    <Lock size={34} />
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-2 mb-1">
                <h3 className="text-xl font-black text-white">
                  {unlockedSet.has(inspectFood.id) ? inspectFood.name : 'Secret Recipe'}
                </h3>
                <span
                  className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${getRarityBadge(
                    inspectFood.rarity
                  )}`}
                >
                  {inspectFood.rarity}
                </span>
              </div>

              <span className="text-xs font-bold text-amber-400 mb-3">
                {inspectFood.hindiName}
              </span>
            </div>

            {/* Origin & Details */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center space-x-1.5 p-2 rounded-xl bg-stone-800/60 border border-stone-700/40 text-stone-300">
                <MapPin size={14} className="text-amber-400 flex-shrink-0" />
                <span>
                  <strong className="text-white">Origin:</strong> {inspectFood.region}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-stone-800/60 border border-stone-700/40 text-stone-300 leading-relaxed">
                <p className="text-[11px]">{inspectFood.description}</p>
                <div className="mt-2 pt-2 border-t border-stone-700/50">
                  <span className="text-[10px] font-bold text-amber-300 uppercase block mb-0.5">
                    Taste Profile
                  </span>
                  <p className="text-[11px] text-amber-100/90 italic">
                    "{inspectFood.flavorProfile}"
                  </p>
                </div>
              </div>

              {/* Unlock criteria */}
              <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-600/40 text-amber-200">
                <span className="text-[10px] uppercase font-bold text-amber-400 block mb-0.5">
                  Unlock Condition
                </span>
                <span className="text-xs font-medium">
                  {inspectFood.unlockCondition}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
