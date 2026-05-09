import { Level, Arrow, Grid } from '../types';
import { canRemove, removeArrow, isSolved, buildGameState } from './gameEngine';

interface BFSState {
  grid: Grid;
  remaining: Arrow[];
  path: string[];
}

export function solve(level: Level): string[] | null {
  const initial = buildGameState(level);
  const queue: BFSState[] = [{
    grid: initial.grid,
    remaining: initial.arrows,
    path: [],
  }];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const current = queue.shift()!;

    if (isSolved(current.grid)) {
      return current.path;
    }

    const stateKey = current.remaining.map(a => a.id).sort().join(',');
    if (visited.has(stateKey)) continue;
    visited.add(stateKey);

    for (const arrow of current.remaining) {
      if (!canRemove(arrow, current.grid)) continue;
      const newGrid = removeArrow(arrow, current.grid);
      const newRemaining = current.remaining.filter(a => a.id !== arrow.id);
      queue.push({
        grid: newGrid,
        remaining: newRemaining,
        path: [...current.path, arrow.id],
      });
    }
  }

  return null;
}

export function solveFromState(arrows: Arrow[], grid: Grid): string[] | null {
  const queue: BFSState[] = [{ grid, remaining: arrows, path: [] }];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (isSolved(current.grid)) return current.path;

    const stateKey = current.remaining.map(a => a.id).sort().join(',');
    if (visited.has(stateKey)) continue;
    visited.add(stateKey);

    for (const arrow of current.remaining) {
      if (!canRemove(arrow, current.grid)) continue;
      const newGrid = removeArrow(arrow, current.grid);
      const newRemaining = current.remaining.filter(a => a.id !== arrow.id);
      queue.push({
        grid: newGrid,
        remaining: newRemaining,
        path: [...current.path, arrow.id],
      });
    }
  }

  return null;
}
