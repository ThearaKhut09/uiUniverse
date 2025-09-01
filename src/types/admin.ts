export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'moderator';
  avatar: string;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: AdminUser | null;
  token: string | null;
}

export interface ComponentFormData {
  name: string;
  category: string;
  tags: string[];
  html: string;
  css: string;
  js?: string;
  authorName: string;
  authorAvatar: string;
}

export interface AdminStats {
  totalComponents: number;
  totalUsers: number;
  componentsByCategory: Record<string, number>;
  recentActivity: ActivityLog[];
}

export interface ActivityLog {
  id: string;
  action: 'create' | 'update' | 'delete' | 'login';
  resource: string;
  user: string;
  timestamp: string;
  details?: string;
}
