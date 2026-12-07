import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  isConceptImage?: boolean;
  showConceptCaption?: boolean;
  loading?: 'lazy' | 'eager';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'relative overflow-hidden bg-[#181A1D]',
  isConceptImage = false,
  showConceptCaption = false,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={wrapperClassName}>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      ) : (
        <div className="w-full h-full min-h-[180px] flex flex-col items-center justify-center bg-gradient-to-br from-[#181A1D] via-[#121417] to-[#0B0D0F] p-6 text-center border border-white/5">
          <Building2 className="w-8 h-8 text-[#C9A45C]/70 mb-2" strokeWidth={1.5} />
          <span className="text-xs text-[#A1A1AA] max-w-[220px] leading-relaxed">
            {alt}
          </span>
        </div>
      )}
      {isConceptImage && showConceptCaption && !failed && src && (
        <div className="absolute bottom-2.5 left-2.5 bg-[#0B0D0F]/80 backdrop-blur-sm px-2.5 py-1 text-[11px] tracking-wide text-[#F8F6F0]/85 border border-white/10">
          Architectural Concept Imagery
        </div>
      )}
    </div>
  );
};
