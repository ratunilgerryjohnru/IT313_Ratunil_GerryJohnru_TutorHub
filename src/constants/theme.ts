/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0F172A',
    background: '#F8FAFC',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#EEF2FF',
    textSecondary: '#64748B',
    primary: '#172554',
    onPrimary: '#FFFFFF',
    avatarText: '#172554',
    border: '#E2E8F0',
    inputBackground: '#FFFFFF',
    danger: '#DC2626',
    dangerAction: '#DC2626',
    dangerBackground: '#FEE2E2',
    success: '#047857',
    successBackground: '#DCFCE7',
    warningText: '#92400E',
    warningBackground: '#FEF3C7',
    warningBorder: '#FCD34D',
    avatarBackground: '#DBEAFE',
  },
  dark: {
    text: '#F8FAFC',
    background: '#0B1220',
    backgroundElement: '#111827',
    backgroundSelected: '#1E293B',
    textSecondary: '#A8B3C4',
    primary: '#1D4ED8',
    onPrimary: '#FFFFFF',
    avatarText: '#DBEAFE',
    border: '#334155',
    inputBackground: '#0F172A',
    danger: '#F87171',
    dangerAction: '#B91C1C',
    dangerBackground: '#450A0A',
    success: '#34D399',
    successBackground: '#064E3B',
    warningText: '#FCD34D',
    warningBackground: '#422006',
    warningBorder: '#854D0E',
    avatarBackground: '#1E3A5F',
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
