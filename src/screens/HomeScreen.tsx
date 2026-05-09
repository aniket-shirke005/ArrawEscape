import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HomeNavigationProp } from '../navigation/types';
import { useProgress } from '../hooks/useProgress';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Spacing } from '../theme/spacing';

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigationProp>();
  const { unlockedLevels } = useProgress();
  const lastUnlocked = Math.max(...unlockedLevels);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Arrow Escape</Text>
      <Text style={styles.subtitle}>A logic puzzle game</Text>
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Game', { levelId: lastUnlocked })}
      >
        <Text style={styles.primaryButtonText}>Play</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('LevelSelect')}
      >
        <Text style={styles.secondaryButtonText}>Levels</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  title: {
    ...Typography.titleLarge,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textMuted,
    marginBottom: Spacing.xxl,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xxl,
    borderRadius: 12,
    marginBottom: Spacing.md,
    width: '100%',
    alignItems: 'center',
  },
  primaryButtonText: {
    ...Typography.titleSmall,
    color: Colors.white,
  },
  secondaryButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xxl,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.primary,
    width: '100%',
    alignItems: 'center',
  },
  secondaryButtonText: {
    ...Typography.titleSmall,
    color: Colors.primary,
  },
});
