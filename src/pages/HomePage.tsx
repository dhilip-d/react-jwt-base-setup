import { Typography, Box, Button } from "@mui/material";
import toast, { Toaster } from "react-hot-toast";

const HomePage = () => {
  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Main Content (fills remaining space) */}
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
          Homepage
        </Typography>
        <Typography variant="h6" mb={4}>
          Your central hub to navigate through the application
        </Typography>
        <Toaster position="bottom-right" reverseOrder={false} />
        <Button
          onClick={() =>
            toast.success("Toast preview successful", {
              style: {
                fontFamily: "Arial, sans-serif",
                border: "1px solid #FFFAEE",
                padding: "16px",
                color: "#000000ff",
              },
              iconTheme: {
                primary: "green",
                secondary: "#FFFAEE",
              },
            })
          }
          variant="outlined"
          color="primary"
        >
          Toast Preview
        </Button>
      </Box>
    </Box>
  );
};

export default HomePage;
