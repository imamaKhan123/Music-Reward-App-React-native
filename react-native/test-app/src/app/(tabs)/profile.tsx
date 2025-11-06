// Profile screen - User progress and stats
import React from 'react';
import { View, Text, StyleSheet, ScrollView, useColorScheme, Alert, ActivityIndicator } from 'react-native';
import { GlassCard } from '../../components/ui/GlassCard';
import { useMusicStore, selectChallenges } from '../../stores/musicStore';
import { useUserStore, selectTotalPoints, selectCompletedChallenges } from '../../stores/userStore';
import { THEME } from '../../constants/theme';
import { useChallenges } from '../../hooks/useChallenges';
import AchievementsCard from '../../components/ui/AchievementsCard';
import ChallengeProgressCard from '../../components/ui/ChallengeProgressCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { useToast } from '../../hooks/useToast';
import { useTheme } from '../../hooks/useTheme';

export default function ProfileScreen() {
  const challenges = useMusicStore(selectChallenges);
  const totalPoints = useUserStore(selectTotalPoints);
  const completedChallenges = useUserStore(selectCompletedChallenges);
  const { loading,resetChallenges } = useChallenges();
  const totalChallenges = challenges.length;
  const completionRate = totalChallenges > 0 ? (completedChallenges.length / totalChallenges) * 100 : 0;
  const { theme, toggleMode: themeToggleMode, mode } = useTheme();
  const styles = getStyles(theme);

  const { success } = useToast();
  const handleReset = () => {

    Alert.alert(
      'Reset Challenges',
      'Are you sure you want to reset all challenges?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes', onPress: () => { resetChallenges(); success("Challenge Reset") } },
      ]
    );
  };
  const toggleMode = () => {
    themeToggleMode(); // call the function
    success(`Theme changed to: ${mode === 'light' ? 'dark' : 'light'}`);
  };

  return (
    <ScrollView style={styles.container}>
          { loading &&  <ActivityIndicator size="large" color={theme.colors.accent}/>}
  
      <Text style={styles.header}>Your Progress</Text>

      {/* Stats Overview */}
      <GlassCard style={styles.statsCard}>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalPoints}</Text>
            <Text style={styles.statLabel}>Total Points</Text>
            
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{completedChallenges.length}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{Math.round(completionRate)}%</Text>
            <Text style={styles.statLabel}>Success Rate</Text>
          </View>
        </View>
      </GlassCard>


      {/* Challenge Progress */}

      <ChallengeProgressCard
        completedChallenge={completedChallenges} />

      {/* Achievements */}
      <AchievementsCard
        totalPoints={totalPoints}
        completedChallenges={completedChallenges}
        completionRate={completionRate}
      />

      <GlassButton
        title="Toggle Theme"
        variant="primary"
        style={styles.buttons}
        onPress={toggleMode}
        accessibilityLabel="Toggle app theme"
        accessibilityHint="Switches between light and dark mode"
      />

      <GlassButton
        title="Reset Challenges"
        variant="secondary"
        onPress={handleReset}
        style={styles.buttons}
        accessibilityLabel="Reset all challenges"
        accessibilityHint="Resets your challenge progress and clears all completed challenges"
      />
    </ScrollView>

  );
}

const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingHorizontal: theme.spacing.md,
    },
    header: {
      fontSize: theme.fonts.sizes.xxl,
      fontWeight: 'bold',
      color: theme.colors.text.primary,
      marginVertical: theme.spacing.lg,
      textAlign: 'center',
    },
    statsCard: {
      marginBottom: theme.spacing.md,
    },
    statsGrid: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: theme.fonts.sizes.xl,
      fontWeight: 'bold',
      color: theme.colors.accent,
      marginBottom: theme.spacing.xs,
    },
    statLabel: {
      fontSize: theme.fonts.sizes.sm,
      color: theme.colors.text.unique,
    },
    buttons: {
      marginBottom: theme.spacing.sm,
    },
  });