import { useEffect, useState } from 'react';

interface VehicleStudioImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  onLoadFailed?: () => void;
}

/**
 * Renders both transparent PNGs and white-background JPEGs inside a uniform
 * feathered showroom studio stage so rectangular JPEG edges blend cleanly.
 */
export function VehicleStudioImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  onLoadFailed,
}: VehicleStudioImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <div className={`relative overflow-hidden flex items-center justify-center ${className}`}>
      {/* Soft warm-ivory studio spotlight pad that erases white JPEG edges via multiply */}
      <div
        className="absolute inset-2.5 sm:inset-3 rounded-2xl pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 92% 88% at 50% 52%, #F3F0E9 0%, #EAE6DC 68%, rgba(17,19,23,0.94) 100%)',
        }}
      />

      {/* Subtle studio floor shadow beneath wheelbase */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[68%] h-5 rounded-full pointer-events-none blur-md opacity-45"
        style={{ background: 'rgba(7, 8, 10, 0.75)' }}
      />

      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        onError={() => {
          if (fallbackSrc && currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          }
          onLoadFailed?.();
        }}
        className={`relative z-10 w-full h-full object-contain mix-blend-multiply ${imgClassName}`}
      />
    </div>
  );
}
