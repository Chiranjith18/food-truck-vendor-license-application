import React, { useEffect, useState } from 'react';
import api from '../api';
import { Container, Typography, Paper, Button, Select, MenuItem, FormControl, InputLabel, Table, TableHead, TableRow, TableCell, TableBody, Radio } from '@mui/material';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';

function AdminDashboard() {
  const [apps, setApps] = useState([]);
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [reviewerId, setReviewerId] = useState('');
  const [inspectorId, setInspectorId] = useState('');

  useEffect(() => {
    api.get('/api/applications').then(res => setApps(res.data));
    api.get('/api/admin/users').then(res => setUsers(res.data));
  }, []);

  const assignReviewer = () => {
    api.put(`/api/applications/${selected.id}/assignReviewer`, null, { params: { reviewerId } })
      .then(() => alert('Assigned Reviewer'));
  };
  const assignInspector = () => {
    api.put(`/api/applications/${selected.id}/assignInspector`, null, { params: { inspectorId } })
      .then(() => alert('Assigned Inspector'));
  };
  const issueLicense = () => {
    api.put(`/api/applications/${selected.id}/issueLicense`)
      .then(() => alert('License Issued'));
  };
  const changestatus = async () => {
    if (!selected) return alert('Please select an application first');
    try {
      await api.put(`/api/applications/${selected.id}/status`, null, { params: { status: 'APPROVED' } });
      alert('Status changed to Approved');
      const res = await api.get('/api/applications');
      setApps(res.data);
      setSelected(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to change status to approved');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
      <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Vendor</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Reviewer</TableCell>
              <TableCell>Inspector</TableCell>
              <TableCell>Select</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {apps.map(a => (
              <TableRow key={a.id} selected={selected?.id === a.id}>
                <TableCell>{a.id}</TableCell>
                <TableCell>{a.user?.email}</TableCell>
                <TableCell>{a.status}</TableCell>
                <TableCell>{a.assignedReviewer?.email || '-'}</TableCell>
                <TableCell>{a.assignedInspector?.email || '-'}</TableCell>
                <TableCell>
                  <Radio checked={selected?.id === a.id} onChange={() => setSelected(a)} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {selected && (
          <div style={{ marginTop: 20, display: 'flex', gap: 20 }}>
            <FormControl>
              <InputLabel>Select Reviewer</InputLabel>
              <Select value={reviewerId} onChange={e => setReviewerId(e.target.value)}>
                {users.filter(u => u.role === 'REVIEWER').map(u =>
                  <MenuItem key={u.id} value={u.id}>{u.email}</MenuItem>
                )}
              </Select>
              <Button variant="outlined" onClick={assignReviewer} startIcon={<AssignmentIndIcon />}>Assign Reviewer</Button>
            </FormControl>
            <FormControl>
              <InputLabel>Select Inspector</InputLabel>
              <Select value={inspectorId} onChange={e => setInspectorId(e.target.value)}>
                {users.filter(u => u.role === 'INSPECTOR').map(u =>
                  <MenuItem key={u.id} value={u.id}>{u.email}</MenuItem>
                )}
              </Select>
              <Button variant="outlined" onClick={assignInspector} startIcon={<AssignmentIndIcon />}>Assign Inspector</Button>
            </FormControl>
            <Button variant="contained" color="success" onClick={changestatus}>Approve</Button>
            <Button variant="contained" color="primary" onClick={issueLicense}>Issue License</Button>
          </div>
        )}
      </Paper>
    </Container>
  );
}
export default AdminDashboard;
