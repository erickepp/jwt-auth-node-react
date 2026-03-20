import { Navigate } from 'react-router-dom';
import { useAuthCheck } from '../hooks/useAuthCheck';

function PublicRoute({ children }) {
    const isAuthenticated = useAuthCheck();

    if (isAuthenticated === null) return <div>Loading...</div>;

    return !isAuthenticated ? children : <Navigate to="/profile" replace />;
}

export default PublicRoute;
