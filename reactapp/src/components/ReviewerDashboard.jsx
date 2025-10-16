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
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

function ReviewerDashboard() {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [comments, setComments] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await api.get('/api/applications');
        setApplications(res.data);
      } catch {
        setError('Failed to fetch applications.');
      }
    };
    fetchApps();
  }, [selectedApp]);

  const openApp = (app) => {
    setSelectedApp(app);
    setComments('');
    setError('');
  };

  const submitReview = async (status) => {
    if (!status) {
      setError('Select a review action.');
      return;
    }
    if (status === 'REVIEW_REJECTED' && !comments.trim()) {
      setError('Comments required when rejecting.');
      return;
    }
    try {
      await api.post(`/api/reviewer/reviews/${selectedApp.id}/add`, 
        { status, comments },
        { params: { reviewerId: selectedApp.assignedReviewer?.id } });
      setSelectedApp(null);
    } catch {
      setError('Failed to submit review.');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Reviewer Dashboard</Typography>
      <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
        {selectedApp ? (
          <>
            <Typography variant="h6" gutterBottom>Application Details</Typography>
            <Typography><strong>Vendor:</strong> {selectedApp.user?.email}</Typography>
            <Typography><strong>Status:</strong> {selectedApp.status}</Typography>
            <Typography><strong>Submission:</strong> {new Date(selectedApp.submissionDate).toLocaleString()}</Typography>
            <TextField
              label="Comments (mandatory on rejection)"
              multiline
              rows={4}
              value={comments}
              onChange={e => setComments(e.target.value)}
              fullWidth
              margin="normal"
              variant="outlined"
            />
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <Button variant="contained" color="success" onClick={() => submitReview('REVIEW_APPROVED')}>
                Approve
              </Button>
              <Button variant="contained" color="error" onClick={() => submitReview('REVIEW_REJECTED')}>
                Reject
              </Button>
              <Button variant="outlined" onClick={() => setSelectedApp(null)}>
                Back
              </Button>
            </div>
            {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
          </>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Vendor</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Submission</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {applications.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5}>No assigned applications</TableCell>
                </TableRow>
              ) : applications.map(app => (
                <TableRow key={app.id}>
                  <TableCell>{app.id}</TableCell>
                  <TableCell>{app.user?.email}</TableCell>
                  <TableCell>{app.status}</TableCell>
                  <TableCell>{new Date(app.submissionDate).toLocaleString()}</TableCell>
                  <TableCell>
                    <Button variant="outlined" onClick={() => openApp(app)}>
                      Review
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Container>
  );
}

export default ReviewerDashboard;
