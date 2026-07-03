import { useColorScheme } from 'react-native';
import { Colors } from '../theme/theme';
import { useAppStore } from '../storage/store';

export function useThemeColor() {
  const systemTheme = useColorScheme() ?? 'light';
  const { theme } = useAppStore();
  
  const currentTheme = (theme === 'auto' ? systemTheme : theme) as 'light' | 'dark';
  return {
    colors: Colors[currentTheme],
    isDark: currentTheme === 'dark',
  };
}
