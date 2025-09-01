import { useState, useEffect, useRef } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  Download, 
  Users,
  RefreshCw,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

// Progress Bar Component to avoid inline styles
interface ProgressBarProps {
  percentage: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ percentage }) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.width = `${Math.min(percentage, 100)}%`;
    }
  }, [percentage]);

  return (
    <div className="flex-1 bg-gray-700 rounded-full h-2">
      <div
        ref={barRef}
        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
      />
    </div>
  );
};

interface AnalyticsData {
  totalViews: number;
  totalDownloads: number;
  activeUsers: number;
  topComponents: Array<{
    id: string;
    name: string;
    category: string;
    views: number;
    downloads: number;
    trend: 'up' | 'down' | 'stable';
    change: number;
  }>;
  categoryStats: Array<{
    category: string;
    components: number;
    views: number;
    downloads: number;
    growth: number;
  }>;
  dailyStats: Array<{
    date: string;
    views: number;
    downloads: number;
    users: number;
  }>;
  userEngagement: {
    newUsers: number;
    returningUsers: number;
    averageSession: string;
    bounceRate: number;
  };
}

const mockAnalyticsData: AnalyticsData = {
  totalViews: 12453,
  totalDownloads: 3421,
  activeUsers: 1247,
  topComponents: [
    { id: '1', name: 'Neon Glow Button', category: 'Buttons', views: 2341, downloads: 521, trend: 'up', change: 12 },
    { id: '2', name: 'Gradient Profile Card', category: 'Cards', views: 1876, downloads: 342, trend: 'up', change: 8 },
    { id: '3', name: 'Animated Toggle', category: 'Forms', views: 1543, downloads: 298, trend: 'down', change: -3 },
    { id: '4', name: 'Floating Input', category: 'Forms', views: 1234, downloads: 256, trend: 'stable', change: 0 },
    { id: '5', name: 'Pulsing Loader', category: 'Loaders', views: 987, downloads: 187, trend: 'up', change: 15 }
  ],
  categoryStats: [
    { category: 'Buttons', components: 12, views: 4521, downloads: 892, growth: 12 },
    { category: 'Cards', components: 8, views: 3234, downloads: 645, growth: 8 },
    { category: 'Forms', components: 15, views: 5432, downloads: 1023, growth: -2 },
    { category: 'Loaders', components: 6, views: 2156, downloads: 423, growth: 18 },
    { category: 'Navigation', components: 4, views: 1876, downloads: 234, growth: 5 }
  ],
  dailyStats: [
    { date: '2024-08-25', views: 423, downloads: 89, users: 156 },
    { date: '2024-08-26', views: 567, downloads: 123, users: 189 },
    { date: '2024-08-27', views: 634, downloads: 145, users: 201 },
    { date: '2024-08-28', views: 789, downloads: 167, users: 234 },
    { date: '2024-08-29', views: 892, downloads: 198, users: 267 },
    { date: '2024-08-30', views: 756, downloads: 156, users: 223 },
    { date: '2024-08-31', views: 923, downloads: 234, users: 289 }
  ],
  userEngagement: {
    newUsers: 342,
    returningUsers: 905,
    averageSession: '4m 32s',
    bounceRate: 23.4
  }
};

