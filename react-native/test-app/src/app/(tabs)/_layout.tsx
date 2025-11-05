// Tab layout for main navigation
import { Tabs } from 'expo-router';
import { Text,useColorScheme } from 'react-native';
import { THEME } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../stores/themeStore';

export default function TabLayout() {
  const mode = useThemeStore((s) => s.mode);
  const theme = mode === 'dark' ? THEME.dark : THEME.light;

  
  return (
    <Tabs
    screenOptions={{
      tabBarActiveTintColor: theme.colors.accent,
      tabBarInactiveTintColor: theme.colors.primary,
      tabBarStyle: {
        backgroundColor: theme.colors.background,
        borderTopColor: theme.colors.primary,
      },
      headerStyle: {
        backgroundColor: theme.colors.background,
      },
      headerTintColor: theme.colors.text.primary,
    }}
     
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Challenges',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}><Ionicons name="musical-note" size={20} color={color} /></Text>,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}><Ionicons name="person-circle" size={20} color={color} /></Text>,
        }}
      />
    </Tabs>
  );
}