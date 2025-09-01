export interface RealTimeActivity {
  id: string;
  type: 'component_added' | 'component_updated' | 'user_joined' | 'user_online';
  userId: string;
  username: string;
  userAvatar?: string;
  componentId?: string;
  componentName?: string;
  timestamp: string;
  data?: Record<string, unknown>;
}

export interface OnlineUser {
  id: string;
  username: string;
  avatar?: string;
  lastSeen: string;
}

export interface RealTimeState {
  activities: RealTimeActivity[];
  onlineUsers: OnlineUser[];
  isConnected: boolean;
  lastUpdate: string;
}

export interface ComponentStats {
  totalComponents: number;
  todayComponents: number;
  totalUsers: number;
  onlineUsers: number;
  totalViews: number;
  totalCopies: number;
}
