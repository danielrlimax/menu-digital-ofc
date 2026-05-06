import { useState } from 'react';
import { Star } from 'lucide-react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/delivery';
import { cn } from '../utils/cn';

interface MenuCardProps {
  item: MenuItem;
  onOpen: (item: MenuItem) => void;
}

export function MenuCard({ item, onOpen }: MenuCardProps) {
  const { items } = useCart();
  const [imgLoaded, setImgLoaded] = useState(false);

  const quantity = items
    .filter((i) => i.menuItem.id === item.id)
    .reduce((acc, i) => acc + i.quantity, 0);

  return (
    <button
      onClick={() => onOpen(item)}
      className={cn(
        'w-full text-left bg-white rounded-2xl shadow-sm border transition-all duration-300 hover:shadow-md overflow-hidden group cursor-pointer',
        quantity > 0 ? 'border-orange-300 ring-1 ring-orange-200' : 'border-gray-100'
      )}
    >
      <div className="flex h-full">
        <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start gap-2">
              <h3 className="font-semibold text-gray-900 text-sm md:text-base leading-tight">
                {item.name}
              </h3>
              {item.popular && (
                <span className="flex-shrink-0 inline-flex items-center gap-0.5 bg-yellow-50 text-yellow-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-yellow-200">
                  <Star className="w-2.5 h-2.5 fill-yellow-500 text-yellow-500" />
                  TOP
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-3 gap-2">
            <span className="text-base md:text-lg font-bold text-orange-600">
              {formatPrice(item.price)}
            </span>
            {quantity > 0 && (
              <span className="text-xs font-semibold text-orange-600 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full">
                {quantity} no carrinho
              </span>
            )}
          </div>
        </div>

        <div className="relative w-28 md:w-36 flex-shrink-0">
          <div
            className={cn(
              'absolute inset-0 bg-gray-200 animate-pulse transition-opacity duration-300',
              imgLoaded ? 'opacity-0' : 'opacity-100'
            )}
          />
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className="w-full h-full object-cover"
          />
          {quantity > 0 && (
            <div className="absolute top-2 right-2 w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg">
              {quantity}
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
