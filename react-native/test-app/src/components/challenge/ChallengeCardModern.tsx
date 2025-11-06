import React, { useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../../constants/theme';
import type { MusicChallenge } from '../../types';
import { albumBase64 } from '../../../assets/images/image';
import { useMusicStore } from '../../stores/musicStore';
import { useUserStore } from '../../stores/userStore';

interface ChallengeCardModrenProps {
  challenge: MusicChallenge;
  onPlay: (challenge: MusicChallenge) => void;
  onNext: () => void;
  onPrev: () => void;
  isCurrentTrack?: boolean;
  isPlaying?: boolean;
}

export const ChallengeCardModern: React.FC<ChallengeCardModrenProps> = ({
  challenge,
  onPlay,
  onNext,
  onPrev,
  isCurrentTrack = false,
  isPlaying = false,
}) => {
  const formatTime = useCallback((seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }, []);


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
                colors={[THEME.light.colors.background, THEME.light.colors.background]}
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
                  { width: `${challenge.progress}%` },
                ]}
              />
            </View>
            {/* Time Display */}
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>{formatTime(challenge.progress)}</Text>
              <Text style={styles.timeText}>{formatTime(challenge.duration)}</Text>
            </View>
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
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: THEME.light.spacing.sm,
  },
  timeText: {
    fontSize: THEME.light.fonts.sizes.sm,
    color: THEME.light.colors.text.extra,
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
    alignItems: 'center',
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
    backgroundColor: THEME.light.colors.text.extra,
    borderRadius: 10,
  },
  duration: {
    color: '#fff',
    fontSize: 12,
  },
});
