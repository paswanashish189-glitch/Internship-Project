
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
import ProfileValidate from "../Component/profilevalid";

import "../Theme/profile.css";
import "../Theme/Dashboard.css";
import "../Theme/sidebar.css";
import "../Theme/header.css";

const getInitialData = () => {
  const savedData = localStorage.getItem("profileSettings");

  if (savedData) {
    return JSON.parse(savedData);
  }

  return {
    fullName: `${localStorage.getItem("firstName") || "Demo"} ${localStorage.getItem("lastName") || "User"}`,
    dob: "",
    email: localStorage.getItem("email") || "demo@gmail.com",
    phone: "",
    street: "",
    pinCode: "",
    city: "Ranchi",
    country: "India",
    github: ""
  };
};

const ProfileSetting = () => {
  const [formData, setFormData] = useState(getInitialData);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Handle input changes and allow only digits in Phone and PIN fields.
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Phone: Only 0-9 digits, maximum 10 digits.
    if (name === "phone") {
      if (!/^[0-9]{0,10}$/.test(value)) {
        return;
      }
    }

    // PIN: Only 0-9 digits, maximum 6 digits.
    if (name === "pinCode") {
      if (!/^[0-9]{0,6}$/.test(value)) {
        return;
      }
    }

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

  // Validate and save profile data.
  const handleSave = () => {
    const newErrors = ProfileValidate(formData);

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSuccess("");
      return;
    }

    const nameParts = formData.fullName.trim().split(/\s+/);

    localStorage.setItem("firstName", nameParts[0]);
    localStorage.setItem("lastName", nameParts.slice(1).join(" "));
    localStorage.setItem("email", formData.email);

    localStorage.setItem(
      "profileSettings",
      JSON.stringify(formData)
    );

    setSuccess("Profile updated successfully!");
  };

  // Reset form data.
  const handleCancel = () => {
    setFormData(getInitialData());
    setErrors({});
    setSuccess("");
  };

  // Reusable input field.
  const renderField = (label, name, placeholder, options = {}) => (
    <Box>
      <Typography className="field-label">
        {label}
      </Typography>

      <TextField
        fullWidth
        name={name}
        value={formData[name] || ""}
        onChange={handleChange}
        placeholder={placeholder}
        type={options.type || "text"}
        multiline={options.multiline || false}
        rows={options.multiline ? 3 : undefined}
        error={!!errors[name]}
        helperText={errors[name]}
        className="profile-input"
        inputProps={{
          maxLength:
            name === "phone"
              ? 10
              : name === "pinCode"
              ? 6
              : options.maxLength,
          inputMode:
            name === "phone" || name === "pinCode"
              ? "numeric"
              : undefined
        }}
        InputLabelProps={
          options.type === "date" ? { shrink: true } : undefined
        }
      />
    </Box>
  );

  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="dashboard-main">
        <Header />

        <div className="dashboard-content">
          <Box className="profile-container">
            <Paper className="profile-card" elevation={0}>

              <Typography className="profile-title">
                Profile Settings
              </Typography>

              <Typography className="section-title">
                Personal Information
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  {renderField("Full Name", "fullName", "Enter your full name")}
                </Grid>

                <Grid item xs={12} sm={6}>
                  {renderField("Date of Birth", "dob", "", { type: "date" })}
                </Grid>

                <Grid item xs={12} sm={6}>
                  {renderField("Email Address", "email", "Enter your email")}
                </Grid>

                <Grid item xs={12} sm={6}>
                  {renderField(
                    "Phone Number",
                    "phone",
                    "Enter 10 digit number"
                  )}
                </Grid>
              </Grid>

              <Typography className="section-title address-title">
                Address Information
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  {renderField(
                    "Street Address",
                    "street",
                    "Enter your complete address",
                    { multiline: true }
                  )}
                </Grid>

                <Grid item xs={12} sm={6}>
                  {renderField("PIN Code", "pinCode", "Enter PIN code")}
                </Grid>

                <Grid item xs={12} sm={6}>
                  {renderField("City", "city", "Enter city")}
                </Grid>

                <Grid item xs={12} sm={6}>
                  {renderField("Country", "country", "Enter country")}
                </Grid>

                <Grid item xs={12} sm={6}>
                  {renderField(
                    "GitHub Profile",
                    "github",
                    "https://github.com/username"
                  )}
                </Grid>
              </Grid>

              <Box className="profile-actions">
                <Button
                  variant="outlined"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel changes
                </Button>

                <Button
                  variant="contained"
                  className="save-btn"
                  onClick={handleSave}
                >
                  Save changes
                </Button>
              </Box>

              {success && (
                <Typography className="success-message">
                  {success}
                </Typography>
              )}

            </Paper>
          </Box>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetting;
