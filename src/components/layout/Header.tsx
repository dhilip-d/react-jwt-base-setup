import {
  AppBar,
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { removeToken } from "../../utils/auth";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const activeColor = "#2b81d6";
  const defaultColor = "#bdbdbd";

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  // Search
  const [searchOpen, setSearchOpen] = useState(false);

  const pages = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Home", path: "/" },
    { label: "Settings", path: "/settings" },
    { label: "Profile", path: "/profile" },
  ];

  const handleSelect = (_: any, value: any) => {
    if (value?.path) {
      navigate(value.path);
      setSearchOpen(false); // close after selecting
    }
  };

  // Logout
  const [logoutOpen, setLogoutOpen] = useState(false);

  const handleClickOpen = () => {
    setLogoutOpen(true);
  };

  const handleClose = () => {
    setLogoutOpen(false);
  };

  const confirmLogout = () => {
    handleLogout();
    setLogoutOpen(false);
  };

  return (
    <Box
      sx={{
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        borderBottom: "1px solid #e0e0e0",
      }}
    >
      <AppBar position="static" sx={{ bgcolor: "#ffffffff" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          
          <Box sx={{ display: "flex", gap: 3 }}>
            {/* Home */}
            <Tooltip title="Home" arrow>
              <HomeOutlinedIcon
                sx={{
                  color: location.pathname === "/" ? activeColor : defaultColor,
                  cursor: "pointer",
                  fontSize: 26,
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: "#2b81d6",
                    transform: "scale(1.1)",
                    transition: "all 0.1s ease-in-out",
                  },
                }}
                onClick={() => navigate("/")}
              />
            </Tooltip>

            {/* Dashboard */}
            <Tooltip title="Dashboard" arrow>
              <DashboardOutlinedIcon
                sx={{
                  color:
                    location.pathname === "/dashboard"
                      ? activeColor
                      : defaultColor,
                  cursor: "pointer",
                  fontSize: 26,
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: "#2b81d6",
                    transform: "scale(1.1)",
                    transition: "all 0.1s ease-in-out",
                  },
                }}
                onClick={() => navigate("/dashboard")}
              />
            </Tooltip>

            {/* Settings */}
            <Tooltip title="Settings" arrow>
              <SettingsOutlinedIcon
                sx={{
                  color:
                    location.pathname === "/settings"
                      ? activeColor
                      : defaultColor,
                  cursor: "pointer",
                  fontSize: 26,
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: "#2b81d6",
                    transform: "scale(1.1)",
                    transition: "all 0.1s ease-in-out",
                  },
                }}
                onClick={() => navigate("/settings")}
              />
            </Tooltip>
          </Box>

          <Typography variant="h5" fontWeight="bold" sx={{ color: "#2b81d6" }}>
            BASE
          </Typography>

          <Box sx={{ display: "flex", gap: 3 }}>
            {/* Search */}
            <Tooltip title="Search" arrow>
              <SearchRoundedIcon
                sx={{
                  color: defaultColor,
                  cursor: "pointer",
                  fontSize: 26,
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: "#2b81d6",
                    transform: "scale(1.1)",
                    transition: "all 0.1s ease-in-out",
                  },
                }}
                onClick={() => setSearchOpen(true)}
              />
            </Tooltip>

            {/* Search Dialog */}
            <Dialog open={searchOpen} onClose={() => setSearchOpen(false)}>
              <Box sx={{ p: 3, width: 400 }}>
                <Autocomplete
                  options={pages}
                  getOptionLabel={(option) => option.label}
                  onChange={handleSelect}
                  renderInput={(params) => (
                    <TextField {...params} label="Search pages..." autoFocus />
                  )}
                />
              </Box>
            </Dialog>

            {/* Profile */}
            <Tooltip title="Profile" arrow>
              <PersonOutlineRoundedIcon
                sx={{
                  color:
                    location.pathname === "/profile"
                      ? activeColor
                      : defaultColor,
                  cursor: "pointer",
                  fontSize: 26,
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: "#2b81d6",
                    transform: "scale(1.1)",
                    transition: "all 0.1s ease-in-out",
                  },
                }}
                onClick={() => navigate("/profile")}
              />
            </Tooltip>

            {/* Logout */}
            <Tooltip title="logout" arrow>
            <LogoutRoundedIcon
              // onClick={handleLogout}
              onClick={handleClickOpen}
              sx={{
                fontSize: 24,
                borderRadius: 10,
                backgroundColor: "transparent",
                color: "rgba(250, 0, 0, 0.6)",
                textTransform: "none",
                "&:hover": {
                  color: "rgba(250, 0, 0, 1)",
                  transform: "scale(1.1)",
                  transition: "all 0.1s ease-in-out",
                },
              }}
            >
              Logout
            </LogoutRoundedIcon>
            </Tooltip>
            {/* Confirmation Dialog */}
            <Dialog open={logoutOpen} onClose={handleClose}>
              <DialogTitle sx={{ ml: 1, mt: 1, fontWeight: 700 }}>
                {"Confirm"}
              </DialogTitle>
              <DialogContent>
                <Box pr={8} pl={1}>
                  <Typography>Are you sure you want to logout?</Typography>
                </Box>
              </DialogContent>
              <DialogActions sx={{ mb: 1, mr: 1 }}>
                <Button onClick={handleClose} color="primary">
                  Cancel
                </Button>
                <Button onClick={confirmLogout} color="error" autoFocus>
                  Logout
                </Button>
              </DialogActions>
            </Dialog>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;
