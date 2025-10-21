 import React from 'react';
import { useTheme } from '@mui/material/styles';

export default function Sidebar() {
 const theme = useTheme();
 return (
 <div
 className="sidebar"
 style={{
 backgroundColor: theme.palette.background.paper,
 color: theme.palette.text.primary,
 }}
 >
 <ul>
 <li>Dashboard</li>
 <li>Settings</li>
 <li>Profile</li>
 <li>Logout</li>
 </ul>
 </div>
 );
}
