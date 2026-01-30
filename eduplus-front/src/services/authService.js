import api from '../api/axios';

export const login = async (email, password) => {
    // Hits your @PostMapping("/api/v1/auth/login")
    const response = await api.post('/auth/login', { email, password });
    
    // Most Spring Boot JWT setups return { token: "..." }
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const register = async (userData) => {
    // Hits your @PostMapping("/api/v1/auth/register")
    const response = await api.post('/auth/register', userData);
    
    // If your backend returns the token upon registration (standard practice)
    if (response.data && response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    
    return response.data; // Return just the data part
};

export const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
};