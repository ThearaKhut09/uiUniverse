import { useState } from 'react';
import { Copy, Heart, Eye, Calendar } from 'lucide-react';
import type { UIComponent } from '../types';

interface ComponentCardProps {
  component: UIComponent;
  onViewDetails: (component: UIComponent) => void;
}

export function ComponentCard({ component, onViewDetails }: ComponentCardProps) {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const fullCode = `<!-- HTML -->
${component.html}

<style>
${component.css}
</style>

${component.js ? `<script>
${component.js}
</script>` : ''}`;
      
      await navigator.clipboard.writeText(fullCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(!liked);
  };

  return (
    <div 
      className="component-card group cursor-pointer"
      onClick={() => onViewDetails(component)}
    >
      {/* Preview */}
      <div className="mb-4 p-4 bg-gray-900 rounded-lg border border-gray-600 min-h-[120px] flex items-center justify-center relative overflow-hidden">
        <div 
          className="preview-content"
          dangerouslySetInnerHTML={{ 
            __html: `
              <style>
                ${component.css}
                .preview-content * {
                  margin: 0 !important;
                }
              </style>
              ${component.preview}
            `
          }}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <Eye size={24} className="text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold truncate">{component.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <img
                src={component.author.avatar}
                alt={component.author.name}
                className="w-5 h-5 rounded-full"
              />
              <span className="text-sm text-gray-400">{component.author.name}</span>
            </div>
          </div>
          
          <button
            onClick={handleLike}
            title={liked ? 'Unlike this component' : 'Like this component'}
            className={`p-1.5 rounded-lg transition-colors duration-200 ${
              liked 
                ? 'text-red-500 bg-red-500/10' 
                : 'text-gray-400 hover:text-red-500 hover:bg-red-500/10'
            }`}
          >
            <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {component.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs bg-primary-500/20 text-primary-300 rounded-md"
            >
              {tag}
            </span>
          ))}
          {component.tags.length > 3 && (
            <span className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded-md">
              +{component.tags.length - 3}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <Heart size={14} />
              <span>{component.likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{new Date(component.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          <button
            onClick={handleCopy}
            className={`copy-button transition-all duration-200 ${
              copied 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-primary-600 hover:bg-primary-700'
            }`}
          >
            <Copy size={14} className="mr-1" />
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
}
