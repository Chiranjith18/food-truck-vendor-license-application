import { useEffect, useState } from 'react';
import api from '../api';
import './SuperAdminDashboard.css';

function SuperAdminDashboard() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [newRole, setNewRole] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/api/superadmin/users');
      setUsers(res.data);
    } catch (err) {
      setMessage('Failed to fetch users.');
    }
  };

  const handleRoleChange = async () => {
    if (!selectedUserId || !newRole) {
      setMessage('Select user and role');
      return;
    }
    try {
      await api.put(`/api/superadmin/users/${selectedUserId}/role`, null, {
        params: { role: newRole }
      });
      setMessage('Role updated');
      fetchUsers();
    } catch {
      setMessage('Failed to update role');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await api.delete(`/api/superadmin/users/${id}`);
      setMessage('User deleted');
      fetchUsers();
      if (selectedUserId === id) setSelectedUserId(null);
    } catch {
      setMessage('Failed to delete user');
    }
  };

  return (
    <div className="superadmin-container">
      <h2>Super Admin Panel - User Management</h2>
      {message && <p>{message}</p>}
      <table>
        <thead>
          <tr><th>Email</th><th>Role</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button onClick={() => setSelectedUserId(user.id)}>Select</button>
                &nbsp;
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedUserId && (
        <div style={{ marginTop: 16 }}>
          <label>
            Set Role:
            <select onChange={e => setNewRole(e.target.value)} defaultValue="">
              <option value="" disabled>Select role</option>
              <option value="VENDOR">Vendor</option>
              <option value="ADMIN">Admin</option>
              <option value="REVIEWER">Reviewer</option>
              <option value="INSPECTOR">Inspector</option>
              <option value="SUPER_ADMIN">Super Admin</option>
            </select>
          </label>
          <button onClick={handleRoleChange}>Update Role</button>
        </div>
      )}
    </div>
  );
}

export default SuperAdminDashboard;
