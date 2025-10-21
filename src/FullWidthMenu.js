import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

export default function FullWidthMenu() {
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => {
    setOpen(!open); // toggle open and close
  };

  const menuItems = ["Home", "About", "Services", "Blog", "Contact"];

  return (
    <>
      {/* ✅ Navbar stays fixed */}
      <AppBar position="fixed" color="primary" elevation={0}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6">My Website</Typography>

          {/* ✅ Toggle Icon changes dynamically */}
          <IconButton color="inherit" edge="end" onClick={toggleDrawer}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Spacer to push content below navbar */}
      <Toolbar />

      {/* Page content for demo */}
      <Box sx={{ p: 2 }}>
        <Typography variant="body1">
          Welcome to the homepage! The navbar stays visible, and the same icon
          toggles the menu open and closed.
        </Typography>
      </Box>

      {/* ✅ Drawer opens below AppBar */}
      <Drawer
        anchor="top"
        open={open}
        onClose={() => setOpen(false)}
        ModalProps={{
          keepMounted: true,
        }}
        PaperProps={{
          sx: {
            top: "64px", // height of AppBar
            height: "calc(100vh - 64px)",
            width: "100%",
            backgroundColor: (theme) => theme.palette.background.default,
            color: (theme) => theme.palette.text.primary,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            p: 2,
          },
        }}
      >
        <List sx={{ width: "100%" }}>
          {menuItems.map((text) => (
            <ListItem
              button
              key={text}
              onClick={() => setOpen(false)} // close menu on item click
              sx={{
                px: 3,
                "&:hover": {
                  backgroundColor: (theme) => theme.palette.action.hover,
                },
              }}
            >
              <ListItemText
                primary={<Typography variant="h6">{text}</Typography>}
              />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}