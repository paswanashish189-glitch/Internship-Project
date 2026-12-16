
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  Box,
  Typography,
  Avatar,
  List,
  ListItemButton,
  ListItemText
} from "@mui/material";

const Sidebar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const firstName = localStorage.getItem("firstName") || "Demo";
  const lastName = localStorage.getItem("lastName") || "User";
  const email = localStorage.getItem("email") || "demo@webtech.practice";

  const fullName = `${firstName} ${lastName}`;
  const initials = `${firstName[0]}${lastName[0]}`.toUpperCase();

  const menuItems = [
    { text: "Overview", path: "/dashboard" },
    { text: "Profile Settings", path: "/profilesetting" },
    { text: "Security", path: "/security" },
    { text: "Notification", path: "/notifications" }
  ];

  return (
    <Box className="sidebar">

      <Box className="sidebar-user">
        <Avatar className="user-avatar">
          {initials}
        </Avatar>

        <Box>
          <Typography className="user-name">
            {fullName}
          </Typography>

          <Typography className="user-email">
            {email}
          </Typography>
        </Box>
      </Box>

      <Typography className="sidebar-heading">
        DASHBOARD
      </Typography>

      <List className="sidebar-list">
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            className={`sidebar-item ${
              location.pathname === item.path ? "active" : ""
            }`}
            onClick={() => navigate(item.path)}
          >
            <ListItemText primary={item.text} />
          </ListItemButton>
        ))}
      </List>

      <Typography className="sidebar-heading">
        QUICK ACTION
      </Typography>

      <List>
        <ListItemButton
          className={`sidebar-item help-support ${
            location.pathname === "/helpsupport" ? "active" : ""
          }`}
          onClick={() => navigate("/helpsupport")}
        >
          <ListItemText primary="Help & Support" />
        </ListItemButton>
      </List>

      <Box className="sidebar-bottom">

        <Typography className="sidebar-heading">
          ACCOUNT
        </Typography>

        <ListItemButton
          className="sidebar-item sign-out"
          onClick={() => {
            localStorage.removeItem("loggedInEmail");
            window.location.href = "/signin";
          }}
        >
          <ListItemText primary="Sign out" />
        </ListItemButton>

      </Box>

    </Box>
  );
};

export default Sidebar;
