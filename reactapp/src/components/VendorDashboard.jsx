import React, { useEffect, useState } from 'react';
import api from '../api';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';

function VendorDashboard() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/api/applications')
      .then(res => setApps(res.data))
      .catch(() => alert('Failed to load applications'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Your Applications</Typography>
      <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Submitted</TableCell>
                <TableCell>License Number</TableCell>
                <TableCell>Expiry Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {apps.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5}>No applications</TableCell>
                </TableRow>
              ) : (
                apps.map(app => (
                  <TableRow key={app.id}>
                    <TableCell>{app.id}</TableCell>
                    <TableCell>{app.status}</TableCell>
                    <TableCell>{app.submissionDate ? new Date(app.submissionDate).toLocaleString() : '-'}</TableCell>
                    <TableCell>{app.licenseNumber || '-'}</TableCell>
                    <TableCell>{app.licenseExpiryDate ? new Date(app.licenseExpiryDate).toLocaleDateString() : '-'}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Container>
  );
}

export default VendorDashboard;
