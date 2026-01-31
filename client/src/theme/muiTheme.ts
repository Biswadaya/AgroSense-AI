import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#FF9933', // Saffron
      light: '#FFB366',
      dark: '#E67300',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#138808', // Deep green
      light: '#4CAF50',
      dark: '#0D5C05',
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#2B4EA1', // Indigo
      light: '#5B7CC5',
      dark: '#1E3778',
    },
    background: {
      default: '#F7FAF6', // Off-white
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1F2937',
      secondary: 'rgba(31, 41, 55, 0.7)',
    },
  },
  typography: {
    fontFamily: '"Noto Sans", "Hind", "Roboto", "Arial", sans-serif',
    fontSize: 16,
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 700,
      lineHeight: 1.3,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1.125rem',
      lineHeight: 1.7,
    },
    body2: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    button: {
      fontSize: '1.125rem',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0 1px 3px rgba(0,0,0,0.08)',
    '0 2px 8px rgba(0,0,0,0.08)',
    '0 4px 12px rgba(0,0,0,0.08)',
    '0 6px 16px rgba(0,0,0,0.10)',
    '0 8px 24px rgba(0,0,0,0.12)',
    '0 12px 32px rgba(0,0,0,0.14)',
    '0 16px 48px rgba(0,0,0,0.16)',
    '0 24px 64px rgba(0,0,0,0.18)',
    ...Array(16).fill('0 24px 64px rgba(0,0,0,0.18)'),
  ] as any,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          padding: '14px 32px',
          fontSize: '1.125rem',
          borderRadius: 12,
          minHeight: 56,
        },
        sizeLarge: {
          padding: '16px 40px',
          fontSize: '1.25rem',
          minHeight: 64,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          transition: 'all 0.3s ease',
          borderRadius: 16,
          '&:hover': {
            boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            fontSize: '1.125rem',
            '& input': {
              padding: '18px 14px',
            },
          },
          '& .MuiInputLabel-root': {
            fontSize: '1.125rem',
          },
          '& .MuiFormHelperText-root': {
            fontSize: '1rem',
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: '1rem',
          padding: '12px 16px',
          backgroundColor: 'rgba(31, 41, 55, 0.95)',
        },
      },
    },
  },
});
