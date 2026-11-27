export type CategoryId =
  | 'Todos'
  | 'Ropa'
  | 'Maquillaje'
  | 'LEGO'
  | 'Hot Wheels'
  | 'Accesorios';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface ProductVariant {
  id: string;
  label: string;
  swatchHex?: string;
  stock: number;
  priceDelta?: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: Exclude<CategoryId, 'Todos'>;
  price: number;
  originalPrice?: number;
  tag?: string;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  details: string[];
  variantLabel: string;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface ConfirmedOrder {
  orderNumber: string;
  dateIso: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: 'cod' | 'card';
  items: {
    name: string;
    variant: string;
    quantity: number;
    unitPrice: number;
  }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}
