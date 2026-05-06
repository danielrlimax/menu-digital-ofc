import { MenuItem } from '../types';
import { categories } from '../data';
import { CategoryIcon } from './Icons';
import { MenuCard } from './MenuCard';

interface MenuSectionProps {
  categoryId: string;
  items: MenuItem[];
  onOpenProduct: (item: MenuItem) => void;
}

export function MenuSection({ categoryId, items, onOpenProduct }: MenuSectionProps) {
  const category = categories.find((c) => c.id === categoryId);
  if (!category || items.length === 0) return null;

  return (
    <section id={`category-${categoryId}`} className="mb-6">
      <div className="flex items-center gap-2.5 mb-3 px-4">
        <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
          <CategoryIcon iconId={category.iconId} className="w-4 h-4" />
        </div>
        <h2 className="text-lg font-bold text-gray-900">{category.name}</h2>
        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
          {items.length} {items.length === 1 ? 'item' : 'itens'}
        </span>
      </div>
      <div className="space-y-3 px-4">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} onOpen={onOpenProduct} />
        ))}
      </div>
    </section>
  );
}
