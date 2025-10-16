import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { Container, Typography, TextField, Button, Select, MenuItem, CircularProgress, Box, Alert } from '@mui/material';

function ApplyForm() {
  const [formData, setFormData] = useState({
    name: '',
    cuisineSpecialties: '',
    operatingRegion: '',
    menuHighlights: '',
    phoneNumber: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/api/vendors/me')
      .then(res => {
        if (res.data) {
          setFormData({
            name: res.data.name || '',
            cuisineSpecialties: res.data.cuisineSpecialties || '',
            operatingRegion: res.data.operatingRegion || '',
            menuHighlights: res.data.menuHighlights || '',
            phoneNumber: res.data.phoneNumber || '',
          });
        }
      })
      .catch(() => {})  // Ignore errors for now
      .finally(() => setLoading(false));
  }, []);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.operatingRegion) errs.operatingRegion = 'Region is required';
    if (!formData.cuisineSpecialties.trim()) errs.cuisineSpecialties = 'Cuisine Specialties required';
    if (!formData.menuHighlights.trim()) errs.menuHighlights = 'Menu Highlights required';
    if (!formData.phoneNumber.trim()) errs.phoneNumber = 'Phone Number is required';
    else if (!/^[6-9]\d{9}$/.test(formData.phoneNumber))
      errs.phoneNumber = 'Invalid Indian phone number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await api.post('/api/vendors', formData);
      await api.post('/api/applications/submit', {});
      setShowSuccess(true);
      setTimeout(() => navigate('/vendor/dashboard'), 2000);
    } catch (error) {
      alert('Failed to submit application. Please try again.');
    }
  };

  if (loading) return <CircularProgress sx={{ display: 'block', margin: '3rem auto' }} />;

  if (showSuccess)
    return (
      <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 6 }}>
        <Typography variant="h5" gutterBottom>Application submitted successfully!</Typography>
      </Container>
    );

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Apply to Become a Food Truck Vendor</Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Name"
          variant="outlined"
          value={formData.name}
          onChange={handleChange('name')}
          error={!!errors.name}
          helperText={errors.name}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Cuisine Specialties"
          variant="outlined"
          value={formData.cuisineSpecialties}
          onChange={handleChange('cuisineSpecialties')}
          error={!!errors.cuisineSpecialties}
          helperText={errors.cuisineSpecialties}
          fullWidth
          margin="normal"
          required
        />
        <Select
          value={formData.operatingRegion}
          onChange={handleChange('operatingRegion')}
          displayEmpty
          fullWidth
          error={!!errors.operatingRegion}
          sx={{ marginTop: 2, marginBottom: errors.operatingRegion ? 0 : 3 }}
        >
          <MenuItem value="">Select Region</MenuItem>
          <MenuItem value="Chennai">Chennai</MenuItem>
          <MenuItem value="Bangalore">Bangalore</MenuItem>
        </Select>
        {errors.operatingRegion && <Alert severity="error" sx={{ mb: 2 }}>{errors.operatingRegion}</Alert>}
        <TextField
          label="Menu Highlights"
          variant="outlined"
          value={formData.menuHighlights}
          onChange={handleChange('menuHighlights')}
          error={!!errors.menuHighlights}
          helperText={errors.menuHighlights}
          multiline
          rows={3}
          fullWidth
          margin="normal"
          required
        />
        <TextField
          label="Phone Number"
          variant="outlined"
          value={formData.phoneNumber}
          onChange={handleChange('phoneNumber')}
          error={!!errors.phoneNumber}
          helperText={errors.phoneNumber}
          fullWidth
          margin="normal"
          required
          inputProps={{ maxLength: 10 }}
        />
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 3, mb: 2 }}>
          Submit Application
        </Button>
      </Box>
    </Container>
  );
}

export default ApplyForm;
