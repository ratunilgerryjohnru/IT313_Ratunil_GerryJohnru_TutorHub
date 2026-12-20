import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'system' | 'light' | 'dark';

type ThemePreferenceState = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
};

export const useThemePreferenceStore = create<ThemePreferenceState>()(
  persist(
    (set) => ({
      mode: 'system',
      setMode: (mode) => set({ mode }),
    }),
    {
      name: 'tutorhub:theme:v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
