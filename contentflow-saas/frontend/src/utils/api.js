import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const authAPI = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contentAPI = axios.create({
  baseURL: `${BASE_URL}/content`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const analyticsAPI = axios.create({
  baseURL: `${BASE_URL}/analytics`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
const addAuthToken = (config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

// Response interceptor for error handling
const handleResponseError = (error) => {
  if (error.response?.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
  return Promise.reject(error);
};

// Add interceptors to all API instances
[authAPI, contentAPI, analyticsAPI].forEach(api => {
  api.interceptors.request.use(addAuthToken);
  api.interceptors.response.use(
    response => response,
    handleResponseError
  );
});