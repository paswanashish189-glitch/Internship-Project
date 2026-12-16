import React from "react";
import { Box, Typography, LinearProgress } from "@mui/material";

const ActionCard = ({ title, description }) => {
  return (
    <Box className="action-card">
      <Typography className="action-title">
        {title}
      </Typography>

      <Typography className="action-description">
        {description}
      </Typography>

      <LinearProgress
        variant="determinate"
        value={100}
        className="action-progress"
      />
    </Box>
  );
};

export default ActionCard;