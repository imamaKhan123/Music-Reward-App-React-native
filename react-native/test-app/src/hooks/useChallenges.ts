// // hooks/useChallenges.ts
// import { useMusicStore } from '../stores/musicStore';
// import { useUserStore } from '../stores/userStore';
// import { SAMPLE_CHALLENGES } from '../constants/sampleChallenges';
// import TrackPlayer from 'react-native-track-player';
// import { useToast } from './useToast';
// import { useState } from 'react';
// import { usePointsCounter } from './usePointsCounter';
// export const useChallenges = () => {
//   const { challenges, markChallengeComplete,loadChallenges,setSelectedChallenge } = useMusicStore();
//   const { completeChallenge, completedChallenges,resetProgress } = useUserStore();
//   const { setCurrentTrack, setIsPlaying, setCurrentPosition } = useMusicStore.getState();
//   const pointsCounter = usePointsCounter();
//   const toast = useToast();
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
  
  
//   const markComplete = async(challengeId: string, points: number) => {
//     const challenge = SAMPLE_CHALLENGES.find(c => c.id === challengeId);
//     console.log("here")
//     try{
//       if (!completedChallenges.includes(challengeId)) {
//       await  markChallengeComplete(challengeId);
//        await completeChallenge(challengeId);
//         //addPoints(points);
//         if (!challenge) {
//           console.warn(`⚠️ Challenge not found: ${challengeId}`);
//           return;
//         }
//         const setPoints = useUserStore.getState().setPoints;
//         setPoints(challenge.points);
//       }
//     }
//     catch(error){
//       setError("Error occured while completing challenge");
//       toast.error("Error occured while completing challenge");
//     }
//     finally{
//       setLoading(false)
//     }
   
//   };

// // 🔹 Reset all challenges to initial state
// const resetChallenges = async () => {
//   try {
//     // Stop playback
//     await TrackPlayer.stop();
//     await TrackPlayer.reset(); // clears the queue

//     // Reset state in stores
//     loadChallenges();          // reset challenges in store
//     setSelectedChallenge(null); // clear currently selected track
//     resetProgress(); 
//     setCurrentTrack(null);
//     setIsPlaying(false);
//     setCurrentPosition(0);
//     //resetPoints();
//     pointsCounter.resetProgress();

//   } catch (err) {
//     console.error('Failed to reset TrackPlayer:', err);
//   }
// };


  

//   return { challenges ,resetChallenges,loading,error};
// };
import { useMusicStore } from '../stores/musicStore';
import { useUserStore } from '../stores/userStore';
import { SAMPLE_CHALLENGES } from '../constants/sampleChallenges';
import TrackPlayer from 'react-native-track-player';
import { useToast } from './useToast';
import { useState } from 'react';
import { usePointsCounter } from './usePointsCounter';

export const useChallenges = () => {
  // From music store
  const {
    challenges,
    loadChallenges,
    setSelectedChallenge,
    setCurrentTrack,
    setIsPlaying,
    setCurrentPosition,
  } = useMusicStore();

  // From user store
  const {
    resetProgress,
  } = useUserStore();

  const toast = useToast();
  const pointsCounter = usePointsCounter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);



  // 🔹 Reset all challenges to their initial state
  const resetChallenges = async () => {
    try {
      setLoading(true);
      await TrackPlayer.stop();
      await TrackPlayer.reset();

      loadChallenges(); // reset challenge list
      setSelectedChallenge(null);
      resetProgress(); // reset user progress
      setCurrentTrack(null);
      setIsPlaying(false);
      setCurrentPosition(0);
      pointsCounter.resetProgress();
      setLoading(false);

      toast.info('All challenges have been reset.');
    } catch (err) {
      console.error('Failed to reset challenges:', err);
      toast.error('Failed to reset challenges');
    }
  };

  return {
    challenges,
    resetChallenges,
    loading,
    error,
  };
};
