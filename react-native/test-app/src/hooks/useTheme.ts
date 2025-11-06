import { useMemo } from 'react';
import { useThemeStore } from '../stores/themeStore';
import { THEME } from '../constants/theme';

export function useTheme() {
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);
  const toggleMode = useThemeStore((state) => state.toggleMode);

  // Get the correct theme based on mode
  const theme = useMemo(() => THEME[mode], [mode]);

  const isDarkMode = mode === 'dark';
  const isLightMode = mode === 'light';

  const setDarkMode = () => setMode('dark');
  const setLightMode = () => setMode('light');

  return {
    mode,
    theme,         // Access theme tokens like theme.colors, theme.spacing, etc.
    isDarkMode,
    isLightMode,
    setMode,
    toggleMode,
    setDarkMode,
    setLightMode,
  } as const;
}