export function Analytics() {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('views');
  const data = mockAnalyticsData;

  const getTrendIcon = (trend: 'up' | 'down' | 'stable', size: number = 16) => {
    switch (trend) {
      case 'up': return <ArrowUp size={size} className="text-green-400" />;
      case 'down': return <ArrowDown size={size} className="text-red-400" />;
      case 'stable': return <div className="w-4 h-0.5 bg-gray-400 rounded"></div>;
    }
  };

  const getTrendColor = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up': return 'text-green-400';
      case 'down': return 'text-red-400';
      case 'stable': return 'text-gray-400';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
          <p className="text-gray-400">Monitor your platform's performance and user engagement</p>
        </div>
        
        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500"
            aria-label="Select time range"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
          
          <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Views</p>
              <p className="text-3xl font-bold text-white mt-1">{formatNumber(data.totalViews)}</p>
            </div>
            <div className="bg-blue-500/20 p-3 rounded-lg">
              <Eye className="text-blue-400" size={24} />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp size={16} className="text-green-400 mr-1" />
            <span className="text-green-400">+14% from last week</span>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Downloads</p>
              <p className="text-3xl font-bold text-white mt-1">{formatNumber(data.totalDownloads)}</p>
            </div>
            <div className="bg-green-500/20 p-3 rounded-lg">
              <Download className="text-green-400" size={24} />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp size={16} className="text-green-400 mr-1" />
            <span className="text-green-400">+8% from last week</span>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Active Users</p>
              <p className="text-3xl font-bold text-white mt-1">{formatNumber(data.activeUsers)}</p>
            </div>
            <div className="bg-purple-500/20 p-3 rounded-lg">
              <Users className="text-purple-400" size={24} />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp size={16} className="text-green-400 mr-1" />
            <span className="text-green-400">+12% from last week</span>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Conversion Rate</p>
              <p className="text-3xl font-bold text-white mt-1">27.5%</p>
            </div>
            <div className="bg-yellow-500/20 p-3 rounded-lg">
              <BarChart3 className="text-yellow-400" size={24} />
            </div>
          </div>
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp size={16} className="text-green-400 mr-1" />
            <span className="text-green-400">+3.2% from last week</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Activity Chart */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Daily Activity</h3>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="px-3 py-1 bg-gray-700 border border-gray-600 rounded text-white text-sm focus:outline-none focus:border-primary-500"
              aria-label="Select metric to display"
            >
              <option value="views">Views</option>
              <option value="downloads">Downloads</option>
              <option value="users">Users</option>
            </select>
          </div>
          
          {/* Simple chart representation */}
          <div className="space-y-3">
            {data.dailyStats.map((stat) => {
              const value = stat[selectedMetric as keyof typeof stat] as number;
              const maxValue = Math.max(...data.dailyStats.map(s => s[selectedMetric as keyof typeof s] as number));
              const percentage = (value / maxValue) * 100;
              
              return (
                <div key={stat.date} className="flex items-center gap-3">
                  <div className="w-16 text-gray-400 text-sm">
                    {new Date(stat.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                  <ProgressBar percentage={percentage} />
                  <div className="w-12 text-white text-sm font-medium text-right">
                    {value}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* User Engagement */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-6">User Engagement</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-300">New Users</span>
              </div>
              <span className="text-white font-medium">{data.userEngagement.newUsers}</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-300">Returning Users</span>
              </div>
              <span className="text-white font-medium">{data.userEngagement.returningUsers}</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-gray-300">Avg. Session</span>
              </div>
              <span className="text-white font-medium">{data.userEngagement.averageSession}</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-gray-300">Bounce Rate</span>
              </div>
              <span className="text-white font-medium">{data.userEngagement.bounceRate}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Components */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Top Performing Components</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left text-gray-300 font-medium py-3 px-4">Component</th>
                <th className="text-left text-gray-300 font-medium py-3 px-4">Category</th>
                <th className="text-left text-gray-300 font-medium py-3 px-4">Views</th>
                <th className="text-left text-gray-300 font-medium py-3 px-4">Downloads</th>
                <th className="text-left text-gray-300 font-medium py-3 px-4">Trend</th>
              </tr>
            </thead>
            <tbody>
              {data.topComponents.map((component, index) => (
                <tr key={component.id} className="border-b border-gray-700/50 hover:bg-gray-700/25">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 text-sm font-bold">
                        #{index + 1}
                      </div>
                      <div>
                        <p className="text-white font-medium">{component.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 bg-gray-700 text-gray-300 text-sm rounded-md">
                      {component.category}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <Eye size={14} className="text-gray-400" />
                      <span className="text-white">{formatNumber(component.views)}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <Download size={14} className="text-gray-400" />
                      <span className="text-white">{formatNumber(component.downloads)}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {getTrendIcon(component.trend)}
                      <span className={getTrendColor(component.trend)}>
                        {component.change > 0 ? '+' : ''}{component.change}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Category Performance</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {data.categoryStats.map((category) => (
            <div key={category.category} className="bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-white font-medium">{category.category}</h4>
                <div className={`text-sm ${category.growth >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {category.growth >= 0 ? '+' : ''}{category.growth}%
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Components</span>
                  <span className="text-white">{category.components}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Views</span>
                  <span className="text-white">{formatNumber(category.views)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Downloads</span>
                  <span className="text-white">{formatNumber(category.downloads)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
