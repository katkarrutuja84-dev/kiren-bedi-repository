import { useEffect, useRef, useState } from 'react';
import { Shield } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Illustrative Visual',
  loading = 'lazy',
}: ResilientImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    const node = imgRef.current;
    if (node && node.complete) {
      if (node.naturalWidth > 0) {
        setIsLoaded(true);
      } else if (src) {
        setHasError(true);
      }
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0A1628] via-[#10203A] to-[#060D17] text-[#C5A059]/80 p-6 text-center ${className}`}
      >
        <Shield className="w-8 h-8 stroke-[1.25]" aria-hidden="true" />
        <span className="font-serif text-lg text-white/90">{fallbackTitle}</span>
        <span className="text-xs text-slate-300/70">Image placeholder</span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`${className} transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
