import { useNavigate } from 'react-router-dom';
import './Unauthorized.css';

function Unauthorized() {
    const navigate = useNavigate();

    return (
        <div className="unauthorized-container">
            <h1>403 - Unauthorized Access</h1>
            <p>You don't have permission to access this page.</p>
            <button onClick={() => navigate('/')}>Go to Home</button>
        </div>
    );
}

export default Unauthorized;