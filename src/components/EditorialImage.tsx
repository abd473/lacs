import { useState } from 'react';
import { Compass } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-video',
  className = '',
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} ${className} w-full bg-[#ECECE5] border border-[#DFDFD6] flex flex-col items-center justify-center p-6 text-center`}
      >
        <Compass className="w-8 h-8 text-[#1B4D3E]/70 mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-[#141815] max-w-xs">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} ${className} w-full overflow-hidden bg-[#ECECE5]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
      />
    </div>
  );
}
