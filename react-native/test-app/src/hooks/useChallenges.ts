// hooks/useChallenges.ts
import { useMusicStore } from '../stores/musicStore';
import { usePointsCounter } from './usePointsCounter';

import { useUserStore } from '../stores/userStore';
import { SAMPLE_CHALLENGES } from '../constants/sampleChallenges';
import TrackPlayer from 'react-native-track-player';
export const useChallenges = () => {
  const { challenges, updateProgress, markChallengeComplete,loadChallenges,setSelectedChallenge } = useMusicStore();
  const { addPoints, completeChallenge, completedChallenges,resetProgress } = useUserStore();
  const { setCurrentTrack, setIsPlaying, setCurrentPosition } = useMusicStore.getState();
  const pointsCounter = usePointsCounter();
  const complete = (challengeId: string, points: number) => {
    const challenge = SAMPLE_CHALLENGES.find(c => c.id === challengeId);

    if (!completedChallenges.includes(challengeId)) {
      markChallengeComplete(challengeId);
      completeChallenge(challengeId);
      //addPoints(points);
      if (!challenge) {
        console.warn(`⚠️ Challenge not found: ${challengeId}`);
        return;
      }
      const setPoints = useUserStore.getState().setPoints;
      setPoints(challenge.points);
    }
  };

 
  const setProgress = (challengeId: string, progress: number) => {
    // 1️⃣ Update challenge progress in Zustand
    updateProgress(challengeId, progress);
  
    // 2️⃣ Always read fresh data directly from the store (not stale hook variable)
    const freshChallenge = useMusicStore
      .getState()
      .challenges.find((c) => c.id === challengeId);
  
    // 3️⃣ Check and mark complete if threshold reached
    if (freshChallenge && progress >= 99 && !freshChallenge.completed) {
      console.log(`✅ Marking complete: ${freshChallenge.title}`);
      complete(challengeId, freshChallenge.points);
     
    }
  };

  

// 🔹 Reset all challenges to initial state
const resetChallenges = async () => {
  try {
    // Stop playback
    await TrackPlayer.stop();
    await TrackPlayer.reset(); // clears the queue

    // Reset state in stores
    loadChallenges();          // reset challenges in store
    setSelectedChallenge(null); // clear currently selected track
    resetProgress(); 
    setCurrentTrack(null);
    setIsPlaying(false);
    setCurrentPosition(0);
    pointsCounter.resetProgress();

  } catch (err) {
    console.error('Failed to reset TrackPlayer:', err);
  }
};


  

  return { challenges, complete, setProgress ,resetChallenges};
};
