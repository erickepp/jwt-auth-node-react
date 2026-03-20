import api from '../api/apiClient';
import { useEffect, useState } from 'react';

export function useAuthCheck() {
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await api.get('/auth/check', { withCredentials: true });
                const data = response.data;
                setIsAuthenticated(data.authenticated);
            } catch (error) {
                setIsAuthenticated(false);
            }
        };
        checkAuth();
    }, []);

    return isAuthenticated;
}
