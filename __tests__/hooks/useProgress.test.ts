import { renderHook, act } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useProgress } from '../../src/hooks/useProgress';

beforeEach(() => {
  AsyncStorage.clear();
});

describe('useProgress', () => {
  it('starts with level 1 unlocked and isLoading false after init', async () => {
    const { result } = renderHook(() => useProgress());
    await act(async () => {});
    expect(result.current.isLoading).toBe(false);
    expect(result.current.unlockedLevels).toContain(1);
    expect(result.current.completedLevels).toHaveLength(0);
  });

  it('markComplete adds level to completedLevels', async () => {
    const { result } = renderHook(() => useProgress());
    await act(async () => {});
    await act(async () => {
      await result.current.markComplete(1);
    });
    expect(result.current.completedLevels).toContain(1);
  });

  it('markComplete unlocks next level', async () => {
    const { result } = renderHook(() => useProgress());
    await act(async () => {});
    await act(async () => {
      await result.current.markComplete(1);
    });
    expect(result.current.unlockedLevels).toContain(2);
  });

  it('markComplete does not unlock beyond level 20', async () => {
    const { result } = renderHook(() => useProgress());
    await act(async () => {});
    await act(async () => {
      await result.current.markComplete(20);
    });
    expect(result.current.unlockedLevels).not.toContain(21);
  });

  it('persists progress across remounts', async () => {
    const { result: r1 } = renderHook(() => useProgress());
    await act(async () => {});
    await act(async () => { await r1.current.markComplete(3); });

    const { result: r2 } = renderHook(() => useProgress());
    await act(async () => {});
    expect(r2.current.completedLevels).toContain(3);
    expect(r2.current.unlockedLevels).toContain(4);
  });
});
