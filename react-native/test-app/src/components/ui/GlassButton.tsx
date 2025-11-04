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
          onPress={onPress}
          disabled={disabled || loading}
          style={styles.buttonContent}
          activeOpacity={0.7}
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