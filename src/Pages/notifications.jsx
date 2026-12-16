
import React, { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  Grid,
  Checkbox,
  FormControlLabel
} from "@mui/material";

import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";

import Sidebar from "../Component/sidebar";
import Header from "../Component/header";

import "../Theme/notification.css";
import "../Theme/Dashboard.css";
import "../Theme/sidebar.css";
import "../Theme/header.css";

const Notifications = () => {

  const [emailNotification, setEmailNotification] = useState(
    localStorage.getItem("emailNotification") !== "false"
  );

  const [securityAlert, setSecurityAlert] = useState(
    localStorage.getItem("securityAlert") !== "false"
  );

  const [profileUpdated, setProfileUpdated] = useState(
    localStorage.getItem("profileUpdated") === "true"
  );

  const handleEmailChange = (event) => {
    setEmailNotification(event.target.checked);
    localStorage.setItem("emailNotification", event.target.checked);
  };

  const handleSecurityChange = (event) => {
    setSecurityAlert(event.target.checked);
    localStorage.setItem("securityAlert", event.target.checked);
  };

  const handleProfileUpdate = (event) => {
    setProfileUpdated(event.target.checked);
    localStorage.setItem("profileUpdated", event.target.checked);
  };

  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="dashboard-main">

        <Header />

        <div className="dashboard-content">

          <Box className="notification-container">

            <Paper className="notification-card" elevation={0}>

              <Typography className="notification-main-title">
                Notifications
              </Typography>

              <Box className="notification-preferences">

                <Box className="notification-section-heading">
                  <NotificationsActiveOutlinedIcon />

                  <Typography>
                    Notification Preferences
                  </Typography>
                </Box>

                <Typography className="notification-description">
                  Manage how and when you receive notifications about your account activity.
                </Typography>

                <Grid container spacing={3} className="notification-grid">

                  <Grid item xs={12} sm={6}>
                    <Box className="notification-option">

                      <EmailOutlinedIcon className="notification-option-icon" />

                      <Typography className="notification-option-title">
                        Email Notifications
                      </Typography>

                      <Typography className="notification-option-description">
                        Receive important updates via email
                      </Typography>

                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={emailNotification}
                            onChange={handleEmailChange}
                            size="small"
                          />
                        }
                        label="Enable email notifications"
                        className="notification-checkbox"
                      />

                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box className="notification-option">

                      <LockOutlinedIcon className="notification-option-icon" />

                      <Typography className="notification-option-title">
                        Security Alerts
                      </Typography>

                      <Typography className="notification-option-description">
                        Get notified about security changes
                      </Typography>

                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={securityAlert}
                            onChange={handleSecurityChange}
                            size="small"
                          />
                        }
                        label="Enable security alerts"
                        className="notification-checkbox"
                      />

                    </Box>
                  </Grid>

                </Grid>

              </Box>

              <Box className="recent-activity-section">

                <Box className="notification-section-heading">
                  <AssignmentOutlinedIcon />

                  <Typography>
                    Recent Activity
                  </Typography>
                </Box>

                <Box className="recent-activity-card">

                  <Checkbox
                    checked={profileUpdated}
                    onChange={handleProfileUpdate}
                    size="small"
                  />

                  <Typography className="activity-title">
                    Profile Updated
                  </Typography>

                  <Typography className="activity-description">
                    Your profile information was successfully updated
                  </Typography>

                  <Typography className="activity-date">
                    Today
                  </Typography>

                </Box>

              </Box>

            </Paper>

          </Box>

        </div>

      </div>

    </div>
  );
};

export default Notifications;
