import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  GameMode, 
  GameLevel, 
  PlayerProfile, 
  GridCell, 
  BlockPiece, 
  PowerUpType, 
  FloatingScore, 
  Particle 
} from '../types/game';
import { BOARD_THEMES } from '../utils/foodData';
import { soundEngine } from '../utils/audio';
import { checkFoodUnlocks } from '../utils/storage';
import { 
  generateThreePieces, 
  canPieceFitAt, 
  canPieceFitAnywhere, 
  canAnyPieceFit,
  previewLineClears
} from '../utils/blockShapes';
import { GameHUD } from './GameHUD';
import { GameBoard } from './GameBoard';
import { PieceTray } from './PieceTray';
import { PowerUpBar } from './PowerUpBar';
import { FloatingScores } from './FloatingScores';
import { ParticleCanvas, createBurstParticles } from './ParticleCanvas';
import { PauseModal } from './PauseModal';
import { GameOverModal } from './GameOverModal';
import { FoodBlockTile } from './FoodBlockTile';
import confetti from 'canvas-confetti';

interface GameScreenProps {
  mode: GameMode;
  level: GameLevel | null;
  profile: PlayerProfile;
  onUpdateProfile: (updated: PlayerProfile) => void;
  onBackToMenu: () => void;
  onNextLevel?: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  mode,
  level,
  profile,
  onUpdateProfile,
  onBackToMenu,
  onNextLevel,
}) => {
  const theme = BOARD_THEMES[profile.selectedTheme] || BOARD_THEMES.terracotta;

  // 10×10 Grid
  const [grid, setGrid] = useState<GridCell[][]>(() => {
    const initial: GridCell[][] = Array.from({ length: 10 }, () =>
      Array.from({ length: 10 }, () => ({ foodId: null }))
    );

    if (level && level.initialObstacles) {
      level.initialObstacles.forEach((obs) => {
        if (obs.row >= 0 && obs.row < 10 && obs.col >= 0 && obs.col < 10) {
          initial[obs.row][obs.col] = {
            foodId: null,
            isObstacle: true,
            obstacleType: obs.type,
            obstacleHp: obs.hp,
          };
        }
      });
    }

    return initial;
  });

  // 3 Available Pieces in Tray
  const [pieces, setPieces] = useState<(BlockPiece | null)[]>(() =>
    generateThreePieces(profile.unlockedFoods)
  );

  // Interaction State
  const [draggedPieceIndex, setDraggedPieceIndex] = useState<number | null>(null);
  const [selectedPieceIndex, setSelectedPieceIndex] = useState<number | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number; isTouch: boolean } | null>(null);
  const [snapPreview, setSnapPreview] = useState<{ row: number; col: number; isValid: boolean } | null>(null);
  const [projectedRows, setProjectedRows] = useState<number[]>([]);
  const [projectedCols, setProjectedCols] = useState<number[]>([]);
  
  // Track pointer down gesture for clean drag vs tap discrimination
  const pointerStartRef = useRef<{ x: number; y: number; time: number; index: number; isTouch: boolean } | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const boardRectRef = useRef<DOMRect | null>(null);

  // Game Stats
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [movesLeft, setMovesLeft] = useState<number | undefined>(
    level ? level.movesAllowed : undefined
  );
  const [timeLeft, setTimeLeft] = useState<number | undefined>(
    mode === 'timeAttack' ? 120 : undefined
  );

  // Power-Ups
  const [activePowerUp, setActivePowerUp] = useState<PowerUpType | null>(null);
  const [powerUpHoverCell, setPowerUpHoverCell] = useState<{ row: number; col: number } | null>(null);

  // FX & Overlays
  const [clearingRows, setClearingRows] = useState<number[]>([]);
  const [clearingCols, setClearingCols] = useState<number[]>([]);
  const [floatingScores, setFloatingScores] = useState<FloatingScore[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isScreenShaking, setIsScreenShaking] = useState<boolean>(false);

  // Modals
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isVictory, setIsVictory] = useState<boolean>(false);
  const [starsEarned, setStarsEarned] = useState<number>(0);
  const [coinsEarned, setCoinsEarned] = useState<number>(0);

  const currentHighScore =
    mode === 'classic'
      ? profile.stats.highScoreClassic
      : mode === 'timeAttack'
      ? profile.stats.highScoreTimeAttack
      : mode === 'endless'
      ? profile.stats.highScoreEndless
      : 0;

  const canPiecesFit = pieces.map((p) => (p ? canPieceFitAnywhere(p, grid) : false));

  // Time Attack Timer
  useEffect(() => {
    if (mode !== 'timeAttack' || isPaused || isGameOver) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === undefined || prev <= 1) {
          clearInterval(timer);
          handleTriggerGameOver(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [mode, isPaused, isGameOver]);

  const addFloatingScore = (
    text: string,
    x: number,
    y: number,
    color: string = '#FDE047',
    subText?: string
  ) => {
    const id = `score_${Date.now()}_${Math.random()}`;
    setFloatingScores((prev) => [...prev, { id, text, x, y, color, scale: 1.25, subText }]);
    setTimeout(() => {
      setFloatingScores((prev) => prev.filter((item) => item.id !== id));
    }, 800);
  };

  const triggerShake = () => {
    setIsScreenShaking(true);
    setTimeout(() => setIsScreenShaking(false), 250);
  };

  const handleTriggerGameOver = useCallback((victory: boolean) => {
    if (isGameOver) return;
    setIsGameOver(true);
    setIsVictory(victory);

    let earnedStars = 0;
    let rewardCoins = 0;

    if (victory && level) {
      soundEngine.playVictory();
      confetti({ particleCount: 75, spread: 80, origin: { y: 0.6 } });

      if (score >= level.starScores[2]) earnedStars = 3;
      else if (score >= level.starScores[1]) earnedStars = 2;
      else earnedStars = 1;

      rewardCoins = level.rewardCoins + Math.floor(score / 50);
    } else {
      soundEngine.playGameOver();
      rewardCoins = Math.floor(score / 40);
    }

    setStarsEarned(earnedStars);
    setCoinsEarned(rewardCoins);

    const updatedStats = {
      ...profile.stats,
      gamesPlayed: profile.stats.gamesPlayed + 1,
      totalScoreAllTime: profile.stats.totalScoreAllTime + score,
    };

    if (mode === 'classic') {
      updatedStats.highScoreClassic = Math.max(profile.stats.highScoreClassic, score);
    } else if (mode === 'timeAttack') {
      updatedStats.highScoreTimeAttack = Math.max(profile.stats.highScoreTimeAttack, score);
    } else if (mode === 'endless') {
      updatedStats.highScoreEndless = Math.max(profile.stats.highScoreEndless, score);
    }

    const updatedStars = { ...profile.levelStars };
    if (level && earnedStars > 0) {
      updatedStars[level.id] = Math.max(updatedStars[level.id] || 0, earnedStars);
    }

    const newProfile: PlayerProfile = {
      ...profile,
      coins: profile.coins + rewardCoins,
      levelStars: updatedStars,
      stats: updatedStats,
    };

    const { updatedProfile } = checkFoodUnlocks(newProfile);
    onUpdateProfile(updatedProfile);
  }, [isGameOver, level, score, mode, profile, onUpdateProfile]);

  // Execute line clears & combo calculations
  const processGridClears = useCallback((
    newGrid: GridCell[][],
    placedPiece: BlockPiece,
    centerPos: { x: number; y: number }
  ) => {
    const fullRows: number[] = [];
    const fullCols: number[] = [];

    for (let r = 0; r < 10; r++) {
      if (newGrid[r].every((cell) => cell.foodId !== null || cell.isObstacle)) {
        fullRows.push(r);
      }
    }

    for (let c = 0; c < 10; c++) {
      let isFull = true;
      for (let r = 0; r < 10; r++) {
        if (newGrid[r][c].foodId === null && !newGrid[r][c].isObstacle) {
          isFull = false;
          break;
        }
      }
      if (isFull) fullCols.push(c);
    }

    const linesCount = fullRows.length + fullCols.length;

    if (linesCount > 0) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      soundEngine.playLineClear(linesCount);
      if (linesCount >= 2 || nextStreak >= 3) {
        soundEngine.playCombo(Math.max(linesCount, nextStreak));
        triggerShake();
      }
      soundEngine.triggerHaptic(40);

      setClearingRows(fullRows);
      setClearingCols(fullCols);

      const basePoints = linesCount * 120;
      const comboMultiplier = linesCount > 1 ? linesCount * 1.5 : 1;
      const streakMultiplier = nextStreak > 1 ? 1 + nextStreak * 0.25 : 1;
      const pointsWon = Math.round(basePoints * comboMultiplier * streakMultiplier);

      setScore((prev) => prev + pointsWon);

      let banner = undefined;
      if (linesCount === 2) banner = 'DOUBLE MELT! x2';
      else if (linesCount === 3) banner = 'MITHAI STORM! x3';
      else if (linesCount >= 4) banner = 'ROYAL BANQUET! x4';
      else if (nextStreak >= 3) banner = `${nextStreak}x MELT STREAK!`;

      addFloatingScore(`+${pointsWon}`, centerPos.x, centerPos.y, '#FDE047', banner);

      const newParticles: Particle[] = [];
      fullRows.forEach((r) => {
        newParticles.push(...createBurstParticles(window.innerWidth / 2, (r + 1) * 36, '#F59E0B', 18));
      });
      fullCols.forEach((c) => {
        newParticles.push(...createBurstParticles((c + 1) * 36, window.innerHeight / 2, '#EA580C', 18));
      });
      setParticles((prev) => [...prev, ...newParticles]);

      if (mode === 'timeAttack') {
        setTimeLeft((prev) => (prev !== undefined ? prev + linesCount * 5 : prev));
      }

      let obstaclesBrokenCount = 0;

      setTimeout(() => {
        setGrid((curr) => {
          const next = curr.map((row, r) =>
            row.map((cell, c) => {
              if (fullRows.includes(r) || fullCols.includes(c)) {
                if (cell.isObstacle) obstaclesBrokenCount++;
                return { foodId: null };
              }
              return cell;
            })
          );
          return next;
        });

        setClearingRows([]);
        setClearingCols([]);

        if (level) {
          const updatedObjectives = level.objectives.map((obj) => {
            if (obj.type === 'lines') return { ...obj, current: obj.current + linesCount };
            if (obj.type === 'breakObstacles') return { ...obj, current: obj.current + obstaclesBrokenCount };
            if (obj.type === 'score') return { ...obj, current: score + pointsWon };
            return obj;
          });

          const allDone = updatedObjectives.every((obj) => obj.current >= obj.target);
          if (allDone) {
            handleTriggerGameOver(true);
          }
        }
      }, 240);

      const updatedProfile: PlayerProfile = {
        ...profile,
        stats: {
          ...profile.stats,
          totalLinesCleared: profile.stats.totalLinesCleared + linesCount,
          highestCombo: Math.max(profile.stats.highestCombo, linesCount),
          highestStreak: Math.max(profile.stats.highestStreak, nextStreak),
          foodsCollectedCount: {
            ...profile.stats.foodsCollectedCount,
            [placedPiece.foodId]: (profile.stats.foodsCollectedCount[placedPiece.foodId] || 0) + 1,
          },
        },
      };
      onUpdateProfile(updatedProfile);
    } else {
      setStreak(0);
    }
  }, [streak, mode, level, score, profile, onUpdateProfile, handleTriggerGameOver]);

  // Place piece into grid
  const placePieceOnBoard = useCallback((
    pieceIndex: number,
    startRow: number,
    startCol: number,
    centerPos: { x: number; y: number }
  ) => {
    const piece = pieces[pieceIndex];
    if (!piece) return;

    if (!canPieceFitAt(piece, grid, startRow, startCol)) {
      soundEngine.playTap();
      return;
    }

    soundEngine.playPlace();
    soundEngine.triggerHaptic(25);

    let cellsPlaced = 0;
    const newGrid: GridCell[][] = grid.map((row) => row.map((cell) => ({ ...cell })));

    for (let r = 0; r < piece.shape.length; r++) {
      for (let c = 0; c < piece.shape[r].length; c++) {
        if (piece.shape[r][c] === 1) {
          newGrid[startRow + r][startCol + c] = {
            foodId: piece.foodId,
          };
          cellsPlaced++;
        }
      }
    }

    const placePoints = cellsPlaced * 10;
    setScore((prev) => prev + placePoints);
    addFloatingScore(`+${placePoints}`, centerPos.x, centerPos.y, '#F59E0B');

    const nextPieces = [...pieces];
    nextPieces[pieceIndex] = null;
    setSelectedPieceIndex(null);
    setSnapPreview(null);
    setProjectedRows([]);
    setProjectedCols([]);

    if (movesLeft !== undefined) {
      const nextMoves = movesLeft - 1;
      setMovesLeft(nextMoves);
      if (nextMoves <= 0) {
        setTimeout(() => handleTriggerGameOver(false), 400);
      }
    }

    const allUsed = nextPieces.every((p) => p === null);
    if (allUsed) {
      soundEngine.playTap();
      const freshPieces = generateThreePieces(profile.unlockedFoods);
      setPieces(freshPieces);
      setGrid(newGrid);
      processGridClears(newGrid, piece, centerPos);

      setTimeout(() => {
        if (!canAnyPieceFit(freshPieces, newGrid)) {
          handleTriggerGameOver(false);
        }
      }, 350);
    } else {
      setPieces(nextPieces);
      setGrid(newGrid);
      processGridClears(newGrid, piece, centerPos);

      setTimeout(() => {
        if (!canAnyPieceFit(nextPieces, newGrid)) {
          handleTriggerGameOver(false);
        }
      }, 350);
    }
  }, [pieces, grid, movesLeft, profile.unlockedFoods, processGridClears, handleTriggerGameOver]);

  // Pointer Down on Tray Piece: initiates drag tracking
  const handlePiecePointerDown = (index: number, e: React.PointerEvent) => {
    if (activePowerUp) return;
    const piece = pieces[index];
    if (!piece) return;

    const isTouch = e.pointerType === 'touch';
    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now(),
      index,
      isTouch,
    };
    isDraggingRef.current = false;
  };

  // Window-level Pointer Move & Up Listeners
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const start = pointerStartRef.current;
      if (!start) return;

      const piece = pieces[start.index];
      if (!piece) return;

      const dist = Math.hypot(e.clientX - start.x, e.clientY - start.y);

      // Start drag mode once pointer moves > 4px
      if (!isDraggingRef.current && dist > 4) {
        isDraggingRef.current = true;
        setDraggedPieceIndex(start.index);
        setSelectedPieceIndex(null);
        soundEngine.playPickup();
        soundEngine.triggerHaptic(20);
      }

      if (!isDraggingRef.current) return;

      const isTouch = start.isTouch;
      setDragPos({ x: e.clientX, y: e.clientY, isTouch });

      // Direct fresh measurement of board element
      const boardEl = document.getElementById('game-board-thali');
      const boardRect = boardEl ? boardEl.getBoundingClientRect() : boardRectRef.current;
      if (!boardRect) return;

      const cellSize = boardRect.width / 10;

      // Touch lift: bottom of piece floats ~35px above touch point so thumb never blocks board!
      const liftY = isTouch ? (piece.height * cellSize) / 2 + 35 : 0;
      const pieceCenterX = e.clientX;
      const pieceCenterY = e.clientY - liftY;

      // Calculate anchor relative to board
      const pieceTopLeftX = pieceCenterX - (piece.width * cellSize) / 2;
      const pieceTopLeftY = pieceCenterY - (piece.height * cellSize) / 2;

      const relX = pieceTopLeftX - boardRect.left;
      const relY = pieceTopLeftY - boardRect.top;

      const snapCol = Math.round(relX / cellSize);
      const snapRow = Math.round(relY / cellSize);

      if (
        snapRow >= 0 &&
        snapRow <= 10 - piece.height &&
        snapCol >= 0 &&
        snapCol <= 10 - piece.width
      ) {
        const isValid = canPieceFitAt(piece, grid, snapRow, snapCol);
        setSnapPreview({ row: snapRow, col: snapCol, isValid });

        if (isValid) {
          const clears = previewLineClears(piece, grid, snapRow, snapCol);
          setProjectedRows(clears.rows);
          setProjectedCols(clears.cols);
        } else {
          setProjectedRows([]);
          setProjectedCols([]);
        }
      } else {
        setSnapPreview(null);
        setProjectedRows([]);
        setProjectedCols([]);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const start = pointerStartRef.current;
      if (!start) return;

      if (isDraggingRef.current) {
        // Drag release
        if (snapPreview !== null && snapPreview.isValid) {
          placePieceOnBoard(start.index, snapPreview.row, snapPreview.col, {
            x: e.clientX,
            y: e.clientY,
          });
        } else {
          soundEngine.playTap();
        }
      } else {
        // Tap without dragging: toggle selection
        if (!activePowerUp) {
          setSelectedPieceIndex((prev) => (prev === start.index ? null : start.index));
          soundEngine.playTap();
        }
      }

      pointerStartRef.current = null;
      isDraggingRef.current = false;
      setDraggedPieceIndex(null);
      setDragPos(null);
      setSnapPreview(null);
      setProjectedRows([]);
      setProjectedCols([]);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [snapPreview, pieces, grid, placePieceOnBoard, activePowerUp]);

  // Board Cell Click: handles tap-to-place or active power-up
  const handleCellClick = (r: number, c: number) => {
    if (activePowerUp) {
      executeActivePowerUp(r, c);
      return;
    }

    if (selectedPieceIndex !== null) {
      const piece = pieces[selectedPieceIndex];
      if (piece) {
        if (canPieceFitAt(piece, grid, r, c)) {
          placePieceOnBoard(selectedPieceIndex, r, c, {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
          });
        } else {
          soundEngine.playTap();
          triggerShake();
        }
      }
    }
  };

  // Power-Up Execution
  const executeActivePowerUp = (row: number, col: number) => {
    if (!activePowerUp) return;

    const pType = activePowerUp;
    soundEngine.playPowerUp(pType);
    soundEngine.triggerHaptic(40);
    triggerShake();

    const newGrid: GridCell[][] = grid.map((r) => r.map((cell) => ({ ...cell })));

    if (pType === 'chutneyBlast') {
      newGrid[row][col] = { foodId: null };
      setParticles((prev) => [
        ...prev,
        ...createBurstParticles(window.innerWidth / 2, window.innerHeight / 2, '#15803D', 24),
      ]);
      addFloatingScore('CHUTNEY DISSOLVE!', window.innerWidth / 2, window.innerHeight / 2, '#4ADE80');
    } else if (pType === 'sweetBomb') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const tr = row + dr;
          const tc = col + dc;
          if (tr >= 0 && tr < 10 && tc >= 0 && tc < 10) {
            newGrid[tr][tc] = { foodId: null };
          }
        }
      }
      setParticles((prev) => [
        ...prev,
        ...createBurstParticles(window.innerWidth / 2, window.innerHeight / 2, '#EA580C', 40),
      ]);
      addFloatingScore('SWEET BOMB 3×3!', window.innerWidth / 2, window.innerHeight / 2, '#F97316');
    } else if (pType === 'goldenPlate') {
      for (let i = 0; i < 10; i++) {
        newGrid[row][i] = { foodId: null };
      }
      setParticles((prev) => [
        ...prev,
        ...createBurstParticles(window.innerWidth / 2, (row + 1) * 36, '#FDE047', 35),
      ]);
      addFloatingScore('ROYAL THALI CLEAR!', window.innerWidth / 2, window.innerHeight / 2, '#FDE047');
    }

    setGrid(newGrid);

    const updatedProfile: PlayerProfile = {
      ...profile,
      powerUps: {
        ...profile.powerUps,
        [pType]: Math.max(0, (profile.powerUps[pType] || 1) - 1),
      },
      stats: {
        ...profile.stats,
        powerUpsUsed: profile.stats.powerUpsUsed + 1,
      },
    };
    onUpdateProfile(updatedProfile);
    setActivePowerUp(null);
    setPowerUpHoverCell(null);
  };

  const activatePowerUp = (type: PowerUpType) => {
    setSelectedPieceIndex(null);

    if (type === 'spiceShuffle') {
      soundEngine.playPowerUp('spiceShuffle');
      setPieces(generateThreePieces(profile.unlockedFoods));
      addFloatingScore('SPICE SHUFFLE!', window.innerWidth / 2, window.innerHeight / 2, '#D97706');

      const updatedProfile: PlayerProfile = {
        ...profile,
        powerUps: {
          ...profile.powerUps,
          spiceShuffle: Math.max(0, (profile.powerUps.spiceShuffle || 1) - 1),
        },
        stats: { ...profile.stats, powerUpsUsed: profile.stats.powerUpsUsed + 1 },
      };
      onUpdateProfile(updatedProfile);
    } else if (type === 'extraBite') {
      soundEngine.playPowerUp('extraBite');
      const singleBite: BlockPiece = {
        id: `bite_${Date.now()}`,
        shape: [[1]],
        foodId: 'modak',
        width: 1,
        height: 1,
        color: '#F59E0B',
      };
      setPieces((prev) => {
        const next = [...prev];
        const emptyIdx = next.findIndex((p) => p === null);
        if (emptyIdx !== -1) next[emptyIdx] = singleBite;
        else next[0] = singleBite;
        return next;
      });
      addFloatingScore('+1 EXTRA MODAK!', window.innerWidth / 2, window.innerHeight / 2, '#F59E0B');

      const updatedProfile: PlayerProfile = {
        ...profile,
        powerUps: {
          ...profile.powerUps,
          extraBite: Math.max(0, (profile.powerUps.extraBite || 1) - 1),
        },
        stats: { ...profile.stats, powerUpsUsed: profile.stats.powerUpsUsed + 1 },
      };
      onUpdateProfile(updatedProfile);
    } else if (type === 'foodMagnet') {
      soundEngine.playPowerUp('foodMagnet');
      const counts: Record<string, number> = {};
      grid.forEach((row) =>
        row.forEach((cell) => {
          if (cell.foodId) counts[cell.foodId] = (counts[cell.foodId] || 0) + 1;
        })
      );

      let mostCommon: string | null = null;
      let maxCount = 0;
      Object.entries(counts).forEach(([fId, c]) => {
        if (c > maxCount) {
          maxCount = c;
          mostCommon = fId;
        }
      });

      if (mostCommon) {
        const newGrid = grid.map((row) =>
          row.map((cell) => (cell.foodId === mostCommon ? { foodId: null } : cell))
        );
        setGrid(newGrid);
        setParticles((prev) => [
          ...prev,
          ...createBurstParticles(window.innerWidth / 2, window.innerHeight / 2, '#EC4899', 35),
        ]);
        addFloatingScore(`MAGNET HARVEST x${maxCount}!`, window.innerWidth / 2, window.innerHeight / 2, '#EC4899');
      }

      const updatedProfile: PlayerProfile = {
        ...profile,
        powerUps: {
          ...profile.powerUps,
          foodMagnet: Math.max(0, (profile.powerUps.foodMagnet || 1) - 1),
        },
        stats: { ...profile.stats, powerUpsUsed: profile.stats.powerUpsUsed + 1 },
      };
      onUpdateProfile(updatedProfile);
    } else {
      soundEngine.playTap();
      setActivePowerUp(type);
    }
  };

  const handleRestart = () => {
    soundEngine.playTap();
    setGrid(
      Array.from({ length: 10 }, () =>
        Array.from({ length: 10 }, () => ({ foodId: null }))
      )
    );
    setPieces(generateThreePieces(profile.unlockedFoods));
    setScore(0);
    setStreak(0);
    setMovesLeft(level ? level.movesAllowed : undefined);
    setTimeLeft(mode === 'timeAttack' ? 120 : undefined);
    setIsPaused(false);
    setIsGameOver(false);
    setIsVictory(false);
    setSelectedPieceIndex(null);
    setActivePowerUp(null);
  };

  const activeDraggedPiece =
    draggedPieceIndex !== null ? pieces[draggedPieceIndex] : null;
  const activeSelectedPiece =
    selectedPieceIndex !== null ? pieces[selectedPieceIndex] : null;

  // Board cell pixel size for 1:1 piece matching
  const boardCellSize = boardRectRef.current ? boardRectRef.current.width / 10 : 36;

  // Touch lift offset: elevates piece so thumb never covers it
  const touchLiftY =
    dragPos && activeDraggedPiece
      ? dragPos.isTouch
        ? (activeDraggedPiece.height * boardCellSize) / 2 + 35
        : 0
      : 0;

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between bg-gradient-to-b ${theme.bgGradient} select-none overflow-hidden touch-none ${
        isScreenShaking ? 'animate-[shake_0.25s_ease-in-out]' : ''
      }`}
    >
      <ParticleCanvas particles={particles} />
      <FloatingScores scores={floatingScores} />

      {/* Top Arcade HUD */}
      <GameHUD
        mode={mode}
        level={level}
        score={score}
        highScore={currentHighScore}
        streak={streak}
        movesLeft={movesLeft}
        timeLeftSeconds={timeLeft}
        coins={profile.coins}
        onPause={() => setIsPaused(true)}
      />

      {/* Centerpiece 10×10 Board */}
      <div className="flex-1 flex flex-col items-center justify-center my-auto px-2 min-h-0 relative">
        <GameBoard
          grid={grid}
          theme={theme}
          draggedPiece={activeDraggedPiece}
          selectedPiece={activeSelectedPiece}
          snapPreview={snapPreview}
          projectedRows={projectedRows}
          projectedCols={projectedCols}
          clearingRows={clearingRows}
          clearingCols={clearingCols}
          activePowerUp={activePowerUp}
          powerUpHoverCell={powerUpHoverCell}
          onCellClick={handleCellClick}
          onCellPointerEnter={(r, c) => {
            if (activePowerUp) setPowerUpHoverCell({ row: r, col: c });
          }}
          onBoardLayoutChange={(rect) => {
            boardRectRef.current = rect;
          }}
        />
      </div>

      {/* Dedicated 3-Piece Tray below board */}
      <div className="w-full shrink-0">
        <PieceTray
          pieces={pieces}
          selectedPieceIndex={selectedPieceIndex}
          draggedPieceIndex={draggedPieceIndex}
          canPiecesFit={canPiecesFit}
          onPiecePointerDown={handlePiecePointerDown}
        />
      </div>

      {/* Power-up Hotbar at the bottom */}
      <div className="w-full shrink-0 pb-1">
        <PowerUpBar
          powerUpCounts={profile.powerUps}
          activePowerUp={activePowerUp}
          onActivate={activatePowerUp}
          onCancel={() => {
            setActivePowerUp(null);
            setPowerUpHoverCell(null);
          }}
          onBuyQuick={(type) => {
            soundEngine.playTap();
            activatePowerUp(type);
          }}
        />
      </div>

      {/* COMPLETELY TRANSPARENT DRAGGED PIECE OVERLAY (ZERO CARD BACKGROUND) */}
      {activeDraggedPiece && dragPos && (
        <div
          className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: dragPos.x,
            top: dragPos.y - touchLiftY,
          }}
        >
          <div
            className="grid gap-1 bg-transparent border-0 p-0 shadow-none pointer-events-none filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]"
            style={{
              gridTemplateRows: `repeat(${activeDraggedPiece.shape.length}, minmax(0, 1fr))`,
              gridTemplateColumns: `repeat(${activeDraggedPiece.shape[0].length}, minmax(0, 1fr))`,
            }}
          >
            {activeDraggedPiece.shape.map((row, r) =>
              row.map((val, c) => (
                <div
                  key={`drag-tile-${r}-${c}`}
                  style={{ width: boardCellSize, height: boardCellSize }}
                  className="flex items-center justify-center p-0.5"
                >
                  {val === 1 ? (
                    <FoodBlockTile
                      foodId={activeDraggedPiece.foodId}
                      isClearing={false}
                    />
                  ) : (
                    <div className="w-full h-full opacity-0 pointer-events-none" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Modals */}
      {isPaused && (
        <PauseModal
          onResume={() => setIsPaused(false)}
          onRestart={handleRestart}
          onSettings={() => {
            setIsPaused(false);
            onBackToMenu();
          }}
          onHome={onBackToMenu}
        />
      )}

      {isGameOver && (
        <GameOverModal
          mode={mode}
          level={level}
          score={score}
          highScore={currentHighScore}
          isNewHigh={score > currentHighScore}
          isVictory={isVictory}
          starsEarned={starsEarned}
          coinsEarned={coinsEarned}
          onReplay={handleRestart}
          onNextLevel={onNextLevel}
          onHome={onBackToMenu}
        />
      )}
    </div>
  );
};
