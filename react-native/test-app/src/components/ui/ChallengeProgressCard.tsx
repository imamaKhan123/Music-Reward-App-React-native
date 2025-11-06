import React from "react";
import { View, Text, StyleSheet } from "react-native";
import {GlassCard} from "./GlassCard"; // adjust import path
import { useChallenges } from "../../hooks/useChallenges"; // your hook
import { THEME } from "../../constants/theme";
import { useTheme } from "../../hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { PointsCard } from "./PointsCard";

interface ChallengeProgressCardProps {
  style?: object;
  completedChallenge: any[],
}

const ChallengeProgressCard: React.FC<ChallengeProgressCardProps> = ({ style ,completedChallenge}) => {
  const { challenges } = useChallenges();
  const completedChallenges = completedChallenge;
  const { theme } = useTheme();
   const styles = getStyles(theme);
  return (
    <GlassCard style={styles.card}>
      <Text style={styles.sectionTitle}>Challenge Progress</Text>

      {challenges.map((challenge) => {
        const isCompleted = completedChallenges.includes(challenge.id);
        return (
          <View key={challenge.id} style={styles.challengeItem}>
            <View style={styles.challengeHeader}>
              <Text style={styles.challengeTitle}>{challenge.title}</Text>
              <Text
                style={[
                  styles.challengeStatus,
                  { color: isCompleted ? theme.colors.secondary : theme.colors.text.secondary },
                ]}
              >
                {isCompleted ? "✅" : "⏳"}
              </Text>
            </View>

            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${challenge.progress}%` },
                ]}
              />
            </View>

            <Text style={styles.progressText}>

              {Math.round(challenge.progress)}% • {challenge.points} points 
            
            </Text>
          </View>
        );
      })}
    </GlassCard>
  );
};

const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
    StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.fonts.sizes.lg,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  challengeItem: {
    marginBottom: theme.spacing.md,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  challengeTitle: {
    fontSize: theme.fonts.sizes.md,
    color: theme.colors.text.primary,
  },
  challengeStatus: {
    fontSize: theme.fonts.sizes.lg,
  },

  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: theme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
    borderRadius: 3,
  },
  progressText: {
    fontSize: theme.fonts.sizes.sm,
    color: theme.colors.text.unique,
  },
});

export default ChallengeProgressCard;
