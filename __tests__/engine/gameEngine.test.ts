import { canRemove, removeArrow, isSolved, getValidMoves, buildGameState } from '../../src/engine/gameEngine';
import { Arrow, Grid, Level } from '../../src/types';

const makeGrid = (rows: number, cols: number): Grid =>
  Array.from({ length: rows }, () => Array(cols).fill(0));

describe('canRemove', () => {
  it('returns true when target cell is out of bounds (UP)', () => {
    const grid = makeGrid(3, 3);
    const arrow: Arrow = { id: 'a1', x: 1, y: 0, direction: 'UP' };
    expect(canRemove(arrow, grid)).toBe(true);
  });

  it('returns true when target cell is out of bounds (LEFT)', () => {
    const grid = makeGrid(3, 3);
    const arrow: Arrow = { id: 'a1', x: 0, y: 1, direction: 'LEFT' };
    expect(canRemove(arrow, grid)).toBe(true);
  });

  it('returns true when target cell is empty (0)', () => {
    const grid = makeGrid(3, 3);
    const arrow: Arrow = { id: 'a1', x: 0, y: 0, direction: 'RIGHT' };
    expect(canRemove(arrow, grid)).toBe(true);
  });

  it('returns false when target cell has an arrow', () => {
    const grid = makeGrid(3, 3);
    const blocker: Arrow = { id: 'a2', x: 1, y: 0, direction: 'UP' };
    grid[0][1] = blocker;
    const arrow: Arrow = { id: 'a1', x: 0, y: 0, direction: 'RIGHT' };
    expect(canRemove(arrow, grid)).toBe(false);
  });

  it('returns true when target cell is out of bounds (DOWN)', () => {
    const grid = makeGrid(3, 3);
    const arrow: Arrow = { id: 'a1', x: 1, y: 2, direction: 'DOWN' };
    expect(canRemove(arrow, grid)).toBe(true);
  });

  it('returns true when target cell is out of bounds (RIGHT)', () => {
    const grid = makeGrid(3, 3);
    const arrow: Arrow = { id: 'a1', x: 2, y: 1, direction: 'RIGHT' };
    expect(canRemove(arrow, grid)).toBe(true);
  });
});

describe('removeArrow', () => {
  it('sets the arrow cell to 0', () => {
    const grid = makeGrid(3, 3);
    const arrow: Arrow = { id: 'a1', x: 1, y: 1, direction: 'UP' };
    grid[1][1] = arrow;
    const result = removeArrow(arrow, grid);
    expect(result[1][1]).toBe(0);
  });

  it('returns a new grid (does not mutate original)', () => {
    const grid = makeGrid(3, 3);
    const arrow: Arrow = { id: 'a1', x: 0, y: 0, direction: 'DOWN' };
    grid[0][0] = arrow;
    const result = removeArrow(arrow, grid);
    expect(result).not.toBe(grid);
    expect(result[0]).not.toBe(grid[0]);
    expect(grid[0][0]).toEqual(arrow);
  });

  it('does not modify other cells', () => {
    const grid = makeGrid(3, 3);
    const a1: Arrow = { id: 'a1', x: 0, y: 0, direction: 'DOWN' };
    const a2: Arrow = { id: 'a2', x: 1, y: 0, direction: 'UP' };
    grid[0][0] = a1;
    grid[0][1] = a2;
    const result = removeArrow(a1, grid);
    expect(result[0][0]).toBe(0);
    expect(result[0][1]).toEqual(a2);
  });
});

describe('isSolved', () => {
  it('returns true for an all-zero grid', () => {
    const grid = makeGrid(3, 3);
    expect(isSolved(grid)).toBe(true);
  });

  it('returns false when any cell has an arrow', () => {
    const grid = makeGrid(3, 3);
    grid[1][1] = { id: 'a1', x: 1, y: 1, direction: 'UP' };
    expect(isSolved(grid)).toBe(false);
  });

  it('returns true after all arrows removed', () => {
    const grid = makeGrid(2, 2);
    const arrow: Arrow = { id: 'a1', x: 0, y: 0, direction: 'RIGHT' };
    grid[0][0] = arrow;
    const result = removeArrow(arrow, grid);
    expect(isSolved(result)).toBe(true);
  });
});

describe('getValidMoves', () => {
  it('returns only arrows that can be removed', () => {
    const grid = makeGrid(3, 3);
    const a1: Arrow = { id: 'a1', x: 0, y: 0, direction: 'RIGHT' };
    const a2: Arrow = { id: 'a2', x: 1, y: 0, direction: 'RIGHT' };
    const a3: Arrow = { id: 'a3', x: 2, y: 0, direction: 'RIGHT' };
    grid[0][0] = a1;
    grid[0][1] = a2;
    grid[0][2] = a3;
    const valid = getValidMoves([a1, a2, a3], grid);
    expect(valid).toHaveLength(1);
    expect(valid[0].id).toBe('a3');
  });

  it('returns empty array when no moves available', () => {
    const grid = makeGrid(2, 2);
    const a1: Arrow = { id: 'a1', x: 0, y: 0, direction: 'RIGHT' };
    const a2: Arrow = { id: 'a2', x: 1, y: 0, direction: 'DOWN' };
    const a3: Arrow = { id: 'a3', x: 1, y: 1, direction: 'LEFT' };
    const a4: Arrow = { id: 'a4', x: 0, y: 1, direction: 'UP' };
    grid[0][0] = a1; grid[0][1] = a2;
    grid[1][0] = a4; grid[1][1] = a3;
    const valid = getValidMoves([a1, a2, a3, a4], grid);
    expect(valid).toHaveLength(0);
  });
});

describe('buildGameState', () => {
  it('builds grid correctly from level', () => {
    const level: Level = {
      id: 1, title: 'Test', rows: 3, cols: 3,
      arrows: [
        { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
        { id: 'a2', x: 0, y: 1, direction: 'DOWN' },
      ],
    };
    const state = buildGameState(level);
    expect(state.grid[0][0]).toEqual(level.arrows[0]);
    expect(state.grid[1][0]).toEqual(level.arrows[1]);
    expect(state.grid[2][0]).toBe(0);
    expect(state.moves).toBe(0);
    expect(state.hintsUsed).toBe(0);
    expect(state.solved).toBe(false);
  });

  it('initialises all remaining cells as 0', () => {
    const level: Level = {
      id: 1, title: 'Test', rows: 2, cols: 2,
      arrows: [{ id: 'a1', x: 0, y: 0, direction: 'RIGHT' }],
    };
    const state = buildGameState(level);
    expect(state.grid[0][1]).toBe(0);
    expect(state.grid[1][0]).toBe(0);
    expect(state.grid[1][1]).toBe(0);
  });
});
