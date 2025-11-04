import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground ,Image} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../../constants/theme';
import type { MusicChallenge } from '../../types';
import { albumBase64 } from '../../../assets/images/image';
import { useMusicStore } from '../../stores/musicStore';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import { useUserStore } from '../../stores/userStore';
import { useChallenges } from '../../hooks/useChallenges';

interface ChallengeCardModrenProps {
  challenge: MusicChallenge;
  onPlay: (challenge: MusicChallenge) => void;
  onNext: () => void;
  onPrev: () => void;
  isCurrentTrack?: boolean;
  isPlaying?: boolean;
}

export const ChallengeCardModern: React.FC< ChallengeCardModrenProps> = ({
  challenge,
  onPlay,
  onNext,
  onPrev,
  isCurrentTrack = false,
  isPlaying = false,
}) => {
  const formatDuration = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };
  const { 
    currentTrack,  
    currentPosition, 
    duration, 
    loading,
    error ,
    
  } = useMusicPlayer();
const { setProgress } = useChallenges();
const lastWrittenProgressRef = useRef<Record<string, number>>({}); // { [challengeId]: lastWrittenPercent }
const [localProgress, setLocalProgress] = React.useState(0);
const getProgress = (): number => {
  return localProgress;
};

const addPoints = useUserStore((state) => state.addPoints); 
const challenges = useMusicStore.getState().challenges;
 // --- Track progress synchronization ---
useEffect(() => {
  if (!currentTrack || !duration || duration === 0) return;

  const progressPercent = Math.round((currentPosition / duration) * 100);
  if (!Number.isFinite(progressPercent)) return;

  const challengeId = currentTrack.id;
  const storedChallenge = challenges.find(c => c.id === challengeId);
  const storedProgress = storedChallenge ? Math.round(storedChallenge.progress) : 0;

  const threshold = 3;
  const lastWritten = lastWrittenProgressRef.current[challengeId] ?? storedProgress;

  // only update if change >= threshold
  if (Math.abs(progressPercent - lastWritten) < threshold) return;

  lastWrittenProgressRef.current[challengeId] = progressPercent;
  setProgress(challengeId, progressPercent);
}, [currentPosition, duration, currentTrack, setProgress]);

// --- Handle point calculation ---
useEffect(() => {
  if (!isPlaying || !currentTrack || !duration || duration === 0) return;

  const progressPercent = Math.round((currentPosition / duration) * 100);
  const totalPoints = currentTrack.points;
  const challengeId = currentTrack.id;

  const storedChallenge = challenges.find(c => c.id === challengeId);
  const storedProgress = storedChallenge ? Math.round(storedChallenge.progress) : 0;

  // Give points only when progress increases
  if (progressPercent > storedProgress) {
    const earnedPoints = Math.round((totalPoints * progressPercent) / 100);
    const previouslyEarned = Math.round((totalPoints * storedProgress) / 100);
    const delta = earnedPoints - previouslyEarned;

    if (delta > 3) {
      console.log(delta)
      addPoints(delta);
    }
  }
}, [currentPosition, duration, currentTrack, isPlaying]);



  return (
    <View
      style={styles.background}
    >
      <LinearGradient
        colors={[THEME.light.colors.text.tertiary, THEME.light.colors.accent, THEME.light.colors.border]}
        style={styles.overlay}
      >
        <View style={styles.card}>
         
          <View style={styles.albumContainer}>
            <View style={styles.albumArtWrapper}>
            <Image
                style={styles.albumArt}
                source={{ uri: albumBase64 }}
              />
        </View>
      </View>


          {/* Title */}
          <Text style={styles.title}>{challenge.title}</Text>
          <Text style={styles.artist}>{challenge.artist}</Text>

          {/* Controls */}
          <View style={styles.controls}>
            <TouchableOpacity onPress={onPrev}>
              <Ionicons name="play-skip-back" size={36} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onPlay(challenge)}
              style={styles.playButton}
            >
              <LinearGradient
                colors={[THEME.light.colors.background,THEME.light.colors.background]}
                style={styles.playButtonGradient}
              >
                <Ionicons
                  name={isPlaying ? 'pause' : 'play'}
                  size={40}
                  color="#fff"
                />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={onNext}>
              <Ionicons name="play-skip-forward" size={36} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${getProgress()}%` },
                ]}
              />
            </View>
            <Text style={styles.duration}>
              {formatDuration(challenge.duration)}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },
  overlay: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    alignItems: 'center',
    width: '100%',
  },

albumContainer: {
    shadowColor: '#ff80df',
    shadowOpacity: 0.6,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 10 },
    marginBottom: 20,
  },
  albumArtWrapper: {
    padding: 6,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  albumArt: {
    width: 180,
    height: 180,
    borderRadius: 100,
    alignItems:'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  artist: {
    fontSize: 16,
    color: '#ddd',
    marginBottom: 20,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '70%',
    marginVertical: 20,
  },
  playButton: {
    shadowColor: '#66b2ff',
    shadowOpacity: 0.7,
    shadowRadius: 10,
    borderRadius: 50,
  },
  playButtonGradient: {
    width: 70,
    height: 70,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    width: '90%',
    alignItems: 'center',
  },
  progressTrack: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
backgroundColor:THEME.light.colors.text.extra,
    borderRadius: 10,
  },
  duration: {
    color: '#fff',
    fontSize: 12,
  },
});
