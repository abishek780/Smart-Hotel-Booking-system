import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const hotelAPI = {
  // Get all hotels or filter by location
  getHotels: async (location = '') => {
    const params = location ? { location } : {};
    return api.get('/hotels', { params });
  },

  // Get hotel by ID
  getHotelById: async (id) => {
    return api.get(`/hotels/${id}`);
  },

  // Get all available locations
  getLocations: async () => {
    return api.get('/hotels/locations');
  },

  // Health check
  healthCheck: async () => {
    return api.get('/health');
  },
};

export default api; 