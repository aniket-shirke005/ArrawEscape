import React, { useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { GameNavigationProp, GameRouteProp } from '../navigation/types';
import { LEVELS } from '../levels/levels';
import { useGameState } from '../hooks/useGameState';
import { useProgress } from '../hooks/useProgress';
import Grid from '../components/Grid';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Spacing } from '../theme/spacing';

export default function GameScreen() {
  const navigation = useNavigation<GameNavigationProp>();
  const route = useRoute<GameRouteProp>();
  const { levelId } = route.params;

  const level = LEVELS.find(l => l.id === levelId)!;
  const { gameState, validMoves, hintArrowId, invalidTapId, handleTap, handleHint, handleReset } =
    useGameState(level);
  const { completedLevels, isLoading, markComplete } = useProgress();

  useEffect(() => {
    if (gameState.solved && !completedLevels.includes(levelId)) {
      markComplete(levelId);
    }
  }, [gameState.solved]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  const isLastLevel = levelId === LEVELS.length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Text style={styles.iconButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVEL {levelId} / {LEVELS.length}</Text>
        <TouchableOpacity onPress={handleReset} style={styles.iconButton}>
          <Text style={styles.iconButtonText}>↺</Text>
        </TouchableOpacity>
      </View>

      {/* Level title */}
      <Text style={styles.levelTitle}>{level.title}</Text>

      {/* Stats pills */}
      <View style={styles.statsRow}>
        <View style={styles.pill}>
          <Text style={styles.pillLabel}>MOVES</Text>
          <Text style={styles.pillValue}>{gameState.moves}</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillLabel}>ARROWS</Text>
          <Text style={styles.pillValue}>{gameState.arrows.length}</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillLabel}>HINTS</Text>
          <Text style={styles.pillValue}>{gameState.hintsUsed}</Text>
        </View>
      </View>

      {/* Grid */}
      <View style={styles.gridContainer}>
        <Grid
          grid={gameState.grid}
          validMoves={validMoves}
          hintArrowId={hintArrowId}
          invalidTapId={invalidTapId}
          onTap={handleTap}
        />
      </View>

      {/* Hint button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.hintButton} onPress={handleHint}>
          <Text style={styles.hintButtonText}>💡  HINT</Text>
        </TouchableOpacity>
      </View>

      {/* Victory overlay */}
      {gameState.solved && (
        <View style={styles.overlay}>
          <View style={styles.victoryCard}>
            <View style={styles.checkCircle}>
              <Text style={styles.checkMark}>✓</Text>
            </View>
            <Text style={styles.victoryTitle}>LEVEL COMPLETE</Text>
            <Text style={styles.victoryStat}>Solved in {gameState.moves} move{gameState.moves !== 1 ? 's' : ''}</Text>
            {!isLastLevel ? (
              <TouchableOpacity
                style={styles.nextButton}
                onPress={() => navigation.replace('Game', { levelId: levelId + 1 })}
              >
                <Text style={styles.nextButtonText}>NEXT LEVEL →</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.nextButton}
                onPress={() => navigation.navigate('LevelSelect')}
              >
                <Text style={styles.nextButtonText}>ALL DONE!</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={handleReset} style={styles.replayLink}>
              <Text style={styles.replayText}>Play again</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: Colors.background },
  loadingContainer:{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  iconButton: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.surface,
    alignItems: 'center', justifyContent: 'center',
  },
  iconButtonText: { ...Typography.titleMedium, color: Colors.text },
  headerTitle: {
    flex: 1, textAlign: 'center',
    ...Typography.titleSmall,
    color: Colors.textMuted,
  },

  levelTitle: {
    textAlign: 'center',
    ...Typography.body,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  pill: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    minWidth: 72,
  },
  pillLabel: { ...Typography.caption, color: Colors.textMuted },
  pillValue: { ...Typography.body, color: Colors.text, fontWeight: '700' },

  gridContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  bottomBar: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  hintButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.primaryDim,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  hintButtonText: { ...Typography.titleSmall, color: Colors.primary },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  victoryCard: {
    backgroundColor: Colors.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.xl,
    alignItems: 'center',
    width: '100%',
  },
  checkCircle: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: Colors.primaryGlow,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  checkMark:    { fontSize: 32, color: Colors.primary },
  victoryTitle: { ...Typography.titleSmall, color: Colors.text, marginBottom: Spacing.sm },
  victoryStat:  { ...Typography.body, color: Colors.textMuted, marginBottom: Spacing.xl },
  nextButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: Spacing.md,
    width: '100%',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  nextButtonText: { ...Typography.titleSmall, color: Colors.background },
  replayLink:     { padding: Spacing.sm },
  replayText:     { ...Typography.body, color: Colors.textMuted },
});
