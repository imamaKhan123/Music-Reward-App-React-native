import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface MiscSore {
  confettiHapticsEnabled: boolean;
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  setConfettiHapticsEnabled: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
}

export const useMiscSore = create<MiscSore>()(
  persist(
    (set) => ({
      confettiHapticsEnabled: true,
      soundEnabled: true,
      notificationsEnabled: true,
      setConfettiHapticsEnabled: (enabled) => set({ confettiHapticsEnabled: enabled }),
      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
    }),
    {
      name: 'misc-settings', // AsyncStorage key
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
    }
  )
);
