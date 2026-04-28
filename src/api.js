import axios from 'axios';

// Usamos solo /api porque Vite se encargará de redirigirlo a localhost:8080/api (gracias al proxy en vite.config.js)
const api = axios.create({
    baseURL: '/api'
});

export default api;
