import { useState } from 'react';

interface ProductImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
}

export function ProductImage({ src, fallbackSrc, alt, className = 'w-full h-full object-cover' }: ProductImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasFailed, setHasFailed] = useState(false);

  const handleError = () => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    } else {
      setHasFailed(true);
    }
  };

  if (hasFailed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-variant flex flex-col items-center justify-center p-4 text-center">
        <span className="font-headline text-xl tracking-[0.2em] text-light-primary font-semibold">LOEWE</span>
        <span className="mt-1 font-body text-xs text-light-on-surface-variant line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      loading="lazy"
      className={className}
    />
  );
}
