/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useThemePreferenceStore } from '@/store/useThemePreferenceStore';

export function useAppColorScheme() {
  const systemScheme = useColorScheme();
  const mode = useThemePreferenceStore((state) => state.mode);

  if (mode === 'system') {
    return systemScheme === 'dark' ? 'dark' : 'light';
  }

  return mode;
}

export function useTheme() {
  return Colors[useAppColorScheme()];
}
