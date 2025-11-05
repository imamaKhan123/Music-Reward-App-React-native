// Player modal - Full-screen audio player (Expo Router modal)
import React, { useCallback, useEffect, useRef } from 'react';
import { router } from 'expo-router';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  Alert,
  useWindowDimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassCard } from '../../components/ui/GlassCard';
import { PointsCounter } from '../../components/ui/PointsCard';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import { THEME } from '../../constants/theme';
import MusicBars from "../../components/challenge/MusicBars";
import { Ionicons } from '@expo/vector-icons';
import { GlassButton } from '../../components/ui/GlassButton';
import { useThemeStore } from '../../stores/themeStore';
import ConfettiCannon from 'react-native-confetti-cannon';
import { haptics } from '../../misc/haptics';
import { ScrollView } from 'react-native-gesture-handler';
export default function PlayerModal() {
  const { 
    currentTrack, 
    isPlaying, 
    currentPosition, 
    duration, 
     play, 
    pause, 
    resume, 
    seekTo,
    loading,
    error ,
    
  } = useMusicPlayer();
  
  const mode = useThemeStore((s) => s.mode);
  const theme = mode === 'dark' ? THEME.dark : THEME.light;
  const styles = getStyles(theme);
  const confettiRef = useRef<any>(null);

  const formatTime = useCallback((seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }, []);
  
  const getProgress = useCallback((): number => {
    if (!duration || duration === 0) return 0;
    return (currentPosition / duration) * 100;
  }, [currentPosition, duration]);
  
  const handleSeek = (percentage: number) => {
    if (duration) {
      const newPosition = (percentage / 100) * duration;
      seekTo(newPosition);
    }
  };
  const handleCelebrate = () => {
    confettiRef.current.start(); // manually trigger the confetti
    try { haptics.heavy(); } catch {}
  };

  const handlePlayPause = async () => {
    try {
      if (!currentTrack) return;
      if (isPlaying) {
        pause();
      } else {
        if (currentTrack && currentPosition > 0) {
          resume();
        } else {
          play(currentTrack);
        }
      }
    } catch (err) {
      console.error("Playback error:", err);
    }
  };

  if (error) {
    Alert.alert('Playback Error Please check your Internet  Connection or try again later', error);
  }

  if (!currentTrack) {
    return (
      <SafeAreaView style={styles.container}>
        <GlassCard style={styles.noTrackCard}>
          <Text style={styles.noTrackText}>No track selected</Text>
          <Text style={styles.noTrackSubtext}>
            Go back and select a challenge to start playing music
          </Text>
             {/* Go Back Button */}
            <GlassButton
            onPress={() => router.back()} title={'Back'}      ></GlassButton>
            </GlassCard>
      </SafeAreaView>
    );
  }
return (
 <SafeAreaView style={styles.container}>
  <ScrollView >
    {/* Go Back Button */}
    <TouchableOpacity
      style={styles.backButton}
       onPress={() => router.back()}
     >   
     <Text style={styles.backButtonText}>← Back</Text>
     </TouchableOpacity>
      <View style={styles.content}>
              {/* Track Info */}
              <GlassCard style={styles.trackInfoCard}>
                <Text style={styles.trackTitle}>{currentTrack.title}</Text>
                <Text style={styles.trackArtist}>{currentTrack.artist}</Text>
                  <View style={styles.trackDetails}>
                    <Text style={styles.trackDescription}>{currentTrack.description}</Text>
                    <View style={styles.pointsContainer}>
                      <PointsCounter />
                    </View>
                  </View>
              </GlassCard>
              {/* Progress Section */}
           <GlassCard style={styles.progressCard}>
                <Text style={styles.progressLabel}>Listening Progress</Text>
                
                <MusicBars isPlaying={isPlaying} /> 
                {/* Progress Bar */}
                <TouchableOpacity 
                  style={styles.progressTrack}
                  onPress={(event) => {
                    const { locationX, width } = event.nativeEvent as any;
                    const percentage = (locationX / width) * 100;
                    handleSeek(percentage);
                  }}
                >
                  <View style={styles.progressBackground}>
                    <View 
                      style={[
                        styles.progressFill,
                        { width: `${getProgress()}%` }
                      ]} 
                    />
                  </View>
                </TouchableOpacity>

                {/* Time Display */}
                <View style={styles.timeContainer}>
                  <Text style={styles.timeText}>{formatTime(currentPosition)}</Text>
                  <Text style={styles.timeText}>{formatTime(duration)}</Text>
                </View>

                {/* Controls */}
                <View style={styles.controlsRow}>
                
                <GlassButton
                      title="-10s"
                      icon={<Ionicons name="play-back" size={22} color="#fff" />}
                      onPress={() => handleSeek(Math.max(0, getProgress() - (10 / duration) * 100))}
                      variant="secondary"
                      style={styles.controlButton}
                      accessibilityLabel="Rewind ten seconds"
                      accessibilityHint="Moves the track backward by ten seconds"
                    />

                    <GlassButton
                      onPress={handlePlayPause}
                      icon={<Ionicons name={isPlaying ? "pause" : "play"} size={22} color="#fff" />}
                      title={loading ? "..." : isPlaying ? "Pause" : "Play"}
                      variant="secondary"
                      disabled={getProgress() >= 100}
                      style={styles.mainControlButton}
                      accessibilityLabel={isPlaying ? "Pause playback" : "Play track"}
                      accessibilityHint={isPlaying ? "Pauses the current track" : "Starts playing the current track"}
                    />

                    <GlassButton
                      title="+10s"
                      icon={<Ionicons name="play-forward" size={24} color="#fff" />}
                      onPress={() => handleSeek(Math.min(100, getProgress() + (10 / duration) * 100))}
                      variant="secondary"
                      style={styles.controlButton}
                      accessibilityLabel="Forward ten seconds"
                      accessibilityHint="Skips ahead in the track by ten seconds"
                    />

                </View>

                {error && (
                  <Text style={styles.errorText}>Looks Like some issues with your internet. Please try again Later</Text>
                )}
           </GlassCard>
                {/* Challenge Progress */}
            <GlassCard style={styles.challengeCard}>
               <Text style={styles.challengeLabel}>Challenge Status</Text>
               <View style={styles.challengeInfo}>
                  <Text style={[
                      styles.challengeStatus,
                      { color: currentTrack.completed ? theme.colors.secondary : theme.colors.accent }
                    ]}>
                      {currentTrack.completed || getProgress()>98  ? '🏆 Completed' : '🎧 In Progress'}
                      {/* {currentTrack.completed &&
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <GlassButton title="Celebrate!" onPress={handleCelebrate} />
                        <ConfettiCannon
                          count={150}
                          origin={{ x: windowWidth -50, y: 0 }}
                          autoStart={false}
                          fadeOut={true}
                          ref={confettiRef}
                        />
              </View>
                      } */}
                    </Text>
                    <Text style={styles.challengeProgress}>
                      {Math.round(getProgress())}% of challenge complete

                    </Text>
               </View>
           </GlassCard>
      </View> 
  </ScrollView>  
</SafeAreaView>
  );
}
const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
  StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing.lg,
    justifyContent: 'space-between',
  },
  scroll: {
    flex: 1,
  },
  noTrackCard: {
    margin: theme.spacing.xl,
    alignItems: 'center',
  },
  noTrackText: {
    fontSize: theme.fonts.sizes.xl,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  noTrackSubtext: {
    fontSize: theme.fonts.sizes.md,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  trackInfoCard: {
    alignItems: 'center',
  },
  trackDetails: {
    alignItems: 'center',
    paddingTop: theme.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.spacing.md,
    padding:theme.spacing.sm,
  },
  trackTitle: {
    fontSize: theme.fonts.sizes.xl,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  trackArtist: {
    fontSize: theme.fonts.sizes.md,
    color: theme.colors.text.extra,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  trackDescription: {
    fontSize: theme.fonts.sizes.sm,
    color: theme.colors.text.extra,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  pointsContainer: {
    alignItems: 'center',
  },
  pointsLabel: {
    fontSize: theme.fonts.sizes.sm,
    color: theme.colors.text.unique,
  },
  pointsValue: {
    fontSize: theme.fonts.sizes.xxl,
    fontWeight: 'bold',
    color: theme.colors.accent,
  },
  progressCard: {
   marginTop:2,
  },
  progressLabel: {
    fontSize: theme.fonts.sizes.md,
    fontWeight: '600',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  progressTrack: {
    marginBottom: theme.spacing.md,
    marginTop:theme.spacing.xs,
  },
  progressBackground: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  timeText: {
    fontSize: theme.fonts.sizes.sm,
    color: theme.colors.text.extra,
  },
  progressPercentage: {
    fontSize: theme.fonts.sizes.lg,
    fontWeight: 'bold',
    color: theme.colors.accent,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  controlsCard: {
    // Card styling handled by GlassCard
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlButton: {
    flex: 0.35,
    height: 60,
    fontSize: theme.fonts.sizes.xs,
    borderRadius: theme.spacing.lg,
  justifyContent: 'center',
   alignItems: 'center',
    
  },
  mainControlButton: {
    flex: 0.39,
    height: 60,
    marginHorizontal: theme.spacing.xs,
    paddingHorizontal: 1,
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: theme.fonts.sizes.md,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: theme.spacing.md,
  },
  challengeCard: {
    marginTop: theme.spacing.sm,
  },
  challengeLabel: {
    fontSize: theme.fonts.sizes.md,
    fontWeight: '600',
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  challengeInfo: {
    alignItems: 'center',
  },
  challengeStatus: {
    fontSize: theme.fonts.sizes.lg,
    fontWeight: 'bold',
    marginBottom: theme.spacing.xs,
  },
  challengeProgress: {
    fontSize: theme.fonts.sizes.sm,
    color: theme.colors.text.extra,
  },
  backButton: {
    padding: theme.spacing.sm,
    marginLeft: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: theme.fonts.sizes.md,
    fontWeight: 'bold',
    color: theme.colors.accent,
  },
});