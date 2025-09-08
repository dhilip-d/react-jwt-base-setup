import { Typography, Box } from "@mui/material";

const DashboardPage = () => {
  return (
    <Box
      sx={{
        height: "100vh",
        overflow: "hidden", // Hides scrollbar
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          // backgroundColor: "#f0f2f5",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="h6" mb={4}>
          Your main workspace to manage everything
        </Typography>
      </Box>
    </Box>
  );
};

export default DashboardPage;
