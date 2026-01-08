// Environment-based configuration
export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://reqres.in/api',
  mockAuth: import.meta.env.VITE_MOCK_AUTH === 'true' || true,
  tokenExpiry: 24 * 60 * 60 * 1000, // 24 hours in milliseconds
};

export default config;
