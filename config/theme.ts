// Design System - Color Palette and Theme Tokens (Light Mode)

export const colors = {
  // Primary (Blue from mockup)
  primary: {
    DEFAULT: '#0066FF',
    dark: '#0052CC',
    light: '#3385FF',
  },

  // Accent (Light Blue)
  accent: {
    DEFAULT: '#E8F3FF',
    dark: '#D0E7FF',
    light: '#F5F9FF',
  },

  // Light Theme
  background: {
    primary: '#FFFFFF',
    secondary: '#F8F9FA',
    card: '#FFFFFF',
  },

  // Success (Growth Green)
  success: {
    DEFAULT: '#10b981',
    light: '#34d399',
  },

  // Text
  text: {
    primary: '#1A1A1A',
    secondary: '#6B7280',
    muted: '#9CA3AF',
  },
};

export const gradients = {
  hero: 'linear-gradient(135deg, #F8F9FA 0%, #FFFFFF 100%)',
  card: 'linear-gradient(135deg, #FFFFFF 0%, #F8F9FA 100%)',
  cta: 'linear-gradient(90deg, #0066FF 0%, #0052CC 100%)',
  ctaHover: 'linear-gradient(90deg, #0052CC 0%, #003D99 100%)',
};

export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px rgba(0, 0, 0, 0.07)',
  lg: '0 10px 15px rgba(0, 0, 0, 0.1)',
  card: '0 2px 8px rgba(0, 0, 0, 0.08)',
  cardHover: '0 8px 16px rgba(0, 0, 0, 0.12)',
};

export const animations = {
  ease: [0.22, 1, 0.36, 1], // Smooth easing for Framer Motion
};
