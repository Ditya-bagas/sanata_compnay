import React from 'react';

interface SanataLogoProps {
  className?: string;
  blend?: boolean;
}

/**
 * Official PT Sanata System logo cleanly framed from its square canvas
 * without clipping the right edge "M" or bottom "IT Solutions" caption.
 */
export const SanataLogo: React.FC<SanataLogoProps> = ({
  className = 'h-7 w-auto',
  blend = false,
}) => {
  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
      style={{ aspectRatio: '2.75 / 1' }}
    >
      <img
        src="/assets/aistudio/image_acd7f4e0.png"
        alt="PT Sanata System — IT Solutions"
        referrerPolicy="no-referrer"
        className={`h-[268%] w-full max-w-none object-contain object-center ${
          blend ? 'mix-blend-multiply' : ''
        }`}
      />
    </div>
  );
};
