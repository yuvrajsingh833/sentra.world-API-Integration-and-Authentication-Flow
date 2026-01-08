import axios from 'axios';
import { config } from '../config';

const TOKEN_KEY = 'auth_token';
const TOKEN_EXPIRY_KEY = 'token_expiry';

const mockLogin = async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (email && password) {
        const token = `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        return { token, user: { id: 1, username: email.split('@')[0], email } };
    }
    throw new Error('Invalid credentials');
};

const realLogin = async (email, password) => {
    try {
        const response = await axios.post(`${config.apiBaseUrl}/login`, {
            email: email,
            password: password,
        });

        return {
            token: response.data.token,
            user: { id: 1, username: email.split('@')[0], email }
        };
    } catch (error) {
        if (error.response?.status === 400) {
            throw new Error('Invalid credentials');
        }
        throw new Error('Login failed. Please try again.');
    }
};

export const authService = {
    async login(email, password) {
        try {
            const result = config.mockAuth
                ? await mockLogin(email, password)
                : await realLogin(email, password);

            const expiry = Date.now() + config.tokenExpiry;
            localStorage.setItem(TOKEN_KEY, result.token);
            localStorage.setItem(TOKEN_EXPIRY_KEY, expiry.toString());

            return result;
        } catch (error) {
            throw error;
        }
    },

    logout() {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(TOKEN_EXPIRY_KEY);
    },

    getToken() {
        return localStorage.getItem(TOKEN_KEY);
    },

    isAuthenticated() {
        const token = this.getToken();
        if (!token) return false;

        const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);
        if (expiry && Date.now() > parseInt(expiry)) {
            this.logout();
            return false;
        }

        return true;
    },

    getUser() {
        if (!this.isAuthenticated()) return null;
        return {
            username: 'user',
            email: 'user@example.com'
        };
    }
};

export default authService;
