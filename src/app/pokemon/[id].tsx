import React, { useEffect, useState, useCallback } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useColorScheme,
} from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { StatBar } from '@/components/stat-bar';
import { ErrorView, LoadingView } from '@/components/state-views';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TypeBadge } from '@/components/type-badge';
import {
  Colors,
  MaxContentWidth,
  Spacing,
  getTypeColor,
} from '@/constants/theme';
import {
  PokemonDetails,
  fetchPokemonDetails,
  formatPokedexNumber,
  formatPokemonName,
} from '@/services/pokemon';

export default function PokemonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const safeInsets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const colors = Colors[isDark ? 'dark' : 'light'];

  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const loadDetails = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPokemonDetails(id);
      setPokemon(data);
    } catch (err: any) {
      setError(err?.message || `Could not load details for Pokémon "${id}".`);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const primaryType = pokemon?.types[0] || 'normal';
  const typeAccentColor = getTypeColor(primaryType);

  const topInset = Math.max(safeInsets.top, Spacing.three);
  const bottomInset = safeInsets.bottom + Spacing.four;

  if (loading) {
    return (
      <ThemedView style={styles.centerView}>
        <LoadingView message="Loading Pokémon details..." />
      </ThemedView>
    );
  }

  if (error || !pokemon) {
    return (
      <ThemedView style={[styles.centerView, { paddingTop: topInset }]}>
        <View style={styles.navHeader}>
          <Pressable onPress={handleBack} style={styles.backButton} hitSlop={10}>
            <ThemedText style={styles.backIcon}>← Back</ThemedText>
          </Pressable>
        </View>
        <ErrorView message={error || 'Pokémon not found'} onRetry={loadDetails} />
      </ThemedView>
    );
  }

  // Convert heights & weights to standard units
  const heightMeters = (pokemon.height / 10).toFixed(1);
  const weightKg = (pokemon.weight / 10).toFixed(1);

  return (
    <View style={[styles.outerContainer, { backgroundColor: typeAccentColor }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomInset }]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.innerWrapper}>
          {/* Header Navigation Bar */}
          <View style={[styles.navHeader, { paddingTop: topInset }]}>
            <Pressable onPress={handleBack} style={styles.backButton} hitSlop={10}>
              <ThemedText style={styles.headerNavText}>← Back</ThemedText>
            </Pressable>
            <Pressable
              onPress={() => setIsFavorite((prev) => !prev)}
              style={styles.favoriteButton}
              hitSlop={10}>
              <ThemedText style={{ fontSize: 24, color: isFavorite ? '#E53935' : '#FFFFFF' }}>
                {isFavorite ? '♥' : '♡'}
              </ThemedText>
            </Pressable>
          </View>

          {/* Top Hero Section: Title & Number */}
          <View style={styles.heroTitleRow}>
            <ThemedText style={styles.pokemonName}>
              {formatPokemonName(pokemon.name)}
            </ThemedText>
            <ThemedText style={styles.pokedexNumber}>
              {formatPokedexNumber(pokemon.id)}
            </ThemedText>
          </View>

          {/* Artwork Image Container */}
          <View style={styles.artworkContainer}>
            <Image
              source={{ uri: pokemon.image }}
              style={styles.artworkImage}
              contentFit="contain"
              transition={300}
            />
          </View>

          {/* Details Card Body */}
          <ThemedView
            type="background"
            style={[
              styles.detailsCard,
              { backgroundColor: colors.background, borderColor: colors.backgroundSelected },
            ]}>
            {/* Type Badges */}
            <View style={styles.typeRow}>
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} size="large" />
              ))}
            </View>

            {/* About / Measurements Section */}
            <View style={styles.section}>
              <ThemedText type="smallBold" style={[styles.sectionTitle, { color: typeAccentColor }]}>
                About
              </ThemedText>

              <View style={styles.measurementsRow}>
                {/* Weight Card */}
                <View style={[styles.measurementCard, { backgroundColor: colors.backgroundElement }]}>
                  <ThemedText style={styles.measurementIcon}>⚖️</ThemedText>
                  <ThemedText type="subtitle" style={styles.measurementValue}>
                    {weightKg} kg
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    Weight
                  </ThemedText>
                </View>

                {/* Height Card */}
                <View style={[styles.measurementCard, { backgroundColor: colors.backgroundElement }]}>
                  <ThemedText style={styles.measurementIcon}>📏</ThemedText>
                  <ThemedText type="subtitle" style={styles.measurementValue}>
                    {heightMeters} m
                  </ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    Height
                  </ThemedText>
                </View>
              </View>
            </View>

            {/* Base Stats Section */}
            <View style={styles.section}>
              <ThemedText type="smallBold" style={[styles.sectionTitle, { color: typeAccentColor }]}>
                Base Stats
              </ThemedText>

              <View style={styles.statsContainer}>
                {pokemon.stats.map((st) => (
                  <StatBar
                    key={st.name}
                    label={st.name}
                    value={st.value}
                    type={primaryType}
                  />
                ))}
              </View>
            </View>
          </ThemedView>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
  },
  centerView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.four,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
  },
  innerWrapper: {
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  navHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.two,
  },
  backButton: {
    paddingVertical: Spacing.one,
  },
  backIcon: {
    fontSize: 16,
    fontWeight: '700',
  },
  headerNavText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  favoriteButton: {
    paddingVertical: Spacing.one,
  },
  heroTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    marginTop: Spacing.two,
    marginBottom: Spacing.three,
  },
  pokemonName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  pokedexNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.85)',
  },
  artworkContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    marginBottom: -40,
  },
  artworkImage: {
    width: 200,
    height: 200,
  },
  detailsCard: {
    borderRadius: 32,
    paddingHorizontal: Spacing.four,
    paddingTop: 50,
    paddingBottom: Spacing.five,
    marginHorizontal: Spacing.three,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    gap: Spacing.four,
  },
  typeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  section: {
    gap: Spacing.two,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  measurementsRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    marginTop: Spacing.one,
  },
  measurementCard: {
    flex: 1,
    padding: Spacing.three,
    borderRadius: 16,
    alignItems: 'center',
    gap: 4,
  },
  measurementIcon: {
    fontSize: 20,
  },
  measurementValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  statsContainer: {
    marginTop: Spacing.one,
  },
});
