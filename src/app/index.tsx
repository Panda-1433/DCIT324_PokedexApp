import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { ActivityIndicator, FlatList, Platform, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PokemonCard } from '@/components/pokemon-card';
import { SearchBar } from '@/components/search-bar';
import { EmptyView, ErrorView, LoadingView } from '@/components/state-views';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import {
  PokemonCardData,
  fetchPokemonList,
  searchPokemonByNameOrId,
} from '@/services/pokemon';

const PAGE_SIZE = 30;

export default function HomeScreen() {
  const router = useRouter();
  const safeInsets = useSafeAreaInsets();

  const [pokemonList, setPokemonList] = useState<PokemonCardData[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchedPokemon, setSearchedPokemon] = useState<PokemonCardData | null>(null);
  const [isSearchingApi, setIsSearchingApi] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Initial load
  const loadPokemon = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPokemonList(PAGE_SIZE, 0);
      setPokemonList(data);
      setHasMore(data.length === PAGE_SIZE);
    } catch (err: any) {
      setError(err?.message || 'Unable to load Pokémon list. Please check your network connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPokemon();
  }, [loadPokemon]);

  // Handle API search for specific queries not in current list
  useEffect(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) {
      setSearchedPokemon(null);
      setIsSearchingApi(false);
      return;
    }

    const localMatch = pokemonList.some(
      (p) => p.name.toLowerCase().includes(trimmed) || p.id.toString() === trimmed
    );

    const isNumeric = /^\d+$/.test(trimmed);
    const isMeaningful = isNumeric || trimmed.length >= 3;

    if (!localMatch && isMeaningful) {
      setIsSearchingApi(true);
      const timer = setTimeout(async () => {
        const result = await searchPokemonByNameOrId(trimmed);
        setSearchedPokemon(result);
        setIsSearchingApi(false);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setSearchedPokemon(null);
      setIsSearchingApi(false);
    }
  }, [searchQuery, pokemonList]);


  // Pagination / Load More
  const loadMore = async () => {
    if (loadingMore || !hasMore || searchQuery.trim().length > 0 || loading) return;

    try {
      setLoadingMore(true);
      const nextOffset = pokemonList.length;
      const newData = await fetchPokemonList(PAGE_SIZE, nextOffset);

      if (newData.length < PAGE_SIZE) {
        setHasMore(false);
      }

      setPokemonList((prev) => {
        const existingIds = new Set(prev.map((item) => item.id));
        const filteredNew = newData.filter((item) => !existingIds.has(item.id));
        return [...prev, ...filteredNew];
      });
    } catch (err) {
      console.error('Error loading more Pokémon:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  const displayList = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return pokemonList;

    const filtered = pokemonList.filter(
      (p) => p.name.toLowerCase().includes(trimmed) || p.id.toString() === trimmed
    );

    if (filtered.length > 0) return filtered;
    if (searchedPokemon) return [searchedPokemon];
    return [];
  }, [pokemonList, searchQuery, searchedPokemon]);

  const handleCardPress = (id: number) => {
    router.push(`/pokemon/${id}` as any);
  };

  const topInset = Platform.OS === 'web' ? Spacing.four : Math.max(safeInsets.top, Spacing.three);
  const bottomInset = safeInsets.bottom + BottomTabInset + Spacing.four;

  return (
    <ThemedView style={styles.outerContainer}>
      <View
        style={[
          styles.container,
          {
            paddingTop: topInset,
            paddingBottom: bottomInset,
          },
        ]}>
        {/* Header Section */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Pokédex
          </ThemedText>
          <ThemedText style={styles.subtitle} themeColor="textSecondary">
            Search and discover Pokémon with live PokeAPI data
          </ThemedText>

          {/* Search Input */}
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search Pokémon by name or ID..."
          />
        </View>

        {/* Main Content View */}
        {loading || isSearchingApi ? (
          <LoadingView message={isSearchingApi ? `Searching PokeAPI for "${searchQuery}"...` : 'Fetching Pokémon from PokeAPI...'} />
        ) : error ? (
          <ErrorView message={error} onRetry={loadPokemon} />
        ) : displayList.length === 0 ? (
          <EmptyView query={searchQuery} />
        ) : (
          <FlatList
            data={displayList}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <PokemonCard pokemon={item} onPress={() => handleCardPress(item.id)} />
            )}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              loadingMore ? (
                <View style={styles.footerLoader}>
                  <ActivityIndicator size="small" color="#E53935" />
                  <ThemedText style={styles.footerText} themeColor="textSecondary">
                    Loading more Pokémon...
                  </ThemedText>
                </View>
              ) : null
            }
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.three,
  },
  header: {
    marginBottom: Spacing.two,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
    marginBottom: Spacing.one,
  },
  listContent: {
    paddingBottom: Spacing.four,
  },
  footerLoader: {
    paddingVertical: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
  },
  footerText: {
    fontSize: 12,
  },
});
