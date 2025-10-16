import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Container, Typography, TextField, Button, Alert, Box } from '@mui/material';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.successMessage) {
      setSuccessMessage(location.state.successMessage);
      window.history.replaceState({}, document.title);
    }
  }, [location.state?.successMessage]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const ok = await login(email, password);
      if (ok) navigate('/');
      else setError('Invalid email or password');
    } catch (err) {
      let msg = 'Invalid email or password';
      if (err.response?.data) {
        const data = err.response.data;
        if (typeof data === 'string') msg = data;
        else if (data.error) msg = data.error;
        else msg = JSON.stringify(data);
      }
      setError(msg);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8 }}>
      <Box sx={{ padding: 3, backgroundColor: 'white', borderRadius: 2, boxShadow: 2 }}>
        <Typography variant="h5" align="center" gutterBottom>Login</Typography>
        {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit} noValidate>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            fullWidth
            required
            margin="normal"
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Login
          </Button>
        </form>
        <Typography align="center" sx={{ mt: 2 }}>
          Don't have an account?&nbsp;
          <Button onClick={() => navigate('/register')} variant="text" size="small">
            Register
          </Button>
        </Typography>
      </Box>
    </Container>
  );
}

export default Login;
