import { useState } from 'react';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Search, 
  Filter
} from 'lucide-react';
import type { UIComponent } from '../../types';

interface ComponentManagerProps {
  components: UIComponent[];
  onAddComponent: () => void;
  onEditComponent: (component: UIComponent) => void;
  onDeleteComponent: (componentId: string) => void;
  onViewComponent: (component: UIComponent) => void;
}

export function ComponentManager({ 
  components, 
  onAddComponent, 
  onEditComponent, 
  onDeleteComponent, 
  onViewComponent 
}: ComponentManagerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedComponents, setSelectedComponents] = useState<string[]>([]);

  const categories = ['all', 'buttons', 'cards', 'inputs', 'toggles', 'loaders'];

  const filteredComponents = components.filter(component => {
    const matchesSearch = component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         component.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || component.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSelectAll = () => {
    if (selectedComponents.length === filteredComponents.length) {
      setSelectedComponents([]);
    } else {
      setSelectedComponents(filteredComponents.map(c => c.id));
    }
  };

  const handleSelectComponent = (componentId: string) => {
    setSelectedComponents(prev => 
      prev.includes(componentId) 
        ? prev.filter(id => id !== componentId)
        : [...prev, componentId]
    );
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedComponents.length} selected components?`)) {
      selectedComponents.forEach(id => onDeleteComponent(id));
      setSelectedComponents([]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Component Manager</h2>
          <p className="text-gray-400">Manage your UI components</p>
        </div>
        
        <div className="flex items-center gap-3">
          {selectedComponents.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              <Trash2 size={16} />
              Delete ({selectedComponents.length})
            </button>
          )}
          
          <button
            onClick={onAddComponent}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
          >
            <Plus size={16} />
            Add Component
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search components..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary-500 appearance-none min-w-[150px]"
              aria-label="Filter components by category"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Components Table */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedComponents.length === filteredComponents.length && filteredComponents.length > 0}
              onChange={handleSelectAll}
              title="Select all components"
              className="rounded border-gray-600 bg-gray-700 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-white font-medium">
              {filteredComponents.length} component{filteredComponents.length !== 1 ? 's' : ''}
              {selectedComponents.length > 0 && ` (${selectedComponents.length} selected)`}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Component</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Category</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Author</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Tags</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Likes</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Created</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredComponents.map((component) => (
                <tr key={component.id} className="border-b border-gray-700 hover:bg-gray-700/30">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedComponents.includes(component.id)}
                        onChange={() => handleSelectComponent(component.id)}
                        title={`Select ${component.name}`}
                        className="rounded border-gray-600 bg-gray-700 text-primary-600 focus:ring-primary-500"
                      />
                      <div>
                        <p className="text-white font-medium">{component.name}</p>
                        <p className="text-gray-400 text-sm">ID: {component.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="bg-primary-500/20 text-primary-300 px-2 py-1 rounded-md text-sm capitalize">
                      {component.category}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={component.author.avatar}
                        alt={component.author.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-gray-300 text-sm">{component.author.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {component.tags.slice(0, 2).map(tag => (
                        <span
                          key={tag}
                          className="bg-gray-700 text-gray-300 px-2 py-0.5 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {component.tags.length > 2 && (
                        <span className="text-gray-400 text-xs">
                          +{component.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-gray-300">{component.likes}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-gray-300 text-sm">
                      {new Date(component.createdAt).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onViewComponent(component)}
                        className="p-2 text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors duration-200"
                        title="View component"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => onEditComponent(component)}
                        className="p-2 text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-lg transition-colors duration-200"
                        title="Edit component"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete "${component.name}"?`)) {
                            onDeleteComponent(component.id);
                          }
                        }}
                        className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors duration-200"
                        title="Delete component"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredComponents.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Search className="text-gray-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No components found</h3>
            <p className="text-gray-400">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
