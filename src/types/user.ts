export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
  lastActive: string;
  contributions: number;
  verified: boolean;
  bio?: string;
  website?: string;
  github?: string;
  twitter?: string;
}

export interface UserAuth {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  fullName: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  message: string;
}

export interface UserProfile {
  id: string;
  username: string;
  fullName: string;
  email: string;
  bio?: string;
  avatar?: string;
  website?: string;
  github?: string;
  twitter?: string;
  joinDate: string;
  contributions: number;
  verified: boolean;
}
