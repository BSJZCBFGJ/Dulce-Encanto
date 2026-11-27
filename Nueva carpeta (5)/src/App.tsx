import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { EditorialStorySection } from './components/EditorialStorySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS } from './data/products';
import { CartItem, CategoryId, ConfirmedOrder, Product, SortOption } from './types/store';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlyWishlist, setOnlyWishlist] = useState<boolean>(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>('kora_wishlist_v1', [])
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>('kora_cart_v1', [])
  );
  const [lastOrder, setLastOrder] = useState<ConfirmedOrder | null>(() =>
    loadFromStorage<ConfirmedOrder | null>('kora_last_order_v1', null)
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem('kora_wishlist_v1', JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('kora_cart_v1', JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (lastOrder) {
        window.localStorage.setItem('kora_last_order_v1', JSON.stringify(lastOrder));
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [lastOrder]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'Todos' && product.category !== activeCategory) {
        return false;
      }
      if (onlyWishlist && !wishlistIds.includes(product.id)) {
        return false;
      }
      if (query) {
        const haystack = `${product.name} ${product.brand} ${product.category} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [activeCategory, onlyWishlist, searchQuery, sortBy, wishlistIds]);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    variantId: string,
    quantity = 1
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variantId
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId: product.id, variantId, quantity }];
    });
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const handleSelectCategory = (category: CategoryId) => {
    setActiveCategory(category);
    setOnlyWishlist(false);
  };

  const handleScrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleShowWishlistFromHero = () => {
    setActiveCategory('Todos');
    setOnlyWishlist(true);
    handleScrollToCatalog();
  };

  const handleResetFilters = () => {
    setActiveCategory('Todos');
    setSearchQuery('');
    setOnlyWishlist(false);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      <Header
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero
          wishlistCount={wishlistIds.length}
          onExploreCatalog={handleScrollToCatalog}
          onShowWishlist={handleShowWishlistFromHero}
        />

        <CatalogSection
          products={filteredProducts}
          totalCatalogCount={PRODUCTS.length}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onlyWishlist={onlyWishlist}
          onToggleOnlyWishlist={() => setOnlyWishlist((prev) => !prev)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onOpenDetail={(product) => setSelectedProduct(product)}
          onQuickAdd={(product, variantId) => handleAddToCart(product, variantId, 1)}
          onResetFilters={handleResetFilters}
        />

        <EditorialStorySection />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={
          selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        lastOrder={lastOrder}
        onOrderConfirmed={(order) => setLastOrder(order)}
      />
    </div>
  );
}
