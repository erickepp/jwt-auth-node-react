import { Navigate } from 'react-router-dom';

function PublicRoute({ children }) {
    const isAuthenticated = localStorage.getItem('token');

    return !isAuthenticated ? children : <Navigate to="/profile" replace />;
}

export default PublicRoute;
