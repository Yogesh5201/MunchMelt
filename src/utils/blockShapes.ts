import { BlockPiece, GridCell } from '../types/game';
import { FOOD_DATABASE } from './foodData';

// Standard 2D shape matrices
export const RAW_SHAPES: number[][][] = [
  // 1-cell
  [[1]],

  // 2-cells
  [[1, 1]],
  [[1], [1]],

  // 3-cells
  [[1, 1, 1]],
  [[1], [1], [1]],
  [
    [1, 1],
    [1, 0],
  ],
  [
    [1, 1],
    [0, 1],
  ],
  [
    [1, 0],
    [1, 1],
  ],
  [
    [0, 1],
    [1, 1],
  ],

  // 4-cells
  [[1, 1, 1, 1]],
  [[1], [1], [1], [1]],
  [
    [1, 1],
    [1, 1],
  ],
  // T-shapes
  [
    [1, 1, 1],
    [0, 1, 0],
  ],
  [
    [0, 1, 0],
    [1, 1, 1],
  ],
  [
    [1, 0],
    [1, 1],
    [1, 0],
  ],
  [
    [0, 1],
    [1, 1],
    [0, 1],
  ],
  // L-shapes (3x2)
  [
    [1, 0],
    [1, 0],
    [1, 1],
  ],
  [
    [0, 1],
    [0, 1],
    [1, 1],
  ],
  [
    [1, 1],
    [1, 0],
    [1, 0],
  ],
  [
    [1, 1],
    [0, 1],
    [0, 1],
  ],
  // Z & S shapes
  [
    [1, 1, 0],
    [0, 1, 1],
  ],
  [
    [0, 1, 1],
    [1, 1, 0],
  ],

  // 5-cells
  [[1, 1, 1, 1, 1]],
  [[1], [1], [1], [1], [1]],
  // Big L-shapes (3x3)
  [
    [1, 0, 0],
    [1, 0, 0],
    [1, 1, 1],
  ],
  [
    [0, 0, 1],
    [0, 0, 1],
    [1, 1, 1],
  ],
  [
    [1, 1, 1],
    [1, 0, 0],
    [1, 0, 0],
  ],
  [
    [1, 1, 1],
    [0, 0, 1],
    [0, 0, 1],
  ],
  // Plus cross
  [
    [0, 1, 0],
    [1, 1, 1],
    [0, 1, 0],
  ],
  // 3x3 big block
  [
    [1, 1, 1],
    [1, 1, 1],
    [1, 1, 1],
  ],
];

export function generateRandomPiece(unlockedFoodIds: string[] = []): BlockPiece {
  const shape = RAW_SHAPES[Math.floor(Math.random() * RAW_SHAPES.length)];
  const availableFoods = unlockedFoodIds.length > 0 
    ? unlockedFoodIds 
    : ['gulab_jamun', 'jalebi', 'laddoo', 'samosa', 'dhokla', 'barfi'];

  const foodId = availableFoods[Math.floor(Math.random() * availableFoods.length)];
  const food = FOOD_DATABASE[foodId] || FOOD_DATABASE['gulab_jamun'];

  return {
    id: `piece_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    shape,
    foodId,
    width: shape[0].length,
    height: shape.length,
    color: food.primaryColor,
  };
}

export function generateThreePieces(unlockedFoodIds: string[] = []): BlockPiece[] {
  return [
    generateRandomPiece(unlockedFoodIds),
    generateRandomPiece(unlockedFoodIds),
    generateRandomPiece(unlockedFoodIds),
  ];
}

// Can a piece fit at a specific grid position (row, col)?
export function canPieceFitAt(
  piece: BlockPiece,
  grid: GridCell[][],
  startRow: number,
  startCol: number
): boolean {
  const shape = piece.shape;
  const gridRows = grid.length;
  const gridCols = grid[0].length;

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] === 1) {
        const targetR = startRow + r;
        const targetC = startCol + c;

        // Check board bounds
        if (targetR < 0 || targetR >= gridRows || targetC < 0 || targetC >= gridCols) {
          return false;
        }

        // Check if cell is occupied or blocked
        const cell = grid[targetR][targetC];
        if (cell.foodId !== null || cell.isObstacle) {
          return false;
        }
      }
    }
  }

  return true;
}

// Does a piece have AT LEAST ONE valid place on the board?
export function canPieceFitAnywhere(piece: BlockPiece, grid: GridCell[][]): boolean {
  const gridRows = grid.length;
  const gridCols = grid[0].length;

  for (let r = 0; r <= gridRows - piece.height; r++) {
    for (let c = 0; c <= gridCols - piece.width; c++) {
      if (canPieceFitAt(piece, grid, r, c)) {
        return true;
      }
    }
  }

  return false;
}

// Check if any available piece in tray can fit
export function canAnyPieceFit(pieces: (BlockPiece | null)[], grid: GridCell[][]): boolean {
  for (const piece of pieces) {
    if (piece !== null) {
      if (canPieceFitAnywhere(piece, grid)) {
        return true;
      }
    }
  }
  return false;
}

// Simulate lines that will be cleared if piece dropped at (startRow, startCol)
export function previewLineClears(
  piece: BlockPiece,
  grid: GridCell[][],
  startRow: number,
  startCol: number
): { rows: number[]; cols: number[] } {
  const gridRows = grid.length;
  const gridCols = grid[0].length;

  // Clone virtual grid
  const virtual: boolean[][] = grid.map(row => 
    row.map(cell => cell.foodId !== null || (cell.isObstacle ?? false))
  );

  // Overlay piece
  for (let r = 0; r < piece.shape.length; r++) {
    for (let c = 0; c < piece.shape[r].length; c++) {
      if (piece.shape[r][c] === 1) {
        const targetR = startRow + r;
        const targetC = startCol + c;
        if (targetR >= 0 && targetR < gridRows && targetC >= 0 && targetC < gridCols) {
          virtual[targetR][targetC] = true;
        }
      }
    }
  }

  const rows: number[] = [];
  const cols: number[] = [];

  // Check horizontal rows
  for (let r = 0; r < gridRows; r++) {
    if (virtual[r].every(occupied => occupied)) {
      rows.push(r);
    }
  }

  // Check vertical cols
  for (let c = 0; c < gridCols; c++) {
    let colFull = true;
    for (let r = 0; r < gridRows; r++) {
      if (!virtual[r][c]) {
        colFull = false;
        break;
      }
    }
    if (colFull) {
      cols.push(c);
    }
  }

  return { rows, cols };
}
