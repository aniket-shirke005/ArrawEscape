import React, { useState, useCallback } from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { Arrow, Grid as GridType, Cell } from '../types';
import ArrowCell from './ArrowCell';
import { Spacing } from '../theme/spacing';

const GRID_PADDING = Spacing.md * 2;
const CELL_GAP = 4;

interface GridProps {
  grid: GridType;
  validMoves: Arrow[];
  hintArrowId: string | null;
  invalidTapId: string | null;
  onTap: (arrow: Arrow) => void;
}

export default function Grid({ grid, validMoves, hintArrowId, invalidTapId, onTap }: GridProps) {
  const { width } = useWindowDimensions();
  const cols = grid[0]?.length ?? 3;
  const cellSize = Math.floor((width - GRID_PADDING - CELL_GAP * cols) / cols);
  const validIds = new Set(validMoves.map(a => a.id));

  const [removingIds, setRemovingIds] = useState<Set<string>>(new Set());
  const [removedIds, setRemovedIds] = useState<Set<string>>(new Set());

  const handleTap = useCallback((arrow: Arrow) => {
    if (validIds.has(arrow.id)) {
      setRemovingIds(prev => new Set([...prev, arrow.id]));
    }
    onTap(arrow);
  }, [validIds, onTap]);

  const handleRemoveComplete = useCallback((arrowId: string) => {
    setRemovingIds(prev => { const s = new Set(prev); s.delete(arrowId); return s; });
    setRemovedIds(prev => new Set([...prev, arrowId]));
  }, []);

  return (
    <View style={styles.grid}>
      {grid.map((row, rowIdx) => (
        <View key={rowIdx} style={styles.row}>
          {row.map((cell: Cell, colIdx: number) => {
            if (cell === 0) {
              return (
                <View
                  key={`empty-${rowIdx}-${colIdx}`}
                  style={{ width: cellSize + CELL_GAP, height: cellSize + CELL_GAP }}
                />
              );
            }
            const arrow = cell as Arrow;
            if (removedIds.has(arrow.id)) {
              return (
                <View
                  key={arrow.id}
                  style={{ width: cellSize + CELL_GAP, height: cellSize + CELL_GAP }}
                />
              );
            }
            return (
              <ArrowCell
                key={arrow.id}
                arrow={arrow}
                cellSize={cellSize}
                isValid={validIds.has(arrow.id)}
                isHinted={arrow.id === hintArrowId}
                isInvalid={arrow.id === invalidTapId}
                isRemoving={removingIds.has(arrow.id)}
                onTap={handleTap}
                onRemoveComplete={handleRemoveComplete}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
  },
});
