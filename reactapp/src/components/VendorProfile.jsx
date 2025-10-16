import React, { useEffect, useState } from 'react';
import { Container, Typography, TextField, Select, MenuItem, Button, Alert, CircularProgress, Box } from '@mui/material';
import api from '../api';

function VendorProfile() {
  const [profile, setProfile] = useState({
    name: '',
    cuisineSpecialties: '',
    operatingRegion: '',
    menuHighlights: '',
    phoneNumber: '',
  });
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [profileId, setProfileId] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/api/vendors/me');
        if (res.status === 200 && res.data) {
          setProfileId(res.data.id);
          setProfile({
            name: res.data.name || '',
            cuisineSpecialties: res.data.cuisineSpecialties || '',
            operatingRegion: res.data.operatingRegion || '',
            menuHighlights: res.data.menuHighlights || '',
            phoneNumber: res.data.phoneNumber || '',
          });
        }
      } catch (error) {
        if (!(error.response && error.response.status === 404)) {
          alert('Error loading profile. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const validate = () => {
    const err = {};
    if (!profile.name.trim()) err.name = 'Name is required';
    if (!profile.cuisineSpecialties.trim()) err.cuisineSpecialties = 'Cuisine Specialties are required';
    if (!profile.operatingRegion) err.operatingRegion = 'Operating Region is required';
    if (!profile.menuHighlights.trim()) err.menuHighlights = 'Menu Highlights are required';
    if (!profile.phoneNumber.trim()) err.phoneNumber = 'Phone Number is required';
    else if (!/^[6-9]\d{9}$/.test(profile.phoneNumber)) err.phoneNumber = 'Invalid Indian phone number';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (field) => (e) => {
    setProfile(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (profileId) {
        await api.put(`/api/vendors/${profileId}`, profile);
      } else {
        await api.post('/api/vendors', profile);
      }
      setMessage('Profile saved successfully!');
    } catch {
      setMessage('Failed to save profile. Please try again.');
    }
  };

  if (loading) return <CircularProgress sx={{ display: 'block', margin: '3rem auto' }} />;

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Vendor Profile</Typography>
      {message && <Alert severity={message.includes('successfully') ? 'success' : 'error'} sx={{ mb: 2 }}>{message}</Alert>}
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Name"
          variant="outlined"
          value={profile.name}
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
          value={profile.cuisineSpecialties}
          onChange={handleChange('cuisineSpecialties')}
          error={!!errors.cuisineSpecialties}
          helperText={errors.cuisineSpecialties}
          fullWidth
          margin="normal"
          required
        />
        <Select
          value={profile.operatingRegion}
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
          value={profile.menuHighlights}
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
          value={profile.phoneNumber}
          onChange={handleChange('phoneNumber')}
          error={!!errors.phoneNumber}
          helperText={errors.phoneNumber}
          fullWidth
          margin="normal"
          required
          inputProps={{ maxLength: 10 }}
        />
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 3 }}>
          Save Profile
        </Button>
      </Box>
    </Container>
  );
}

export default VendorProfile;
