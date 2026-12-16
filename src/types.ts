export type CategoryId = 'all' | 'bags' | 'rtw' | 'scent' | 'capsule';

export type MaterialGroup = 'calfskin' | 'nappa' | 'textile' | 'botanical' | 'raffia';

export type ProductBadge = 'NEW' | 'HOT' | 'LIMITED';

export type ViewRoute = 'home' | 'catalog' | 'product' | 'wishlist' | 'cart' | 'member';

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  materialGroup: MaterialGroup;
  price: number;
  badge?: ProductBadge;
  featuredOnHome?: boolean;
  image: string;
  fallbackImage: string;
  colors: ColorSwatch[];
  sizes: string[];
  description: string;
  craftsmanship: string;
  dimensions: string;
  origin: string;
}

export interface CartItem {
  id: string;
  productId: string;
  colorName: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  recipientName: string;
  phone: string;
  email: string;
  deliveryMethod: 'courier' | 'boutique';
  addressOrBoutique: string;
  paymentMethod: 'card' | 'apple_pay' | 'boutique_pay';
  giftWrap: boolean;
  giftNote: string;
  items: Array<{
    productId: string;
    name: string;
    subtitle: string;
    colorName: string;
    size: string;
    quantity: number;
    unitPrice: number;
    image: string;
    fallbackImage: string;
  }>;
  total: number;
}

export interface ClientProfile {
  name: string;
  email: string;
  phone: string;
  preferredBoutique: string;
}

export interface BoutiqueAppointment {
  id: string;
  boutique: string;
  date: string;
  timeSlot: string;
  service: string;
  note: string;
}
