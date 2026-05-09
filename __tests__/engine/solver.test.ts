import { solve } from '../../src/engine/solver';
import { Level } from '../../src/types';

const chain3: Level = {
  id: 1, title: 'Chain', rows: 3, cols: 3,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2', x: 0, y: 1, direction: 'DOWN' },
    { id: 'a3', x: 0, y: 2, direction: 'DOWN' },
  ],
};

const unsolvable: Level = {
  id: 99, title: 'Deadlock', rows: 2, cols: 2,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2', x: 1, y: 0, direction: 'DOWN' },
    { id: 'a3', x: 1, y: 1, direction: 'LEFT' },
    { id: 'a4', x: 0, y: 1, direction: 'UP' },
  ],
};

describe('solve', () => {
  it('returns a solution for a simple chain', () => {
    const solution = solve(chain3);
    expect(solution).not.toBeNull();
    expect(solution).toHaveLength(3);
    expect(solution![0]).toBe('a3');
    expect(solution![1]).toBe('a2');
    expect(solution![2]).toBe('a1');
  });

  it('returns null for an unsolvable level', () => {
    const solution = solve(unsolvable);
    expect(solution).toBeNull();
  });

  it('returns correct length for 4-arrow level', () => {
    const level: Level = {
      id: 2, title: '4 arrows', rows: 3, cols: 3,
      arrows: [
        { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
        { id: 'a2', x: 0, y: 1, direction: 'DOWN' },
        { id: 'a3', x: 0, y: 2, direction: 'RIGHT' },
        { id: 'a4', x: 1, y: 2, direction: 'RIGHT' },
      ],
    };
    const solution = solve(level);
    expect(solution).not.toBeNull();
    expect(solution).toHaveLength(4);
  });
});
