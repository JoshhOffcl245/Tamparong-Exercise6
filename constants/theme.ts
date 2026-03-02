export type ThemeMode = 'light' | 'dark' | 'custom';

export interface ThemeColors {
  text: string;
  background: string;
  tint: string;
  icon: string;
  tabIconDefault: string;
  tabIconSelected: string;
  surface: string;
  surfaceElevated: string;
  card: string;
  border: string;
  soft: string;
  ink: string;
  ink2: string;
  muted: string;
  white: string;
  red: string;
  amber: string;
  g1: string;
  g2: string;
  g3: string;
  g4: string;
  g5: string;
  g6: string;
  inputBackground: string;
  inputBorder: string;
  placeholder: string;
  overlay: string;
}

const lightColors: ThemeColors = {
  text: '#11181C',
  background: '#f5f5f5',
  tint: '#0a7ea4',
  icon: '#687076',
  tabIconDefault: '#687076',
  tabIconSelected: '#0a7ea4',
  surface: '#ffffff',
  surfaceElevated: '#ffffff',
  card: '#ffffff',
  border: '#e0e0e0',
  soft: '#f5f5f5',
  ink: '#1a1a1a',
  ink2: '#4a4a4a',
  muted: '#9e9e9e',
  white: '#ffffff',
  red: '#d62828',
  amber: '#f4a261',
  g1: '#2d5f2e',
  g2: '#40916c',
  g3: '#52b788',
  g4: '#74c69d',
  g5: '#a7c957',
  g6: '#f9c74f',
  inputBackground: '#f5f5f5',
  inputBorder: '#d0d0d0',
  placeholder: '#9e9e9e',
  overlay: 'rgba(0,0,0,0.4)',
};

const darkColors: ThemeColors = {
  text: '#ECEDEE',
  background: '#111110',
  tint: '#52b788',
  icon: '#9BA1A6',
  tabIconDefault: '#9BA1A6',
  tabIconSelected: '#52b788',
  surface: '#1C1C1A',
  surfaceElevated: '#252523',
  card: '#1C1C1A',
  border: '#2E2D2B',
  soft: '#1C1C1A',
  ink: '#F0EFEB',
  ink2: '#B8B6AF',
  muted: '#7A7872',
  white: '#1C1C1A',
  red: '#E05040',
  amber: '#E8952A',
  g1: '#52b788',
  g2: '#74c69d',
  g3: '#40916c',
  g4: '#2d5f2e',
  g5: '#a7c957',
  g6: '#3a3a2a',
  inputBackground: '#252523',
  inputBorder: '#3A3936',
  placeholder: '#5A5855',
  overlay: 'rgba(0,0,0,0.6)',
};

const customColors: ThemeColors = {
  text: '#E8F0E8',
  background: '#1A1F1A',
  tint: '#7EC87E',
  icon: '#6A886A',
  tabIconDefault: '#567056',
  tabIconSelected: '#7EC87E',
  surface: '#222822',
  surfaceElevated: '#2A312A',
  card: '#222822',
  border: '#2E3A2E',
  soft: '#1A2A1A',
  ink: '#E8F0E8',
  ink2: '#A8C0A8',
  muted: '#6A886A',
  white: '#222822',
  red: '#C07070',
  amber: '#C8A87E',
  g1: '#7EC87E',
  g2: '#A0D8A0',
  g3: '#5AAA5A',
  g4: '#3A8A3A',
  g5: '#C8A87E',
  g6: '#2A2F1A',
  inputBackground: '#2A312A',
  inputBorder: '#384838',
  placeholder: '#567056',
  overlay: 'rgba(0,0,0,0.55)',
};

export const ThemeMap: Record<ThemeMode, ThemeColors> = {
  light: lightColors,
  dark: darkColors,
  custom: customColors,
};

export const Colors = lightColors;

export const Fonts = {
  sans: 'system-ui',
  serif: 'ui-serif',
  rounded: 'ui-rounded',
  mono: 'ui-monospace',
  bold: 'system-ui',
  medium: 'system-ui',
  semiBold: 'system-ui',
  regular: 'system-ui',
};

export const Radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 999,
};

export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  strong: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
};