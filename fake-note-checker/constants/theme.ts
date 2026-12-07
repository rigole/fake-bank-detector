export const colors = {
  background: '#0B1020',
  backgroundDeep: '#05080F',
  glass: 'rgba(255,255,255,0.06)',
  glassStrong: 'rgba(255,255,255,0.10)',
  glassBorder: 'rgba(255,255,255,0.10)',
  accent: '#2BE3A1',
  accentSoft: 'rgba(43,227,161,0.15)',
  accentBorder: 'rgba(43,227,161,0.35)',
  onAccent: '#04281C',
  text: '#FFFFFF',
  textSoft: '#C9D1EC',
  textMuted: '#8D97B8',
  danger: '#FF6B6B',
  warning: '#F5B84A',
  // lueurs décoratives du fond (AmbientBackground uniquement)
  glowGreen: '#2BE3A1',
  glowBlue: '#3B6BFF',
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const radius = { sm: 12, md: 16, lg: 22, pill: 999 } as const;

export const fontSize = { sm: 13, md: 15, lg: 18, xl: 26 } as const;

export const fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semibold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
} as const;
