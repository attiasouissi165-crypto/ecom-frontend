import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  Alert,
} from "@mui/material";
import { useRegisterMutation } from "../features/auth/autApiSlice";
import { useDispatch } from "react-redux";
import { setCredentials } from "../features/auth/authSlice";
import Cookies from "js-cookie";

const SignUpForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [register, { isLoading }] = useRegisterMutation();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setErrorMessage("Please fill out all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("The two passwords do not match.");
      return;
    }

    try {
      const response = await register(formData).unwrap();
      if (!response.success || !response.token) {
        setErrorMessage(response.message || "Account creation failed");
        return;
      }

      dispatch(setCredentials({ user: response.user, token: response.token }));
      Cookies.set("accessToken", response.token);

      navigate("/homepage"); 
    } catch (err) {
      setErrorMessage(err?.data?.message || "Account creation failed. Please try again.");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Create a new account
        </Typography>
        {errorMessage && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMessage}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="full name"
            name="fullName"
            fullWidth
            value={formData.fullName}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            label="e-mail"
            name="email"
            fullWidth
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            label="password"
            name="password"
            type="password"
            fullWidth
            value={formData.password}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            label="Confirm password"
            name="confirmPassword"
            type="password"
            fullWidth
            value={formData.confirmPassword}
            onChange={handleChange}
            margin="normal"
            required
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
            disabled={isLoading}
          >
            {isLoading ? "Account creation is underway..." : "Create an account"}
          </Button>

          <Typography align="center" sx={{ mt: 2 }}>
            لديك حساب؟ <Link to="/login">Login</Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default SignUpForm;
