export const colors = {
  background: '#F4F8F7',
  card: '#FFFFFF',
  primary: '#3AA6A0',
  primaryDark: '#2C8B86',
  text: '#233238',
  textMuted: '#6B7B80',
  textInverse: '#FFFFFF',
  border: '#E7EEEC',

  mint: '#CFF1EA',
  yellow: '#FFE4A3',
  yellowDark: '#F2A93B',
  orange: '#FFD3B0',
  orangeDark: '#F2884B',
  blue: '#CFE6FB',
  blueDark: '#4A90C7',
  pink: '#FBD8E4',
  pinkDark: '#E06A93',
  purple: '#E3D8FB',
  purpleDark: '#8B6BD1',
  green: '#DDF2C8',
  greenDark: '#6FAE3E',

  success: '#4CAF7D',
  danger: '#E4635B',
  warning: '#F2A93B',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  pill: 999,
} as const;

export const typography = {
  greeting: { fontSize: 22, fontWeight: '700' as const },
  title: { fontSize: 17, fontWeight: '700' as const },
  subtitle: { fontSize: 13, fontWeight: '500' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '500' as const },
};

export const shadow = {
  shadowColor: '#1B2B2A',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.06,
  shadowRadius: 10,
  elevation: 2,
};
