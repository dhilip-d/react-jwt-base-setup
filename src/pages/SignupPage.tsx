import { useState } from "react";
import { signup } from "../api/auth";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stack,
} from "@mui/material";
import { Toaster } from "react-hot-toast";

interface SignupForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const SignupPage = () => {
  const [formData, setFormData] = useState<SignupForm>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signup(formData);
      setMessage("User registered successfully!");
      await new Promise((res) => setTimeout(res, 1000));
      navigate("/login");
    } catch (error: any) {
      setMessage(
        error.response?.data?.detail || "Signup failed. Please try again."
      );
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{
        backgroundImage: 'url("")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backdropFilter: "blur(5px)",
      }}
    >
      <Toaster />
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: 420,
          bgcolor: "rgba(255, 255, 255, 0.85)",
          borderRadius: 3,
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          backdropFilter: "blur(10px)",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h4"
          color="primary"
          fontWeight="bold"
          align="center"
          gutterBottom
        >
          BASE
        </Typography>

        <Typography variant="subtitle1" align="center" mb={2}>
          Create a new account
        </Typography>

        {message && (
          <Typography
            textAlign="center"
            color={message.includes("success") ? "green" : "error"}
            mb={2}
          >
            {message}
          </Typography>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="First Name"
            name="firstName"
            variant="outlined"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Last Name"
            name="lastName"
            variant="outlined"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            type="email"
            label="Email"
            name="email"
            variant="outlined"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            type="password"
            label="Password"
            name="password"
            variant="outlined"
            margin="normal"
            onChange={handleChange}
            required
          />

          <Stack spacing={2} mt={3}>
            <Button type="submit" variant="contained" fullWidth>
              Register
            </Button>

            <Button
              variant="outlined"
              color="primary"
              fullWidth
              onClick={() => navigate("/login")}
            >
              Go to Login
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
};

export default SignupPage;
