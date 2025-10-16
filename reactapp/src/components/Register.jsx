import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Container, Typography, TextField, Button, Select, MenuItem, Alert, Box } from '@mui/material';

function Register() {
  const [formData, setFormData] = useState({ email: '', password: '', role: 'VENDOR' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    try {
      await api.post('/api/auth/register', formData);
      navigate('/login', { state: { successMessage: 'Registration successful! Please login.' } });
    } catch (err) {
      let msg = 'Registration failed';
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
        <Typography variant="h5" align="center" gutterBottom>Register</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit} noValidate>
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
            helperText="Minimum 6 characters"
          />
          <Select
            name="role"
            value={formData.role}
            onChange={handleChange}
            fullWidth
            sx={{ mt: 2 }}
          >
            <MenuItem value="VENDOR">Vendor</MenuItem>
            <MenuItem value="ADMIN">Admin</MenuItem>
            <MenuItem value="REVIEWER">Reviewer</MenuItem>
            <MenuItem value="INSPECTOR">Inspector</MenuItem>
            <MenuItem value="SUPER_ADMIN">Super Admin</MenuItem>
          </Select>
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }}>
            Register
          </Button>
        </form>
        <Typography align="center" sx={{ mt: 2 }}>
          Already have an account?&nbsp;
          <Button onClick={() => navigate('/login')} variant="text" size="small">
            Login
          </Button>
        </Typography>
      </Box>
    </Container>
  );
}

export default Register;
