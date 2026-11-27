import { useState } from 'react';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product) => void;
  onQuickAdd: (product: Product, variantId: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenDetail,
  onQuickAdd,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const defaultVariant = product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product, defaultVariant.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  return (
    <article className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      {/* Studio Image Area (~70% visual presence) */}
      <div
        onClick={() => onOpenDetail(product)}
        className="relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden cursor-pointer"
      >
        <ResilientImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          fallbackLabel={product.name}
        />

        {/* Maximum 1 subtle unboxed text tag */}
        {(product.tag || discountPct) && (
          <span className="absolute top-3 left-3 bg-white/95 text-zinc-950 text-[11px] font-medium px-2.5 py-1 rounded">
            {discountPct ? `-${discountPct}%` : product.tag}
          </span>
        )}

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? `Quitar ${product.name} de favoritos` : `Guardar ${product.name} en favoritos`}
          className="absolute top-2.5 right-2.5 w-10 h-10 rounded-lg bg-white/95 flex items-center justify-center text-zinc-700 hover:text-rose-600 transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-rose-600 text-rose-600' : ''
            }`}
          />
        </button>
      </div>

      {/* Clean Unboxed Metadata */}
      <div className="flex flex-col flex-1 p-4 sm:p-5 justify-between gap-4">
        <div
          onClick={() => onOpenDetail(product)}
          className="space-y-1.5 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
            <span className="uppercase tracking-wider truncate">
              {product.category} · {product.brand}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums shrink-0 text-zinc-700">
              <Star className="w-3 h-3 fill-zinc-900 text-zinc-900" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h3 className="font-display text-base font-semibold text-zinc-950 leading-snug line-clamp-2">
            {product.name}
          </h3>

          {/* Swatches or Variant Count */}
          <div className="pt-1 flex items-center gap-2 text-xs text-zinc-500">
            {product.variants.some((v) => v.swatchHex) ? (
              <div className="flex items-center gap-1.5">
                {product.variants.map((variant) =>
                  variant.swatchHex ? (
                    <span
                      key={variant.id}
                      title={variant.label}
                      className="w-3.5 h-3.5 rounded-full border border-zinc-300"
                      style={{ backgroundColor: variant.swatchHex }}
                    />
                  ) : null
                )}
                <span className="ml-1">{product.variants.length} opciones</span>
              </div>
            ) : (
              <span>
                {product.variantLabel}: {product.variants.map((v) => v.label.split(' ')[0]).join(' / ')}
              </span>
            )}
          </div>
        </div>

        {/* Baseline-aligned Price & Action */}
        <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[15px] font-semibold text-zinc-950 tabular-nums">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDetail(product)}
              className="px-3 py-2 text-xs font-medium text-zinc-700 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver detalle
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                justAdded
                  ? 'bg-emerald-700 text-white'
                  : 'bg-zinc-950 text-white hover:bg-zinc-800'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Agregado</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Agregar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
