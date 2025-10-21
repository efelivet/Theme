 import React from 'react';
import { useTheme, AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
export default function Navbar({ mode, setMode }) {
 const theme = useTheme();
 return (
 <AppBar
 position="static"
 color="primary"
 style={{
 backgroundColor: theme.palette.primary.main,
 color: theme.palette.getContrastText(theme.palette.primary.main),
 }}
 >
 <Toolbar style={{ display: 'flex', justifyContent: 'space-between' }}>
 <Typography variant="h6">My App</Typography>
 <IconButton color="inherit" onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>
  {mode === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
 </IconButton>
 </Toolbar>
 </AppBar>
 );
}

