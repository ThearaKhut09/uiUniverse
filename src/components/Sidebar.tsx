import { 
  Grid, 
  MousePointerClick, 
  CreditCard, 
  TextCursorInput, 
  ToggleLeft, 
  CheckSquare, 
  CircleDot, 
  Loader,
  Search,
  Menu,
  X,
  Activity,
  Zap
} from 'lucide-react';
import type { Category } from '../types';

interface SidebarProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  showRealTime?: boolean;
  onRealTimeToggle?: () => void;
}

const iconMap = {
  grid: Grid,
  'mouse-pointer-click': MousePointerClick,
  'credit-card': CreditCard,
  'text-cursor-input': TextCursorInput,
  'toggle-left': ToggleLeft,
  'check-square': CheckSquare,
  'circle-dot': CircleDot,
  loader: Loader,
};

export function Sidebar({ 
  categories, 
  activeCategory, 
  onCategoryChange, 
  isOpen, 
  onToggle, 
  showRealTime = false,
  onRealTimeToggle 
}: SidebarProps) {
  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={onToggle}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 rounded-lg text-white"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-gray-900 border-r border-gray-700
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          flex flex-col
        `}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <Grid size={20} className="text-white" />
            </div>
            UIHarbor
          </h1>
          <p className="text-gray-400 text-sm mt-1">Beautiful UI Components</p>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search components..."
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
            />
          </div>
        </div>

        {/* Categories */}
        <nav className="flex-1 p-4 space-y-1">
          {categories.map((category) => {
            const Icon = iconMap[category.icon as keyof typeof iconMap] || Grid;
            const isActive = activeCategory === category.id;
            
            return (
              <button
                key={category.id}
                onClick={() => {
                  onCategoryChange(category.id);
                  if (window.innerWidth < 1024) {
                    onToggle();
                  }
                }}
                className={`
                  sidebar-item w-full text-left
                  ${isActive ? 'active' : ''}
                `}
              >
                <Icon size={18} />
                <span className="flex-1">{category.name}</span>
                <span className="text-xs bg-gray-700 px-2 py-0.5 rounded-full">
                  {category.count}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700">
          {/* Real-time Activity Toggle */}
          {onRealTimeToggle && (
            <button
              onClick={onRealTimeToggle}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors mb-3 ${
                showRealTime
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <Activity size={16} />
              <span className="text-sm">Live Activity</span>
              {showRealTime && (
                <Zap size={12} className="ml-auto animate-pulse" />
              )}
            </button>
          )}
          
          <p className="text-xs text-gray-500 text-center">
            © 2024 UIHarbor
          </p>
        </div>
      </aside>
    </>
  );
}
