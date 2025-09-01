import { useState, useEffect } from 'react';
import { Clock, Users, Activity, TrendingUp, Eye } from 'lucide-react';
import { realTimeService } from '../data/authService';
import type { RealTimeActivity, OnlineUser, ComponentStats } from '../types/realtime';

export function RealTimePanel() {
  const [activities, setActivities] = useState<RealTimeActivity[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [stats, setStats] = useState<ComponentStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [activitiesData, onlineUsersData, statsData] = await Promise.all([
          realTimeService.getActivities(),
          realTimeService.getOnlineUsers(),
          realTimeService.getStats()
        ]);

        setActivities(activitiesData);
        setOnlineUsers(onlineUsersData);
        setStats(statsData);
      } catch (error) {
        console.error('Failed to load real-time data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();

    // Simulate real-time updates
    const interval = setInterval(loadData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now.getTime() - time.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
    return `${Math.floor(minutes / 1440)}d ago`;
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'component_added':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'component_updated':
        return <Eye className="w-4 h-4 text-blue-500" />;
      case 'user_joined':
        return <Users className="w-4 h-4 text-purple-500" />;
      default:
        return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getActivityText = (activity: RealTimeActivity) => {
    switch (activity.type) {
      case 'component_added':
        return `added component "${activity.componentName}"`;
      case 'component_updated':
        return `updated component "${activity.componentName}"`;
      case 'user_joined':
        return 'joined UIHarbor';
      default:
        return 'performed an action';
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gray-800 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-700 rounded w-1/3"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-gray-700 rounded w-full"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      {stats && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Platform Stats
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{stats.totalComponents}</div>
              <div className="text-xs text-gray-400">Total Components</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{stats.todayComponents}</div>
              <div className="text-xs text-gray-400">Added Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">{stats.totalUsers}</div>
              <div className="text-xs text-gray-400">Total Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{stats.onlineUsers}</div>
              <div className="text-xs text-gray-400">Online Now</div>
            </div>
          </div>
        </div>
      )}

      {/* Online Users */}
      {onlineUsers.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-green-400" />
            Online Now ({onlineUsers.length})
          </h3>
          <div className="flex flex-wrap gap-3">
            {onlineUsers.slice(0, 8).map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-2 bg-gray-700 rounded-lg p-2"
              >
                <div className="relative">
                  <img
                    src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                    alt={user.username}
                    className="w-6 h-6 rounded-full"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-gray-700 rounded-full"></div>
                </div>
                <span className="text-sm text-gray-300">{user.username}</span>
              </div>
            ))}
            {onlineUsers.length > 8 && (
              <div className="flex items-center justify-center bg-gray-700 rounded-lg p-2 text-sm text-gray-400">
                +{onlineUsers.length - 8} more
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Recent Activity
        </h3>
        <div className="space-y-3">
          {activities.slice(0, 10).map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
            >
              <div className="flex-shrink-0">
                <img
                  src={activity.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${activity.username}`}
                  alt={activity.username}
                  className="w-8 h-8 rounded-full"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-white">{activity.username}</span>
                  <span className="text-gray-400 text-sm">{getActivityText(activity)}</span>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock className="w-3 h-3" />
                  {formatTime(activity.timestamp)}
                </div>
              </div>
            </div>
          ))}
          {activities.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No recent activity</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
