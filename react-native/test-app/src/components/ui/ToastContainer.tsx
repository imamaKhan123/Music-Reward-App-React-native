import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  Dimensions,
  PanResponder,
} from 'react-native';
import { useToast } from '../../hooks/useToast';
import { ToastVariant } from '../../stores/toastStore';
import { haptics } from '../../misc/haptics';
import { useThemeStore } from '../../stores/themeStore';
import { THEME } from '../../constants/theme';

const { width } = Dimensions.get('window');

interface ToastItemProps {
  id: string;
  message: string;
  variant: ToastVariant;
  durationMs: number;
  onHide: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ id, message, variant, durationMs, onHide }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-20)).current;
  const mode = useThemeStore((s) => s.mode);
  const theme = mode === 'dark' ? THEME.dark : THEME.light;
  // Swipe-to-dismiss
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dy) > 5,
      onPanResponderMove: (_, gestureState) => translateY.setValue(gestureState.dy),
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy < -30 || gestureState.dy > 30) {
          Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => {
            onHide(id);
          });
        } else {
          Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  useEffect(() => {
    // Fade in
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true }),
    ]).start();

    // Trigger haptics per variant
    try {
      switch (variant) {
        case 'success':
          haptics.success();
          break;
        case 'error':
          haptics.error();
          break;
        case 'info':
        default:
          haptics.light();
          break;
      }
    } catch {}

    // Auto-hide
    const timer = setTimeout(() => {
      Animated.timing(opacity, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => {
        onHide(id);
      });
    }, durationMs);

    return () => clearTimeout(timer);
  }, []);

  const backgroundColor =
    variant === 'success'
      ? theme.colors.accent
      : variant === 'error'
      ? '#f44336'
      : '#2196f3';

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.toast,
        { backgroundColor, opacity, transform: [{ translateY }] },
      ]}
    >
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
};

export const ToastContainer = () => {
  const { toasts, hide } = useToast();

  return (
    <View pointerEvents="box-none" style={styles.container}>
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          id={toast.id}
          message={toast.message}
          variant={toast.variant}
          durationMs={2500}
          onHide={hide}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    width,
    alignItems: 'center',
    zIndex: 1000,
    paddingHorizontal: 10,
  },
  toast: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
    maxWidth: width ,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
function useAppTheme(): { theme: any; } {
  throw new Error('Function not implemented.');
}

