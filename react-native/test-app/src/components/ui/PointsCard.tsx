// React imports
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

import { usePointsCounter } from '../../hooks/usePointsCounter';
import { useMusicStore, selectCurrentTrack } from '../../stores/musicStore';
import { THEME } from '../../constants/theme';

// Reanimated imports for animations
import Animated, {
  runOnJS, // To call React state setters from the Reanimated worklet
  useAnimatedReaction, // Reacts to shared values changes
  useAnimatedStyle, // Converts shared values into animated styles
  useSharedValue, // Holds a value that can be animated
  withSequence, // Runs animations in sequence
  withTiming, // Smooth timing animation
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';

// Props type definition for the PointsCounter component
interface PointsCounterProps {
  containerStyle?: ViewStyle; // Optional custom style for wrapper
  label?: string;             // Optional label for points display
}

// Main PointsCounter component
export const PointsCard: React.FC<PointsCounterProps> = ({ containerStyle: style, label = 'Challenge Points' }) => {

  // Get the points earned from the points counter hook
  const { pointsEarned } = usePointsCounter();

  // Get the currently active track from music store
  const currentTrack = useMusicStore(selectCurrentTrack);

  // Get the current theme mode (dark/light) from theme store
  const { theme } = useTheme();
  // Generate styles based on current theme
  const styles = getStyles(theme);

  // Local state to hold the points displayed on the screen
  const [earned, setEarned] = useState(0);

  // Reanimated shared value to animate the numeric points
  const animatedPoints = useSharedValue(0);

  // Reanimated shared value to animate the scaling effect of the text
  const scaleAnimationValue = useSharedValue(1);

  // Animate the points and scale whenever pointsEarned changes
  useEffect(() => {
    // Animate the points value from previous to current pointsEarned
    animatedPoints.value = withTiming(pointsEarned, { duration: 450 });

    // Scale pop animation sequence
    scaleAnimationValue.value = withSequence(
      withTiming(1.08, { duration: 120 }),
      withTiming(1, { duration: 120 })
    );
  }, [pointsEarned]);

  // Reaction to shared value changes to update React state
  useAnimatedReaction(
    () => animatedPoints.value, // Track changes in animatedPoints
    (val) => {
      runOnJS(setEarned)(Math.round(val)); // Update displayed points in React state
    }
  );

  // Animated style for scaling effect
  const animatedTextStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleAnimationValue.value }],
  }));

  // Render the points display
  return (
    <View style={StyleSheet.flatten([styles.wrapper, style])}>
      {/* Animated text showing current points */}
      <Animated.Text style={[styles.points, { color: theme.colors.accent }, animatedTextStyle]}>
        {/* <Ionicons name="cash-outline" size={32} color="#FFD700" /> */}
        {earned} / {currentTrack?.points ?? 0} {/* Show current points / total track points */}
      </Animated.Text>
    </View>
  );
};

const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
  StyleSheet.create({
    wrapper: {
      alignItems: 'center', // Center the points text horizontally
      marginVertical: theme.spacing.sm, // Vertical margin
    },
    title: {
      fontSize: theme.fonts.sizes.lg,
      marginBottom: theme.spacing.xs,
    },
    points: {
      fontSize: theme.fonts.sizes.xl,
      fontWeight: '700', // Bold numeric points
    },
  });
