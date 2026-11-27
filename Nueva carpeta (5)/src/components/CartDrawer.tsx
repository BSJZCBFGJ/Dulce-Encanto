import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CartItem, ConfirmedOrder } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  lastOrder: ConfirmedOrder | null;
  onOrderConfirmed: (order: ConfirmedOrder) => void;
}

type DrawerView = 'bag' | 'checkout' | 'confirmed';

const FREE_SHIPPING_THRESHOLD = 49;
const SHIPPING_COST = 6.9;

export function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  lastOrder,
  onOrderConfirmed,
}: CartDrawerProps) {
  const [view, setView] = useState<DrawerView>('bag');
  const [promoInput, setPromoInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');

  // Checkout Form State
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && cartItems.length > 0 && view === 'confirmed') {
      setView('bag');
    }
  }, [isOpen, cartItems.length, view]);

  if (!isOpen) return null;

  const resolvedItems = cartItems
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId);
      if (!product || !variant) return null;
      const unitPrice = Math.max(1, product.price + (variant.priceDelta ?? 0));
      return {
        ...item,
        product,
        variant,
        unitPrice,
        lineTotal: unitPrice * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = resolvedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const discount = appliedCoupon === 'KORA10' ? subtotal * 0.1 : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    discountedSubtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_COST;
  const total = discountedSubtotal + shipping;

  const missingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = promoInput.trim().toUpperCase();
    if (normalized === 'KORA10') {
      setAppliedCoupon('KORA10');
      setCouponError('');
    } else {
      setCouponError('Cupón inválido. Prueba con KORA10.');
    }
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Completa todos los campos de envío para confirmar tu pedido.');
      return;
    }

    const orderNum = `KR-${Math.floor(1000 + Math.random() * 9000)}`;
    const confirmed: ConfirmedOrder = {
      orderNumber: orderNum,
      dateIso: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      items: resolvedItems.map((i) => ({
        name: i.product.name,
        variant: i.variant.label,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      })),
      subtotal,
      discount,
      shipping,
      total,
    };

    onOrderConfirmed(confirmed);
    onClearCart();
    setFormError('');
    setView('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de compras"
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 h-16 border-b border-zinc-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            {view === 'checkout' && (
              <button
                type="button"
                onClick={() => setView('bag')}
                aria-label="Volver a la bolsa"
                className="p-1.5 -ml-1.5 text-zinc-600 hover:text-zinc-950 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-zinc-950">
              {view === 'bag' && `Tu bolsa (${resolvedItems.reduce((s, i) => s + i.quantity, 0)})`}
              {view === 'checkout' && 'Confirmar envío y pago'}
              {view === 'confirmed' && 'Comprobante de pedido'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar bolsa"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* View 1: Bag Items */}
        {view === 'bag' && (
          <>
            {resolvedItems.length > 0 && (
              <div className="px-6 py-3 bg-zinc-50 border-b border-zinc-200">
                <div className="flex items-center justify-between text-xs text-zinc-700 mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5" />
                    {missingForFreeShipping === 0
                      ? 'Tienes envío gratis desbloqueado'
                      : `Te faltan $${missingForFreeShipping.toFixed(2)} para envío gratis`}
                  </span>
                  <span className="font-mono tabular-nums">
                    {Math.min(
                      100,
                      Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
                    )}
                    %
                  </span>
                </div>
                <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-zinc-950 transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {resolvedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-zinc-300 stroke-[1.5] mb-3" />
                  <p className="font-display text-base font-semibold text-zinc-950">
                    Tu bolsa está vacía
                  </p>
                  <p className="mt-1 text-sm text-zinc-500 max-w-[28ch]">
                    Agrega ropa, maquillaje, sets LEGO o Hot Wheels para comenzar tu pedido.
                  </p>
                  {lastOrder && (
                    <button
                      type="button"
                      onClick={() => setView('confirmed')}
                      className="mt-5 px-4 py-2 text-xs font-medium border border-zinc-300 rounded-lg text-zinc-800 hover:border-zinc-950 cursor-pointer"
                    >
                      Ver último pedido ({lastOrder.orderNumber})
                    </button>
                  )}
                </div>
              ) : (
                resolvedItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex gap-4 pb-5 border-b border-zinc-100 last:border-b-0"
                  >
                    <div className="w-20 h-20 rounded-lg bg-zinc-100 overflow-hidden shrink-0">
                      <ResilientImage
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-medium text-zinc-950 leading-snug line-clamp-2">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.variantId)}
                            aria-label={`Eliminar ${item.product.name}`}
                            className="text-zinc-400 hover:text-rose-600 p-1 -mr-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {item.product.variantLabel}: {item.variant.label}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-zinc-200 rounded-md h-8">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.productId, item.variantId, -1)
                            }
                            aria-label="Restar unidad"
                            className="w-7 h-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center font-mono text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.productId, item.variantId, 1)
                            }
                            aria-label="Sumar unidad"
                            className="w-7 h-full flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-semibold text-zinc-950 tabular-nums">
                          ${item.lineTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {resolvedItems.length > 0 && (
              <div className="p-6 border-t border-zinc-200 bg-zinc-50/80 space-y-4 shrink-0">
                {/* Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Cupón de descuento (ej. KORA10)"
                    aria-label="Código promocional"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-xs font-medium border border-zinc-300 bg-white rounded-lg text-zinc-900 hover:border-zinc-950 cursor-pointer"
                  >
                    Aplicar
                  </button>
                </form>
                {couponError && (
                  <p className="text-xs text-rose-600">{couponError}</p>
                )}
                {appliedCoupon && (
                  <p className="text-xs text-emerald-700 font-medium">
                    Cupón {appliedCoupon} aplicado (-10%)
                  </p>
                )}

                {/* Totals */}
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Descuento (KORA10)</span>
                      <span className="font-mono tabular-nums">
                        -${discount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Envío</span>
                    <span className="font-mono tabular-nums">
                      {shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-zinc-200 flex justify-between font-semibold text-zinc-950">
                    <span>Total estimado</span>
                    <span className="font-mono text-base tabular-nums">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="w-full py-3 bg-zinc-950 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Continuar al pago
                </button>
              </div>
            )}
          </>
        )}

        {/* View 2: Checkout Form */}
        {view === 'checkout' && (
          <form
            onSubmit={handleConfirmOrder}
            className="flex-1 overflow-y-auto p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Método de pago
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3.5 text-left rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-zinc-950 bg-zinc-50'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <Truck className="w-4 h-4 mt-0.5 text-zinc-900 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-zinc-950">
                        Pago contra entrega
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Paga en efectivo o terminal móvil al recibir tu paquete.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3.5 text-left rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-zinc-950 bg-zinc-50'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 mt-0.5 text-zinc-900 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-zinc-950">
                        Tarjeta de débito o crédito
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Confirmación instantánea y despacho prioritario.
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Datos de entrega
                </p>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Sofía Ramírez"
                    className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="55 1234 5678"
                      className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Código postal
                    </label>
                    <input
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="06700"
                      className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Dirección completa (Calle, número, colonia y ciudad)
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Av. Álvaro Obregón 142, Int 4, Col. Roma"
                    className="w-full px-3 py-2 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950 resize-none"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-xs text-rose-600 font-medium">{formError}</p>
              )}
            </div>

            <div className="pt-4 border-t border-zinc-200 space-y-3">
              <div className="flex justify-between items-baseline text-sm font-semibold text-zinc-950">
                <span>Total a pagar</span>
                <span className="font-mono text-lg tabular-nums">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-zinc-950 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Confirmar pedido
              </button>
            </div>
          </form>
        )}

        {/* View 3: Order Confirmed Receipt */}
        {view === 'confirmed' && lastOrder && (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 font-medium text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Pedido {lastOrder.orderNumber} confirmado — Preparando envío</span>
                </div>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  Tu paquete saldrá de nuestro centro de distribución en las próximas 24 horas hacia {lastOrder.address} (CP {lastOrder.postalCode}).
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Resumen del recibo
                </p>
                <div className="border border-zinc-200 rounded-xl divide-y divide-zinc-100">
                  {lastOrder.items.map((item, idx) => (
                    <div
                      key={`${item.name}-${idx}`}
                      className="p-3.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-zinc-950 truncate">
                          {item.quantity}× {item.name}
                        </p>
                        <p className="text-zinc-500">{item.variant}</p>
                      </div>
                      <span className="font-mono tabular-nums text-zinc-900 shrink-0">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                  <div className="p-3.5 bg-zinc-50 flex items-center justify-between text-sm font-semibold text-zinc-950">
                    <span>
                      Total ({lastOrder.paymentMethod === 'cod' ? 'Contra entrega' : 'Tarjeta'})
                    </span>
                    <span className="font-mono tabular-nums">
                      ${lastOrder.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setView('bag');
                onClose();
              }}
              className="w-full py-3 bg-zinc-950 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Seguir comprando
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
