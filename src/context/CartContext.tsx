import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { CartItem, MenuItem, DeliveryInfo, SelectedAddon } from '../types';

interface CartContextType {
  items: CartItem[];
  deliveryInfo: DeliveryInfo | null;
  addItem: (item: MenuItem, quantity: number, observation: string, addons: SelectedAddon[]) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  setDeliveryInfo: (info: DeliveryInfo | null) => void;
  totalItems: number;
  subtotal: number;
  total: number;
  getItemTotal: (item: CartItem) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

let nextId = 1;

function calcItemTotal(item: CartItem): number {
  const addonsTotal = item.selectedAddons.reduce((acc, a) => acc + a.price * a.quantity, 0);
  return (item.menuItem.price + addonsTotal) * item.quantity;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo | null>(null);

  const addItem = useCallback(
    (menuItem: MenuItem, quantity: number, observation: string, addons: SelectedAddon[]) => {
      const cartItemId = `cart-${nextId++}`;
      setItems((prev) => [
        ...prev,
        { cartItemId, menuItem, quantity, observation, selectedAddons: addons },
      ]);
    },
    []
  );

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  }, []);

  const updateQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.cartItemId === cartItemId ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setDeliveryInfo(null);
  }, []);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + calcItemTotal(item), 0);
  const deliveryFee = deliveryInfo?.fee ?? 0;
  const total = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        items,
        deliveryInfo,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        setDeliveryInfo,
        totalItems,
        subtotal,
        total,
        getItemTotal: calcItemTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
