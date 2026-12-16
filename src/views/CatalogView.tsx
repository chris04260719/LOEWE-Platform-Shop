import { useMemo, useState } from 'react';
import { CATEGORIES, MATERIAL_FILTERS } from '../data/products';
import { CategoryId, MaterialGroup, Product, ViewRoute } from '../types';
import { ProductCard } from '../components/ProductCard';

interface CatalogViewProps {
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

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';
type PriceRange = 'all' | 'under-30k' | '30k-90k' | 'over-90k';

export function CatalogView({
  products,
  activeCategory,
  searchQuery,
  wishlistIds,
  onCategoryChange,
  onClearSearch,
  onToggleFavorite,
  onSelectProduct,
  onNavigate,
}: CatalogViewProps) {
  const [materialFilter, setMaterialFilter] = useState<MaterialGroup | 'all'>('all');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (materialFilter !== 'all' && p.materialGroup !== materialFilter) return false;
      if (priceRange === 'under-30k' && p.price >= 30000) return false;
      if (priceRange === '30k-90k' && (p.price < 30000 || p.price > 90000)) return false;
      if (priceRange === 'over-90k' && p.price <= 90000) return false;
      if (q) {
        const catMeta = CATEGORIES.find((c) => c.id === p.category);
        const searchable = `loewe ${p.name} ${p.subtitle} ${p.description} ${p.category} ${catMeta?.keywords ?? ''}`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') {
      sorted.sort((a, b) => {
        const score = (badge?: string) => (badge === 'NEW' ? 2 : badge === 'LIMITED' ? 1 : 0);
        return score(b.badge) - score(a.badge);
      });
    }
    return sorted;
  }, [products, activeCategory, materialFilter, priceRange, sortBy, searchQuery]);

  const activeFilterCount =
    (activeCategory !== 'all' ? 1 : 0) +
    (materialFilter !== 'all' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetAllFilters = () => {
    onCategoryChange('all');
    setMaterialFilter('all');
    setPriceRange('all');
    setSortBy('featured');
    onClearSearch();
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
      {/* Breadcrumb & Header */}
      <div className="flex flex-col gap-3 border-b border-light-outline-variant pb-4">
        <div className="flex items-center gap-2 text-[12px] text-light-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigate('home', 'all')}
            className="hover:text-light-primary cursor-pointer"
          >
            首頁
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface font-medium">全系列目錄</span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
              CURATED ARCHIVE · 24 PIECES
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface">
              全系列精品目錄
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterDrawerOpen((v) => !v)}
              aria-expanded={filterDrawerOpen}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] bg-light-surface-container-lowest border border-light-outline-variant font-label text-[11px] tracking-[0.8px] font-bold text-light-on-surface hover:border-light-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">tune</span>
              <span>進階篩選</span>
              {activeFilterCount > 0 && (
                <span className="ml-1 font-mono text-[11px] tabular-nums text-light-primary">
                  ({activeFilterCount})
                </span>
              )}
            </button>

            <label className="inline-flex items-center gap-1.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] px-3 py-2">
              <span className="sr-only">排序方式</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="排序方式"
                className="bg-transparent font-label text-[11px] tracking-[0.6px] font-bold text-light-on-surface focus:outline-none cursor-pointer"
              >
                <option value="featured">精選推薦</option>
                <option value="newest">最新上架</option>
                <option value="price-asc">價格：由低到高</option>
                <option value="price-desc">價格：由高到低</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        role="tablist"
        aria-label="商品分類篩選"
      >
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onCategoryChange(cat.id)}
              className={`shrink-0 inline-flex items-center px-4 py-1.5 rounded-full border font-label text-[11px] leading-[16px] tracking-[0.8px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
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

      {/* Expandable Material & Price Filter Panel */}
      {filterDrawerOpen && (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
              工藝材質
            </span>
            <div className="flex flex-wrap gap-2">
              {MATERIAL_FILTERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMaterialFilter(m.id)}
                  className={`px-3 py-1.5 rounded-[2px] border font-body text-[12px] transition-colors cursor-pointer ${
                    materialFilter === m.id
                      ? 'bg-light-primary text-light-on-primary border-light-primary font-bold'
                      : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
              價格區間
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all' as PriceRange, label: '全部價格' },
                { id: 'under-30k' as PriceRange, label: 'NT$ 30,000 以下' },
                { id: '30k-90k' as PriceRange, label: 'NT$ 30,000 – 90,000' },
                { id: 'over-90k' as PriceRange, label: 'NT$ 90,000 以上' },
              ].map((pr) => (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => setPriceRange(pr.id)}
                  className={`px-3 py-1.5 rounded-[2px] border font-body text-[12px] transition-colors cursor-pointer ${
                    priceRange === pr.id
                      ? 'bg-light-primary text-light-on-primary border-light-primary font-bold'
                      : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Results Status Row */}
      <div className="flex items-center justify-between text-[12px] text-light-on-surface-variant">
        <span>
          顯示{' '}
          <strong className="font-mono tabular-nums text-light-on-surface">
            {filteredProducts.length}
          </strong>{' '}
          / {products.length} 件精選作品
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="font-label text-[11px] tracking-[0.6px] font-bold text-light-primary hover:underline cursor-pointer"
          >
            重設全部篩選
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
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
        <div className="py-12 px-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] flex flex-col items-center text-center gap-3">
          <span className="material-symbols-outlined text-[36px] text-light-on-surface-variant">
            inventory_2
          </span>
          <p className="font-title text-[16px] font-bold text-light-on-surface">
            無符合此篩選條件的作品
          </p>
          <p className="font-body text-[13px] text-light-on-surface-variant">
            請調整材質、價格或分類條件以瀏覽更多 LOEWE 精品。
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-1 px-5 py-2.5 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[12px] tracking-[0.6px] font-bold cursor-pointer"
          >
            重設篩選條件
          </button>
        </div>
      )}
    </div>
  );
}
