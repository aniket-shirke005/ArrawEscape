import { renderHook, act } from '@testing-library/react-native';
import { useGameState } from '../../src/hooks/useGameState';
import { Level } from '../../src/types';

const simpleLevel: Level = {
  id: 1, title: 'Test', rows: 3, cols: 3,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2', x: 0, y: 1, direction: 'DOWN' },
    { id: 'a3', x: 0, y: 2, direction: 'DOWN' },
  ],
};

describe('useGameState', () => {
  it('initialises state from level', () => {
    const { result } = renderHook(() => useGameState(simpleLevel));
    expect(result.current.gameState.arrows).toHaveLength(3);
    expect(result.current.gameState.moves).toBe(0);
    expect(result.current.gameState.solved).toBe(false);
    expect(result.current.validMoves.map(a => a.id)).toContain('a3');
    expect(result.current.validMoves.map(a => a.id)).not.toContain('a1');
  });

  it('handleTap on valid arrow removes it and increments moves', () => {
    const { result } = renderHook(() => useGameState(simpleLevel));
    const a3 = simpleLevel.arrows[2];
    act(() => { result.current.handleTap(a3); });
    expect(result.current.gameState.arrows.find(a => a.id === 'a3')).toBeUndefined();
    expect(result.current.gameState.moves).toBe(1);
  });

  it('handleTap on invalid arrow does not remove it', () => {
    const { result } = renderHook(() => useGameState(simpleLevel));
    const a1 = simpleLevel.arrows[0];
    act(() => { result.current.handleTap(a1); });
    expect(result.current.gameState.arrows.find(a => a.id === 'a1')).toBeDefined();
    expect(result.current.gameState.moves).toBe(0);
  });

  it('sets solved to true when all arrows removed', () => {
    const { result } = renderHook(() => useGameState(simpleLevel));
    act(() => { result.current.handleTap(simpleLevel.arrows[2]); });
    act(() => { result.current.handleTap(simpleLevel.arrows[1]); });
    act(() => { result.current.handleTap(simpleLevel.arrows[0]); });
    expect(result.current.gameState.solved).toBe(true);
  });

  it('handleReset restores original state', () => {
    const { result } = renderHook(() => useGameState(simpleLevel));
    act(() => { result.current.handleTap(simpleLevel.arrows[2]); });
    expect(result.current.gameState.moves).toBe(1);
    act(() => { result.current.handleReset(); });
    expect(result.current.gameState.moves).toBe(0);
    expect(result.current.gameState.arrows).toHaveLength(3);
    expect(result.current.gameState.hintsUsed).toBe(0);
  });

  it('handleHint highlights a valid move', () => {
    const { result } = renderHook(() => useGameState(simpleLevel));
    act(() => { result.current.handleHint(); });
    expect(result.current.hintArrowId).not.toBeNull();
    expect(result.current.gameState.hintsUsed).toBe(1);
  });
});
