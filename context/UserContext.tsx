import { ThemeColors, ThemeMap, ThemeMode } from '@/constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

export interface UserState {
  email: string;
  firstName: string;
  lastName: string;
  bio: string;
  avatar: string | null;
  coverPhoto: string | null;
}

interface UserContextType {
  user: UserState;
  setUser: (u: Partial<UserState>) => void;
  logout: () => void;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  isSystemTheme: boolean;
  setIsSystemTheme: (val: boolean) => void;
  colors: ThemeColors;
}

const defaultUser: UserState = {
  email: '',
  firstName: '',
  lastName: '',
  bio: '',
  avatar: null,
  coverPhoto: null,
};

const UserContext = createContext<UserContextType>({
  user: defaultUser,
  setUser: () => {},
  logout: () => {},
  themeMode: 'light',
  setThemeMode: () => {},
  isSystemTheme: true,
  setIsSystemTheme: () => {},
  colors: ThemeMap.light,
});

const THEME_KEY = '@rb_theme_mode';
const SYSTEM_KEY = '@rb_system_theme';

export function UserProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [user, setUserState] = useState<UserState>(defaultUser);
  const [themeMode, setThemeModeState] = useState<ThemeMode>('light');
  const [isSystemTheme, setIsSystemThemeState] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [savedMode, savedSystem] = await Promise.all([
          AsyncStorage.getItem(THEME_KEY),
          AsyncStorage.getItem(SYSTEM_KEY),
        ]);
        const useSystem = savedSystem !== 'false';
        setIsSystemThemeState(useSystem);
        if (!useSystem && savedMode) {
          setThemeModeState(savedMode as ThemeMode);
        }
      } catch (_) {
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const resolvedMode: ThemeMode = isSystemTheme
    ? systemScheme === 'dark' ? 'dark' : 'light'
    : themeMode;

  const colors = ThemeMap[resolvedMode];

  const setUser = (partial: Partial<UserState>) => {
    setUserState((prev) => ({ ...prev, ...partial }));
  };

  const logout = () => {
    setUserState(defaultUser);
  };

  const setThemeMode = useCallback(async (mode: ThemeMode) => {
    setThemeModeState(mode);
    setIsSystemThemeState(false);
    try {
      await AsyncStorage.setItem(THEME_KEY, mode);
      await AsyncStorage.setItem(SYSTEM_KEY, 'false');
    } catch (_) {}
  }, []);

  const setIsSystemTheme = useCallback(async (val: boolean) => {
    setIsSystemThemeState(val);
    try {
      await AsyncStorage.setItem(SYSTEM_KEY, val ? 'true' : 'false');
    } catch (_) {}
  }, []);

  if (!ready) return null;

  return (
    <UserContext.Provider value={{ user, setUser, logout, themeMode, setThemeMode, isSystemTheme, setIsSystemTheme, colors }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}

export function useThemeColors(): ThemeColors {
  return useContext(UserContext).colors;
}