import axios from 'axios';

// Create a configured axios instance
// This is better than using 'axios' directly because we can set base URLs and interceptors
const client = axios.create({
    // Since we set up proxy in vite.config.js, we don't strictly need baseURL if calling relative paths like '/api'
    // But strictly speaking:
    baseURL: '/api',
    timeout: 5000, // 5 seconds timeout
    headers: {
        'Content-Type': 'application/json',
    },
});

export default client;
