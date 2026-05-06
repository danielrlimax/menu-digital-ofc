import { categories } from '../data';
import { CategoryIcon, SparklesIcon } from './Icons';
import { cn } from '../utils/cn';

interface CategoryNavProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryNav({ activeCategory, onCategoryChange }: CategoryNavProps) {
  return (
    <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-3xl mx-auto">
        <div className="flex overflow-x-auto no-scrollbar px-4 py-3 gap-2">
          <button
            onClick={() => onCategoryChange('all')}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0',
              activeCategory === 'all'
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-105'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            <SparklesIcon className="w-4 h-4" />
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={cn(
                'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0',
                activeCategory === cat.id
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              <CategoryIcon iconId={cat.iconId} className="w-4 h-4" />
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
