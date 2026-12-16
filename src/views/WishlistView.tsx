import { CategoryId, Product, ViewRoute } from '../types';
import { ProductImage } from '../components/ProductImage';

interface WishlistViewProps {
  products: Product[];
  wishlistIds: string[];
  onToggleFavorite: (id: string) => void;
  onMoveToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onNavigate: (view: ViewRoute, category?: CategoryId) => void;
}

export function WishlistView({
  products,
  wishlistIds,
  onToggleFavorite,
  onMoveToCart,
  onSelectProduct,
  onNavigate,
}: WishlistViewProps) {
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[11px] tracking-[0.8px] font-bold uppercase text-light-secondary">
            SAVED CREATIONS
          </span>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] font-semibold text-light-on-surface">
            我的收藏清單
          </h1>
        </div>
        <span className="font-mono text-[13px] tabular-nums text-light-on-surface-variant">
          {savedProducts.length} 件收藏
        </span>
      </div>

      {savedProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {savedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] flex overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="w-32 md:w-36 shrink-0 aspect-[3/4] bg-light-surface-container-low overflow-hidden cursor-pointer"
              >
                <ProductImage
                  src={product.image}
                  fallbackSrc={product.fallbackImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </button>

              <div className="flex-1 p-3.5 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="font-title text-[15px] leading-[20px] font-bold text-light-on-surface text-left hover:text-light-primary cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(product.id)}
                      aria-label={`從收藏移除 ${product.name}`}
                      className="text-light-on-surface-variant hover:text-light-error p-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                  <p className="font-body text-[12px] text-light-on-surface-variant mt-0.5">
                    {product.subtitle}
                  </p>
                  <p className="font-mono text-[13px] tabular-nums text-light-on-surface mt-2">
                    NT$ {product.price.toLocaleString('zh-TW')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onMoveToCart(product)}
                    className="flex-1 py-2 px-3 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[11px] tracking-[0.8px] font-bold hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    移至購物袋
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 px-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] flex flex-col items-center text-center gap-3">
          <span className="material-symbols-outlined text-[36px] text-light-on-surface-variant">
            favorite_border
          </span>
          <p className="font-title text-[16px] font-bold text-light-on-surface">
            您的收藏清單目前為空
          </p>
          <p className="font-body text-[13px] text-light-on-surface-variant max-w-md">
            點擊商品卡片右上角的愛心圖示，即可將喜愛的包款、時裝與香氛保存於此。
          </p>
          <button
            type="button"
            onClick={() => onNavigate('catalog', 'all')}
            className="mt-2 px-6 py-2.5 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[12px] tracking-[0.6px] font-bold cursor-pointer"
          >
            探索精選系列
          </button>
        </div>
      )}
    </div>
  );
}
