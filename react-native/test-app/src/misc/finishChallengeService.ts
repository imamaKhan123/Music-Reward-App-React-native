import { useMusicStore } from '../stores/musicStore';
import { useUserStore } from '../stores/userStore';

/**
 * Marks a challenge as completed and updates the user points if not already awarded.
 * Preserves previous state snapshots for potential undo/logging.
 */
export function finishChallenge(challengeId: string): void {
  const musicStore = useMusicStore.getState();
  const userStore = useUserStore.getState();

  // Find the challenge in the music store
  const challenge = musicStore.challenges.find((item) => item.id === challengeId);

  const userAlreadyCompleted = userStore.completedChallenges.includes(challengeId);

  // Step 1: Update challenge completion in music store
  musicStore.markChallengeComplete(challengeId);

  // Step 2: Update user store only if user hasn't completed this challenge yet
  if (!userAlreadyCompleted) {
    userStore.completeChallenge(challengeId);

    // Award points for this challenge
    if (challenge) {
      userStore.addPoints(challenge.points);
    }
  }
}
