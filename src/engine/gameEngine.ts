import { Arrow, Grid, Level, GameState } from '../types';

function getTarget(arrow: Arrow): { x: number; y: number } {
  switch (arrow.direction) {
    case 'UP':    return { x: arrow.x, y: arrow.y - 1 };
    case 'DOWN':  return { x: arrow.x, y: arrow.y + 1 };
    case 'LEFT':  return { x: arrow.x - 1, y: arrow.y };
    case 'RIGHT': return { x: arrow.x + 1, y: arrow.y };
  }
}

function isOutOfBounds(x: number, y: number, grid: Grid): boolean {
  return y < 0 || y >= grid.length || x < 0 || x >= grid[0].length;
}

export function canRemove(arrow: Arrow, grid: Grid): boolean {
  const { x, y } = getTarget(arrow);
  if (isOutOfBounds(x, y, grid)) return true;
  return grid[y][x] === 0;
}

export function removeArrow(arrow: Arrow, grid: Grid): Grid {
  return grid.map((row, rowIdx) =>
    rowIdx === arrow.y
      ? row.map((cell, colIdx) => (colIdx === arrow.x ? 0 : cell))
      : [...row]
  ) as Grid;
}

export function isSolved(grid: Grid): boolean {
  return grid.every(row => row.every(cell => cell === 0));
}

export function getValidMoves(arrows: Arrow[], grid: Grid): Arrow[] {
  return arrows.filter(arrow => canRemove(arrow, grid));
}

export function buildGameState(level: Level): GameState {
  const grid: Grid = Array.from({ length: level.rows }, () =>
    Array(level.cols).fill(0)
  );
  for (const arrow of level.arrows) {
    grid[arrow.y][arrow.x] = arrow;
  }
  return {
    grid,
    arrows: [...level.arrows],
    moves: 0,
    hintsUsed: 0,
    solved: false,
  };
}
