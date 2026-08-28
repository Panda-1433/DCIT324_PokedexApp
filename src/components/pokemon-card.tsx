import React, { useState } from 'react';
import { Pressable, StyleSheet, View, useColorScheme } from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { PokemonCardData, formatPokemonName } from '@/services/pokemon';
import { Colors, Spacing, getTypeCardBackground, getTypeColor } from '@/constants/theme';
import { TypeBadge } from './type-badge';
import { ThemedText } from './themed-text';

interface PokemonCardProps {
  pokemon: PokemonCardData;
  onPress?: () => void;
  isFavoriteInitial?: boolean;
}

export function PokemonCard({ pokemon, onPress, isFavoriteInitial = false }: PokemonCardProps) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];
  const [isFavorite, setIsFavorite] = useState(isFavoriteInitial);

  const primaryType = pokemon.types[0] || 'normal';
  const cardBgColor = getTypeCardBackground(primaryType, isDark);
  const typeAccentColor = getTypeColor(primaryType);

  const toggleFavorite = (e: any) => {
    e.stopPropagation?.();
    e.preventDefault?.();
    setIsFavorite((prev) => !prev);
  };

  return (
    <Link href={`/pokemon/${pokemon.id}` as any} asChild>

      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: cardBgColor,
            borderColor: isDark ? `${typeAccentColor}40` : `${typeAccentColor}25`,
          },
          pressed && styles.pressed,
        ]}>
        {/* Top Header: Number and Heart Favorite */}
        <View style={styles.cardHeader}>
          <ThemedText style={[styles.number, { color: colors.textSecondary }]}>
            {pokemon.formattedNumber}
          </ThemedText>
          <Pressable
            onPress={toggleFavorite}
            hitSlop={10}
            style={styles.favoriteButton}>
            <ThemedText style={{ fontSize: 18, color: isFavorite ? '#E53935' : colors.textSecondary }}>
              {isFavorite ? '♥' : '♡'}
            </ThemedText>
          </Pressable>
        </View>

        {/* Main Content: Name, Types, Artwork */}
        <View style={styles.cardBody}>
          <View style={styles.infoSection}>
            <ThemedText type="subtitle" numberOfLines={1} style={styles.name}>
              {formatPokemonName(pokemon.name)}
            </ThemedText>
            <View style={styles.typeBadgeContainer}>
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} size="small" />
              ))}
            </View>
          </View>

          <Image
            source={{ uri: pokemon.image }}
            style={styles.image}
            contentFit="contain"
            transition={300}
          />
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: Spacing.three,
    marginVertical: Spacing.one,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.one,
  },
  number: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  favoriteButton: {
    padding: 2,
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoSection: {
    flex: 1,
    paddingRight: Spacing.two,
    gap: Spacing.two,
  },
  name: {
    fontSize: 18,
    fontWeight: '800',
  },
  typeBadgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  image: {
    width: 80,
    height: 80,
  },
});
