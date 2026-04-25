import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api', // Une seule fois ici !
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'multipart/form-data', // Important pour les photos
    }
});

// Ajouter le token s'il existe
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;