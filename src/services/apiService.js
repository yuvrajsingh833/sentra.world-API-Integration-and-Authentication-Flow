import axios from 'axios';
import { config } from '../config';
import { authService } from './authService';

const apiClient = axios.create({
    baseURL: config.apiBaseUrl,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

apiClient.interceptors.request.use(
    (config) => {
        const token = authService.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            authService.logout();
            window.location.href = '/login';
        }

        if (!error.response) {
            error.message = 'Network error. Please check your connection.';
        }

        return Promise.reject(error);
    }
);

export const apiService = {
    async getUsers(page = 1) {
        try {
            const response = await apiClient.get(`/users?page=${page}`);
            return response.data;
        } catch (error) {
            throw new Error(error.message || 'Failed to fetch users');
        }
    },

    async getPosts() {
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=20');
            return response.data;
        } catch (error) {
            throw new Error(error.message || 'Failed to fetch posts');
        }
    },

    async fetchData(endpoint) {
        try {
            const response = await apiClient.get(endpoint);
            return response.data;
        } catch (error) {
            throw new Error(error.message || 'Failed to fetch data');
        }
    },
};

export default apiService;
