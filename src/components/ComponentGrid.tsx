import { ComponentCard } from './ComponentCard';
import type { UIComponent } from '../types';

interface ComponentGridProps {
  components: UIComponent[];
  onComponentSelect: (component: UIComponent) => void;
  isLoading?: boolean;
}

export function ComponentGrid({ components, onComponentSelect, isLoading }: ComponentGridProps) {
  if (isLoading) {
    return (
      <div className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="component-card animate-pulse">
              <div className="mb-4 h-32 bg-gray-700 rounded-lg"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                <div className="flex gap-2">
                  <div className="h-6 bg-gray-700 rounded w-16"></div>
                  <div className="h-6 bg-gray-700 rounded w-12"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (components.length === 0) {
    return (
      <div className="flex-1 p-6">
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-3-3v.01M12 5v.01" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">No components found</h3>
          <p className="text-gray-400">Try adjusting your filters or search terms.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {components.map((component) => (
          <ComponentCard
            key={component.id}
            component={component}
            onViewDetails={onComponentSelect}
          />
        ))}
      </div>
    </div>
  );
}
