import axios from 'axios';

const publicApi = axios.create({
    baseURL: 'http://localhost:3000/api',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

const privateApi = axios.create({
    baseURL: 'http://localhost:3000/api',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

privateApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

privateApi.interceptors.response.use(
    (response) => response,
    (error) => {
        localStorage.removeItem('token');
        window.location.href = '/login';

        return Promise.reject(error);
    }
);

export { publicApi, privateApi };
