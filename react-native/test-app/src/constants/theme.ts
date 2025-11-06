// // Belong design tokens and theme constants

// export const THEME = {
//   colors: {
//     primary: '#7553DB',     // Belong purple
//     secondary: '#34CB76',   // Belong green  
//     accent: '#FCBE25',      // Belong yellow
//     background: '#1a1a1a',  // Dark background
//     glass: 'rgba(255, 255, 255, 0.1)',
//     text: {
//       primary: '#FFFFFF',
//       secondary: 'rgba(255, 255, 255, 0.7)',
//       tertiary: 'rgba(255, 255, 255, 0.5)',
//     },
//     border: 'rgba(255, 255, 255, 0.2)',
//   }, 
//   fonts: {
//     regular: 'System',
//     medium: 'System', 
//     bold: 'System',
//     sizes: {
//       xs: 12,
//       sm: 14,
//       md: 16,
//       lg: 18,
//       xl: 24,
//       xxl: 32,
//     }
//   },
//   spacing: {
//     xs: 4,
//     sm: 8,
//     md: 16,
//     lg: 24,
//     xl: 32,
//     xxl: 48,
//   },
//   borderRadius: {
//     sm: 8,
//     md: 16,
//     lg: 24,
//   },
//   glass: {
//     blurIntensity: 20,
//     gradientColors: {
//       primary: ['rgba(117, 83, 219, 0.3)', 'rgba(117, 83, 219, 0.1)'],
//       secondary: ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)'],
//       card: ['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)'],
//     }
//   }
// };

export const THEME = {
  light: {
    colors: {
      primary: '#ffffff',
      secondary: '#34CB76',
      accent: '#FCBE25',
      background: '#7553DB',
      glass: 'rgba(255, 255, 255, 0.1)',
      text: {
        primary: '#ffffff',
        secondary: 'rgba(0,0,0,0.7)',
        tertiary: 'rgba(0,0,0,0.5)',
        unique: '#F7E199',
        extra: '#F5F5F5',
      },
      border: 'rgba(90, 65, 65, 0.2)',
    },
    fonts: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
      sizes: { xs: 12, sm: 14, md: 16, lg: 18, xl: 24, xxl: 32 },
    },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
    borderRadius: { sm: 8, md: 16, lg: 24 },
    glass: {
      blurIntensity: 20,
      gradientColors: {
        primary: ['rgba(209, 204, 190, 0.26)', 'rgba(239, 235, 232, 0.37)'],
        secondary: ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)'], // subtle glass overlay
        card: ['rgba(255, 255, 255, 0.16)', 'rgba(255, 255, 255, 0.05)'], // soft card glass effect
      },

    },
  },
  dark: {
    colors: {
      primary: '#7553DB',
      secondary: '#34CB76',
      accent: '#FCBE25',
      background: '#1a1a1a',
      glass: 'rgba(255, 255, 255, 0.1)',
      text: {
        primary: '#FFFFFF',
        secondary: 'rgba(255,255,255,0.7)',
        tertiary: 'rgba(255,255,255,0.5)',
        unique: '#F5F5F5',
        extra: '#F5F5F5',
      },
      border: 'rgba(255,255,255,0.2)',
    },
    fonts: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
      sizes: { xs: 12, sm: 14, md: 16, lg: 18, xl: 24, xxl: 32 },
    },
    spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
    borderRadius: { sm: 8, md: 16, lg: 24 },
    glass: {
      blurIntensity: 20,
      gradientColors: {
        primary: ['rgba(117, 83, 219, 0.3)', 'rgba(117, 83, 219, 0.1)'],
        secondary: ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)'],
        card: ['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)'],
      },
    },
  },
};

