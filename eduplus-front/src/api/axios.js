import axios from 'axios';

// Vite requires the 'VITE_' prefix for environment variables
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'
});

// Request Interceptor to attach the JWT
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; 
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Response Interceptor to handle session expiration
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // If the backend returns 401, clear local storage and redirect
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;