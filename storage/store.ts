import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance } from 'react-native';

export type ThemeMode = 'light' | 'dark' | 'auto';

interface AppState {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  unlocked: boolean;
  setUnlocked: (unlocked: boolean) => void;
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (seen: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'auto',
      setTheme: (theme) => set({ theme }),
      unlocked: false,
      setUnlocked: (unlocked) => set({ unlocked }),
      hasSeenOnboarding: false,
      setHasSeenOnboarding: (hasSeenOnboarding) => set({ hasSeenOnboarding }),
    }),
    {
      name: 'iloveyou-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
