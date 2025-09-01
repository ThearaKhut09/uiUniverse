import type { User, LoginCredentials, RegisterData, AuthResponse } from '../types/user';
import type { RealTimeActivity, OnlineUser, ComponentStats } from '../types/realtime';

// Mock users database
const mockUsers: User[] = [
  {
    id: 'admin-001',
    username: 'admin',
    email: 'admin@uiharbor.com',
    fullName: 'System Administrator',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
    lastActive: new Date().toISOString(),
    contributions: 25,
    verified: true,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    bio: 'UIHarbor platform administrator'
  },
  {
    id: 'user-001',
    username: 'alexdev',
    email: 'alex@example.com',
    fullName: 'Alex Johnson',
    role: 'user',
    createdAt: '2024-06-15T10:30:00Z',
    lastActive: new Date().toISOString(),
    contributions: 8,
    verified: true,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    bio: 'Frontend developer passionate about UI/UX',
    website: 'https://alexdev.com',
    github: 'alexdev'
  },
  {
    id: 'user-002',
    username: 'sarahui',
    email: 'sarah@example.com',
    fullName: 'Sarah Chen',
    role: 'user',
    createdAt: '2024-07-20T14:45:00Z',
    lastActive: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 minutes ago
    contributions: 12,
    verified: true,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    bio: 'Design systems enthusiast',
    twitter: 'sarahui'
  },
  {
    id: 'user-003',
    username: 'mikejs',
    email: 'mike@example.com',
    fullName: 'Mike Rodriguez',
    role: 'user',
    createdAt: '2024-08-10T09:15:00Z',
    lastActive: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 minutes ago
    contributions: 5,
    verified: false,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
    bio: 'Full-stack developer learning React'
  }
];

// Mock authentication functions
export const authService = {
  // Simulate network delay
  delay: (ms: number) => new Promise(resolve => setTimeout(resolve, ms)),

  // Login user
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await this.delay(1500); // Simulate API call

    const user = mockUsers.find(u => u.email === credentials.email);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Simple password validation (in real app, use proper hashing)
    const validPasswords: Record<string, string> = {
      'admin@uiharbor.com': 'admin123',
      'alex@example.com': 'password123',
      'sarah@example.com': 'password123',
      'mike@example.com': 'password123'
    };

    if (validPasswords[credentials.email] !== credentials.password) {
      throw new Error('Invalid email or password');
    }

    // Update last active
    user.lastActive = new Date().toISOString();

    const token = `mock_token_${user.id}_${Date.now()}`;

    return {
      user,
      token,
      message: 'Login successful'
    };
  },

  // Register new user
  async register(userData: RegisterData): Promise<AuthResponse> {
    await this.delay(2000); // Simulate API call

    // Check if user already exists
    if (mockUsers.find(u => u.email === userData.email)) {
      throw new Error('Email already registered');
    }

    if (mockUsers.find(u => u.username === userData.username)) {
      throw new Error('Username already taken');
    }

    if (userData.password !== userData.confirmPassword) {
      throw new Error('Passwords do not match');
    }

    if (userData.password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      username: userData.username,
      email: userData.email,
      fullName: userData.fullName,
      role: 'user',
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      contributions: 0,
      verified: false,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username}`
    };

    // Add to mock database
    mockUsers.push(newUser);

    const token = `mock_token_${newUser.id}_${Date.now()}`;

    return {
      user: newUser,
      token,
      message: 'Registration successful'
    };
  },

  // Verify token and get user
  async verifyToken(token: string): Promise<User | null> {
    await this.delay(500);

    if (!token || !token.startsWith('mock_token_')) {
      return null;
    }

    const userId = token.split('_')[2];
    const user = mockUsers.find(u => u.id === userId);
    
    if (user) {
      user.lastActive = new Date().toISOString();
    }

    return user || null;
  },

  // Logout
  async logout(): Promise<void> {
    await this.delay(300);
    // In real app, invalidate token on server
  },

  // Get all users (admin only)
  async getAllUsers(): Promise<User[]> {
    await this.delay(800);
    return [...mockUsers];
  },

  // Update user profile
  async updateProfile(userId: string, updates: Partial<User>): Promise<User> {
    await this.delay(1200);

    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    // Update user
    mockUsers[userIndex] = {
      ...mockUsers[userIndex],
      ...updates,
      lastActive: new Date().toISOString()
    };

    return mockUsers[userIndex];
  }
};

// Real-time mock data and functions
let mockActivities: RealTimeActivity[] = [
  {
    id: 'activity-1',
    type: 'component_added',
    userId: 'user-001',
    username: 'alexdev',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    componentId: 'comp-1',
    componentName: 'Animated Button',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString()
  },
  {
    id: 'activity-2',
    type: 'user_joined',
    userId: 'user-003',
    username: 'mikejs',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString()
  },
  {
    id: 'activity-3',
    type: 'component_added',
    userId: 'user-002',
    username: 'sarahui',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    componentId: 'comp-2',
    componentName: 'Profile Card',
    timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString()
  }
];

export const realTimeService = {
  // Get recent activities
  async getActivities(): Promise<RealTimeActivity[]> {
    await authService.delay(500);
    return [...mockActivities].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  },

  // Add new activity
  addActivity(activity: Omit<RealTimeActivity, 'id' | 'timestamp'>): RealTimeActivity {
    const newActivity: RealTimeActivity = {
      ...activity,
      id: `activity-${Date.now()}`,
      timestamp: new Date().toISOString()
    };

    mockActivities.unshift(newActivity);
    
    // Keep only last 50 activities
    if (mockActivities.length > 50) {
      mockActivities = mockActivities.slice(0, 50);
    }

    return newActivity;
  },

  // Get online users
  async getOnlineUsers(): Promise<OnlineUser[]> {
    await authService.delay(300);
    
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    
    return mockUsers
      .filter(user => new Date(user.lastActive).getTime() > fiveMinutesAgo)
      .map(user => ({
        id: user.id,
        username: user.username,
        avatar: user.avatar,
        lastSeen: user.lastActive
      }));
  },

  // Get platform statistics
  async getStats(): Promise<ComponentStats> {
    await authService.delay(400);
    
    const onlineUsers = await this.getOnlineUsers();
    
    return {
      totalComponents: 15, // Will be dynamic based on actual components
      todayComponents: 3,
      totalUsers: mockUsers.length,
      onlineUsers: onlineUsers.length,
      totalViews: 1247,
      totalCopies: 834
    };
  }
};
