import { useState, useMemo } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { SearchBar } from './components/SearchBar';
import { MenuSection } from './components/MenuSection';
import { CartBar } from './components/CartBar';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { menuItems, categories } from './data';
import { MenuItem } from './types';
import { FlameIcon } from './components/Icons';

function AppContent() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    let items = menuItems;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      );
    }

    if (activeCategory !== 'all') {
      items = items.filter((item) => item.category === activeCategory);
    }

    return items;
  }, [activeCategory, searchQuery]);

  const groupedItems = useMemo(() => {
    const groups: Record<string, typeof menuItems> = {};
    categories.forEach((cat) => {
      const catItems = filteredItems.filter((item) => item.category === cat.id);
      if (catItems.length > 0) {
        groups[cat.id] = catItems;
      }
    });
    return groups;
  }, [filteredItems]);

  const popularItems = useMemo(
    () => menuItems.filter((item) => item.popular),
    []
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header />
      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      <CategoryNav
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main className="max-w-3xl mx-auto py-4">
        {/* Popular section */}
        {activeCategory === 'all' && !searchQuery && (
          <section className="mb-6">
            <div className="flex items-center gap-2.5 mb-3 px-4">
              <div className="w-7 h-7 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                <FlameIcon className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Mais Pedidos</h2>
            </div>
            <div className="flex overflow-x-auto gap-3 px-4 pb-2 no-scrollbar">
              {popularItems.map((item) => (
                <button
                  key={item.id}
                  className="flex-shrink-0 w-40 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:shadow-md transition-shadow text-left"
                  onClick={() => setSelectedProduct(item)}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-24 object-cover"
                    loading="lazy"
                  />
                  <div className="p-2.5">
                    <h3 className="text-xs font-semibold text-gray-900 truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold text-orange-600 mt-0.5">
                      {item.price.toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Menu sections */}
        {Object.keys(groupedItems).length === 0 ? (
          <div className="text-center py-16 px-4">
            <svg className="w-14 h-14 mx-auto text-gray-300 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <p className="text-gray-500 font-medium">Nenhum item encontrado</p>
            <p className="text-gray-400 text-sm mt-1">Tente buscar por outro termo</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 text-orange-500 text-sm font-semibold hover:text-orange-600"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          Object.entries(groupedItems).map(([catId, items]) => (
            <MenuSection
              key={catId}
              categoryId={catId}
              items={items}
              onOpenProduct={setSelectedProduct}
            />
          ))
        )}
      </main>

      <CartBar onOpen={() => setCartOpen(true)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductModal item={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
