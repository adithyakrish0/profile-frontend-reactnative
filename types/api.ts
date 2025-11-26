// User model
export interface User {
    id: string;
    name: string;
    email: string;
    bio?: string;
    createdAt?: string;
    updatedAt?: string;
}

// Auth requests
export interface LoginRequest {
    email: string;
    password: string;
}

export interface SignupRequest {
    name: string;
    email: string;
    password: string;
}

// Auth responses
export interface AuthResponse {
    token: string;
    user: User;
}

// Profile update request
export interface UpdateProfileRequest {
    name?: string;
    bio?: string;
}

// API error response
export interface ApiError {
    message: string;
    statusCode?: number;
    errors?: Record<string, string[]>;
}

// API response wrapper
export interface ApiResponse<T> {
    data?: T;
    error?: ApiError;
    success: boolean;
}
