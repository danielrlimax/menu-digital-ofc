import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/delivery';
import { CartIcon } from './Icons';

interface CartBarProps {
  onOpen: () => void;
}

export function CartBar({ onOpen }: CartBarProps) {
  const { totalItems, subtotal } = useCart();

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-gradient-to-t from-white via-white to-white/0 pointer-events-none">
      <div className="max-w-3xl mx-auto pointer-events-auto">
        <button
          onClick={onOpen}
          className="w-full flex items-center justify-between bg-orange-500 hover:bg-orange-600 text-white py-4 px-5 rounded-2xl shadow-2xl shadow-orange-500/30 transition-all duration-300 active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <CartIcon className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-white text-orange-600 rounded-full flex items-center justify-center text-[10px] font-bold">
                {totalItems}
              </span>
            </div>
            <span className="font-semibold text-sm">Ver carrinho</span>
          </div>
          <span className="font-bold text-lg">{formatPrice(subtotal)}</span>
        </button>
      </div>
    </div>
  );
}
