// src/api/authApi.js
import { axiosPublic, AUTH_SERVICE_PORT } from './axiosInstance';

const AUTH_URL = `http://localhost:${AUTH_SERVICE_PORT}/api/auth`;

export const login = async (credentials) => {
    const response = await axiosPublic.post(`${AUTH_URL}/login`, credentials);

    const token = response.data.access_token || response.data.data?.access_token;
    if (response.data.data?.access_token);
    if (token) {
        localStorage.setItem('access_token', token);
    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('access_token');
    window.location.href = '/login';
};

export const register = (data) => {
    return axiosPublic.post(`${AUTH_URL}/register`, data);
};

export class AuthProvider {
}

export class useAuth {
}