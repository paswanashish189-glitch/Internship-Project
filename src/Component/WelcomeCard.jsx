
import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

import ActionCard from "./ActionCard";
import QuickAction from "./QuickAction";

const WelcomeCard = () => {

  const navigate = useNavigate();

  const firstName = localStorage.getItem("firstName") || "Demo";
  const lastName = localStorage.getItem("lastName") || "User";

  return (
    <Box className="welcome-card">

      <Typography className="welcome-title">
        Welcome back, {firstName} {lastName}
      </Typography>

      <Typography className="welcome-description">
        Manage your profile settings and account preferences.
        Your data is securely stored in your browser's localStorage.
      </Typography>

      <Grid container spacing={2} className="action-grid">

        <Grid item xs={6} sm={3}>
          <ActionCard
            title="Theme"
            description="Dark/Light mode persisted across all pages"
          />
        </Grid>

        <Grid item xs={6} sm={3}>
          <ActionCard
            title="Authentication"
            description="Secure session stored in browser storage"
          />
        </Grid>

        <Grid item xs={6} sm={3}>
          <ActionCard
            title="Profile"
            description="20% profile completed (1/5 fields)"
          />
        </Grid>

        <Grid item xs={6} sm={3}>
          <ActionCard
            title="Security"
            description="Password protection and account security"
          />
        </Grid>

      </Grid>

      <Typography className="quick-heading">
        Quick Actions
      </Typography>

      <Grid container spacing={2}>

        <Grid item xs={12} sm={6}>
          <QuickAction
            title="Edit Profile"
            description="Update your personal information"
            onClick={() => navigate("/profilesetting")}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <QuickAction
            title="Change Password"
            description="Update your Account security"
            onClick={() => navigate("/security")}
          />
        </Grid>

      </Grid>

    </Box>
  );
};

export default WelcomeCard;
