import { useState } from 'react';
import { X, Code, Eye, Upload, Tag, User, Loader2, Check } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { realTimeService } from '../data/authService';
import type { UIComponent } from '../types';

interface ComponentSubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (component: Omit<UIComponent, 'id'>) => void;
}

export function ComponentSubmissionModal({ isOpen, onClose, onSubmit }: ComponentSubmissionModalProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    category: 'buttons' as UIComponent['category'],
    description: '',
    tags: [] as string[],
    html: '',
    css: '',
    js: '',
    preview: ''
  });

  const [newTag, setNewTag] = useState('');

  const categories = [
    { value: 'buttons', label: 'Buttons' },
    { value: 'cards', label: 'Cards' },
    { value: 'inputs', label: 'Input Fields' },
    { value: 'loading', label: 'Loading & Spinners' },
    { value: 'navigation', label: 'Navigation' },
    { value: 'modals', label: 'Modals & Overlays' },
    { value: 'forms', label: 'Forms' },
    { value: 'layout', label: 'Layout' },
    { value: 'data', label: 'Data Display' },
    { value: 'feedback', label: 'Feedback' }
  ] as const;

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const generatePreview = () => {
    const previewHTML = `
      <div style="padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <style>
          ${formData.css}
        </style>
        ${formData.html}
        <script>
          ${formData.js}
        </script>
      </div>
    `;
    
    setFormData(prev => ({ ...prev, preview: previewHTML }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newComponent: Omit<UIComponent, 'id'> = {
        name: formData.name,
        category: formData.category,
        description: formData.description,
        tags: formData.tags,
        html: formData.html,
        css: formData.css,
        js: formData.js,
        author: {
          name: user.fullName,
          avatar: user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`
        },
        preview: formData.preview || '', // Add preview property
        likes: 0,
        createdAt: new Date().toISOString()
      };

      // Add to real-time activity
      realTimeService.addActivity({
        type: 'component_added',
        userId: user.id,
        username: user.username,
        userAvatar: user.avatar,
        componentName: formData.name
      });

      onSubmit(newComponent);
      
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        handleClose();
      }, 2000);
      
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset form
    setFormData({
      name: '',
      category: 'buttons',
      description: '',
      tags: [],
      html: '',
      css: '',
      js: '',
      preview: ''
    });
    setNewTag('');
    setActiveTab('html');
    setIsSubmitting(false);
    setShowSuccess(false);
  };

  if (!isOpen) return null;

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl p-8 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Component Submitted!</h3>
          <p className="text-gray-600">
            Thank you for contributing to UIHarbor! Your component is now available to the community.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Submit New Component</h2>
            <p className="text-sm text-gray-600">Share your UI component with the community</p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 p-2"
            title="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 flex overflow-hidden">
          {/* Left Panel - Form */}
          <div className="w-1/2 p-6 overflow-y-auto border-r border-gray-200">
            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Component Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                  placeholder="e.g., Animated Button"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as UIComponent['category'] }))}
                  className="w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  title="Select component category"
                  required
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                  rows={3}
                  placeholder="Describe your component..."
                />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                    placeholder="Add a tag..."
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                  >
                    <Tag className="w-4 h-4" />
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map(tag => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="text-blue-600 hover:text-blue-800"
                        title={`Remove ${tag} tag`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Author Info */}
              {user && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Author
                  </h4>
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                      alt={user.fullName}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{user.fullName}</div>
                      <div className="text-sm text-gray-600">@{user.username}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Code Editor */}
          <div className="w-1/2 flex flex-col">
            {/* Code Tabs */}
            <div className="flex border-b border-gray-200">
              {(['html', 'css', 'js'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 text-sm font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Code className="w-4 h-4 inline mr-2" />
                  {tab}
                </button>
              ))}
              <div className="flex-1"></div>
              <button
                type="button"
                onClick={generatePreview}
                className="px-4 py-3 text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                Preview
              </button>
            </div>

            {/* Code Editor */}
            <div className="flex-1 p-4 min-h-0">
              <div className="h-full">
                <textarea
                  value={formData[activeTab]}
                  onChange={(e) => setFormData(prev => ({ ...prev, [activeTab]: e.target.value }))}
                  className="w-full h-full font-mono text-sm text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none overflow-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 min-h-[300px]"
                  placeholder={`Enter your ${activeTab.toUpperCase()} code here...`}
                />
              </div>
            </div>

            {/* Preview */}
            {formData.preview && (
              <div className="border-t border-gray-200 p-4 flex-shrink-0">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Preview</h4>
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <div className="max-h-48 overflow-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
                    <iframe
                      srcDoc={formData.preview}
                      className="w-full min-h-[8rem]"
                      title="Component Preview"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            <span className="font-medium">Required fields:</span> Name, Category
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !formData.name.trim()}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Submit Component
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
