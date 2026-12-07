
import { Platform } from 'react-native';

export const theme = {

  // COLOURS
  colors: {
    primary: '#0878D1',
    secondary: '#263746',
    background: '#101820',
    surface: '#FFFFFF',
    text: '#FFFFFF',
    darkText: '#101820',
    muted: '#BBBBBB',
    border: '#D9E1E8',
    lightBackground: '#F2F4F7',
  },

  // SPACING
  spacing: {
    xs: 4,
    sm: 8,
    md: 15,
    lg: 20,
    xl: 25,
    xxl: 30,
  },

  // BORDER RADIUS
  radius: {
    sm: 8,
    md: 10,
    lg: 15,
    round: 30,
  },

  // FONT SIZES
  typography: {
    small: 12,
    body: 14,
    medium: 16,
    heading: 21,
    large: 24,
  },

  // FONT WEIGHTS
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    bold: '700' as const,
  },

  // PLATFORM SHADOWS
  shadows: {
    card: Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 5,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },

      android: {
        elevation: 10,
      },

      default: {
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },
    }) ?? {},
  },

};
