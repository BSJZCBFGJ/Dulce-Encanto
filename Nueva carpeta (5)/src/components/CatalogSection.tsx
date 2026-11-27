import { Heart, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { CategoryId, Product, SortOption } from '../types/store';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  totalCatalogCount: number;
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onlyWishlist: boolean;
  onToggleOnlyWishlist: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product) => void;
  onQuickAdd: (product: Product, variantId: string) => void;
  onResetFilters: () => void;
}

export function CatalogSection({
  products,
  totalCatalogCount,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onlyWishlist,
  onToggleOnlyWishlist,
  wishlistIds,
  onToggleWishlist,
  onOpenDetail,
  onQuickAdd,
  onResetFilters,
}: CatalogSectionProps) {
  return (
    <section id="catalogo" className="py-12 lg:py-16 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-zinc-200">
          <div>
            <p className="text-xs font-medium text-zinc-500">Catálogo Completo</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
              Explora por categoría
            </h2>
          </div>
          <p className="text-sm text-zinc-500 tabular-nums">
            Mostrando {products.length} de {totalCatalogCount} artículos disponibles
          </p>
        </div>

        {/* Interactive Toolbar */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar por categoría"
            className="flex items-center gap-1.5 p-1 bg-zinc-100 rounded-lg overflow-x-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search, Wishlist Toggle & Sort */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar labial, blazer, LEGO, Hot Wheels..."
                aria-label="Buscar productos"
                className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-950 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleOnlyWishlist}
              aria-pressed={onlyWishlist}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyWishlist
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-white border-zinc-300 text-zinc-700 hover:border-zinc-950'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  onlyWishlist ? 'fill-rose-600 text-rose-600' : ''
                }`}
              />
              <span>Favoritos ({wishlistIds.length})</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Ordenar productos"
              className="px-3 py-2 text-xs font-medium bg-white border border-zinc-300 rounded-lg text-zinc-800 focus:outline-none focus:border-zinc-950 cursor-pointer"
            >
              <option value="featured">Orden: Destacados</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="rating">Mejor valorados</option>
            </select>
          </div>
        </div>

        {/* Uniform Product Grid */}
        {products.length === 0 ? (
          <div className="my-8 py-16 px-6 border border-zinc-200 rounded-xl bg-zinc-50 text-center">
            <p className="font-display text-lg font-semibold text-zinc-950">
              No encontramos artículos con estos filtros
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              Prueba otra categoría o limpia la búsqueda actual para ver todo el catálogo.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 px-5 py-2.5 text-sm font-medium bg-zinc-950 text-white rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Mostrar todos los productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onOpenDetail={onOpenDetail}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
