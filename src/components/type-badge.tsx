import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getTypeColor } from '@/constants/theme';

interface TypeBadgeProps {
  type: string;
  size?: 'small' | 'medium' | 'large';
}

export function TypeBadge({ type, size = 'small' }: TypeBadgeProps) {
  const badgeColor = getTypeColor(type);

  const isSmall = size === 'small';
  const isLarge = size === 'large';

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: badgeColor },
        isSmall && styles.badgeSmall,
        isLarge && styles.badgeLarge,
      ]}>
      <Text
        style={[
          styles.text,
          isSmall && styles.textSmall,
          isLarge && styles.textLarge,
        ]}>
        {type.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  badgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeLarge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 0.5,
  },
  textSmall: {
    fontSize: 10,
  },
  textLarge: {
    fontSize: 13,
  },
});
