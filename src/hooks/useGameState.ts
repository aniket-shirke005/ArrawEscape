import { useState, useCallback, useRef } from 'react';
import { Arrow, GameState, Grid, Level } from '../types';
import { canRemove, removeArrow, isSolved, getValidMoves, buildGameState } from '../engine/gameEngine';
import { solveFromState } from '../engine/solver';
import { adService } from '../services/adService';
import { analyticsService } from '../services/analyticsService';

interface GameStateHook {
  gameState: GameState;
  validMoves: Arrow[];
  hintArrowId: string | null;
  invalidTapId: string | null;
  handleTap: (arrow: Arrow) => void;
  handleHint: () => void;
  handleReset: () => void;
}

export function useGameState(level: Level): GameStateHook {
  const initialState = buildGameState(level);
  const [gameState, setGameState] = useState<GameState>(initialState);
  const [hintArrowId, setHintArrowId] = useState<string | null>(null);
  const [invalidTapId, setInvalidTapId] = useState<string | null>(null);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const invalidTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const validMoves = getValidMoves(gameState.arrows, gameState.grid);

  const handleTap = useCallback((arrow: Arrow) => {
    setGameState(prev => {
      if (!canRemove(arrow, prev.grid)) {
        setInvalidTapId(arrow.id);
        if (invalidTimerRef.current) clearTimeout(invalidTimerRef.current);
        invalidTimerRef.current = setTimeout(() => setInvalidTapId(null), 400);
        return prev;
      }
      const newGrid = removeArrow(arrow, prev.grid);
      const newArrows = prev.arrows.filter(a => a.id !== arrow.id);
      const solved = isSolved(newGrid);
      return {
        ...prev,
        grid: newGrid,
        arrows: newArrows,
        moves: prev.moves + 1,
        solved,
      };
    });
  }, []);

  const handleHint = useCallback(() => {
    setGameState(prev => {
      if (prev.hintsUsed >= 2) {
        adService.showRewardedAd();
      }
      const path = solveFromState(prev.arrows, prev.grid);
      if (path && path.length > 0) {
        const nextId = path[0];
        setHintArrowId(nextId);
        if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
        hintTimerRef.current = setTimeout(() => setHintArrowId(null), 2000);
      }
      return { ...prev, hintsUsed: prev.hintsUsed + 1 };
    });
  }, []);

  const handleReset = useCallback(() => {
    analyticsService.logLevelFailed(level.id);
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    if (invalidTimerRef.current) clearTimeout(invalidTimerRef.current);
    setHintArrowId(null);
    setInvalidTapId(null);
    setGameState(buildGameState(level));
  }, [level]);

  return { gameState, validMoves, hintArrowId, invalidTapId, handleTap, handleHint, handleReset };
}
