// Glass design system components - Belong's signature UI
import React from 'react';
import { 
  View, 
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle, 
  TextStyle,
  StyleSheet, 
  useColorScheme
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../../constants/theme';

// Glass Card Component
interface GlassCardProps {
  children: React.ReactNode;
  blurIntensity?: number;
  borderRadius?: number;
  style?: ViewStyle;
  gradientColors?: readonly string[];
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  blurIntensity ,
  borderRadius ,
  gradientColors ,
  style,
}) => {
  const colorScheme = useColorScheme();
const theme = colorScheme === 'dark' ? THEME.dark : THEME.light;
const finalBlurIntensity = blurIntensity ?? theme.glass.blurIntensity;
const finalBorderRadius = borderRadius ?? theme.borderRadius.md;
const finalGradientColors = gradientColors ?? theme.glass.gradientColors.card;

const styles = getStyles(theme);

  return (
    <View style={StyleSheet.flatten([{ borderRadius: finalBorderRadius, overflow: 'hidden' }, style])}>
      <BlurView 
        intensity={finalBlurIntensity} 
        style={StyleSheet.absoluteFillObject}
        tint={colorScheme} // "light" | "dark"
      />
      
      <LinearGradient
        colors={finalGradientColors as [string, string]}
        style={StyleSheet.absoluteFillObject}
      />
      
      <View 
        style={{
          ...StyleSheet.absoluteFillObject,
          borderRadius: finalBorderRadius,
          borderWidth: 1,
          borderColor: theme.colors.border,
        }}
      />
      
      <View style={styles.contentContainer}>
        {children}
      </View>
    </View>
  );
};





const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
  StyleSheet.create({
  contentContainer: {
    padding: theme.spacing.md,
  },

});