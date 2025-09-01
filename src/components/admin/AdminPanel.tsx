import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { AdminLogin } from './AdminLogin';
import { AdminSidebar } from './AdminSidebar';
import { AdminDashboard } from './AdminDashboard';
import { ComponentManager } from './ComponentManager';
import { ComponentForm } from './ComponentForm';
import { ComponentModal } from '../ComponentModal';
import { UserManagement } from './UserManagement';
import { Analytics } from './Analytics';
import { Settings } from './Settings';
import { mockAuth, mockAdminStats } from '../../data/adminData';
import { mockUsers } from '../../data/mockUsers';
import { mockComponents as initialComponents } from '../../data/mockData';
import type { AuthState, ComponentFormData } from '../../types/admin';
import type { UIComponent, User } from '../../types';

interface AdminPanelProps {
  onBackToSite?: () => void;
}

export function AdminPanel({ onBackToSite }: AdminPanelProps) {
  const { user, isAuthenticated } = useAuth(); // Use global auth context
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null
  });
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [components, setComponents] = useState<UIComponent[]>(initialComponents);
  const [users, setUsers] = useState<User[]>(mockUsers);
  
  // Component Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingComponent, setEditingComponent] = useState<UIComponent | null>(null);
  
  // Component Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState<UIComponent | null>(null);

  // Check for stored auth on mount
  useEffect(() => {
    const stored = mockAuth.getStoredAuth();
    if (stored) {
      setAuthState(stored);
    }
  }, []);

  // Auto-authenticate if user is already logged in as admin
  useEffect(() => {
    if (isAuthenticated && user?.role === 'admin' && !authState.isAuthenticated) {
      // Auto-authenticate admin user
      setAuthState({
        isAuthenticated: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: 'admin',
          avatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`,
          createdAt: user.createdAt
        },
        token: 'auto_admin_token'
      });
    }
  }, [isAuthenticated, user, authState.isAuthenticated]);

  const handleLogin = async (username: string, password: string) => {
    setIsLoginLoading(true);
    setLoginError(null);
    
    try {
      const authState = await mockAuth.login(username, password);
      setAuthState(authState);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setIsLoginLoading(false);
    }
  };

  const handleLogout = () => {
    mockAuth.logout();
    setAuthState({
      isAuthenticated: false,
      user: null,
      token: null
    });
    setCurrentView('dashboard');
  };

  const handleAddComponent = () => {
    setEditingComponent(null);
    setIsFormOpen(true);
  };

  const handleEditComponent = (component: UIComponent) => {
    setEditingComponent(component);
    setIsFormOpen(true);
  };

  const handleDeleteComponent = (componentId: string) => {
    setComponents(prev => prev.filter(c => c.id !== componentId));
  };

  const handleViewComponent = (component: UIComponent) => {
    setSelectedComponent(component);
    setIsModalOpen(true);
  };

  const handleSaveComponent = (formData: ComponentFormData) => {
    if (editingComponent) {
      // Update existing component
      setComponents(prev => prev.map(c => 
        c.id === editingComponent.id 
          ? {
              ...editingComponent,
              name: formData.name,
              category: formData.category,
              tags: formData.tags,
              html: formData.html,
              css: formData.css,
              js: formData.js,
              author: {
                name: formData.authorName,
                avatar: formData.authorAvatar
              }
            }
          : c
      ));
    } else {
      // Create new component
      const newComponent: UIComponent = {
        id: Date.now().toString(),
        name: formData.name,
        category: formData.category,
        tags: formData.tags,
        author: {
          name: formData.authorName,
          avatar: formData.authorAvatar
        },
        preview: formData.html,
        html: formData.html,
        css: formData.css,
        js: formData.js,
        likes: 0,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setComponents(prev => [...prev, newComponent]);
    }
    setIsFormOpen(false);
    setEditingComponent(null);
  };

  // If not authenticated, show login
  if (!authState.isAuthenticated) {
    return (
      <AdminLogin
        onLogin={handleLogin}
        isLoading={isLoginLoading}
        error={loginError}
      />
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <AdminDashboard
            stats={mockAdminStats}
            onViewComponents={() => setCurrentView('components')}
            onManageUsers={() => setCurrentView('users')}
          />
        );
      case 'components':
        return (
          <ComponentManager
            components={components}
            onAddComponent={handleAddComponent}
            onEditComponent={handleEditComponent}
            onDeleteComponent={handleDeleteComponent}
            onViewComponent={handleViewComponent}
          />
        );
      case 'users':
        return (
          <UserManagement
            users={users}
            onAddUser={() => console.log('Add user')}
            onEditUser={(user) => console.log('Edit user:', user)}
            onDeleteUser={(userId) => {
              setUsers(prev => prev.filter(u => u.id !== userId));
              console.log('Delete user:', userId);
            }}
            onToggleUserStatus={(userId, isActive) => {
              setUsers(prev => prev.map(u => 
                u.id === userId ? { ...u, isActive } : u
              ));
              console.log('Toggle user status:', userId, isActive);
            }}
            onChangeUserRole={(userId, role) => {
              setUsers(prev => prev.map(u => 
                u.id === userId ? { ...u, role } : u
              ));
              console.log('Change user role:', userId, role);
            }}
          />
        );
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Admin Sidebar */}
      <AdminSidebar
        user={authState.user!}
        currentView={currentView}
        onViewChange={setCurrentView}
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <div className="lg:hidden" /> {/* Spacer for mobile */}
            <div className="text-center lg:text-left">
              <h2 className="text-xl font-semibold text-white capitalize">
                {currentView}
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                {currentView === 'dashboard' && 'Overview of your UIHarbor platform'}
                {currentView === 'components' && `${components.length} components available`}
                {currentView === 'users' && `${users.length} registered users`}
                {currentView === 'analytics' && 'Platform usage and performance metrics'}
                {currentView === 'settings' && 'Configure platform settings and preferences'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              {onBackToSite && (
                <button
                  onClick={onBackToSite}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Site
                </button>
              )}
              <div className="text-sm text-gray-400 hidden lg:block">
                Welcome, {authState.user?.username}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          {renderCurrentView()}
        </main>
      </div>

      {/* Component Form Modal */}
      <ComponentForm
        component={editingComponent}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingComponent(null);
        }}
        onSave={handleSaveComponent}
      />

      {/* Component View Modal */}
      <ComponentModal
        component={selectedComponent}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedComponent(null);
        }}
      />
    </div>
  );
}
