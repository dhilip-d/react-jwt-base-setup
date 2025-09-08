import { Typography, Box } from "@mui/material";

const ProfilePage = () => {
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
          //   backgroundColor: "#f0f2f5",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
          Profile
        </Typography>
        <Typography variant="h6" mb={4}>
          Your central place to manage your profile
        </Typography>
      </Box>
    </Box>
  );
};

export default ProfilePage;
