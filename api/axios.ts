import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Base URL - change this to match your backend server
// Using local network IP so mobile devices can connect
const BASE_URL = "http://172.17.51.8:8000";


// Create axios instance
const api = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor - add JWT token to requests
api.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        try {
            const token = await AsyncStorage.getItem('userToken');
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error reading token from AsyncStorage:', error);
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor - handle common errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error: AxiosError<any>) => {
        if (error.response?.status === 401) {
            // Unauthorized - clear token and redirect to login
            await AsyncStorage.removeItem('userToken');
            // You can emit an event here to trigger navigation to login
        }

        // Format error message
        const errorMessage =
            (error.response?.data as any)?.message ||
            error.message ||
            'An unexpected error occurred';

        return Promise.reject({
            message: errorMessage,
            statusCode: error.response?.status,
            data: error.response?.data,
        });
    }
);

// Helper functions for token management
export const setAuthToken = async (token: string): Promise<void> => {
    try {
        await AsyncStorage.setItem('userToken', token);
    } catch (error) {
        console.error('Error saving token:', error);
        throw error;
    }
};

export const getAuthToken = async (): Promise<string | null> => {
    try {
        return await AsyncStorage.getItem('userToken');
    } catch (error) {
        console.error('Error getting token:', error);
        return null;
    }
};

export const removeAuthToken = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem('userToken');
    } catch (error) {
        console.error('Error removing token:', error);
        throw error;
    }
};

export default api;
