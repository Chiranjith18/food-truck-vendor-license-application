import React, { useEffect, useState } from 'react';
import api from '../api';
import {
  Container,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';

function DisplayFoodTruck() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchVendors = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/api/vendors/all');
      setVendors(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      let msg = 'Failed to fetch vendors. Please try again.';
      if (err.response?.data) {
        const data = err.response.data;
        msg = typeof data === 'string' ? data : data.error || JSON.stringify(data);
      }
      setError(msg);
      setVendors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vendor?')) return;
    try {
      await api.delete(`/api/vendors/${id}`);
      fetchVendors();
    } catch (err) {
      let msg = 'Failed to delete vendor';
      if (err.response?.data) {
        const data = err.response.data;
        msg = typeof data === 'string' ? data : data.error || JSON.stringify(data);
      }
      alert(msg);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Submitted Food Truck Vendor Applications</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {loading ? (
        <CircularProgress />
      ) : (
        <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
          <Table>
            <TableHead sx={{ bgcolor: '#6a1b9a' }}>
              <TableRow>
                <TableCell sx={{ color: 'white' }}>Name</TableCell>
                <TableCell sx={{ color: 'white' }}>Cuisine</TableCell>
                <TableCell sx={{ color: 'white' }}>Region</TableCell>
                <TableCell sx={{ color: 'white' }}>Menu Highlights</TableCell>
                <TableCell sx={{ color: 'white' }}>Phone</TableCell>
                <TableCell sx={{ color: 'white' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {vendors.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">No vendors available</TableCell>
                </TableRow>
              ) : vendors.map(vendor => (
                <TableRow key={vendor.id} hover>
                  <TableCell>{vendor.name}</TableCell>
                  <TableCell>{vendor.cuisineSpecialties}</TableCell>
                  <TableCell>{vendor.operatingRegion}</TableCell>
                  <TableCell>{vendor.menuHighlights}</TableCell>
                  <TableCell>{vendor.phoneNumber}</TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDelete(vendor.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}
    </Container>
  );
}

export default DisplayFoodTruck;
