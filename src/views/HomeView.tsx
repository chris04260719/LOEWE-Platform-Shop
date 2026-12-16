import { CATEGORIES, HERO_CAMPAIGN } from '../data/products';
import { CategoryId, Product, ViewRoute } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';

interface HomeViewProps {
  products: Product[];
  activeCategory: CategoryId;
  searchQuery: string;
  wishlistIds: string[];
  onCategoryChange: (cat: CategoryId) => void;
  onClearSearch: () => void;
  onToggleFavorite: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewRoute, category?: CategoryId) => void;
}

export function HomeView({
  products,
  activeCategory,
  searchQuery,
  wishlistIds,
  onCategoryChange,
  onClearSearch,
  onToggleFavorite,
  onSelectProduct,
  onNavigate,
}: HomeViewProps) {
  const q = searchQuery.trim().toLowerCase();
  const isSearching = q.length > 0;

  // On default "all" without search, highlight the 6 Stitch featured products; when filtering or searching, match across all 24
  const sourcePool =
    !isSearching && activeCategory === 'all'
      ? products.filter((p) => p.featuredOnHome)
      : products;

  const filteredProducts = sourcePool.filter((product) => {
    const matchesCat = activeCategory === 'all' || product.category === activeCategory;
    if (!matchesCat) return false;
    if (!q) return true;
    const catMeta = CATEGORIES.find((c) => c.id === product.category);
    const searchable = `loewe ${product.name} ${product.subtitle} ${product.description} ${product.category} ${catMeta?.keywords ?? ''}`.toLowerCase();
    return searchable.includes(q);
  });

  const heroFeaturedProduct =
    products.find((p) => p.id === HERO_CAMPAIGN.featuredProductId) || products[0];

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      {/* Hero Campaign Gallery Banner (Hidden during active search, matching Stitch JS behavior) */}
      {!isSearching && (
        <section
          aria-label="2026 秋冬形象特輯"
          className="bg-light-surface-container-lowest border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-12 lg:items-stretch">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:col-span-7 lg:min-h-[460px] w-full bg-light-surface-container-low overflow-hidden">
              <ProductImage
                src={HERO_CAMPAIGN.image}
                fallbackSrc={HERO_CAMPAIGN.fallbackImage}
                alt={HERO_CAMPAIGN.alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-4 md:px-10 py-6 lg:py-12 lg:col-span-5 flex flex-col justify-center gap-3 md:gap-4">
              <span className="font-label text-[11px] leading-[16px] tracking-[0.8px] font-bold uppercase text-light-secondary">
                {HERO_CAMPAIGN.seasonLabel}
              </span>
              <h1 className="font-headline text-[32px] leading-[36px] md:text-[44px] md:leading-[48px] tracking-[-0.25px] md:tracking-[-0.5px] font-semibold text-light-on-surface text-balance">
                {HERO_CAMPAIGN.title}
              </h1>
              <p className="font-body text-[14px] leading-[21px] md:text-[16px] md:leading-[24px] text-light-on-surface-variant text-pretty max-w-prose">
                {HERO_CAMPAIGN.description}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('catalog', 'all')}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[13px] leading-[18px] tracking-[0.6px] font-bold hover:bg-light-primary-container transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  探索全系列
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(heroFeaturedProduct)}
                  className="inline-flex items-center justify-center px-4 py-3 rounded-[2px] bg-light-surface-container-lowest text-light-primary border border-light-primary font-label text-[13px] leading-[18px] tracking-[0.6px] font-bold hover:bg-light-surface-container-low transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  鑑賞主推包款
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* NEW PRODUCTS + SELECT FILTER Header */}
      <section className={`max-w-7xl w-full mx-auto px-4 md:px-8 flex flex-col gap-4 ${isSearching ? 'pt-6' : ''}`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] leading-[16px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
              LOEWE BOUTIQUE
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] md:text-[36px] md:leading-[42px] tracking-[-0.15px] font-semibold text-light-on-surface">
              NEW PRODUCTS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('catalog', activeCategory)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[2px] bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-[11px] leading-[16px] tracking-[0.8px] font-bold hover:border-light-primary transition-colors duration-120 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              tune
            </span>
            <span>SELECT FILTER</span>
          </button>
        </div>

        {/* Horizontal Category Filter Buttons */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          role="tablist"
          aria-label="商品分類快速篩選"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-pressed={isSelected}
                onClick={() => onCategoryChange(cat.id)}
                className={`shrink-0 inline-flex items-center px-4 py-1.5 rounded-full border font-label text-[11px] leading-[16px] tracking-[0.8px] font-bold transition-colors duration-120 ease-out whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {isSearching && (
          <div className="flex items-center justify-between text-[13px] text-light-on-surface-variant border-b border-light-outline-variant pb-2">
            <span>
              搜尋「<strong className="text-light-on-surface">{searchQuery}</strong>」共找到{' '}
              <span className="font-mono tabular-nums font-medium text-light-on-surface">
                {filteredProducts.length}
              </span>{' '}
              件作品
            </span>
            <button
              type="button"
              onClick={onClearSearch}
              className="font-label text-[11px] tracking-[0.6px] font-bold text-light-primary hover:underline cursor-pointer"
            >
              清除條件
            </button>
          </div>
        )}

        {/* Product Grid: 2-Column Mobile, 3-Column Desktop */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={wishlistIds.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="py-10 px-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] flex flex-col items-center text-center gap-2">
            <span className="material-symbols-outlined text-[32px] text-light-on-surface-variant">
              search_off
            </span>
            <p className="font-title text-[15px] leading-[20px] font-bold text-light-on-surface">
              找不到符合條件的商品
            </p>
            <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              請嘗試其他關鍵字，或清除搜尋條件查看全部商品。
            </p>
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[11px] tracking-[0.8px] font-bold cursor-pointer"
            >
              清除搜尋
            </button>
          </div>
        )}

        <div className="pt-2">
          <button
            type="button"
            onClick={() => onNavigate('catalog', 'all')}
            className="w-full inline-flex items-center justify-center px-6 py-3 rounded-[2px] bg-light-surface-container-lowest text-light-primary border border-light-primary font-label text-[13px] leading-[18px] tracking-[0.6px] font-bold hover:bg-light-surface-container-low transition-colors duration-120 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            查看全部 {products.length} 件新品
          </button>
        </div>
      </section>

      {/* Craftsmanship & Boutique Services Section */}
      {!isSearching && (
        <section className="max-w-7xl w-full mx-auto px-4 md:px-8">
          <div className="border-t border-light-outline-variant pt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
                01. MADRID ATELIER
              </span>
              <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                1846 年創立的皮革世家
              </h3>
              <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                每只包款均於西班牙馬德里工坊精選頭層植鞣小牛皮與納帕羊皮，歷經數十道手工摺疊與邊緣塗油工序。
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
                02. COMPLIMENTARY DELIVERY
              </span>
              <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                精品專屬包裝與免運配送
              </h3>
              <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                所有線上訂購商品皆享有全台免費專人宅配或指定精品專櫃取貨，並附贈經典亞麻防塵袋與禮盒包裝。
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
                03. PRIVATE CLIENTELING
              </span>
              <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-light-on-surface">
                專櫃預約鑑賞與皮革護理
              </h3>
              <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                歡迎透過會員中心預約一對一精品鑑賞或免費皮革保養諮詢，由專屬顧問為您規劃造型與護理方案。
              </p>
              <button
                type="button"
                onClick={() => onNavigate('member')}
                className="self-start mt-1 font-label text-[12px] tracking-[0.6px] font-bold text-light-primary hover:underline cursor-pointer"
              >
                前往預約專櫃鑑賞 →
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
