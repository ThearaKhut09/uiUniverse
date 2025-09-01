import type { AdminUser, AuthState, AdminStats } from '../types/admin';

// Mock admin user
export const mockAdmin: AdminUser = {
  id: 'admin-1',
  username: 'admin',
  email: 'admin@uiharbor.com',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
  createdAt: '2024-01-01'
};

// Mock authentication - In production, this would use proper JWT tokens
export const mockAuth = {
  login: (username: string, password: string): Promise<AuthState> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === 'admin' && password === 'admin123') {
          const authState: AuthState = {
            isAuthenticated: true,
            user: mockAdmin,
            token: 'mock-jwt-token'
          };
          localStorage.setItem('uiharbor-auth', JSON.stringify(authState));
          resolve(authState);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  },

  logout: (): void => {
    localStorage.removeItem('uiharbor-auth');
  },

  getStoredAuth: (): AuthState | null => {
    const stored = localStorage.getItem('uiharbor-auth');
    return stored ? JSON.parse(stored) : null;
  }
};

// Mock admin stats
export const mockAdminStats: AdminStats = {
  totalComponents: 5,
  totalUsers: 1,
  componentsByCategory: {
    buttons: 1,
    cards: 1,
    inputs: 1,
    toggles: 1,
    loaders: 1
  },
  recentActivity: [
    {
      id: '1',
      action: 'create',
      resource: 'Neon Glow Button',
      user: 'admin',
      timestamp: '2024-03-15T10:30:00Z',
      details: 'Created new button component'
    },
    {
      id: '2',
      action: 'update',
      resource: 'Profile Card',
      user: 'admin',
      timestamp: '2024-03-14T14:20:00Z',
      details: 'Updated CSS styles'
    },
    {
      id: '3',
      action: 'login',
      resource: 'Admin Panel',
      user: 'admin',
      timestamp: '2024-03-14T09:15:00Z'
    }
  ]
};
