import { useState, useMemo } from 'react';
import { X, Minus, Plus, Check, FileText } from 'lucide-react';
import { MenuItem, SelectedAddon } from '../types';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/delivery';
import { cn } from '../utils/cn';
import { CartIcon } from './Icons';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function ProductModal({ item, onClose }: ProductModalProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [observation, setObservation] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);

  // Reset state when item changes
  const resetAndClose = () => {
    setQuantity(1);
    setObservation('');
    setSelectedAddons([]);
    onClose();
  };

  const toggleAddon = (addon: MenuItem['addons'] extends (infer T)[] | undefined ? NonNullable<T> : never) => {
    setSelectedAddons((prev) => {
      const existing = prev.find((a) => a.id === addon.id);
      if (existing) {
        return prev.filter((a) => a.id !== addon.id);
      }
      return [...prev, { ...addon, quantity: 1 }];
    });
  };

  const updateAddonQuantity = (addonId: string, qty: number) => {
    if (qty <= 0) {
      setSelectedAddons((prev) => prev.filter((a) => a.id !== addonId));
      return;
    }
    setSelectedAddons((prev) =>
      prev.map((a) => (a.id === addonId ? { ...a, quantity: qty } : a))
    );
  };

  const addonsTotal = useMemo(
    () => selectedAddons.reduce((acc, a) => acc + a.price * a.quantity, 0),
    [selectedAddons]
  );

  const unitPrice = item ? item.price + addonsTotal : 0;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    if (!item) return;
    addItem(item, quantity, observation, selectedAddons);
    resetAndClose();
  };

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={resetAndClose} />

      <div className="relative w-full max-w-lg max-h-[92vh] bg-white md:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col animate-slide-up overflow-hidden">
        {/* Product image */}
        <div className="relative h-56 md:h-64 flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <button
            onClick={resetAndClose}
            className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
          {item.popular && (
            <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Mais pedido
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-5">
            {/* Title and price */}
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl font-bold text-gray-900">{item.name}</h2>
              <span className="text-xl font-bold text-orange-600 flex-shrink-0">
                {formatPrice(item.price)}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">{item.description}</p>
          </div>

          {/* Addons */}
          {item.addons && item.addons.length > 0 && (
            <div className="border-t border-gray-100">
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">Adicionais</h3>
                    <p className="text-xs text-gray-400 mt-0.5">Selecione os extras que desejar</p>
                  </div>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Opcional</span>
                </div>

                <div className="space-y-2">
                  {item.addons.map((addon) => {
                    const selected = selectedAddons.find((a) => a.id === addon.id);
                    const isSelected = !!selected;

                    return (
                      <div
                        key={addon.id}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer',
                          isSelected
                            ? 'border-orange-400 bg-orange-50'
                            : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                        )}
                        onClick={() => !isSelected && toggleAddon(addon)}
                      >
                        {/* Checkbox */}
                        <div
                          className={cn(
                            'w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors',
                            isSelected
                              ? 'bg-orange-500 border-orange-500'
                              : 'border-gray-300'
                          )}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleAddon(addon);
                          }}
                        >
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>

                        {/* Label */}
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium text-gray-800">{addon.name}</span>
                        </div>

                        {/* Quantity control + Price */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {isSelected && (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateAddonQuantity(addon.id, (selected?.quantity ?? 1) - 1);
                                }}
                                className="w-6 h-6 flex items-center justify-center bg-orange-200 text-orange-700 rounded-md hover:bg-orange-300 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-5 text-center text-xs font-bold text-gray-900">
                                {selected?.quantity ?? 1}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateAddonQuantity(addon.id, (selected?.quantity ?? 1) + 1);
                                }}
                                className="w-6 h-6 flex items-center justify-center bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                          <span className="text-sm font-semibold text-gray-600 min-w-[60px] text-right">
                            {addon.price === 0 ? 'Gratis' : `+ ${formatPrice(addon.price)}`}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Observation */}
          <div className="border-t border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-gray-400" />
              <h3 className="font-semibold text-gray-900 text-sm">Observacoes</h3>
            </div>
            <textarea
              value={observation}
              onChange={(e) => setObservation(e.target.value)}
              placeholder="Ex: sem cebola, ponto da carne, alguma alergia..."
              className="w-full text-sm p-3 bg-gray-50 border border-gray-200 rounded-xl resize-none h-20 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent focus:bg-white transition-all placeholder-gray-400"
              maxLength={200}
            />
            <p className="text-xs text-gray-400 mt-1 text-right">{observation.length}/200</p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 p-4 bg-white flex-shrink-0">
          {/* Quantity */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="w-9 h-9 flex items-center justify-center bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-bold text-lg text-gray-900">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-9 flex items-center justify-center bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {addonsTotal > 0 && (
              <span className="text-xs text-gray-500">
                Adicionais: {formatPrice(addonsTotal)}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
          >
            <CartIcon className="w-5 h-5" />
            <span>Adicionar</span>
            <span className="ml-1 font-bold">{formatPrice(totalPrice)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
