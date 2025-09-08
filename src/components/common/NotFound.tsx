// NotFound.tsx
import React from "react";
import { Button, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        gap: 4,
      }}
    >
      <Typography variant="h3" color="error">
        404
      </Typography>
      <Typography variant="h5">Page Not Found</Typography>
      <Button
        variant="outlined"
        color="primary"
        onClick={() => navigate("/")}
      >
        Back
      </Button>
    </Box>
  );
};

export default NotFound;
