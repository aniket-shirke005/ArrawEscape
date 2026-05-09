import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { analyticsService } from '../services/analyticsService';
import { adService } from '../services/adService';

const STORAGE_KEYS = {
  completed: 'arrow_escape_completed',
  unlocked: 'arrow_escape_unlocked',
};

const MAX_LEVEL = 21;

interface ProgressState {
  completedLevels: number[];
  unlockedLevels: number[];
  isLoading: boolean;
  markComplete: (levelId: number) => Promise<void>;
}

export function useProgress(): ProgressState {
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [unlockedLevels, setUnlockedLevels] = useState<number[]>([1]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [completedRaw, unlockedRaw] = await AsyncStorage.multiGet([
          STORAGE_KEYS.completed,
          STORAGE_KEYS.unlocked,
        ]);
        const completed: number[] = completedRaw[1] ? JSON.parse(completedRaw[1]) : [];
        const unlocked: number[] = unlockedRaw[1] ? JSON.parse(unlockedRaw[1]) : [1];
        setCompletedLevels(completed);
        setUnlockedLevels(unlocked.length > 0 ? unlocked : [1]);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const markComplete = useCallback(async (levelId: number) => {
    const [completedRaw, unlockedRaw] = await AsyncStorage.multiGet([
      STORAGE_KEYS.completed,
      STORAGE_KEYS.unlocked,
    ]);

    const currentCompleted: number[] = completedRaw[1] ? JSON.parse(completedRaw[1]) : [];
    const currentUnlocked: number[] = unlockedRaw[1] ? JSON.parse(unlockedRaw[1]) : [1];

    const updatedCompleted = currentCompleted.includes(levelId)
      ? currentCompleted
      : [...currentCompleted, levelId];

    await AsyncStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(updatedCompleted));
    setCompletedLevels(updatedCompleted);

    if (updatedCompleted.length % 3 === 0) {
      adService.showInterstitialAd();
    }
    analyticsService.logLevelComplete(levelId, 0, 0);

    if (levelId < MAX_LEVEL) {
      const updatedUnlocked = currentUnlocked.includes(levelId + 1)
        ? currentUnlocked
        : [...currentUnlocked, levelId + 1];
      await AsyncStorage.setItem(STORAGE_KEYS.unlocked, JSON.stringify(updatedUnlocked));
      setUnlockedLevels(updatedUnlocked);
    }
  }, []);

  return { completedLevels, unlockedLevels, isLoading, markComplete };
}
