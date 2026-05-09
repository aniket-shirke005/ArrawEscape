import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LevelSelectNavigationProp } from '../navigation/types';
import { useProgress } from '../hooks/useProgress';
import { LEVELS } from '../levels/levels';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Spacing } from '../theme/spacing';

const LEVELS_PER_ROW = 4;
const CARD_SIZE = 72;

export default function LevelSelectScreen() {
  const navigation = useNavigation<LevelSelectNavigationProp>();
  const { completedLevels, unlockedLevels } = useProgress();
  const lastUnlocked = Math.max(...unlockedLevels);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Text style={styles.iconButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LEVELS</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.grid}>
        {chunk(LEVELS, LEVELS_PER_ROW).map((row, rowIdx) => (
          <View key={rowIdx} style={styles.row}>
            {row.map(level => {
              const isUnlocked  = unlockedLevels.includes(level.id);
              const isCompleted = completedLevels.includes(level.id);
              const isCurrent   = level.id === lastUnlocked && !isCompleted;
              return (
                <TouchableOpacity
                  key={level.id}
                  disabled={!isUnlocked}
                  onPress={() => navigation.navigate('Game', { levelId: level.id })}
                  style={[
                    styles.card,
                    !isUnlocked && styles.cardLocked,
                    isUnlocked && !isCompleted && !isCurrent && styles.cardUnlocked,
                    isCompleted && styles.cardCompleted,
                    isCurrent && styles.cardCurrent,
                  ]}
                >
                  <Text style={[
                    styles.cardNumber,
                    !isUnlocked && styles.cardNumberLocked,
                    isCompleted && styles.cardNumberCompleted,
                  ]}>
                    {isCompleted ? '✓' : level.id}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function chunk<T>(arr: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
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
    color: Colors.text,
  },

  grid: { paddingHorizontal: Spacing.md, paddingTop: Spacing.md, paddingBottom: Spacing.xl },
  row:  { flexDirection: 'row', marginBottom: Spacing.sm },

  card: {
    width: CARD_SIZE, height: CARD_SIZE,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  cardLocked:    { backgroundColor: Colors.locked,  borderColor: Colors.border },
  cardUnlocked:  { backgroundColor: Colors.surface, borderColor: Colors.border },
  cardCompleted: { backgroundColor: Colors.surface, borderColor: Colors.primary },
  cardCurrent: {
    backgroundColor: Colors.surface,
    borderColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },

  cardNumber:          { ...Typography.titleSmall, color: Colors.text },
  cardNumberLocked:    { color: Colors.lockedText },
  cardNumberCompleted: { color: Colors.primary, fontSize: 20 },
});
