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
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';

function InspectorDashboard() {
  const [apps, setApps] = useState([]);
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const res = await api.get('/api/applications');
        setApps(res.data);
      } catch {
        setError('Failed to fetch inspection tasks');
      }
    };
    fetchApps();
  }, [selected]);

  const startInspection = (app) => {
    setSelected(app);
    setNotes('');
    setResult('');
    setError('');
  };

  const submitInspection = async () => {
    if (!notes.trim()) {
      setError('Notes are required for inspection');
      return;
    }
    if (!result) {
      setError('Select inspection result');
      return;
    }
    try {
      await api.post(
        `/api/inspector/inspections/${selected.id}/add`,
        { notes, result },
        { params: { inspectorId: selected.assignedInspector?.id } }
      );
      setSelected(null);
    } catch {
      setError('Failed to submit inspection');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Inspector Dashboard
      </Typography>
      <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
        {selected ? (
          <>
            <Typography variant="h6" gutterBottom>
              Inspect Application {selected.id}
            </Typography>
            <Typography>
              <strong>Vendor:</strong> {selected.user?.email}
            </Typography>
            <Typography>
              <strong>Status:</strong> {selected.status}
            </Typography>
            <TextField
              label="Inspection Notes"
              multiline
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              fullWidth
              margin="normal"
              variant="outlined"
            />
            <Select
              value={result}
              onChange={(e) => setResult(e.target.value)}
              displayEmpty
              fullWidth
              sx={{ mb: 2 }}
            >
              <MenuItem value="" disabled>
                Select Result
              </MenuItem>
              <MenuItem value="PASSED">Passed</MenuItem>
              <MenuItem value="FAILED">Failed</MenuItem>
              <MenuItem value="FOLLOW_UP_REQUIRED">Follow Up Required</MenuItem>
            </Select>
            <div style={{ display: 'flex', gap: 16 }}>
              <Button variant="contained" color="primary" onClick={submitInspection}>
                Submit
              </Button>
              <Button variant="outlined" onClick={() => setSelected(null)}>
                Cancel
              </Button>
            </div>
            {error && (
              <Typography color="error" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}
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
              {apps.filter(a => a.status === 'INSPECTIONSCHEDULED').length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5}>No inspections assigned</TableCell>
                </TableRow>
              ) : (
                apps
                  .filter((a) => a.status === 'INSPECTIONSCHEDULED')
                  .map((a) => (
                    <TableRow key={a.id}>
                      <TableCell>{a.id}</TableCell>
                      <TableCell>{a.user?.email}</TableCell>
                      <TableCell>{a.status}</TableCell>
                      <TableCell>{new Date(a.submissionDate).toLocaleString()}</TableCell>
                      <TableCell>
                        <Button variant="outlined" onClick={() => startInspection(a)}>
                          Inspect
                        </Button>
                      </TableCell>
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

export default InspectorDashboard;
