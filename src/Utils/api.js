import axios from 'axios';

// API Configuration - Easy to modify for other projects
const API_CONFIG = {
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:4000/api',
  timeout: 10000,
};

// Server Configuration - Change this for other projects
const SERVER_CONFIG = {
  serverURL: process.env.REACT_APP_SERVER_URL || 'http://localhost:4000',
  timeout: 5000,
};

// Create axios instance
const apiClient = axios.create(API_CONFIG);

// Simple server health check - just checks if server is running
// No API endpoint needed, just tries to connect to the server
export const checkServerHealth = async () => {
  try {
    // Simple fetch to check if server is alive
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), SERVER_CONFIG.timeout);
    
    const response = await fetch(SERVER_CONFIG.serverURL, {
      method: 'HEAD',
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    return {
      success: true,
      message: 'Server is running',
    };
  } catch (error) {
    if (error.name === 'AbortError') {
      return {
        success: false,
        error: 'Server connection timeout',
      };
    }
    return {
      success: false,
      error: 'Server is not running or not reachable',
    };
  }
};

// Export the configured axios instance for other API calls
export default apiClient;
