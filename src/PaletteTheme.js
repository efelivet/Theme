
 import React, { useState, useMemo } from 'react';
 import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
 import Navbar from './Navbar';
 import Sidebar from './Sidebar';
 
 
 
 
 function PaletteTheme(){
    const [mode, setMode] = useState('light');
  const theme = useMemo(
       () =>
         createTheme({
         palette: {
         mode,
         ...(mode === 'light'
        ? {
        primary: { main: '#1976d2' },
        background: {
        default: '#f4f4f4',
       paper: '#ffffff',
  },
       text: {
       primary: '#000000',
  },
  }
  : {
     primary: { main: '#90caf9' },
      background: {
      default: '#121212',
      paper: '#1e1e1e',
  },
      text: {
      primary: '#ffffff',
  },
  }),
  },
  }),
  [mode]
  );
 
    return (
  <ThemeProvider theme={theme}>
  <CssBaseline />
  <Navbar mode={mode} setMode={setMode} />
  <Box display="flex">
  <Sidebar mode={mode} />
  <Box flexGrow={1} p={3}>
  <h2>Main Content Area</h2>
  <p>This is the body section that will adjust automatically.</p>
  </Box>
  </Box>
  </ThemeProvider>
  );
 }
 
 
 export default PaletteTheme;
 