import { useState, useEffect } from 'react';
import { X, Copy, Eye, Heart, Calendar, User, Code, Palette, Zap } from 'lucide-react';
import type { UIComponent } from '../types';

interface ComponentModalProps {
  component: UIComponent | null;
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'preview' | 'html' | 'css' | 'js';

// Enhanced code display component with line numbers
interface CodeDisplayProps {
  code: string;
  language: string;
}

const CodeDisplay: React.FC<CodeDisplayProps> = ({ code, language }) => {
  const lines = code.split('\n');
  
  return (
    <div className="h-full max-h-[60vh] overflow-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 border border-gray-700 rounded-lg bg-gray-900">
      <div className="flex text-sm min-h-full">
        {/* Line numbers */}
        <div className="flex-shrink-0 p-4 pr-2 bg-gray-800/50 border-r border-gray-700 select-none sticky left-0">
          {lines.map((_, index) => (
            <div key={index} className="text-gray-500 text-right leading-6 font-mono">
              {index + 1}
            </div>
          ))}
        </div>
        
        {/* Code content */}
        <div className="flex-1 p-4 pl-4 overflow-x-auto">
          <pre className="min-h-full whitespace-pre">
            <code className={`language-${language} text-gray-200 leading-6 font-mono text-sm`}>
              {code}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export function ComponentModal({ component, isOpen, onClose }: ComponentModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('preview');
  const [copied, setCopied] = useState<string>('');
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleCopy = async (code: string, type: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(type);
      setTimeout(() => setCopied(''), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleCopyAll = async () => {
    if (!component) return;
    
    const fullCode = `<!-- HTML -->
${component.html}

<style>
${component.css}
</style>

${component.js ? `<script>
${component.js}
</script>` : ''}`;
    
    await handleCopy(fullCode, 'all');
  };

  if (!isOpen || !component) return null;

  const tabs = [
    { id: 'preview' as TabType, name: 'Preview', icon: Eye },
    { id: 'html' as TabType, name: 'HTML', icon: Code },
    { id: 'css' as TabType, name: 'CSS', icon: Palette },
    ...(component.js ? [{ id: 'js' as TabType, name: 'JavaScript', icon: Zap }] : []),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-gray-800 rounded-xl border border-gray-700 w-full max-w-6xl max-h-[90vh] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">{component.name}</h2>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <img
                    src={component.author.avatar}
                    alt={component.author.name}
                    className="w-6 h-6 rounded-full"
                  />
                  <User size={14} />
                  <span>{component.author.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart size={14} />
                  <span>{component.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{new Date(component.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLiked(!liked)}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                liked 
                  ? 'text-red-500 bg-red-500/10' 
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-500/10'
              }`}
              title={liked ? 'Unlike component' : 'Like component'}
            >
              <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleCopyAll}
              className={`copy-button ${
                copied === 'all' ? 'bg-green-600 hover:bg-green-700' : ''
              }`}
            >
              <Copy size={16} className="mr-2" />
              {copied === 'all' ? 'Copied!' : 'Copy All'}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors duration-200"
              title="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tags */}
        <div className="px-6 py-4 border-b border-gray-700 flex-shrink-0">
          <div className="flex flex-wrap gap-2">
            {component.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm bg-primary-500/20 text-primary-300 rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-700 flex-shrink-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'text-primary-400 border-b-2 border-primary-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon size={16} />
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden min-h-0">
          {activeTab === 'preview' && (
            <div className="h-full p-6 bg-gray-900/30">
              <div className="h-full overflow-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800 border border-gray-600 rounded-lg">
                <div className="bg-gray-900 p-8 min-h-full flex items-center justify-center">
                  <div 
                    className="preview-content w-full"
                    dangerouslySetInnerHTML={{ 
                      __html: `
                        <style>
                          ${component.css}
                          .preview-content * {
                            margin: 0 !important;
                          }
                        </style>
                        ${component.html}
                      `
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'html' && (
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <h3 className="text-white font-medium">HTML Code</h3>
                <button
                  onClick={() => handleCopy(component.html, 'html')}
                  className={`copy-button text-sm ${
                    copied === 'html' ? 'bg-green-600 hover:bg-green-700' : ''
                  }`}
                >
                  <Copy size={14} className="mr-1" />
                  {copied === 'html' ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="flex-1 p-4 bg-gray-900/50">
                <CodeDisplay code={component.html} language="html" />
              </div>
            </div>
          )}

          {activeTab === 'css' && (
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <h3 className="text-white font-medium">CSS Code</h3>
                <button
                  onClick={() => handleCopy(component.css, 'css')}
                  className={`copy-button text-sm ${
                    copied === 'css' ? 'bg-green-600 hover:bg-green-700' : ''
                  }`}
                >
                  <Copy size={14} className="mr-1" />
                  {copied === 'css' ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="flex-1 p-4 bg-gray-900/50">
                <CodeDisplay code={component.css} language="css" />
              </div>
            </div>
          )}

          {activeTab === 'js' && component.js && (
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <h3 className="text-white font-medium">JavaScript Code</h3>
                <button
                  onClick={() => handleCopy(component.js!, 'js')}
                  className={`copy-button text-sm ${
                    copied === 'js' ? 'bg-green-600 hover:bg-green-700' : ''
                  }`}
                >
                  <Copy size={14} className="mr-1" />
                  {copied === 'js' ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="flex-1 p-4 bg-gray-900/50">
                <CodeDisplay code={component.js} language="javascript" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
