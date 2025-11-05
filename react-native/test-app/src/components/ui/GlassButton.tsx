// Glass Button Component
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
import { GlassCard } from './GlassCard';
import { haptics } from '../../misc/haptics';
import { THEME } from '../../constants/theme';
interface GlassButtonProps {
    title: string;
    icon?: React.ReactNode; 
    onPress: () => void;
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
    variant?: 'primary' | 'secondary';
    accessibilityLabel?:string;// Custom description for screen readers
    accessibilityHint?:string; // Optional extra info
  
  }
  
  export const GlassButton: React.FC<GlassButtonProps> = ({
    title,
    icon,
    onPress,
    loading = false,
    disabled = false,
    style,
    textStyle,
    variant = 'primary',
    accessibilityLabel,
    accessibilityHint,
  }) => {
    const colorScheme = useColorScheme();
    const theme = colorScheme === 'dark' ? THEME.dark : THEME.light;
    const styles = getStyles(theme);
    const gradientColors = variant === 'primary' 
      ? theme.glass.gradientColors.primary
      : theme.glass.gradientColors.secondary;
  
    return (
      <GlassCard
        gradientColors={gradientColors}
        style={StyleSheet.flatten([styles.button, style])}
      >
        <TouchableOpacity
         onPress={() => {haptics.medium(); onPress();}}
          disabled={disabled || loading}
          style={styles.buttonContent}
          activeOpacity={0.7}
          accessible={true}                  // Enables accessibility for this element
          accessibilityRole="button"         // Identifies it as a button
          accessibilityLabel={accessibilityLabel ||title } // Custom description for screen readers
          accessibilityHint={accessibilityHint ||"Triggers an action when pressed"} // Optional extra info
        >
         
          {loading ? (
            <ActivityIndicator color={theme.colors.text.primary} size="small" />
          ) : (
            <View style={styles.innerContent}>
              {icon && <View style={styles.iconWrapper}>{icon}</View>}
              {title && <Text style={[styles.buttonText, textStyle]}>{title}</Text>}
            </View>
          )}
        </TouchableOpacity>
      </GlassCard>
    );
  };

  const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
    StyleSheet.create({
    button: {
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonContent: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      color: theme.colors.text.primary,
      fontSize: theme.fonts.sizes.sm,
      fontWeight: '600',
    },
    innerContent: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
    },
    iconWrapper: {
      marginRight: 2,
    },
  });