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
import { useLoginMutation } from "../features/auth/autApiSlice";
import { useDispatch } from "react-redux";
import { setCredentials } from "../features/auth/authSlice";
import Cookies from "js-cookie";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !password) {
      setErrorMessage("Please fill out all fields");
      return;
    }

    try {
      const response = await login({ email, password }).unwrap();
      if (!response.success || !response.token) {
        setErrorMessage(response.message || "Incorrect data");
        return;
      }

      dispatch(setCredentials({ user: response.user, token: response.token }));
      Cookies.set("accessToken", response.token);

      navigate("/homepage"); 
    } catch (err) {
      setErrorMessage(
        err?.data?.message || "Incorrect email address or password",
      );
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h5" align="center" gutterBottom>
         Login
        </Typography>
        {errorMessage && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMessage}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="e-mail"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            margin="normal"
            required
          />
          <TextField
            label="password"
            type="password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            {isLoading ? "Verifying..." : "entrance"}
          </Button>

          <Typography align="center" sx={{ mt: 2 }}>
            Don't have an account?<Link to="/signup">Create a new account</Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;
