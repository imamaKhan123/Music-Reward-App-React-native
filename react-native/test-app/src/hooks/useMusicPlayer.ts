// useMusicPlayer hook - Integrates react-native-track-player with Zustand
 import { useCallback, useEffect, useRef, useState } from 'react';
import TrackPlayer, {
  State,
  usePlaybackState,
  useProgress,
  Event,
  useTrackPlayerEvents,
} from 'react-native-track-player';
import {  addTrack, pauseTrack, playTrack,resetPlayer,seekToPosition, setupTrackPlayer } from '../services/audioService';
import { useMusicStore, selectCurrentTrack } from '../stores/musicStore';
import type { MusicChallenge, UseMusicPlayerReturn } from '../types';
import { useUserStore } from '../stores/userStore';
import { useToast } from './useToast';
import { finishChallenge } from '../misc/finishChallengeService';

export const useMusicPlayer = (): UseMusicPlayerReturn => {
  // TrackPlayer hooks
  const playbackState = usePlaybackState();
  const progress = useProgress();
  
  // Local state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const music = useMusicStore.getState();
  const user = useUserStore.getState();
  // Zustand store selectors
  const currentTrack = useMusicStore(selectCurrentTrack);
  const setCurrentTrack = useMusicStore((state) => state.setCurrentTrack);
  const setIsPlaying = useMusicStore((state) => state.setIsPlaying);
  const currentPosition = useMusicStore((state) => state.currentPosition);
  const setCurrentPosition = useMusicStore((state) => state.setCurrentPosition);
  const updateProgress = useMusicStore((state) => state.updateProgress);

  const toast = useToast();


  // Track playback state changes (guard against update loops)
  const prevIsPlayingRef = useRef<boolean | null>(null);

  type MaybePlaybackState = State | { state?: State } | undefined;
  function getPlaybackStateValue(ps: MaybePlaybackState): State | undefined {
    if (ps === undefined || ps === null) return undefined;
    if (typeof ps === 'object' && 'state' in ps) {
      return (ps as { state?: State }).state;
    }
    return ps as State;
  }
  const manualSeekRef = useRef<boolean>(false);
//updates whenever playback state changes
  useEffect(() => {
    const current = getPlaybackStateValue(playbackState);
    const isCurrentlyPlaying = current === State.Playing;
    if (prevIsPlayingRef.current === isCurrentlyPlaying) return;
    prevIsPlayingRef.current = isCurrentlyPlaying;
    setIsPlaying(isCurrentlyPlaying);
  }, [playbackState,setIsPlaying]);//

  // Update position and calculate progress/points (avoid loops by keying on id and throttling writes)
  const currentTrackId = currentTrack?.id;
  const lastUpdateRef = useRef<{ id?: string; percent?: number }>({});
  const lastUpdateTimeRef = useRef<number>(0);
  useEffect(() => {
    if (currentTrack) {
      setCurrentPosition(0);
    }
  }, [currentTrack?.id]);

  useEffect(() => {
    if (!currentTrackId) return;
    const actualDuration = (currentTrack?.duration && currentTrack.duration > 0)
      ? currentTrack.duration
      : (progress.duration || 0);
    if (!actualDuration || actualDuration <= 0) return;

    const currentlyPlaying = getPlaybackStateValue(playbackState) === State.Playing;

    if (!currentlyPlaying && !manualSeekRef.current) return;
    // Control unnecessary updates
    const now = Date.now();
    if (!manualSeekRef.current && now - lastUpdateTimeRef.current < 250) {
      return;
    }
    
    const percent = (progress.position / actualDuration) * 100;

    const rounded = Math.floor(percent * 10) / 10;
//Don;t update
    if (lastUpdateRef.current.id === currentTrackId && lastUpdateRef.current.percent === rounded ) {
      return;
    }

    setCurrentPosition(progress.position);
    updateProgress(currentTrackId, percent);
    lastUpdateRef.current = { id: currentTrackId, percent: rounded };
    lastUpdateTimeRef.current = now;

    if (manualSeekRef.current) {
      manualSeekRef.current = false;
    }

    if (percent > 99 && currentTrack && !currentTrack.completed) {
      finishChallenge(currentTrackId);
    }
  }, [progress.position, progress.duration, currentTrackId, setCurrentPosition, updateProgress, currentTrack]);

  // Handle track player events
  useTrackPlayerEvents([Event.PlaybackError, Event.PlaybackQueueEnded], (event) => {
    if (event.type === Event.PlaybackError) {
      setError(`Playback error: ${event.message}`);
      setLoading(false);
     // toast.error('Playback error');
    } else if (event.type === Event.PlaybackQueueEnded) {
      // Ensure finalization at track end
      const id = currentTrack?.id;
      if (id && !currentTrack?.completed) {
        updateProgress(id, 100);
        finishChallenge(id);
      }
    }
  });

  const play = useCallback(async (track: MusicChallenge) => {
    try {
      setLoading(true);
      setError(null);
      // Reset and add new track
      await resetPlayer();
      setCurrentTrack(track);
      const musicStore = useMusicStore.getState();

      // get progress in case the track is already played
      let previousProgress = 0;
        
        const prev = musicStore.challenges.find((c) => c.id === track.id);
        previousProgress = (prev && prev.progress) || 0;
      if (previousProgress>0){
        updateProgress(track.id,previousProgress);
        const actualSliderPosition = previousProgress > 0 && track.duration > 0
        ? Math.min(track.duration * (previousProgress / 100), Math.max(track.duration - 1, 0))
        : 0;
        setCurrentPosition(actualSliderPosition);
      }
      addTrack({
        id: track.id,
        url: track.audioUrl,
        title: track.title,
        artist: track.artist,
        duration: track.duration,
      });

      try {
        if (previousProgress > 0 && track.duration > 0) {
          const resumeSeconds = Math.min(track.duration * (previousProgress / 100), Math.max(track.duration - 1, 0));
          await TrackPlayer.seekTo(resumeSeconds);
          setCurrentPosition(resumeSeconds);
        } else {
          setCurrentPosition(0);
        }
      } catch {
        // fall back to start
        setCurrentPosition(0);
      }
       
      // Start playback
      playTrack();
     
      setIsPlaying(true);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Playback failed';
      setError(errorMessage);
      console.error('TrackPlayer error:', err);
      toast.error('TrackPlayer error:', err);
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
      setError('Pause error:');
      toast.error('Pause error:');

    }
  }, []);

  const seekTo = useCallback(async (seconds: number) => {
    try {
      seekToPosition(seconds);
    } catch (err) {
      console.error('Seek error:', err);
      toast.error('Seek error:', err);
      setError('Seek error:');

    }
  }, []);

  const resume = useCallback(async () => {
    try {
      if (!currentTrack) return;

       console.log("resumed"+ currentPosition);
       // seekToPosition(currentPosition);
        playTrack();
  
    } catch (err) {
      console.error('Resume error:', err);
      setError('Resume error:');
      toast.error('Resume error:');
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



