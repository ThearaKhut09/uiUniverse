import { 
  BarChart3, 
  Users, 
  Package, 
  Activity, 
  TrendingUp, 
  Calendar,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import type { AdminStats, ActivityLog } from '../../types/admin';

interface AdminDashboardProps {
  stats: AdminStats;
  onViewComponents: () => void;
  onManageUsers: () => void;
}

export function AdminDashboard({ stats, onViewComponents, onManageUsers }: AdminDashboardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActionIcon = (action: ActivityLog['action']) => {
    switch (action) {
      case 'create': return <Package size={16} className="text-green-400" />;
      case 'update': return <Edit size={16} className="text-blue-400" />;
      case 'delete': return <Trash2 size={16} className="text-red-400" />;
      case 'login': return <Eye size={16} className="text-purple-400" />;
      default: return <Activity size={16} className="text-gray-400" />;
    }
  };

  const getActionColor = (action: ActivityLog['action']) => {
    switch (action) {
      case 'create': return 'text-green-400 bg-green-400/10';
      case 'update': return 'text-blue-400 bg-blue-400/10';
      case 'delete': return 'text-red-400 bg-red-400/10';
      case 'login': return 'text-purple-400 bg-purple-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Components */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Components</p>
              <p className="text-3xl font-bold text-white mt-1">{stats.totalComponents}</p>
            </div>
            <div className="bg-primary-500/20 p-3 rounded-lg">
              <Package className="text-primary-400" size={24} />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp size={16} className="text-green-400 mr-1" />
            <span className="text-green-400">+2 this week</span>
          </div>
        </div>

        {/* Total Users */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-white mt-1">{stats.totalUsers}</p>
            </div>
            <div className="bg-blue-500/20 p-3 rounded-lg">
              <Users className="text-blue-400" size={24} />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp size={16} className="text-green-400 mr-1" />
            <span className="text-green-400">+0 this week</span>
          </div>
        </div>

        {/* Most Popular Category */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Most Popular</p>
              <p className="text-xl font-bold text-white mt-1">Buttons</p>
            </div>
            <div className="bg-yellow-500/20 p-3 rounded-lg">
              <BarChart3 className="text-yellow-400" size={24} />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <span className="text-gray-400">1 component</span>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Activity Today</p>
              <p className="text-3xl font-bold text-white mt-1">3</p>
            </div>
            <div className="bg-green-500/20 p-3 rounded-lg">
              <Activity className="text-green-400" size={24} />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <Calendar size={16} className="text-gray-400 mr-1" />
            <span className="text-gray-400">Last 24 hours</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={onViewComponents}
            className="bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-lg transition-colors duration-200 flex items-center gap-3"
          >
            <Package size={20} />
            <div className="text-left">
              <p className="font-medium">Manage Components</p>
              <p className="text-sm opacity-80">Add, edit, or delete components</p>
            </div>
          </button>
          
          <button
            onClick={onManageUsers}
            className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-lg transition-colors duration-200 flex items-center gap-3"
          >
            <Users size={20} />
            <div className="text-left">
              <p className="font-medium">Manage Users</p>
              <p className="text-sm opacity-80">View and manage user accounts</p>
            </div>
          </button>
          
          <button className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-lg transition-colors duration-200 flex items-center gap-3">
            <BarChart3 size={20} />
            <div className="text-left">
              <p className="font-medium">View Analytics</p>
              <p className="text-sm opacity-80">Component usage statistics</p>
            </div>
          </button>
        </div>
      </div>

      {/* Category Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Components by Category */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Components by Category</h3>
          <div className="space-y-3">
            {Object.entries(stats.componentsByCategory).map(([category, count]) => (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                  <span className="text-gray-300 capitalize">{category}</span>
                </div>
                <span className="text-white font-medium">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {stats.recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg">
                <div className={`p-2 rounded-lg ${getActionColor(activity.action)}`}>
                  {getActionIcon(activity.action)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    {activity.resource}
                  </p>
                  <p className="text-gray-400 text-xs">
                    by {activity.user} • {formatDate(activity.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
