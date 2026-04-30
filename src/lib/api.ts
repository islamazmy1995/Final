import axios from 'axios';
import { useAuthStore } from './store';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // إذا كان الخطأ 401 (Unauthorized)
    if (error.response && error.response.status === 401) {
      // إذا لم نكن في صفحة تسجيل الدخول، فهذا يعني أن التوكن انتهى، لذا نسجل الخروج
      if (window.location.pathname !== '/login') {
        useAuthStore.getState().logout();
      }
    }
    return Promise.reject(error);
  }
);

export default api;
