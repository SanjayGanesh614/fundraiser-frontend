import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login if unauthorized
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// API service functions
export const apiService = {
  // Fundraiser APIs
  fundraisers: {
    create: (data) => api.post('/fundraisers/create', data),
    getAll: (params = {}) => api.get('/fundraisers', { params }),
    getBySlug: (slug) => api.get(`/fundraisers/${slug}`),
    getStats: (slug) => api.get(`/fundraisers/${slug}/stats`),
    update: (id, data) => api.put(`/fundraisers/${id}`, data),
    delete: (id) => api.delete(`/fundraisers/${id}`),
  },
  
  // Payment APIs
  payments: {
    createOrder: (data) => api.post('/payments/create-order', data),
    verifyPayment: (data) => api.post('/payments/verify', data),
  },

  // Donation APIs
  donations: {
    create: (data) => api.post('/donations/initiate', data),
    getForFundraiser: (slug, params = {}) => api.get(`/donations/fundraiser/${slug}`, { params }),
    getAll: (params = {}) => api.get('/donations', { params }),
    updateStatus: (id, status) => api.put(`/donations/${id}/status`, { status }),
    getAnalytics: (params = {}) => api.get('/donations/analytics', { params }),
  },

  // Auth APIs
  auth: {
    registerFundraiser: (data) => api.post('/auth/register', data),
    loginFundraiser: (data) => api.post('/auth/login', data),
    registerAdmin: (data) => api.post('/auth/admin/register', data),
    loginAdmin: (data) => api.post('/auth/admin/login', data),
    getMe: () => api.get('/auth/me'),
  },

  // Admin APIs
  admin: {
    getOverview: () => api.get('/admin/overview'),
    getStatistics: () => api.get('/admin/statistics'),
    getFundraisers: (params = {}) => api.get('/admin/fundraisers', { params }),
    verifyFundraiser: (id) => api.put(`/admin/fundraisers/${id}/verify`),
    updateFundraiserStatus: (id, status) => api.put(`/admin/fundraisers/${id}/status`, { status }),
    deleteFundraiser: (id) => api.delete(`/admin/fundraisers/${id}`),
  },

  // Health check
  health: () => api.get('/health'),
};

export default api;