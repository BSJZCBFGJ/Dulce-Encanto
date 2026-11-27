import { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { CategoryId } from '../types/store';

interface HeaderProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: { label: string; category: CategoryId }[] = [
  { label: 'Todo', category: 'Todos' },
  { label: 'Ropa', category: 'Ropa' },
  { label: 'Maquillaje', category: 'Maquillaje' },
  { label: 'LEGO', category: 'LEGO' },
  { label: 'Hot Wheels', category: 'Hot Wheels' },
];

export function Header({
  activeCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [showBanner, setShowBanner] = useState(true);

  const handleNavClick = (category: CategoryId) => {
    onSelectCategory(category);
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {showBanner && (
        <div className="bg-zinc-950 text-zinc-100 text-xs h-9 px-4 flex items-center justify-center relative">
          <p className="truncate pr-8 text-center">
            Envío gratis en pedidos desde <span className="font-mono tabular-nums">$49.00</span> · Cupón{' '}
            <span className="font-mono font-semibold text-white">KORA10</span> para 10% adicional
          </p>
          <button
            type="button"
            onClick={() => setShowBanner(false)}
            aria-label="Cerrar aviso promocional"
            className="absolute right-3 p-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
          >
            KORA
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Categorías principales"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeCategory === item.category;
              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => handleNavClick(item.category)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-zinc-950 border-zinc-950'
                      : 'border-transparent hover:text-zinc-950 hover:border-zinc-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir bolsa de compras con ${cartCount} artículos`}
              className="inline-flex items-center gap-2 bg-zinc-950 text-white px-4 py-2 text-sm font-medium rounded-lg hover:bg-zinc-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Bolsa</span>
              <span className="font-mono tabular-nums text-xs bg-white/15 px-1.5 py-0.5 rounded">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
