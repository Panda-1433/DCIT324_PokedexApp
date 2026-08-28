import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Spacing } from '@/constants/theme';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

interface LoadingViewProps {
  message?: string;
}

export function LoadingView({ message = 'Catching Pokémon...' }: LoadingViewProps) {
  return (
    <View style={styles.centerContainer}>
      <ActivityIndicator size="large" color="#E53935" />
      <ThemedText style={styles.loadingText} themeColor="textSecondary">
        {message}
      </ThemedText>
    </View>
  );
}

interface ErrorViewProps {
  message: string;
  onRetry: () => void;
}

export function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <View style={styles.centerContainer}>
      <ThemedText style={styles.errorIcon}>⚠️</ThemedText>
      <ThemedText type="subtitle" style={styles.errorTitle}>
        Oops! Something went wrong
      </ThemedText>
      <ThemedText style={styles.errorMessage} themeColor="textSecondary">
        {message}
      </ThemedText>
      <Pressable style={styles.retryButton} onPress={onRetry}>
        <ThemedText style={styles.retryText}>Try Again</ThemedText>
      </Pressable>
    </View>
  );
}

interface EmptyViewProps {
  query: string;
}

export function EmptyView({ query }: EmptyViewProps) {
  return (
    <View style={styles.centerContainer}>
      <ThemedText style={styles.emptyIcon}>🔍</ThemedText>
      <ThemedText type="subtitle" style={styles.emptyTitle}>
        No Pokémon Found
      </ThemedText>
      <ThemedText style={styles.emptyMessage} themeColor="textSecondary">
        No results found matching &quot;{query}&quot;. Try searching for another name.
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  centerContainer: {
    padding: Spacing.six,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  loadingText: {
    marginTop: Spacing.two,
    fontSize: 14,
    fontWeight: '500',
  },
  errorIcon: {
    fontSize: 40,
    marginBottom: Spacing.one,
  },
  errorTitle: {
    textAlign: 'center',
  },
  errorMessage: {
    textAlign: 'center',
    fontSize: 14,
    marginBottom: Spacing.two,
  },
  retryButton: {
    backgroundColor: '#E53935',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: 20,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: Spacing.one,
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptyMessage: {
    textAlign: 'center',
    fontSize: 14,
  },
});
