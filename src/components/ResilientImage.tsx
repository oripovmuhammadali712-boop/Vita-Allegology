import { useState } from 'react';
import { Microscope } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'AllergoMed',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-sky-50 to-emerald-50 text-teal-800 p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Microscope className="w-10 h-10 text-teal-600 mb-3" strokeWidth={1.5} />
        <span className="font-display font-semibold text-sm text-center">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
