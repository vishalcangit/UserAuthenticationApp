export const Colors = {
  // Primary Colors
  primary: '#667eea',
  primaryDark: '#667eea',
  primaryLight: '#667eea',
  
  // Secondary Colors
  secondary: '#667eea',
  secondaryDark: '#667eea',
  secondaryLight: '#667eea',
  
  // Accent Colors
  accent: '#4facfe',
  accentDark: '#3d9be8',
  accentLight: '#5fb8ff',
  
  // Status Colors
  success: '#27ae60',
  error: '#e74c3c',
  warning: '#f39c12',
  info: '#3498db',
  
  // Neutral Colors
  white: '#ffffff',
  black: '#000000',
  gray50: '#f7fafc',
  gray100: '#f5f5f5',
  gray200: '#e2e8f0',
  gray300: '#cbd5e0',
  gray400: '#a0aec0',
  gray500: '#718096',
  gray600: '#4a5568',
  gray700: '#2d3748',
  gray800: '#1a202c',
  gray900: '#171923',
  
  // Text Colors
  textPrimary: '#2d3748',
  textSecondary: '#718096',
  textTertiary: '#a0aec0',
  textInverse: '#ffffff',
  
  // Background Colors
  backgroundLight: '#ffffff',
  backgroundGray: '#f5f5f5',
  backgroundPrimary: '#667eea',
  backgroundSecondary: '#667eea',
  backgroundAccent: '#667eea',
  
  // Border Colors
  borderLight: '#e2e8f0',
  borderMedium: '#cbd5e0',
  borderDark: '#a0aec0',
  
  // Shadow Colors
  shadowLight: 'rgba(0, 0, 0, 0.1)',
  shadowMedium: 'rgba(0, 0, 0, 0.2)',
  shadowDark: 'rgba(0, 0, 0, 0.3)',
  
  // Overlay Colors
  overlayLight: 'rgba(255, 255, 255, 0.2)',
  overlayMedium: 'rgba(255, 255, 255, 0.3)',
  overlayDark: 'rgba(0, 0, 0, 0.5)',
};

// Screen-specific color mappings
export const ScreenColors = {
  login: {
    primary: Colors.primary,
    background: Colors.primary,
    header: Colors.primary,
  },
  signup: {
    primary: Colors.secondary,
    background: Colors.secondary,
    header: Colors.secondary,
  },
  home: {
    primary: Colors.accent,
    background: Colors.accent,
    header: Colors.accent,
  },
};

