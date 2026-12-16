import { useEffect, useRef } from 'react';
import { CategoryId, ViewRoute } from '../types';

interface HeaderProps {
  currentView: ViewRoute;
  activeCategory: CategoryId;
  wishlistCount: number;
  cartCount: number;
  searchOpen: boolean;
  searchQuery: string;
  onToggleSearch: () => void;
  onCloseSearch: () => void;
  onSearchChange: (q: string) => void;
  onNavigate: (view: ViewRoute, category?: CategoryId) => void;
}

export function Header({
  currentView,
  activeCategory,
  wishlistCount,
  cartCount,
  searchOpen,
  searchQuery,
  onToggleSearch,
  onCloseSearch,
  onSearchChange,
  onNavigate,
}: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        onCloseSearch();
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) {
        onCloseSearch();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [searchOpen, onCloseSearch]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 md:py-3 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home', 'all')}
            className="font-headline text-[22px] leading-[28px] tracking-widest text-light-on-surface font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            LOEWE
          </button>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="主導覽列"
            className="hidden md:flex items-center gap-7 font-body text-[14px] text-light-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onNavigate('home', 'all')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer hover:text-light-primary ${
                currentView === 'home'
                  ? 'text-light-primary font-bold border-b border-light-primary'
                  : ''
              }`}
            >
              新品首頁
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog', 'all')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer hover:text-light-primary ${
                currentView === 'catalog' && activeCategory === 'all'
                  ? 'text-light-primary font-bold border-b border-light-primary'
                  : ''
              }`}
            >
              全系列目錄
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog', 'bags')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer hover:text-light-primary ${
                currentView === 'catalog' && activeCategory === 'bags'
                  ? 'text-light-primary font-bold border-b border-light-primary'
                  : ''
              }`}
            >
              經典包款
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog', 'scent')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer hover:text-light-primary ${
                currentView === 'catalog' && activeCategory === 'scent'
                  ? 'text-light-primary font-bold border-b border-light-primary'
                  : ''
              }`}
            >
              香氛居家
            </button>
            <button
              type="button"
              onClick={() => onNavigate('member')}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer hover:text-light-primary ${
                currentView === 'member'
                  ? 'text-light-primary font-bold border-b border-light-primary'
                  : ''
              }`}
            >
              會員中心
            </button>
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-1 md:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSearch}
              aria-label="搜尋商品"
              aria-expanded={searchOpen}
              aria-controls="search-bar-panel"
              className="inline-flex items-center justify-center w-11 h-11 md:w-10 md:h-10 rounded-[2px] text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-120 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-[20px]">search</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('wishlist')}
              aria-label="我的收藏"
              className={`relative inline-flex items-center justify-center w-11 h-11 md:w-10 md:h-10 rounded-[2px] hover:bg-light-surface-container-low transition-colors duration-120 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary ${
                currentView === 'wishlist' ? 'text-light-primary' : 'text-light-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  currentView === 'wishlist' ? 'material-symbols-filled' : ''
                }`}
              >
                favorite
              </span>
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-[10px] leading-[14px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Primary Bag CTA on Desktop */}
            <button
              type="button"
              onClick={() => onNavigate('cart')}
              className="hidden md:inline-flex items-center gap-2 ml-2 px-4 py-2 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[13px] tracking-[0.6px] font-bold hover:bg-light-primary-container transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
              <span>購物袋</span>
              <span className="font-mono text-[12px] tabular-nums">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Input Panel */}
        {searchOpen && (
          <div id="search-bar-panel" className="flex items-center gap-2 pb-1">
            <div className="relative flex-1 flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3"
              >
                search
              </span>
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="搜尋 LOEWE 商品、品牌或分類..."
                aria-label="搜尋商品關鍵字"
                className="w-full pl-9 pr-9 py-2 rounded-[2px] bg-light-surface-container-low border border-light-outline-variant font-body text-[14px] text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
              />
              {searchQuery.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    inputRef.current?.focus();
                  }}
                  aria-label="清除搜尋內容"
                  className="absolute right-2 w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">cancel</span>
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={onCloseSearch}
              aria-label="關閉搜尋"
              className="inline-flex items-center justify-center px-3 py-2 rounded-[2px] font-label text-[12px] tracking-[0.8px] font-bold text-light-primary hover:bg-light-surface-container-low whitespace-nowrap shrink-0 cursor-pointer"
            >
              關閉
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
