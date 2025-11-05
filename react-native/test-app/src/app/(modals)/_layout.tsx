// Modal layout for player and other modals
import { Stack } from 'expo-router';
import { THEME } from '../../constants/theme';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '../../stores/themeStore';

export default function ModalLayout() {
  const mode = useThemeStore((s) => s.mode);
  const theme = mode === 'dark' ? THEME.dark : THEME.light;

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.text.primary,
        presentation: 'modal',
      }}
    >
      <Stack.Screen
        name="player"
        options={{
          title: 'Now Playing',
          headerBackTitle: 'Close',
        }}
      />
        <Stack.Screen
        name="challengeDetail"
        options={{
          title: 'Challenge Details',
          headerBackTitle: 'Close',
        }}
      />

    </Stack>
  );
}