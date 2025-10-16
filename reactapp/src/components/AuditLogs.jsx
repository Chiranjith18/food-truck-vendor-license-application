import { useEffect, useState } from 'react';
import api from '../api';
import './AuditLogs.css';

function AuditLogs() {
  const [logs,setLogs]=useState([]);
  useEffect(()=>{ api.get('/api/admin/audit-logs').then(res=>setLogs(res.data)); },[]);
  return (
    <div className="audit-logs-container">
      <h2>Audit Logs</h2>
      <table><thead><tr><th>User</th><th>IP</th><th>Time</th><th>Module</th><th>Operation</th><th>Details</th></tr></thead>
        <tbody>{logs.map(l=><tr key={l.id}><td>{l.user?.email}</td><td>{l.ipAddress}</td><td>{new Date(l.timestamp).toLocaleString()}</td>
        <td>{l.module}</td><td>{l.operation}</td><td>{l.details}</td></tr>)}</tbody></table>
    </div>
  );
}
export default AuditLogs;
