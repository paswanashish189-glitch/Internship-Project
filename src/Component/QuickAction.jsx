
import React from "react";
import { Box, Typography } from "@mui/material";

const QuickAction = ({ title, description, onClick }) => {
  return (
    <Box
      className="quick-action-card"
      onClick={onClick}
      sx={{ cursor: "pointer" }}
    >
      <Typography className="quick-action-title">
        {title}
      </Typography>

      <Typography className="quick-action-description">
        {description}
      </Typography>
    </Box>
  );
};

export default QuickAction;
