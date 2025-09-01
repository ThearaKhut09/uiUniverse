import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './hooks/useAuth';
import { Sidebar } from './components/Sidebar';
import { ComponentGrid } from './components/ComponentGrid';
import { ComponentModal } from './components/ComponentModal';
import { AuthModal } from './components/AuthModal';
import { UserHeader } from './components/UserHeader';
import { RealTimePanel } from './components/RealTimePanel';
import { ComponentSubmissionModal } from './components/ComponentSubmissionModal';
import { AdminPanel } from './components/admin/AdminPanel';
import { categoriesWithCounts, mockComponents } from './data/mockData';
import { realTimeService } from './data/authService';
import type { UIComponent } from './types';
import './App.css';

function AppContent() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedComponent, setSelectedComponent] = useState<UIComponent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showRealTime, setShowRealTime] = useState(false);
  const [components, setComponents] = useState<UIComponent[]>(mockComponents);
  
  const { isAuthenticated, user, isLoading } = useAuth();

  // Filter components based on active category
  const filteredComponents = activeCategory === 'all' 
    ? components 
    : components.filter(comp => comp.category === activeCategory);

  const handleComponentSelect = (component: UIComponent) => {
    setSelectedComponent(component);
    setIsModalOpen(true);
    setIsSidebarOpen(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedComponent(null);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Handle component submission
  const handleComponentSubmit = (newComponentData: Omit<UIComponent, 'id'>) => {
    const newComponent: UIComponent = {
      ...newComponentData,
      id: `comp-${Date.now()}`
    };
    
    setComponents(prev => [newComponent, ...prev]);
    setIsSubmissionModalOpen(false);

    // Add to real-time activity
    if (user) {
      realTimeService.addActivity({
        type: 'component_added',
        userId: user.id,
        username: user.username,
        userAvatar: user.avatar,
        componentName: newComponent.name
      });
    }
  };

  // Handle add component (requires authentication)
  const handleAddComponent = () => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
    } else {
      setIsSubmissionModalOpen(true);
    }
  };

  // Show admin panel if requested
  if (showAdmin) {
    return <AdminPanel onBackToSite={() => setShowAdmin(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Mobile sidebar backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        categories={categoriesWithCounts}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        showRealTime={showRealTime}
        onRealTimeToggle={() => setShowRealTime(!showRealTime)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 p-4">
          <div className="flex items-center justify-between">
            {/* Mobile menu and title */}
            <div className="flex items-center gap-4">
              <button
                onClick={toggleSidebar}
                className="lg:hidden p-2 text-gray-400 hover:text-white"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="text-center lg:text-left">
                <h1 className="text-xl font-semibold text-white lg:hidden">UIHarbor</h1>
                <h2 className="text-xl font-semibold text-white hidden lg:block">
                  {activeCategory === 'all' 
                    ? 'All Components' 
                    : categoriesWithCounts.find(cat => cat.id === activeCategory)?.name || 'Components'
                  }
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {filteredComponents.length} component{filteredComponents.length !== 1 ? 's' : ''} available
                </p>
              </div>
            </div>

            {/* User actions */}
            <div className="flex items-center gap-4">
              {!isLoading && (
                <>
                  {isAuthenticated ? (
                    <UserHeader 
                      onAddComponent={handleAddComponent}
                      onShowAdmin={user?.role === 'admin' ? () => setShowAdmin(true) : undefined}
                    />
                  ) : (
                    <button
                      onClick={() => setIsAuthModalOpen(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 text-sm font-medium"
                    >
                      Sign In
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </header>

        {/* Content area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Component Grid */}
          <main className="flex-1">
            <ComponentGrid
              components={filteredComponents}
              onComponentSelect={handleComponentSelect}
            />
          </main>

          {/* Real-time panel */}
          {showRealTime && (
            <aside className="w-80 bg-gray-900 border-l border-gray-700 overflow-auto">
              <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-white">Live Activity</h2>
                  <button
                    onClick={() => setShowRealTime(false)}
                    className="text-gray-400 hover:text-white p-1"
                    title="Close real-time panel"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="p-4">
                <RealTimePanel />
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Modals */}
      <ComponentModal
        component={selectedComponent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {isAuthenticated && (
        <ComponentSubmissionModal
          isOpen={isSubmissionModalOpen}
          onClose={() => setIsSubmissionModalOpen(false)}
          onSubmit={handleComponentSubmit}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
