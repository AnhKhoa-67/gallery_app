import axios from 'axios';

// Địa chỉ URL của Backend
const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor: Tự động đính kèm Token vào Header của mọi request nếu có
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    // Header Authorization: Bearer <token> là chuẩn chung cho JWT
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
