import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import { login, type LoginCredentials } from "../api/auth";
import { setToken, setUsername } from "../utils/auth";

const LoginPage = () => {
  const [formData, setFormData] = useState<LoginCredentials>({
    username: "",
    password: "",
  });
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { token, username } = await login(formData);
      setToken(token);
      setUsername(username);
      navigate("/", { replace: true });
    } catch (error: any) {
      setError(
        error.response?.data?.detail || "Login failed. Please try again."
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
        backgroundImage: 'url("")', // leave empty for now, add image later
        backgroundSize: "cover",
        backgroundPosition: "center",
        backdropFilter: "blur(5px)",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: 380,
          bgcolor: "rgba(255, 255, 255, 0.8)",
          borderRadius: 3,
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
          backdropFilter: "blur(10px)",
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
          Login to your account
        </Typography>

        {error && (
          <Typography color="error" variant="body2" textAlign="center" mb={1}>
            {error}
          </Typography>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username or Email"
            name="username"
            variant="outlined"
            margin="normal"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            variant="outlined"
            margin="normal"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
            Log In
          </Button>
        </form>

        <Button
          type="submit"
          variant="outlined"
          fullWidth
          sx={{ mt: 3 }}
          component={Link}
          to="/signup"
        >
          Sign up
        </Button>
      </Paper>
    </Box>
  );
};

export default LoginPage;
