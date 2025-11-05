// Root layout for Expo Router
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { setupTrackPlayer,cleanupTrackPlayer } from '../services/audioService';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ToastContainer } from '../components/ui/ToastContainer';
export default function RootLayout() {
  useEffect(() => {
    // Register playback service
    // TrackPlayer.registerPlaybackService(() => require('../services/playbackService'));

    // Initialize TrackPlayer
    setupTrackPlayer().catch((error) => {
      console.error('Failed to setup TrackPlayer:', error);
    });
      // Cleanup for releasing resources
      return () => {
        cleanupTrackPlayer().catch(() => {});
      };
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="(modals)" 
        options={{ 
          presentation: 'modal',
          headerShown: false ,
          animation: 'simple_push',
        }} 
      />
    </Stack>
    <ToastContainer />
</GestureHandlerRootView>
  );
}