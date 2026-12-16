import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";

const Header = () => {
  return (
    <AppBar position="static" className="dashboard-header">
      <Toolbar>
        <Typography className="header-title">
          WebTech Practice Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Header;