import React from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import { Colors, Spacing, getTypeColor } from '@/constants/theme';
import { ThemedText } from './themed-text';

interface StatBarProps {
  label: string;
  value: number;
  maxValue?: number;
  type?: string;
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SATK',
  'special-defense': 'SDEF',
  speed: 'SPD',
};

export function StatBar({ label, value, maxValue = 255, type = 'normal' }: StatBarProps) {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];
  const barColor = getTypeColor(type);

  const displayLabel = STAT_LABELS[label.toLowerCase()] || label.toUpperCase();
  const percentage = Math.min(100, Math.max(0, (value / maxValue) * 100));

  return (
    <View style={styles.container}>
      <ThemedText style={[styles.label, { color: barColor }]}>
        {displayLabel}
      </ThemedText>
      <ThemedText style={[styles.value, { color: colors.text }]}>
        {value.toString().padStart(3, '0')}
      </ThemedText>
      <View style={[styles.track, { backgroundColor: colors.backgroundSelected }]}>
        <View
          style={[
            styles.fill,
            {
              width: `${percentage}%`,
              backgroundColor: barColor,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    gap: Spacing.two,
  },
  label: {
    width: 45,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'right',
  },
  value: {
    width: 32,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  track: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});
