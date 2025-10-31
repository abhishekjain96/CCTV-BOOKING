import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

// Store token in localStorage
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  }
};

// Auth API calls
export const authAPI = {
  register: (userData) => axios.post(`${API_URL}/register`, userData),
  login: (credentials) => axios.post(`${API_URL}/login`, credentials),
  googleAuth: (userData) => axios.post(`${API_URL}/google`, userData),
  getProfile: () => axios.get(`${API_URL}/me`),
  updateProfile: (profileData) => axios.put(`${API_URL}/profile`, profileData)
};

// Initialize auth token
const token = localStorage.getItem('token');
if (token) {
  setAuthToken(token);
}