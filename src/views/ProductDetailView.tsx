import { useEffect, useState } from 'react';
import { CATEGORIES } from '../data/products';
import { CategoryId, Product, ViewRoute } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';

interface ProductDetailViewProps {
  product: Product;
  allProducts: Product[];
  isFavorite: boolean;
  wishlistIds: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product, colorName: string, colorHex: string, size: string, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewRoute, category?: CategoryId) => void;
}

export function ProductDetailView({
  product,
  allProducts,
  isFavorite,
  wishlistIds,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onNavigate,
}: ProductDetailViewProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '標準款');
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<'specs' | 'craft' | null>('specs');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize(product.sizes[0] || '標準款');
    setQuantity(1);
    setAddedFeedback(false);
  }, [product]);

  const selectedColor = product.colors[selectedColorIdx] || {
    name: '經典原色',
    hex: '#C07A4B',
  };

  const categoryLabel =
    CATEGORIES.find((c) => c.id === product.category)?.label || '精選系列';

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const handleAdd = () => {
    onAddToCart(product, selectedColor.name, selectedColor.hex, selectedSize, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-10">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
        <div className="flex items-center gap-2 text-[12px] text-light-on-surface-variant overflow-hidden">
          <button
            type="button"
            onClick={() => onNavigate('home', 'all')}
            className="hover:text-light-primary whitespace-nowrap cursor-pointer"
          >
            首頁
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onNavigate('catalog', product.category)}
            className="hover:text-light-primary whitespace-nowrap cursor-pointer"
          >
            {categoryLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface font-medium truncate">{product.name}</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('catalog', product.category)}
          className="inline-flex items-center gap-1 font-label text-[11px] tracking-[0.6px] font-bold text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          <span>返回目錄</span>
        </button>
      </div>

      {/* Main Split Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="relative aspect-[3/4] md:aspect-[4/4] w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] overflow-hidden">
            <ProductImage
              src={product.image}
              fallbackSrc={product.fallbackImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span
                className={`absolute top-3 left-3 bg-light-surface-container-lowest px-2.5 py-1 border border-light-outline-variant font-label text-[11px] tracking-[0.8px] font-bold ${
                  product.badge === 'HOT' ? 'text-light-secondary' : 'text-light-primary'
                }`}
              >
                {product.badge}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 text-[12px] text-light-on-surface-variant bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-light-primary">
                verified
              </span>
              <span>{product.origin}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-light-primary">
                local_shipping
              </span>
              <span>全台免費專人宅配</span>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] p-5 md:p-7 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5 border-b border-light-outline-variant pb-4">
            <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
              LOEWE BOUTIQUE · {categoryLabel}
            </span>
            <h1 className="font-headline text-[28px] leading-[34px] md:text-[32px] md:leading-[38px] font-semibold text-light-on-surface">
              {product.name}
            </h1>
            <p className="font-body text-[14px] text-light-on-surface-variant">
              {product.subtitle}
            </p>
            <div className="pt-2 flex items-baseline justify-between">
              <span className="font-mono text-[20px] leading-[26px] font-medium tabular-nums text-light-on-surface">
                NT$ {product.price.toLocaleString('zh-TW')}
              </span>
              <span className="font-body text-[12px] text-light-primary font-medium">
                精品現貨供應中
              </span>
            </div>
          </div>

          <p className="font-body text-[14px] leading-[22px] text-light-on-surface">
            {product.description}
          </p>

          {/* Colorway Selector */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-label tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
                色彩選擇
              </span>
              <span className="font-body text-light-on-surface font-medium">
                {selectedColor.name}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              {product.colors.map((c, idx) => {
                const active = idx === selectedColorIdx;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`選擇顏色 ${c.name}`}
                    aria-pressed={active}
                    className={`w-9 h-9 rounded-full p-0.5 border flex items-center justify-center cursor-pointer transition-colors ${
                      active ? 'border-light-primary ring-1 ring-light-primary' : 'border-light-outline-variant'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: c.hex }}
                      className="w-full h-full rounded-full border border-black/10"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] tracking-[0.8px] font-bold uppercase text-light-on-surface-variant">
              規格 / 尺寸
            </span>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3.5 py-2 rounded-[2px] border font-body text-[13px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary border-light-primary font-bold'
                        : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="flex flex-col gap-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-light-outline-variant rounded-[2px] bg-light-surface-container-low">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="減少數量"
                  className="w-10 h-11 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">remove</span>
                </button>
                <span className="w-10 text-center font-mono text-[14px] tabular-nums text-light-on-surface">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="增加數量"
                  className="w-10 h-11 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">add</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-11 px-6 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[13px] tracking-[0.6px] font-bold hover:bg-light-primary-container transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {addedFeedback ? 'check' : 'shopping_bag'}
                </span>
                <span>{addedFeedback ? '已加入購物袋' : '加入購物袋'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                aria-label={isFavorite ? '取消收藏' : '加入收藏'}
                aria-pressed={isFavorite}
                className={`w-11 h-11 rounded-[2px] border flex items-center justify-center transition-colors cursor-pointer ${
                  isFavorite
                    ? 'border-light-error text-light-error bg-light-error-container/20'
                    : 'border-light-outline-variant text-light-on-surface hover:border-light-primary'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isFavorite ? 'material-symbols-filled' : ''
                  }`}
                >
                  favorite
                </span>
              </button>
            </div>

            {addedFeedback && (
              <div className="flex items-center justify-between px-3 py-2 bg-light-surface-container-low border border-light-outline-variant rounded-[2px] text-[12px]">
                <span className="text-light-on-surface">已成功加入您的 LOEWE 購物袋</span>
                <button
                  type="button"
                  onClick={() => onNavigate('cart')}
                  className="font-label font-bold text-light-primary hover:underline cursor-pointer"
                >
                  前往結帳 →
                </button>
              </div>
            )}
          </div>

          {/* Specifications & Craftsmanship Accordions */}
          <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
            <div>
              <button
                type="button"
                onClick={() =>
                  setActiveAccordion((cur) => (cur === 'specs' ? null : 'specs'))
                }
                aria-expanded={activeAccordion === 'specs'}
                className="w-full py-3.5 flex items-center justify-between text-left cursor-pointer"
              >
                <span className="font-label text-[12px] tracking-[0.8px] font-bold uppercase text-light-on-surface">
                  尺寸與規格細節
                </span>
                <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant">
                  {activeAccordion === 'specs' ? 'expand_less' : 'expand_more'}
                </span>
              </button>
              {activeAccordion === 'specs' && (
                <div className="pb-4 font-body text-[13px] leading-[20px] text-light-on-surface-variant flex flex-col gap-1">
                  <p>{product.dimensions}</p>
                  <p>產地：{product.origin}</p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setActiveAccordion((cur) => (cur === 'craft' ? null : 'craft'))
                }
                aria-expanded={activeAccordion === 'craft'}
                className="w-full py-3.5 flex items-center justify-between text-left cursor-pointer"
              >
                <span className="font-label text-[12px] tracking-[0.8px] font-bold uppercase text-light-on-surface">
                  工坊工藝與材質故事
                </span>
                <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant">
                  {activeAccordion === 'craft' ? 'expand_less' : 'expand_more'}
                </span>
              </button>
              {activeAccordion === 'craft' && (
                <p className="pb-4 font-body text-[13px] leading-[20px] text-light-on-surface-variant">
                  {product.craftsmanship}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-light-outline-variant pt-8 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-light-on-surface">
              同系列推薦作品
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('catalog', product.category)}
              className="font-label text-[12px] tracking-[0.6px] font-bold text-light-primary hover:underline cursor-pointer"
            >
              瀏覽更多 →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 items-stretch">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                isFavorite={wishlistIds.includes(rel.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
