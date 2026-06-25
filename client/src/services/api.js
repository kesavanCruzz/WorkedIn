import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Interceptor to add Authorization header
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authAPI = {
  workerRegister: (data) => API.post('/auth/worker/register', data),
  workerLogin: (data) => API.post('/auth/worker/login', data),
  hrRegister: (data) => API.post('/auth/hr/register', data),
  hrLogin: (data) => API.post('/auth/hr/login', data),
};

export const publicAPI = {
  getExplore: (search = '') => API.get(`/public/explore?search=${encodeURIComponent(search)}`),
  getProfile: (id) => API.get(`/public/profile/${id}`),
};

export const workerAPI = {
  getDashboard: () => API.get('/worker/dashboard'),
  updateProfile: (data) => API.put('/worker/update', data),
};

export const hrAPI = {
  rateWorker: (workerId, data) => API.post(`/hr/rate/${workerId}`, data),
  searchWorkers: (name) => API.get(`/hr/search?name=${encodeURIComponent(name)}`),
  getHRRatings: () => API.get('/hr/ratings'),
};

export default API;
