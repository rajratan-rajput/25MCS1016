const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const BASE_URL = process.env.BASE_URL || 'http://4.224.186.213/evaluation-service';
const TOKEN = process.env.TOKEN;

// Create an Axios instance with base configuration
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000 // 10s timeout
});

// Add a request interceptor to attach the authorization token
axiosInstance.interceptors.request.use(
  (config) => {
    if (TOKEN) {
      config.headers['Authorization'] = `Bearer ${TOKEN}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

module.exports = axiosInstance;
