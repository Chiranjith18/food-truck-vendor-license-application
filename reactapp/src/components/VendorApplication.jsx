import { useEffect, useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function VendorApplication() {
  const [profileExists, setProfileExists] = useState(false);
  const [loading, setLoading] = useState(true);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const checkProfile = async () => {
      try {
        const res = await api.get('/api/vendors/me');
        setProfileExists(!!res.data);
      } catch (error) {
        if (error.response && error.response.status === 404) {
          setProfileExists(false);
        } else {
          alert('Error checking profile. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    const fetchApplications = async () => {
      try {
        const res = await api.get('/api/applications');
        if (res.data && res.data.length > 0) {
          setApplicationStatus(res.data[0].status || 'Unknown');
        }
      } catch {
        setApplicationStatus(null);
      }
    };

    checkProfile();
    fetchApplications();
  }, []);

  const submitApplication = async () => {
    setMessage('');
    try {
      await api.post('/api/applications/submit', {});
      setMessage('Application submitted successfully.');
      setTimeout(() => navigate('/vendor/dashboard'), 3000);
    } catch {
      setMessage('Failed to submit application. Please try again.');
    }
  };

  if (loading) return <p>Loading...</p>;

  if (!profileExists) {
    return (
      <div className="form-container">
        <h2>Complete Your Profile First</h2>
        <p>You need to complete your vendor profile before applying.</p>
        <button onClick={() => navigate('/vendor/profile')}>Go to Profile</button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Vendor License Application</h2>
      {applicationStatus && (
        <p>Your current application status: <b>{applicationStatus}</b></p>
      )}
      {message && <p>{message}</p>}
      <button onClick={submitApplication}>Submit New Application</button>
    </div>
  );
}

export default VendorApplication;
