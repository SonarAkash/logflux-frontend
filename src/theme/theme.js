
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00bcd4', 
      contrastText: '#000000',
    },
    secondary: {
      main: '#ff4081', 
    },
    background: {
      default: '#121212', 
      paper: '#1e1e1e',   
    },
    text: {
      primary: '#e0e0e0',
      secondary: '#a0a0a0',
    },
    success: { main: '#43a047' },
    error: { main: '#d32f2f' },
    warning: { main: '#ffa000' },
    info: { main: '#4fc3f7' },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 600, letterSpacing: '-0.02em' },
    h2: { fontSize: '2rem', fontWeight: 600 },
    h3: { fontSize: '1.75rem', fontWeight: 500 },
    h4: { fontSize: '1.5rem', fontWeight: 500 },
    h6: { fontWeight: 600, letterSpacing: '0.05em' },
    
    mono: {
      fontFamily: '"Consolas", "Monaco", "Andale Mono", "Ubuntu Mono", monospace',
      fontSize: '0.9rem',
    },
  },
  components: {
    
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },
    
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', 
        },
      },
    },
   
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarColor: "#2a2a2e #121212",
          "&::-webkit-scrollbar, & *::-webkit-scrollbar": {
            backgroundColor: "#121212",
            width: '8px',
            height: '8px',
          },
          "&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb": {
            borderRadius: 8,
            backgroundColor: "#2a2a2e",
            minHeight: 24,
            border: "2px solid #121212",
          },
          "&::-webkit-scrollbar-thumb:focus, & *::-webkit-scrollbar-thumb:focus": {
            backgroundColor: "#00bcd4",
          },
        },
      },
    },
  },
});

export default theme;