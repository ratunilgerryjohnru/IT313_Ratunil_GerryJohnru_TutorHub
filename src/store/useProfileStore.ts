import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ProfileState = {
  photoUri: string | null;
  setPhotoUri: (photoUri: string | null) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photoUri: null,
      setPhotoUri: (photoUri) => set({ photoUri }),
    }),
    {
      name: 'tutorhub:profile:v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
