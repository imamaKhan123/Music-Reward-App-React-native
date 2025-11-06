import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
type ViewMode = 'list' | 'card';

interface MiscStore {
  confettiHapticsEnabled: boolean;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  viewMode: ViewMode;
  setConfettiHapticsEnabled: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
}

export const useMiscStore = create<MiscStore>()(
  persist(
    (set, get) => ({
      confettiHapticsEnabled: true,
      soundEnabled: true,
      notificationsEnabled: true,
      viewMode: 'list', // default view
      setConfettiHapticsEnabled: (enabled) => set({ confettiHapticsEnabled: enabled }),
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
       // 🔹 Save view mode
      setViewMode: (mode) => set({ viewMode: mode }),
       // 🔹 Toggle between list and card
      toggleViewMode: () => {
        const current = get().viewMode;
        set({ viewMode: current === 'list' ? 'card' : 'list' });
      },
    }),
    {
      name: 'misc-settings', // AsyncStorage key
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
    }
  )
);
