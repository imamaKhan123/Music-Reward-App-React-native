
import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { GlassCard } from '../ui/GlassCard';
import { THEME } from '../../constants/theme';
import type { MusicChallenge } from '../../types';
import { GlassButton } from '../ui/GlassButton';
import { useThemeStore } from '../../stores/themeStore';

interface ChallengeCardProps {
  challenge: MusicChallenge;
  onPlay: (challenge: MusicChallenge) => void;
  onShowDetails?: (challenge: MusicChallenge) => void; 
  isCurrentTrack?: boolean;
  isPlaying?: boolean;
  loading?: boolean;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({
  challenge,
  onPlay,
  isCurrentTrack = false,
  onShowDetails,
  isPlaying = false,
  loading = false,
}) => {
  const mode = useThemeStore((s) => s.mode);
  const theme = mode === 'dark' ? THEME.dark : THEME.light;

  const formatDuration = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return theme.colors.secondary;
      case 'medium': return theme.colors.accent;
      case 'hard': return theme.colors.primary;
      default: return theme.colors.text.secondary;
    }
  };

  const getButtonTitle = () => {
    if (challenge.completed) return 'Completed ✓';
    if (isCurrentTrack && isPlaying) return 'Playing...';
    if (isCurrentTrack && !isPlaying) return 'Resume';
    return 'Play Challenge';
  };

  const styles = getStyles(theme);

  return (
        <GlassCard
          style={StyleSheet.flatten([
            styles.card,
            isCurrentTrack && styles.currentTrackCard
          ])}
          gradientColors={
            isCurrentTrack
              ? theme.glass.gradientColors.primary
              : theme.glass.gradientColors.card
          }
        >
          <View style={styles.header}>
            <View style={styles.titleSection}>
              <Text style={styles.title}>{challenge.title}</Text>
              <Text style={styles.artist}>{challenge.artist}</Text>
            </View>
            <View style={StyleSheet.flatten([
              styles.difficultyBadge,
              { backgroundColor: getDifficultyColor(challenge.difficulty) }
            ])}>
              <Text style={styles.difficultyText}>
                {challenge.difficulty.toUpperCase()}
              </Text>
            </View>
          </View>
    
          {/* <Text style={styles.description} numberOfLines={2}>
            {challenge.description}
          </Text> */}
    
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Duration</Text>
              <Text style={styles.infoValue}>{formatDuration(challenge.duration)}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Points</Text>
              <Text style={[styles.infoValue, { color: theme.colors.accent }]}> 
                {challenge.points}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Progress</Text>
              <Text style={styles.infoValue}>{Math.round(challenge.progress)}%</Text>
            </View>
          </View>
    
           
            <View style={styles.progressContainer}>
              <View style={styles.progressTrack}>
                <View
                  style={StyleSheet.flatten([
                    styles.progressFill,
                    { width: `${challenge.progress}%` }
                  ])}
                />
              </View>
            </View>
        <View style={styles.buttonRow}>
    
          <GlassButton
            title={getButtonTitle()}
            onPress={() => onPlay(challenge)}
            variant={isCurrentTrack ? 'primary' : 'secondary'}
            disabled={challenge.completed || loading}
            style={styles.playButton}
          />
    
          {/* New Details Button */}
          <GlassButton
            title="View Details"
            onPress={() => onShowDetails(challenge)} 
             variant="secondary"
            style={{ marginTop: theme.spacing.xs }}
          />
        </View>
        </GlassCard>
      );
    
    };

const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
  StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
  },
  currentTrackCard: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  titleSection: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  title: {
    fontSize: theme.fonts.sizes.lg,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  artist: {
    fontSize: theme.fonts.sizes.md,
    color: theme.colors.text.unique,
  },
  difficultyBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  difficultyText: {
    fontSize: theme.fonts.sizes.xs,
    fontWeight: 'bold',
    color: theme.colors.background,
  },
  description: {
    fontSize: theme.fonts.sizes.sm,
    color: theme.colors.text.primary,
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: theme.fonts.sizes.xs,
    color: theme.colors.text.unique,
    marginBottom: theme.spacing.xs,
  },
  infoValue: {
    fontSize: theme.fonts.sizes.sm,
    fontWeight: '600',
    color: theme.colors.accent,
  },
  progressContainer: {
    marginBottom: theme.spacing.md,
  },
  progressTrack: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: 2,
  },
  playButton: {
    marginTop: theme.spacing.sm,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",  },

});
