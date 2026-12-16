import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { BOUTIQUES, PRODUCTS } from './data/products';
import {
  BoutiqueAppointment,
  CartItem,
  CategoryId,
  ClientProfile,
  OrderRecord,
  Product,
  ViewRoute,
} from './types';
import { CartCheckoutView } from './views/CartCheckoutView';
import { CatalogView } from './views/CatalogView';
import { HomeView } from './views/HomeView';
import { MemberView } from './views/MemberView';
import { ProductDetailView } from './views/ProductDetailView';
import { WishlistView } from './views/WishlistView';

const WISHLIST_KEY = 'loewe_wishlist_ids';
const CART_KEY = 'loewe_cart_items';
const ORDERS_KEY = 'loewe_orders';
const PROFILE_KEY = 'loewe_profile';
const APPOINTMENTS_KEY = 'loewe_appointments';

const DEFAULT_WISHLIST = ['puzzle-small', 'flamenco-clutch'];

const DEFAULT_CART: CartItem[] = [
  {
    id: 'puzzle-small__暖沙焦糖__小號 Small',
    productId: 'puzzle-small',
    colorName: '暖沙焦糖',
    colorHex: '#C07A4B',
    size: '小號 Small',
    quantity: 1,
  },
  {
    id: '001-woman__琥珀透明瓶身__100ml',
    productId: '001-woman',
    colorName: '琥珀透明瓶身',
    colorHex: '#D2A262',
    size: '100ml',
    quantity: 1,
  },
];

const DEFAULT_PROFILE: ClientProfile = {
  name: '林品妍',
  email: 'pinyen.lin@example.com',
  phone: '0912-345-678',
  preferredBoutique: BOUTIQUES[0],
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // ignore storage errors
  }
  return fallback;
}

function writeStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewRoute>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_KEY, DEFAULT_WISHLIST)
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_KEY, DEFAULT_CART)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(ORDERS_KEY, [])
  );
  const [clientProfile, setClientProfile] = useState<ClientProfile>(() =>
    readStorage<ClientProfile>(PROFILE_KEY, DEFAULT_PROFILE)
  );
  const [appointments, setAppointments] = useState<BoutiqueAppointment[]>(() =>
    readStorage<BoutiqueAppointment[]>(APPOINTMENTS_KEY, [])
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2400);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    writeStorage(WISHLIST_KEY, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    writeStorage(CART_KEY, cartItems);
  }, [cartItems]);

  useEffect(() => {
    writeStorage(ORDERS_KEY, orders);
  }, [orders]);

  useEffect(() => {
    writeStorage(PROFILE_KEY, clientProfile);
  }, [clientProfile]);

  useEffect(() => {
    writeStorage(APPOINTMENTS_KEY, appointments);
  }, [appointments]);

  const navigateTo = useCallback((view: ViewRoute, category?: CategoryId) => {
    setCurrentView(view);
    if (category !== undefined) {
      setActiveCategory(category);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectProduct = useCallback((product: Product) => {
    setSelectedProductId(product.id);
    setCurrentView('product');
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleFavorite = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? '已從收藏清單移除' : '已加入我的收藏');
        return next;
      });
    },
    [showToast]
  );

  const handleAddToCart = useCallback(
    (product: Product, colorName: string, colorHex: string, size: string, quantity: number) => {
      const itemId = `${product.id}__${colorName}__${size}`;
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === itemId);
        if (existing) {
          return prev.map((i) =>
            i.id === itemId ? { ...i, quantity: Math.min(10, i.quantity + quantity) } : i
          );
        }
        return [
          ...prev,
          {
            id: itemId,
            productId: product.id,
            colorName,
            colorHex,
            size,
            quantity,
          },
        ];
      });
      showToast(`已將 ${product.name} 加入購物袋`);
    },
    [showToast]
  );

  const handleMoveToCart = useCallback(
    (product: Product) => {
      const defaultColor = product.colors[0] || { name: '經典原色', hex: '#C07A4B' };
      const defaultSize = product.sizes[0] || '標準款';
      handleAddToCart(product, defaultColor.name, defaultColor.hex, defaultSize, 1);
    },
    [handleAddToCart]
  );

  const handleUpdateCartQty = useCallback((cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  }, []);

  const handlePlaceOrder = useCallback(
    (orderPayload: Omit<OrderRecord, 'orderNumber' | 'createdAt'>): OrderRecord => {
      const orderNum = `LW-2026-${String(1042 + orders.length).padStart(4, '0')}`;
      const newOrder: OrderRecord = {
        ...orderPayload,
        orderNumber: orderNum,
        createdAt: new Date().toLocaleDateString('zh-TW', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        }),
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCartItems([]);
      return newOrder;
    },
    [orders.length]
  );

  const handleBookAppointment = useCallback(
    (appt: Omit<BoutiqueAppointment, 'id'>) => {
      const newAppt: BoutiqueAppointment = {
        ...appt,
        id: `appt-${Date.now()}`,
      };
      setAppointments((prev) => [newAppt, ...prev]);
      showToast('已成功登記專櫃鑑賞預約');
    },
    [showToast]
  );

  const handleSearchChange = useCallback(
    (q: string) => {
      setSearchQuery(q);
      if (q.trim().length > 0 && currentView !== 'home' && currentView !== 'catalog') {
        setCurrentView('catalog');
      }
    },
    [currentView]
  );

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        currentView={currentView}
        activeCategory={activeCategory}
        wishlistCount={wishlistIds.length}
        cartCount={totalBagCount}
        searchOpen={searchOpen}
        searchQuery={searchQuery}
        onToggleSearch={() => setSearchOpen((o) => !o)}
        onCloseSearch={() => setSearchOpen(false)}
        onSearchChange={handleSearchChange}
        onNavigate={navigateTo}
      />

      <main className="flex-1 pb-24 md:pb-16">
        {currentView === 'home' && (
          <HomeView
            products={PRODUCTS}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            wishlistIds={wishlistIds}
            onCategoryChange={setActiveCategory}
            onClearSearch={() => setSearchQuery('')}
            onToggleFavorite={handleToggleFavorite}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'catalog' && (
          <CatalogView
            products={PRODUCTS}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            wishlistIds={wishlistIds}
            onCategoryChange={setActiveCategory}
            onClearSearch={() => setSearchQuery('')}
            onToggleFavorite={handleToggleFavorite}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            allProducts={PRODUCTS}
            isFavorite={wishlistIds.includes(selectedProduct.id)}
            wishlistIds={wishlistIds}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'wishlist' && (
          <WishlistView
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onToggleFavorite={handleToggleFavorite}
            onMoveToCart={handleMoveToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'cart' && (
          <CartCheckoutView
            cartItems={cartItems}
            products={PRODUCTS}
            clientProfile={clientProfile}
            onUpdateQuantity={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            onSelectProduct={handleSelectProduct}
            onNavigate={navigateTo}
          />
        )}

        {currentView === 'member' && (
          <MemberView
            profile={clientProfile}
            orders={orders}
            appointments={appointments}
            onSaveProfile={(p) => {
              setClientProfile(p);
              showToast('貴賓資料已更新');
            }}
            onBookAppointment={handleBookAppointment}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Quiet Editorial Footer (Desktop & below content) */}
      <footer className="hidden md:block border-t border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-8 py-8 flex flex-wrap items-center justify-between gap-4 text-[12px] text-light-on-surface-variant">
          <div className="flex items-center gap-4">
            <span className="font-headline text-[18px] tracking-widest font-semibold text-light-on-surface">
              LOEWE
            </span>
            <span>© 2026 LOEWE 線上精品店 · Madrid 1846</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigateTo('catalog', 'bags')}
              className="hover:text-light-primary cursor-pointer"
            >
              經典包款
            </button>
            <button
              type="button"
              onClick={() => navigateTo('catalog', 'scent')}
              className="hover:text-light-primary cursor-pointer"
            >
              香氛居家
            </button>
            <button
              type="button"
              onClick={() => navigateTo('wishlist')}
              className="hover:text-light-primary cursor-pointer"
            >
              我的收藏
            </button>
            <button
              type="button"
              onClick={() => navigateTo('member')}
              className="hover:text-light-primary cursor-pointer"
            >
              專櫃預約
            </button>
          </div>
        </div>
      </footer>

      {/* Subtle Floating Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-[2px] bg-light-inverse-surface text-light-inverse-on-surface font-body text-[13px] shadow-md whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      <BottomNav
        currentView={currentView}
        cartCount={totalBagCount}
        onNavigate={navigateTo}
      />
    </div>
  );
}
