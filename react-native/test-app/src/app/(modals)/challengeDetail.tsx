import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import {  router } from 'expo-router';
import { useMusicStore } from '../../stores/musicStore';
import { THEME } from '../../constants/theme';
import { GlassCard } from '../../components/ui/GlassCard';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../stores/themeStore';

export default function ChallengeDetail() {
    const selectedChallenge = useMusicStore(state => state.selectedChallenge);
    const mode = useThemeStore((s) => s.mode);
    const theme = mode === 'dark' ? THEME.dark : THEME.light;
  
    const styles = getStyles(theme);
    const getDifficultyColor = (difficulty: string) => {
      switch (difficulty) {
        case 'easy': return theme.colors.secondary;
        case 'medium': return theme.colors.accent;
        case 'hard': return theme.colors.primary;
        default: return theme.colors.text.secondary;
      }
    };
  if (!selectedChallenge) return <Text>Challenge not found</Text>;

  return (
    <>
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
      <GlassCard>
          <Text style={styles.title}>{selectedChallenge.title}</Text>
          <Text style={styles.description}>{selectedChallenge.description}</Text>
          <View style={styles.statusRow}>
              <Text style={styles.status}>
                Status: {selectedChallenge.completed ? '✅ Completed' : 'In Progress'}
              </Text>
                <View
                      style={StyleSheet.flatten([
                        styles.difficultyBadge,
                        { backgroundColor: getDifficultyColor(selectedChallenge.difficulty) },
                      ])}
                    >
                      <Text style={styles.difficultyText}>
                        {selectedChallenge.difficulty.toUpperCase()}
                      </Text>
                    </View>
          </View>
           <View style={styles.progressContainer}>
                <LinearGradient
                  colors={['#ff66b2', '#66b2ff']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressFill, { width: `${selectedChallenge.progress}%` }]}
                />
             </View>
        
            <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Ionicons name="star-outline" size={20} color={theme.colors.accent} />
                  <Text style={styles.metaText}>{selectedChallenge.points} pts</Text>
                </View>

                <View style={styles.metaItem}>
                  <Ionicons name="musical-notes-outline" size={20} color={theme.colors.accent} />
                  <Text style={styles.metaText}>
                    {selectedChallenge.completed ? 'Completed' : 'In Progress'}
                  </Text>
                </View>
              
              </View>
      </GlassCard>
        </View>
    </>
  );
}

const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
  StyleSheet.create({
  container: { flex: 1,  backgroundColor: theme.colors.background, padding: theme.spacing.md },
  backButton: { marginBottom: theme.spacing.md },
  backButtonText: { color: theme.colors.accent, fontWeight: 'bold', fontSize: theme.fonts.sizes.md },
  title: { fontSize: theme.fonts.sizes.xxl, fontWeight: 'bold', color: theme.colors.text.primary, textAlign:"center", marginBottom: theme.spacing.md },
  description: { fontSize: theme.fonts.sizes.md, color: theme.colors.text.unique,textAlign:"center", marginBottom: theme.spacing.md },
  points: { fontSize: theme.fonts.sizes.lg, color: theme.colors.accent, marginBottom: theme.spacing.sm },
  progress: { fontSize: theme.fonts.sizes.md, color: theme.colors.text.primary, marginBottom: theme.spacing.sm },
  status: { fontSize: theme.fonts.sizes.md, color: theme.colors.text.primary, marginBottom: theme.spacing.sm },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 10,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 16,
    color: theme.colors.text.primary,
  },
  progressContainer: {
    width: '100%',
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
  },
  difficultyBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
  },
  difficultyText: {
    fontSize: theme.fonts.sizes.xs,
    fontWeight: 'bold',
    color: theme.colors.background,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
    marginBottom: 10,
  },
});
