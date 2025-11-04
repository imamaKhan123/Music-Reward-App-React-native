// useMusicPlayer hook - Integrates react-native-track-player with Zustand
 import { useCallback, useEffect, useState } from 'react';
import TrackPlayer, {
  State,
  usePlaybackState,
  useProgress,
  Event,
  useTrackPlayerEvents,
} from 'react-native-track-player';
import {  addTrack, pauseTrack, playTrack,resetPlayer,seekToPosition } from '../services/audioService';


import { useMusicStore, selectCurrentTrack, selectIsPlaying } from '../stores/musicStore';
import type { MusicChallenge, UseMusicPlayerReturn } from '../types';

export const useMusicPlayer = (): UseMusicPlayerReturn => {
  // TrackPlayer hooks
  const playbackState = usePlaybackState();
  const progress = useProgress();
  
  // Local state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Zustand store selectors
  const currentTrack = useMusicStore(selectCurrentTrack);
  const setCurrentTrack = useMusicStore((state) => state.setCurrentTrack);
  const setIsPlaying = useMusicStore((state) => state.setIsPlaying);
  const currentPosition = useMusicStore((state) => state.currentPosition);
  const setCurrentPosition = useMusicStore((state) => state.setCurrentPosition);
  useEffect(() => {
    // unwrap playback state if it’s an object
    const stateValue =
      typeof playbackState === 'object' && playbackState !== null && 'state' in playbackState
        ? playbackState.state
        : playbackState;
  
    const nextIsPlaying = stateValue === State.Playing;
  
    // Only update Zustand if value really changed
    const storeIsPlaying = useMusicStore.getState().isPlaying;
    if (storeIsPlaying !== nextIsPlaying) {
      setIsPlaying(nextIsPlaying);
    }
  }, [playbackState, setIsPlaying]);
  

  // Update position
  useEffect(() => {
    if (currentTrack) setCurrentPosition(progress.position);
  }, [progress.position, currentTrack, setCurrentPosition]);

  useTrackPlayerEvents([Event.PlaybackError], (event) => {
    if (event.type === Event.PlaybackError) setError(`Playback error: ${event.message}`);
  });

  // Handle track player events
  useTrackPlayerEvents([Event.PlaybackError], (event) => {
    if (event.type === Event.PlaybackError) {
      setError(`Playback error: ${event.message}`);
      setLoading(false);
    }
  });



  const play = useCallback(async (track: MusicChallenge) => {
    try {
      setLoading(true);
      setError(null);
      // Reset and add new track
      resetPlayer();
      addTrack({
        id: track.id,
        url: track.audioUrl,
        title: track.title,
        artist: track.artist,
        duration: track.duration,
      });

        
      // Start playback
      playTrack();
      setCurrentTrack(track);
      setIsPlaying(true);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Playback failed';
      setError(errorMessage);
      console.error('TrackPlayer error:', err);
    } finally {
      setLoading(false);
    }
  }, [setCurrentTrack]);

  
  const pause = useCallback(async () => {
    try {
      const position = await TrackPlayer.getPosition(); // get current playback position
      setCurrentPosition(position); // save to Zustand
      pauseTrack();// pause playback
      setIsPlaying(false); // update state
      //console.log("Paused at position:", position);
    } catch (err) {
      console.error('Pause error:', err);
    }
  }, []);

  const seekTo = useCallback(async (seconds: number) => {
    try {
      seekToPosition(seconds);
    } catch (err) {
      console.error('Seek error:', err);
    }
  }, []);

  const resume = useCallback(async () => {
    try {
      if (!currentTrack) return;

       console.log("resumed"+ currentPosition);
        seekToPosition(currentPosition);
        playTrack();
        setIsPlaying(true);
  
    } catch (err) {
      console.error('Resume error:', err);
    }
  }, [currentTrack, currentPosition,setIsPlaying]);
  

  // Extract value for isPlaying return as well
  let stateValue: any = playbackState;
  if (typeof playbackState === 'object' && playbackState !== null && 'state' in playbackState) {
    stateValue = playbackState.state;
  }
  return {
    isPlaying: stateValue === State.Playing,
    currentTrack,
    currentPosition: progress.position,
    duration: progress.duration,
    play,
    pause,
    seekTo,
    resume,
    loading,
    error,
    
  };
}; 