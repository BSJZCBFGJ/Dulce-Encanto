import { TESTIMONIALS } from '../data/products';

export function EditorialStorySection() {
  return (
    <section className="py-14 lg:py-20 bg-zinc-50 border-t border-zinc-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Brand Philosophy & Curation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-zinc-500">
              Por qué comprar en KORA
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 text-balance">
              Un solo envío para tu clóset, tocador y vitrina de colección.
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-zinc-600 leading-relaxed">
            <p>
              En lugar de pagar envíos separados en distintas tiendas para renovar tu ropa, reponer maquillaje o conseguir ese set LEGO y Hot Wheels de edición limitada, en KORA reunimos todas tus categorías favoritas bajo un mismo control de calidad.
            </p>
            <p>
              Cada artículo pasa por revisión física de empaque, tallaje y autenticidad antes de salir de almacén. Además, puedes combinar tu pedido para alcanzar el envío gratuito desde $49.00 y pagar al recibir en casa.
            </p>
          </div>
        </div>

        {/* Adjacent Verified Buyer Testimonials */}
        <div className="pt-8 border-t border-zinc-200">
          <p className="text-xs font-medium text-zinc-500 mb-6">
            Experiencias recientes de compradores verificados
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <p className="text-sm text-zinc-700 leading-relaxed">
                  “{review.quote}”
                </p>
                <footer className="pt-4 border-t border-zinc-100">
                  <p className="text-sm font-semibold text-zinc-950">
                    {review.name}
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {review.city} · {review.purchased}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
