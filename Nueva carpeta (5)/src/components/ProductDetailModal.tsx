import { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, ShieldCheck, Star, Truck, X } from 'lucide-react';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const effectivePrice = Math.max(
    1,
    product.price + (activeVariant?.priceDelta ?? 0)
  );

  const handleAdd = () => {
    if (!activeVariant) return;
    onAddToCart(product, activeVariant.id, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-zinc-950/55 backdrop-blur-[2px] p-0 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl border border-zinc-200 grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del producto"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-lg bg-white/95 border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Product Gallery */}
        <div className="md:col-span-6 bg-zinc-100 flex flex-col justify-between p-5 sm:p-6">
          <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-white">
            <ResilientImage
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              fallbackLabel={product.name}
            />
          </div>

          <div className="mt-4 pt-4 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-600">
            <span className="font-mono">SKU: {product.sku}</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-zinc-900 text-zinc-900" />
              {product.rating.toFixed(1)} · {product.reviewCount} reseñas
            </span>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              {product.category} · {product.brand}
            </p>

            <h2
              id="pdp-title"
              className="font-display text-2xl font-semibold text-zinc-950 leading-tight text-balance pr-8"
            >
              {product.name}
            </h2>

            <div className="flex items-baseline gap-3">
              <span className="font-mono text-2xl font-semibold text-zinc-950 tabular-nums">
                ${effectivePrice.toFixed(2)}
              </span>
              {product.originalPrice && (activeVariant?.priceDelta ?? 0) === 0 && (
                <span className="font-mono text-sm text-zinc-400 line-through tabular-nums">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
              <Check className="w-4 h-4 shrink-0" />
              <span>
                En stock ({activeVariant?.stock ?? 0} disponibles) · Despacho en 24–48h
              </span>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed">
              {product.description}
            </p>

            {/* Variant Selector */}
            <div className="pt-2 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-zinc-900">
                  {product.variantLabel}
                </span>
                <span className="text-zinc-500">{activeVariant?.label}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const isSelected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-zinc-950 bg-zinc-950 text-white'
                          : 'border-zinc-300 bg-white text-zinc-800 hover:border-zinc-950'
                      }`}
                    >
                      {variant.swatchHex && (
                        <span
                          className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                          style={{ backgroundColor: variant.swatchHex }}
                        />
                      )}
                      <span>{variant.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specs List */}
            <ul className="pt-2 border-t border-zinc-100 space-y-1.5 text-xs text-zinc-600">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-zinc-400">
                    —
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Purchase Controls */}
          <div className="pt-4 border-t border-zinc-200 space-y-3">
            <div className="flex items-center gap-3">
              {/* Quantity Stepper */}
              <div className="inline-flex items-center border border-zinc-300 rounded-lg h-11">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="w-10 h-full flex items-center justify-center text-zinc-700 hover:text-zinc-950 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-sm tabular-nums text-zinc-950">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(activeVariant?.stock ?? 10, q + 1))
                  }
                  aria-label="Aumentar cantidad"
                  className="w-10 h-full flex items-center justify-center text-zinc-700 hover:text-zinc-950 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Primary Add CTA */}
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 h-11 px-5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                  addedFeedback
                    ? 'bg-emerald-700 text-white'
                    : 'bg-zinc-950 text-white hover:bg-zinc-800'
                }`}
              >
                {addedFeedback
                  ? 'Agregado a tu bolsa'
                  : `Agregar a la bolsa — $${(effectivePrice * quantity).toFixed(2)}`}
              </button>

              {/* Wishlist Toggle */}
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                className="w-11 h-11 rounded-lg border border-zinc-300 flex items-center justify-center text-zinc-700 hover:border-zinc-950 transition-colors shrink-0 cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-rose-600 text-rose-600' : ''
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" />
                Envío gratis desde $49.00
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Pago contra entrega disponible
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
