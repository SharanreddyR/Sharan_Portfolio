import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const isTablet = width >= 768;
const isMobile = width < 768;

export const colors = {
  primary: '#2563eb',
  primaryDark: '#1e40af',
  primaryLight: '#3b82f6',
  text: '#1f2937',
  textLight: '#6b7280',
  textLighter: '#9ca3af',
  background: '#ffffff',
  backgroundAlt: '#f9fafb',
  backgroundDark: '#111827',
  border: '#e5e7eb',
  borderLight: '#f3f4f6',
  accent: '#10b981',
  error: '#ef4444',
  white: '#ffffff',
  black: '#000000',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
  xxxxl: 96,
};

export const typography = {
  fontFamily: Platform.select({
    ios: 'System',
    android: 'Roboto',
    web: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  }),
  fontFamilyMono: Platform.select({
    ios: 'Courier',
    android: 'monospace',
    web: '"SF Mono", "Monaco", "Inconsolata", "Fira Code", monospace',
  }),
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 25,
    elevation: 8,
  },
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};

export const layout = {
  containerMaxWidth: isWeb ? 1200 : width,
  containerPadding: isMobile ? spacing.md : spacing.xl,
  isWeb,
  isTablet,
  isMobile,
  width,
  height,
};

export const gradients = {
  primary: ['#667eea', '#764ba2'],
  primaryAlt: ['#2563eb', '#1e40af'],
  accent: ['#10b981', '#059669'],
};
