import React, { useRef } from 'react';
import { Camera } from 'lucide-react';

interface DuotonePortraitProps {
  imageUrl: string | null;
  name: string;
  onUpload?: (dataUrl: string) => void;
}

export const DuotonePortrait: React.FC<DuotonePortraitProps> = ({
  imageUrl,
  name,
  onUpload,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onUpload) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="group relative aspect-[3/3.65] w-full overflow-hidden rounded-[4px] bg-[#edf0ff] shadow-[inset_0_0_0_1px_rgba(61,72,190,0.18)]">
      {/* SVG duotone color matrix filter for royal-blue passport print */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="cobaltDuotone" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                0.299 0.587 0.114 0 0
                0.299 0.587 0.114 0 0
                0.299 0.587 0.114 0 0
                0     0     0     1 0"
              result="gray"
            />
            <feComponentTransfer in="gray">
              <feFuncR type="table" tableValues="0.14 0.30 0.96" />
              <feFuncG type="table" tableValues="0.20 0.36 0.96" />
              <feFuncB type="table" tableValues="0.72 0.86 0.99" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      {imageUrl ? (
        <img
          src={imageUrl}
          alt={`Passport portrait of ${name}`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top"
          style={{ filter: 'url(#cobaltDuotone) contrast(1.12)' }}
        />
      ) : (
        /* Clean illustrated royal-blue risograph passport portrait */
        <svg
          viewBox="0 0 180 220"
          className="h-full w-full"
          role="img"
          aria-label={`Portrait illustration of ${name}`}
        >
          <rect width="180" height="220" fill="#eef0fa" />
          {/* Subtle halftone dots background */}
          <defs>
            <pattern id="idDots" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.9" fill="#4755d6" opacity="0.13" />
            </pattern>
          </defs>
          <rect width="180" height="220" fill="url(#idDots)" />
          {/* Shirt & shoulders */}
          <path
            d="M16 220 C20 176 48 158 90 158 C132 158 160 176 164 220 Z"
            fill="#4856d6"
          />
          {/* Collar V cutout */}
          <path d="M68 160 L90 198 L112 160 Z" fill="#e6e9f9" />
          <path d="M62 158 L78 188 L60 172 Z" fill="#2e3ba8" opacity="0.55" />
          <path d="M118 158 L102 188 L120 172 Z" fill="#2e3ba8" opacity="0.55" />
          {/* Neck */}
          <rect x="75" y="132" width="30" height="36" rx="8" fill="#6f7be8" />
          <path d="M75 138 Q90 150 105 138 L105 130 L75 130 Z" fill="#3a47bd" opacity="0.45" />
          {/* Ears */}
          <ellipse cx="52" cy="96" rx="7" ry="13" fill="#7d89ee" />
          <ellipse cx="128" cy="96" rx="7" ry="13" fill="#7d89ee" />
          {/* Face contour */}
          <path
            d="M55 82 C55 44 125 44 125 82 C125 118 111 142 90 142 C69 142 55 118 55 82 Z"
            fill="#9aa4f5"
          />
          {/* Subtle cheekbone shading */}
          <path
            d="M57 92 C60 120 72 139 90 141 C77 135 67 118 65 92 Z"
            fill="#606ee0"
            opacity="0.42"
          />
          {/* Hair silhouette */}
          <path
            d="M52 84 C47 50 66 32 92 32 C119 32 136 52 128 84 C124 67 116 58 103 56 C88 54 76 58 64 66 C58 70 55 77 52 84 Z"
            fill="#2d39a6"
          />
          <path
            d="M66 41 C80 33 103 33 116 44 C104 39 84 40 66 41 Z"
            fill="#5f6ce0"
            opacity="0.55"
          />
          {/* Eyes */}
          <ellipse cx="76" cy="92" rx="4.2" ry="3.2" fill="#2c38a3" />
          <ellipse cx="104" cy="92" rx="4.2" ry="3.2" fill="#2c38a3" />
          <circle cx="77.2" cy="91" r="1.1" fill="#eef0fa" />
          <circle cx="105.2" cy="91" r="1.1" fill="#eef0fa" />
          {/* Eyebrows */}
          <path d="M68 83 Q76 79 84 82" stroke="#2c38a3" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M96 82 Q104 79 112 83" stroke="#2c38a3" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          {/* Nose */}
          <path d="M90 93 L87 109 Q90 112 94 109" stroke="#3f4cc2" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* Warm slight smile */}
          <path d="M77 120 Q90 128 103 120" stroke="#2c38a3" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M81 121 Q90 124 99 121" stroke="#eef0fa" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8" />
        </svg>
      )}

      {/* Subtle passport security wave guilloche over photo edge */}
      <svg
        viewBox="0 0 180 220"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
      >
        <path
          d="M-10 185 Q45 168 95 190 T195 178"
          stroke="#2f3ca8"
          strokeWidth="0.9"
          fill="none"
        />
        <path
          d="M-10 194 Q45 177 95 199 T195 187"
          stroke="#2f3ca8"
          strokeWidth="0.9"
          fill="none"
        />
        <path
          d="M-10 203 Q45 186 95 208 T195 196"
          stroke="#2f3ca8"
          strokeWidth="0.9"
          fill="none"
        />
      </svg>

      {/* Corner upload affordance */}
      {onUpload && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
            title="Upload passport photo"
            className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded bg-[#273294]/85 px-1.5 py-1 text-[9px] font-medium text-white opacity-0 transition-opacity duration-200 hover:bg-[#1e2778] group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Camera className="h-2.5 w-2.5" />
            <span>Photo</span>
          </button>
        </>
      )}
    </div>
  );
};
