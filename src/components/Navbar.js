import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Menu, MenuItem, IconButton, Box, Link, Tabs, Tab } from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { Link as RouterLink, useLocation } from "react-router-dom";

function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const location = useLocation();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (path) => {
    handleClose();
    // Navigation is handled by Link, no need for scrollIntoView
  };

  const getCurrentTabIndex = () => {
    const currentPath = location.pathname;
    const tabIndex = navTabs.findIndex(tab => tab.path === currentPath);
    return tabIndex >= 0 ? tabIndex : 0;
  };

  // Top bar links
  const topLinks = [
    "DYPCET E-INVENTORY",
    "CITIZEN'S CHARTER",
    "ONLINE STUDENT GRIEVANCE REDRESSAL",
    "IQAC",
    "NIRF",
    "STAFF / STUDENT LOGIN",
    "ALUMNI",
    "आपले सरकार",
    "AICTE MANDATORY DISCLOSURE",
    "OBE",
    "CONTACT US"
  ];

  // Bottom nav tabs with routes
  const navTabs = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Academics", path: "/courses" },
    { label: "Gallery", path: "/gallery" },
    { label: "Events", path: "/events" },
    { label: "Faculty", path: "/faculty" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <Box>
      {/* Top Bar */}
      <Box sx={{ backgroundColor: "#3a3a3a", color: "white", display: "flex", justifyContent: "center", flexWrap: "wrap", fontSize: "0.75rem", py: 0.5 }}>
        {topLinks.map((link, index) => (
          <Link
            key={index}
            href="#"
            underline="none"
            color="inherit"
            sx={{ mx: 1, cursor: "pointer", whiteSpace: "nowrap" }}
          >
            {link}
          </Link>
        ))}
      </Box>

      {/* Middle Header */}
      <Box sx={{ backgroundColor: "#0d3b73", color: "white", display: "flex", alignItems: "center", justifyContent: "space-between", px: 3, py: 1, flexWrap: "wrap" }}>
        {/* Left Text */}
        <Box sx={{ maxWidth: 400, fontSize: "0.9rem", lineHeight: 1.2 }}>
          <Typography variant="body2" sx={{ fontWeight: "bold" }}>
            40 Years of Excellence in Technical Education
          </Typography>
          <Typography variant="caption" sx={{ display: "block", mt: 0.5 }}>
            Approved by AICTE, New Delhi &nbsp;|&nbsp; Recognised by Govt. of Maharashtra &nbsp;|&nbsp; Permanently Affiliated to Shivaji University, Kolhapur
          </Typography>
        </Box>

        {/* Center Logo */}
        <Box sx={{ textAlign: "center", flexGrow: 1 }}>
          <img
            src="/download.png"
            alt="DYP Logo"
            style={{ maxHeight: 80, margin: "0 auto" }}
          />
          <Typography variant="h6" sx={{ mt: 0.5, fontWeight: "bold" }}>
            DYPATIL
          </Typography>
          <Typography variant="subtitle2" sx={{ fontStyle: "italic" }}>
            College of Engineering & Technology (An Autonomous Institute)
          </Typography>
          <Typography variant="caption" sx={{ fontStyle: "italic" }}>
            Kasaba Bawada, Kolhapur
          </Typography>
        </Box>

        {/* Right Accreditation Logos */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap", maxWidth: 300 }}>
          <Box sx={{ textAlign: "center" }}>
            <img src="/UGClogo.png" alt="UGC" style={{ maxHeight: 50 }} />
            <Typography variant="caption" display="block">An Autonomous Institute</Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <img src="/naaclogo.jpg" alt="NAAC" style={{ maxHeight: 50 }} />
            <Typography variant="caption" display="block">Accredited with 'A' Grade by NAAC</Typography>
          </Box>
          <Box sx={{ textAlign: "center" }}>
            <img src="/nbalogo.jpg" alt="NBA" style={{ maxHeight: 50 }} />
            <Typography variant="caption" display="block">Accredited by NBA</Typography>
          </Box>
        </Box>
      </Box>

      {/* Bottom Navigation Bar */}
      <AppBar position="sticky" color="primary" sx={{ backgroundColor: "#0d3b73" }}>
        <Toolbar variant="dense" sx={{ minHeight: 48, px: 2 }}>
          <Tabs
            value={getCurrentTabIndex()}
            textColor="inherit"
            indicatorColor="secondary"
            variant="scrollable"
            scrollButtons="auto"
            aria-label="navigation tabs"
            sx={{ flexGrow: 1 }}
          >
            {navTabs.map((tab, index) => (
              <Tab key={index} label={tab.label} component={Link} to={tab.path} />
            ))}
          </Tabs>
          <IconButton
            size="large"
            edge="end"
            color="inherit"
            aria-label="menu"
            onClick={handleClick}
            sx={{ ml: 2, display: { xs: "flex", md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Menu
            id="basic-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            MenuListProps={{
              'aria-labelledby': 'basic-button',
            }}
          >
            {navTabs.map((tab, index) => (
              <MenuItem key={index} component={Link} to={tab.path} onClick={handleClose}>
                {tab.label}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Navbar;
