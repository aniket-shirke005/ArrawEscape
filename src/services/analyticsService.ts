export const analyticsService = {
  logEvent: (name: string, params?: Record<string, unknown>): void => {
    console.log('[Analytics]', name, params ?? '');
  },
  logLevelComplete: (levelId: number, moves: number, hintsUsed: number): void => {
    console.log('[Analytics] level_complete', { levelId, moves, hintsUsed });
  },
  logLevelFailed: (levelId: number): void => {
    console.log('[Analytics] level_failed', { levelId });
  },
};
