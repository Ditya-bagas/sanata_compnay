import React from 'react';
import doctorDeskImg from '../assets/images/doctor_office_desk_1797914801060.jpg';

export const CuttingMat: React.FC<{ studioLabel: string }> = ({ studioLabel }) => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#5d4632] select-none"
      aria-hidden="true"
    >
      {/* Overhead doctor's office desk photograph */}
      <img
        src={doctorDeskImg}
        alt=""
        className="h-full w-full object-cover object-center"
      />

      {/* Subtle vignette so the interactive book stays the focal centerpiece */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 52%, rgba(255,250,242,0.03) 0%, rgba(16,24,38,0.14) 68%, rgba(10,16,28,0.34) 100%)',
        }}
      />

      {/* Subtle bottom-left desk credit tag */}
      <div className="fixed bottom-2.5 left-4 hidden font-mono text-[8.5px] font-medium tracking-[0.22em] text-white/45 sm:block">
        {studioLabel}
      </div>
    </div>
  );
};

/** Soft morning window light & gentle shadow drift overlaid on the desk & book */
export const LeafShadowOverlay: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
      style={{ mixBlendMode: 'multiply' }}
    >
      {/* Soft diagonal window sunlight falloff matching the desk window at the top */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          background:
            'linear-gradient(172deg, rgba(255,252,240,0.5) 0%, rgba(255,252,240,0) 34%, rgba(18,28,44,0.28) 100%)',
        }}
      />

      {/* Subtle swaying shadow along the far-right corner near the plant */}
      <svg
        className="leaf-shadow-b absolute -right-[6%] -top-[6%] h-[78%] w-[38%] opacity-[0.18]"
        viewBox="0 0 540 600"
        fill="none"
      >
        <defs>
          <filter id="deskPlantBlur" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>
        <g filter="url(#deskPlantBlur)" fill="#1c2432">
          <ellipse cx="470" cy="110" rx="82" ry="38" transform="rotate(-22 470 110)" />
          <ellipse cx="395" cy="195" rx="64" ry="28" transform="rotate(24 395 195)" />
          <ellipse cx="495" cy="285" rx="76" ry="34" transform="rotate(-12 495 285)" />
        </g>
      </svg>
    </div>
  );
};
