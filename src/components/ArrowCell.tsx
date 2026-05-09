import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Arrow } from '../types';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';

const ARROW_SYMBOLS: Record<string, string> = {
  UP: '↑', DOWN: '↓', LEFT: '←', RIGHT: '→',
};

interface ArrowCellProps {
  arrow: Arrow;
  cellSize: number;
  isValid: boolean;
  isHinted: boolean;
  isInvalid: boolean;
  isRemoving: boolean;
  onTap: (arrow: Arrow) => void;
  onRemoveComplete: (arrowId: string) => void;
}

export default function ArrowCell({
  arrow, cellSize, isValid, isHinted, isInvalid, isRemoving, onTap, onRemoveComplete,
}: ArrowCellProps) {
  const translateX = useRef(new Animated.Value(0)).current;
  const opacity    = useRef(new Animated.Value(1)).current;
  const scale      = useRef(new Animated.Value(1)).current;
  const prevIsInvalid  = useRef(false);
  const prevIsRemoving = useRef(false);

  useEffect(() => {
    if (isInvalid && !prevIsInvalid.current) {
      Animated.sequence([
        Animated.timing(translateX, { toValue:  8, duration: 50, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: -8, duration: 50, useNativeDriver: true }),
        Animated.timing(translateX, { toValue:  8, duration: 50, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: -8, duration: 50, useNativeDriver: true }),
        Animated.timing(translateX, { toValue:  0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
    prevIsInvalid.current = isInvalid;
  }, [isInvalid]);

  useEffect(() => {
    if (isRemoving && !prevIsRemoving.current) {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0,   duration: 220, useNativeDriver: true }),
        Animated.timing(scale,   { toValue: 0.5, duration: 220, useNativeDriver: true }),
      ]).start(({ finished }) => { if (finished) onRemoveComplete(arrow.id); });
    }
    prevIsRemoving.current = isRemoving;
  }, [isRemoving]);

  const getBorderColor = () => {
    if (isHinted)  return Colors.info;
    if (isValid)   return Colors.primary;
    if (isInvalid) return Colors.danger;
    return Colors.border;
  };

  const getBgColor = () => {
    if (isHinted)  return Colors.infoGlow;
    if (isValid)   return Colors.primaryGlow;
    if (isInvalid) return Colors.dangerGlow;
    return Colors.surface2;
  };

  return (
    <Animated.View style={{ transform: [{ translateX }, { scale }], opacity }}>
      <TouchableOpacity
        onPress={() => onTap(arrow)}
        style={[styles.cell, {
          width: cellSize,
          height: cellSize,
          borderColor: getBorderColor(),
          backgroundColor: getBgColor(),
        }]}
        activeOpacity={0.75}
      >
        <Text style={styles.symbol}>{ARROW_SYMBOLS[arrow.direction]}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 12,
    margin: 3,
  },
  symbol: {
    ...Typography.arrowSymbol,
    color: Colors.text,
  },
});
