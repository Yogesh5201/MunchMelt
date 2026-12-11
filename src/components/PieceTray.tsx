import React from 'react';
import { BlockPiece } from '../types/game';
import { FoodRenderer } from './FoodRenderer';
import { FOOD_DATABASE } from '../utils/foodData';
import { Sparkles } from 'lucide-react';

interface PieceTrayProps {
  pieces: (BlockPiece | null)[];
  selectedPieceIndex: number | null;
  draggedPieceIndex: number | null;
  canPiecesFit: boolean[];
  onPiecePointerDown: (index: number, e: React.PointerEvent) => void;
}

export const PieceTray: React.FC<PieceTrayProps> = ({
  pieces,
  selectedPieceIndex,
  draggedPieceIndex,
  canPiecesFit,
  onPiecePointerDown,
}) => {
  return (
    <div className="w-full max-w-[420px] mx-auto px-2 py-1 select-none">
      <div className="grid grid-cols-3 gap-2.5 items-center justify-center">
        {pieces.map((piece, index) => {
          if (!piece) {
            // Empty / placed pedestal slot
            return (
              <div
                key={`empty-pedestal-${index}`}
                className="h-[min(96px,13vh)] rounded-2xl border-2 border-dashed border-amber-900/30 bg-amber-950/15 flex flex-col items-center justify-center opacity-40 shadow-inner"
              >
                <span className="text-xl opacity-30">✨</span>
                <span className="text-[9px] font-black uppercase text-amber-500/40 tracking-wider mt-1">
                  Placed
                </span>
              </div>
            );
          }

          const isSelected = selectedPieceIndex === index;
          const isDragging = draggedPieceIndex === index;
          const canFit = canPiecesFit[index] ?? true;
          const food = FOOD_DATABASE[piece.foodId];

          return (
            <div
              key={piece.id}
              onPointerDown={(e) => onPiecePointerDown(index, e)}
              className={`relative h-[min(100px,13.5vh)] rounded-2xl flex flex-col items-center justify-between p-2 cursor-grab active:cursor-grabbing touch-none select-none transition-all duration-200 ${
                isDragging ? 'opacity-20 scale-95' : 'opacity-100 scale-100'
              } ${
                isSelected
                  ? 'bg-gradient-to-b from-amber-500/30 to-amber-950/60 border-2 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.7)] scale-105 z-20'
                  : 'bg-gradient-to-b from-stone-900/90 to-stone-950/90 border border-amber-700/50 hover:border-amber-400/70 shadow-lg'
              } ${
                !canFit && !isSelected ? 'opacity-40 grayscale contrast-75' : ''
              }`}
            >
              {/* Selected Crown Pill */}
              {isSelected && (
                <div className="absolute -top-2 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[9px] font-black uppercase flex items-center space-x-1 shadow-md animate-bounce">
                  <Sparkles size={10} className="fill-slate-950" />
                  <span>Selected</span>
                </div>
              )}

              {/* Blocked / Cannot fit badge */}
              {!canFit && !isSelected && (
                <div className="absolute top-1 right-1.5 bg-red-600/90 text-white rounded-full text-[8px] px-1 font-black shadow z-10">
                  ✕
                </div>
              )}

              {/* Shape Block Matrix */}
              <div
                className="grid gap-1 items-center justify-center my-auto transform transition-transform"
                style={{
                  gridTemplateRows: `repeat(${piece.shape.length}, minmax(0, 1fr))`,
                  gridTemplateColumns: `repeat(${piece.shape[0].length}, minmax(0, 1fr))`,
                }}
              >
                {piece.shape.map((row, r) =>
                  row.map((val, c) => (
                    <div
                      key={`piece-cell-${index}-${r}-${c}`}
                      className="w-5 h-5 flex items-center justify-center"
                    >
                      {val === 1 && (
                        <div className="w-full h-full flex items-center justify-center drop-shadow-md">
                          <FoodRenderer foodId={piece.foodId} size={20} />
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Food Name Label */}
              <span className="text-[10px] font-black tracking-wide text-amber-200/90 truncate max-w-full text-center leading-tight">
                {food ? food.name.split(' ')[0] : 'Mithai'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
