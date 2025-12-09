// src/api/axiosInstance.js
import axios from 'axios';

// Ganti sesuai port Docker kamu
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost';
const AUTH_SERVICE_PORT = 9090;
const ASSET_SERVICE_PORT = 8080;

const axiosPublic = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
});

const axiosPrivate = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true, // penting kalau pakai httpOnly cookie
});

// Interceptor: otomatis tambah token ke header Authorization
axiosPrivate.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Optional: refresh token otomatis kalau 401
axiosPrivate.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('access_token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export { axiosPublic, axiosPrivate, AUTH_SERVICE_PORT, ASSET_SERVICE_PORT };