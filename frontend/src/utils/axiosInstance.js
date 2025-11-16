// Di dalam file: frontend/src/utils/axiosInstance.js
import axios from 'axios';

const baseURL = 'http://127.0.0.1:8000/api'; // API base URL Anda

const axiosInstance = axios.create({
  baseURL: baseURL,
});

// Ini adalah "interceptor"
// Ini berjalan SEBELUM setiap request dikirim
axiosInstance.interceptors.request.use(
  (config) => {
    // Ambil token dari localStorage
    const token = localStorage.getItem('access_token');

    if (token) {
      // Jika token ada, tambahkan ke header
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);



export default axiosInstance;