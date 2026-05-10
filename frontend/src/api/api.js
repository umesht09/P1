import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://p1-wns0.onrender.com/api',
});

// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth ──────────────────────────────────────────────────────────────────────
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser    = (data) => API.post('/auth/login', data);
export const getMe        = ()     => API.get('/auth/me');

// ── Products ──────────────────────────────────────────────────────────────────
export const getProducts   = (params = {}) => API.get('/products', { params });
export const getProductById = (id)         => API.get(`/products/${id}`);

// ── Payment ───────────────────────────────────────────────────────────────────
// items: [{ name, price, image, quantity }]
export const createCheckoutSession = (items) =>
  API.post('/payment/checkout', { items });

export default API;
