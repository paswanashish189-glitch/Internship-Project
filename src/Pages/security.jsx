
import React, { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid
} from "@mui/material";

import Sidebar from "../Component/sidebar";
import Header from "../Component/header";

import "../Theme/security.css";
import "../Theme/Dashboard.css";
import "../Theme/sidebar.css";
import "../Theme/header.css";

const Security = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setSuccess("");
  };

  const handleClear = () => {
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

    setErrors({});
    setSuccess("");
  };

  const handleUpdate = () => {
    const newErrors = {};

    const savedPassword = localStorage.getItem("password");

    if (!formData.currentPassword) {
      newErrors.currentPassword = "Current password is required";
    } else if (formData.currentPassword !== savedPassword) {
      newErrors.currentPassword = "Current password is incorrect";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Minimum 6 characters required";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== formData.newPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (
      formData.currentPassword &&
      formData.currentPassword === formData.newPassword
    ) {
      newErrors.newPassword = "New password must be different";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSuccess("");
      return;
    }

    localStorage.setItem("password", formData.newPassword);

    localStorage.setItem(
      "securityUpdatedAt",
      new Date().toLocaleDateString("en-US")
    );

    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

    setErrors({});
    setSuccess("Password updated successfully!");
  };

  const renderField = (label, name, placeholder) => (
    <Box className={`security-field ${name}-field`}>
      <Typography className="security-label">
        {label}
      </Typography>

      <TextField
        id={name}
        fullWidth
        type="password"
        name={name}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder}
        error={!!errors[name]}
        helperText={errors[name]}
        className="security-input"
      />
    </Box>
  );

  const accountCreated =
    localStorage.getItem("accountCreated") || "8/31/2025";

  const lastUpdated =
    localStorage.getItem("securityUpdatedAt") || "Never updated";

  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="dashboard-main">
        <Header />

        <div className="dashboard-content">
          <Box className="security-container">

            <Paper className="security-card" elevation={0}>

              <Typography className="security-title">
                Security Settings
              </Typography>

              <Typography className="security-section-title">
                Security Settings
              </Typography>

              <Typography className="security-description">
                Keep your account secure by using a strong password and changing it regularly.
              </Typography>

              <Grid container spacing={3} className="security-form">

                <Grid item xs={12} sm={6}>
                  {renderField(
                    "Current Password",
                    "currentPassword",
                    "Enter current password"
                  )}
                </Grid>

                <Grid item xs={12} sm={6}>
                  {renderField(
                    "New Password",
                    "newPassword",
                    "Minimum 6 characters"
                  )}
                </Grid>

                <Grid item xs={12}>
                  {renderField(
                    "Confirm New Password",
                    "confirmPassword",
                    "Re-enter new password"
                  )}
                </Grid>

              </Grid>

              <Box className="security-actions">

                <Button
                  variant="outlined"
                  className="security-clear-btn"
                  onClick={handleClear}
                >
                  Clear
                </Button>

                <Button
                  variant="contained"
                  className="security-update-btn"
                  onClick={handleUpdate}
                >
                  Update Password
                </Button>

              </Box>

              {success && (
                <Typography className="security-success">
                  {success}
                </Typography>
              )}

              <Box className="security-divider" />

              <Typography className="security-info-title">
                Security Information
              </Typography>

              <Grid container spacing={2} className="security-info-grid">

                <Grid item xs={12} sm={4}>
                  <Box className="security-info-box">
                    <span className="security-icon">▦</span>

                    <Typography className="security-info-heading">
                      Account Created
                    </Typography>

                    <Typography className="security-info-text">
                      {accountCreated}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={4}>
                  <Box className="security-info-box">
                    <span className="security-icon">▦</span>

                    <Typography className="security-info-heading">
                      Last Updated
                    </Typography>

                    <Typography className="security-info-text">
                      {lastUpdated}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={4}>
                  <Box className="security-info-box">
                    <span className="security-icon">▦</span>

                    <Typography className="security-info-heading">
                      Session
                    </Typography>

                    <Typography className="security-info-text">
                      Current browser session active
                    </Typography>
                  </Box>
                </Grid>

              </Grid>

            </Paper>
          </Box>
        </div>
      </div>
    </div>
  );
};

export default Security;
