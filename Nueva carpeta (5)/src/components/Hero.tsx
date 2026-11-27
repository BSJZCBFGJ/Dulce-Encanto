import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  wishlistCount: number;
  onExploreCatalog: () => void;
  onShowWishlist: () => void;
}

const TRUST_METRICS = [
  { label: 'Despacho garantizado', value: '24–48 horas' },
  { label: 'Envío sin costo', value: 'Desde $49.00' },
  { label: 'Métodos de pago', value: 'Tarjeta o contra entrega' },
  { label: 'Garantía KORA', value: 'Cambios en 30 días' },
];

export function Hero({
  wishlistCount,
  onExploreCatalog,
  onShowWishlist,
}: HeroProps) {
  return (
    <section id="inicio" className="border-b border-zinc-200 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                Curaduría Multi-Categoría · Colección 2026
              </p>
              <h1 className="font-display text-[clamp(2.25rem,3.6vw,3.35rem)] font-semibold leading-[1.08] tracking-tight text-zinc-950 text-balance">
                Moda, belleza y coleccionables en un solo lugar.
              </h1>
              <p className="text-base text-zinc-600 leading-relaxed max-w-[48ch]">
                Combina prendas de temporada, maquillaje editorial, sets de construcción LEGO y autos Hot Wheels a escala en un único pedido directo a tu puerta.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2 bg-zinc-950 text-white px-6 py-3 text-sm font-medium rounded-lg hover:bg-zinc-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explorar catálogo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onShowWishlist}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-zinc-800 border border-zinc-300 rounded-lg hover:border-zinc-950 hover:text-zinc-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Favoritos</span>
                <span className="font-mono tabular-nums text-xs text-zinc-500">
                  ({wishlistCount})
                </span>
              </button>
            </div>
          </div>

          {/* Visual Showcase Column */}
          <div className="lg:col-span-7 relative rounded-xl overflow-hidden bg-zinc-100 min-h-[260px] lg:min-h-[420px]">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Curaduría editorial KORA con ropa streetwear, cosméticos de vidrio, auto a escala y bloques coleccionables"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
              fallbackLabel="Colección Editorial KORA"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
              <p className="text-sm font-medium">
                Selección 01 · Ropa, Maquillaje, LEGO y Hot Wheels
              </p>
              <span className="hidden sm:inline font-mono text-xs tabular-nums text-zinc-200">
                8 lanzamientos activos
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Proof Strip */}
      <div className="border-t border-zinc-200 bg-zinc-50/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="py-4 px-2 sm:px-5 first:pl-0">
              <p className="text-xs text-zinc-500">{metric.label}</p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-950 tabular-nums">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
