import { CategoryId, ViewRoute } from '../types';

interface BottomNavProps {
  currentView: ViewRoute;
  cartCount: number;
  onNavigate: (view: ViewRoute, category?: CategoryId) => void;
}

export function BottomNav({ currentView, cartCount, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="應用程式導覽"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1 grid grid-cols-4 items-center"
    >
      <button
        type="button"
        onClick={() => onNavigate('home', 'all')}
        aria-current={currentView === 'home' ? 'page' : undefined}
        className={`flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] cursor-pointer transition-colors ${
          currentView === 'home'
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-primary'
        }`}
      >
        <span
          className={`material-symbols-outlined text-[22px] ${
            currentView === 'home' ? 'material-symbols-filled' : ''
          }`}
        >
          home
        </span>
        <span className="font-label text-[10px] leading-[14px] tracking-[0.8px] font-bold">
          首頁
        </span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('catalog', 'all')}
        aria-current={currentView === 'catalog' ? 'page' : undefined}
        className={`flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] cursor-pointer transition-colors ${
          currentView === 'catalog'
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-primary'
        }`}
      >
        <span
          className={`material-symbols-outlined text-[22px] ${
            currentView === 'catalog' ? 'material-symbols-filled' : ''
          }`}
        >
          category
        </span>
        <span className="font-label text-[10px] leading-[14px] tracking-[0.8px] font-bold">
          分類
        </span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('cart')}
        aria-current={currentView === 'cart' ? 'page' : undefined}
        className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] cursor-pointer transition-colors ${
          currentView === 'cart'
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-primary'
        }`}
      >
        <span
          className={`material-symbols-outlined text-[22px] ${
            currentView === 'cart' ? 'material-symbols-filled' : ''
          }`}
        >
          shopping_bag
        </span>
        <span className="font-label text-[10px] leading-[14px] tracking-[0.8px] font-bold">
          購物袋
        </span>
        {cartCount > 0 && (
          <span className="absolute top-0.5 right-4 min-w-[16px] h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-[10px] leading-[14px] font-bold flex items-center justify-center tabular-nums">
            {cartCount}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={() => onNavigate('member')}
        aria-current={currentView === 'member' ? 'page' : undefined}
        className={`flex flex-col items-center justify-center gap-0.5 py-1.5 min-h-[44px] cursor-pointer transition-colors ${
          currentView === 'member'
            ? 'text-light-primary'
            : 'text-light-on-surface-variant hover:text-light-primary'
        }`}
      >
        <span
          className={`material-symbols-outlined text-[22px] ${
            currentView === 'member' ? 'material-symbols-filled' : ''
          }`}
        >
          person
        </span>
        <span className="font-label text-[10px] leading-[14px] tracking-[0.8px] font-bold">
          會員
        </span>
      </button>
    </nav>
  );
}
