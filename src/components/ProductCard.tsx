import { Product } from '../types';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelect: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onSelect,
}: ProductCardProps) {
  const badgeColorClass =
    product.badge === 'HOT' ? 'text-light-secondary' : 'text-light-primary';

  return (
    <article
      className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-[2px] flex flex-col overflow-hidden hover:border-light-primary transition-[border-color,transform] duration-150 ease-out hover:-translate-y-0.5"
    >
      <div className="relative aspect-[3/4] bg-light-surface-container-low overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary cursor-pointer"
          aria-label={`查看 ${product.name} 詳情`}
        >
          <ProductImage
            src={product.image}
            fallbackSrc={product.fallbackImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </button>

        {product.badge && (
          <span
            className={`pointer-events-none absolute top-1.5 left-1.5 bg-light-surface-container-lowest px-2 py-0.5 border border-light-outline-variant font-label text-[10px] leading-[14px] tracking-[0.8px] font-bold ${badgeColorClass}`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label={isFavorite ? `取消收藏 ${product.name}` : `收藏 ${product.name}`}
          aria-pressed={isFavorite}
          className={`absolute top-1.5 right-1.5 z-10 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 border flex items-center justify-center transition-colors duration-120 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary ${
            isFavorite
              ? 'text-light-error border-light-error'
              : 'text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-primary'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[18px] ${
              isFavorite ? 'material-symbols-filled' : ''
            }`}
          >
            favorite
          </span>
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(product)}
        className="p-2.5 md:p-3.5 flex-1 flex flex-col justify-between gap-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
      >
        <div>
          <h3 className="font-title text-[15px] leading-[20px] tracking-[0.1px] font-bold text-light-on-surface line-clamp-1">
            {product.name}
          </h3>
          <p className="font-body text-[12px] leading-[18px] tracking-[0.15px] text-light-on-surface-variant line-clamp-1 mt-0.5">
            {product.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.2px] font-medium tabular-nums text-light-on-surface">
            NT$ {product.price.toLocaleString('zh-TW')}
          </span>
          {product.colors.length > 0 && (
            <div className="flex items-center gap-1" aria-label="可選顏色">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  style={{ backgroundColor: c.hex }}
                  className="w-2.5 h-2.5 rounded-full border border-light-outline-variant"
                />
              ))}
            </div>
          )}
        </div>
      </button>
    </article>
  );
}
