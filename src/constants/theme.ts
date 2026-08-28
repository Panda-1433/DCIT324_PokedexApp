/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

export const PokemonTypeColors: Record<string, string> = {
  grass: '#74CB48',
  fire: '#F57D31',
  water: '#6493EB',
  electric: '#F9CF30',
  bug: '#A7B723',
  normal: '#AAA67F',
  poison: '#A43E9E',
  ground: '#DEC16B',
  fairy: '#E69EAC',
  fighting: '#C12C28',
  psychic: '#FB5584',
  rock: '#B69E31',
  ghost: '#70559B',
  ice: '#9AD6DF',
  dragon: '#7037FF',
  dark: '#75574C',
  steel: '#B7B9D0',
  flying: '#A891EC',
};

export function getTypeColor(type?: string): string {
  if (!type) return '#AAA67F';
  const key = type.toLowerCase();
  return PokemonTypeColors[key] || '#AAA67F';
}

export function getTypeCardBackground(type?: string, isDark: boolean = false): string {
  const baseColor = getTypeColor(type);
  // Soft pastel/card background tint
  return isDark ? `${baseColor}22` : `${baseColor}15`;
}

