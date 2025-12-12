import axios from "axios";

const api = axios.create({
    // Use the same hostname as the frontend (browser), but port 5000
    baseURL: `http://${window.location.hostname}:5000/api`,
});

// Add token to requests if exists
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
