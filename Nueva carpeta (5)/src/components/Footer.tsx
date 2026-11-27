import { CategoryId } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onOpenCart: () => void;
}

const FOOTER_CATEGORIES: CategoryId[] = [
  'Ropa',
  'Maquillaje',
  'LEGO',
  'Hot Wheels',
  'Accesorios',
];

export function Footer({ onSelectCategory, onOpenCart }: FooterProps) {
  const handleCategoryJump = (category: CategoryId) => {
    onSelectCategory(category);
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-zinc-800">
          <div className="space-y-3">
            <span className="font-display text-xl font-bold tracking-tight text-white">
              KORA
            </span>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-[30ch]">
              Tienda en línea multi-categoría con curaduría en moda, belleza, sets de construcción y autos de colección.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Categorías
            </p>
            <ul className="space-y-2 text-sm">
              {FOOTER_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump(category)}
                    className="text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Compra Segura
            </p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>Envío gratis desde $49.00</li>
              <li>Pago contra entrega o tarjeta</li>
              <li>Devoluciones en 30 días</li>
              <li>Cupón KORA10 (-10%)</li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Tu Pedido
            </p>
            <p className="text-sm text-zinc-400">
              Revisa tus artículos seleccionados y finaliza tu compra cuando quieras.
            </p>
            <button
              type="button"
              onClick={onOpenCart}
              className="mt-1 inline-flex items-center px-4 py-2 text-xs font-medium bg-white text-zinc-950 rounded-lg hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              Abrir bolsa de compras
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} KORA Storefront. Todos los derechos reservados.</p>
          <p>Precios expresados en USD · Atención al cliente en español</p>
        </div>
      </div>
    </footer>
  );
}
