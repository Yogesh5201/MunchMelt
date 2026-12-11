import React, { useRef, useEffect } from 'react';
import { GridCell, BlockPiece, BoardTheme, PowerUpType } from '../types/game';
import { FoodBlockTile } from './FoodBlockTile';

interface GameBoardProps {
  grid: GridCell[][];
  theme: BoardTheme;
  draggedPiece: BlockPiece | null;
  selectedPiece: BlockPiece | null;
  snapPreview: { row: number; col: number; isValid: boolean } | null;
  projectedRows: number[];
  projectedCols: number[];
  clearingRows: number[];
  clearingCols: number[];
  activePowerUp: PowerUpType | null;
  powerUpHoverCell: { row: number; col: number } | null;
  onCellClick: (row: number, col: number) => void;
  onCellPointerEnter?: (row: number, col: number) => void;
  onBoardLayoutChange?: (rect: DOMRect) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  grid,
  theme,
  draggedPiece,
  selectedPiece,
  snapPreview,
  projectedRows,
  projectedCols,
  clearingRows,
  clearingCols,
  activePowerUp,
  powerUpHoverCell,
  onCellClick,
  onCellPointerEnter,
  onBoardLayoutChange,
}) => {
  const boardRef = useRef<HTMLDivElement | null>(null);

  // Measure board rectangle for accurate pointer collision math
  useEffect(() => {
    const updateRect = () => {
      if (boardRef.current && onBoardLayoutChange) {
        onBoardLayoutChange(boardRef.current.getBoundingClientRect());
      }
    };
    updateRect();
    window.addEventListener('resize', updateRect);
    window.addEventListener('scroll', updateRect);
    return () => {
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect);
    };
  }, [onBoardLayoutChange]);

  const activeShapePiece = draggedPiece || selectedPiece;

  // Determine if a cell is part of the ghost preview shape
  const getSnapCellState = (r: number, c: number): { isSnap: boolean; isValid: boolean } => {
    if (!snapPreview || !activeShapePiece) return { isSnap: false, isValid: true };
    const relR = r - snapPreview.row;
    const relC = c - snapPreview.col;
    if (
      relR >= 0 &&
      relR < activeShapePiece.shape.length &&
      relC >= 0 &&
      relC < activeShapePiece.shape[0].length
    ) {
      if (activeShapePiece.shape[relR][relC] === 1) {
        return { isSnap: true, isValid: snapPreview.isValid };
      }
    }
    return { isSnap: false, isValid: true };
  };

  // Determine if cell is targeted by active power-up
  const isTargetedByPowerUp = (r: number, c: number): boolean => {
    if (!activePowerUp || !powerUpHoverCell) return false;
    if (activePowerUp === 'chutneyBlast') {
      return r === powerUpHoverCell.row && c === powerUpHoverCell.col;
    }
    if (activePowerUp === 'sweetBomb') {
      return Math.abs(r - powerUpHoverCell.row) <= 1 && Math.abs(c - powerUpHoverCell.col) <= 1;
    }
    if (activePowerUp === 'goldenPlate') {
      return r === powerUpHoverCell.row || c === powerUpHoverCell.col;
    }
    return false;
  };

  return (
    <div className="relative w-full max-w-[min(94vw,calc(100dvh-270px),380px)] aspect-square mx-auto p-1.5 flex items-center justify-center">
      {/* Outer Royal Thali Frame */}
      <div
        ref={boardRef}
        id="game-board-thali"
        className={`w-full h-full rounded-3xl p-2.5 relative shadow-2xl transition-all duration-300 border-3 select-none touch-none ${theme.gridBg}`}
        style={{
          boxShadow: `0 14px 35px -8px rgba(0, 0, 0, 0.9), inset 0 2px 6px rgba(255,255,255,0.15), 0 0 25px ${theme.accentGlow}`,
        }}
      >
        {/* Subtle Decorative Brass Filigree Circles in background */}
        <div className="absolute inset-4 rounded-full border border-amber-500/10 pointer-events-none" />
        <div className="absolute inset-16 rounded-full border border-amber-500/10 pointer-events-none" />

        {/* 10×10 Board Matrix */}
        <div
          className="w-full h-full grid gap-1 relative z-10"
          style={{
            gridTemplateRows: 'repeat(10, minmax(0, 1fr))',
            gridTemplateColumns: 'repeat(10, minmax(0, 1fr))',
          }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const { isSnap, isValid } = getSnapCellState(r, c);
              const isClearing = clearingRows.includes(r) || clearingCols.includes(c) || cell.clearing;
              const isProjectedClear = projectedRows.includes(r) || projectedCols.includes(c);
              const isPowerUpTarget = isTargetedByPowerUp(r, c);

              return (
                <div
                  key={`${r}-${c}`}
                  onPointerDown={() => onCellClick(r, c)}
                  onPointerEnter={() => onCellPointerEnter && onCellPointerEnter(r, c)}
                  className={`relative w-full h-full rounded-lg overflow-hidden transition-all duration-75 cursor-pointer select-none ${
                    isPowerUpTarget ? 'ring-2 ring-emerald-400 bg-emerald-500/30 scale-105 z-20' : ''
                  }`}
                >
                  <FoodBlockTile
                    foodId={cell.foodId}
                    isObstacle={cell.isObstacle}
                    isSnapPreview={isSnap}
                    isValidSnap={isValid}
                    previewFoodId={activeShapePiece ? activeShapePiece.foodId : null}
                    isClearing={isClearing}
                    isLineClearHighlight={isProjectedClear}
                  />
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
