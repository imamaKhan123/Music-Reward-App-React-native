import React from "react";
import { View, Text, StyleSheet, ViewStyle, TextStyle, useColorScheme } from "react-native";
import {GlassCard }from "./GlassCard"; // adjust the import path
import { THEME } from "../../constants/theme";

interface AchievementsCardProps {
  totalPoints: number;
  completedChallenges: any[]; // adjust type if you have a Challenge type
  completionRate: number;
  style?: ViewStyle;
}

const AchievementsCard: React.FC<AchievementsCardProps> = ({
  totalPoints,
  completedChallenges,
  completionRate,
  style,
}) => {
    const colorScheme = useColorScheme();
    const theme = colorScheme === 'dark' ? THEME.dark : THEME.light;
    const styles = getStyles(theme);
  const achievements = [
    {
        condition: totalPoints >= 20,
        icon: "😍",
        text: "Good Start",
      },
    {
      condition: totalPoints >= 100,
      icon: "🏆",
      text: "First 100 Points!",
    },
    {
      condition: completedChallenges.length >= 1,
      icon: "🎵",
      text: "Music Lover",
    },
    {
      condition: completionRate >= 100,
      icon: "🌟",
      text: "Perfect Score!",
    },
  ];

  const unlockedAchievements = achievements.filter((a) => a.condition);

  return (
    <GlassCard style={styles.achievement}>
      <Text style={styles.sectionTitle}>Achievements</Text>

      {unlockedAchievements.length > 0 ? (
        unlockedAchievements.map((ach, index) => (
          <View key={index} style={styles.achievement}>
            <Text style={styles.achievementIcon}>{ach.icon}</Text>
            <Text style={styles.achievementText}>{ach.text}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.noAchievements}>
          Complete challenges to unlock achievements!
        </Text>
      )}
    </GlassCard>
  );
};

const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
    StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#fff",
  },
  achievementsCard: {
    marginBottom: theme.spacing.xl,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  achievementIcon: {
    fontSize: theme.fonts.sizes.xl,
    marginRight: theme.spacing.md,
  },
  achievementText: {
    fontSize: theme.fonts.sizes.md,
    color: theme.colors.text.unique,
  },
  noAchievements: {
    fontSize: theme.fonts.sizes.sm,
    color: theme.colors.text.unique,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default AchievementsCard;
