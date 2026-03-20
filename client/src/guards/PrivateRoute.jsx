import { Navigate } from 'react-router-dom';
import { useAuthCheck } from '../hooks/useAuthCheck';

function PrivateRoute({ children }) {
    const isAuthenticated = useAuthCheck();
    
    if (isAuthenticated === null) return <div>Loading...</div>;

    return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;
