
import React from "react";

import {
  Box,
  Paper,
  Typography
} from "@mui/material";

import HelpOutlineIcon from "@mui/icons-material/HelpOutlineOutlined";
import PhoneIcon from "@mui/icons-material/Phone";

import Sidebar from "../Component/sidebar";
import Header from "../Component/header";

import "../Theme/helpsupport.css";
import "../Theme/Dashboard.css";
import "../Theme/sidebar.css";
import "../Theme/header.css";

const HelpSupport = () => {

  return (
    <div className="dashboard-container">

      <Sidebar />

      <div className="dashboard-main">

        <Header />

        <div className="dashboard-content">

          <Box className="help-container">

            <Paper className="help-card" elevation={0}>

              <Typography className="help-main-title">
                Help & Support
              </Typography>

              <Box className="help-section-heading">
                <HelpOutlineIcon />

                <Typography>
                  Frequently Asked Questions
                </Typography>
              </Box>

              <Box className="faq-list">

                <Box className="faq-item">
                  <Typography className="faq-question">
                    How do I update my profile?
                  </Typography>

                  <Typography className="faq-answer">
                    Click on "Profile Settings" in the sidebar to edit your personal information, address, and other details.
                  </Typography>
                </Box>

                <Box className="faq-item">
                  <Typography className="faq-question">
                    Is my data secure?
                  </Typography>

                  <Typography className="faq-answer">
                    This is a demo application that stores data in your browser's localStorage. In a production app, data would be encrypted and stored securely on servers.
                  </Typography>
                </Box>

                <Box className="faq-item">
                  <Typography className="faq-question">
                    How do I change my password?
                  </Typography>

                  <Typography className="faq-answer">
                    Go to "Security" in the sidebar, enter your current password, then set and confirm your new password.
                  </Typography>
                </Box>

              </Box>

              <Box className="contact-support-section">

                <Box className="contact-heading">
                  <PhoneIcon />

                  <Typography>
                    Contact Support
                  </Typography>
                </Box>

                <Typography className="contact-description">
                  This is a demonstration application for learning web development. In a real application, you would find contact information and support options here.
                </Typography>

              </Box>

            </Paper>

          </Box>

        </div>

      </div>

    </div>
  );
};

export default HelpSupport;
