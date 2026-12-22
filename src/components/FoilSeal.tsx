import React, { useState } from 'react';

interface FoilSealProps {
  variant: 'silver' | 'gold';
  year: number;
  label?: string;
  className?: string;
}

export const FoilSeal: React.FC<FoilSealProps> = ({
  variant,
  year,
  label,
  className = '',
}) => {
  const [angle, setAngle] = useState(128);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const deg = Math.round((Math.atan2(y, x) * 180) / Math.PI + 180);
    setAngle(deg);
  };

  // Generate serrated seal teeth path
  const teeth = 36;
  const points: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const r = i % 2 === 0 ? 49 : 44.5;
    const a = (i * Math.PI) / teeth;
    const px = 50 + Math.cos(a) * r;
    const py = 50 + Math.sin(a) * r;
    points.push(`${px.toFixed(2)},${py.toFixed(2)}`);
  }
  const polyPoints = points.join(' ');

  const isGold = variant === 'gold';

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setAngle(128)}
      className={`relative select-none transition-transform duration-300 hover:scale-[1.06] ${className}`}
      style={{ filter: 'drop-shadow(0 5px 10px rgba(20, 15, 8, 0.25))' }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <linearGradient
            id={`foil-${variant}`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="100"
            y2="100"
            gradientTransform={`rotate(${angle - 128} 50 50)`}
          >
            {isGold ? (
              <>
                <stop offset="0%" stopColor="#c59732" />
                <stop offset="28%" stopColor="#f9e39b" />
                <stop offset="52%" stopColor="#c89a35" />
                <stop offset="76%" stopColor="#fff1b8" />
                <stop offset="100%" stopColor="#9c721f" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#a7a9ac" />
                <stop offset="24%" stopColor="#f4f5f6" />
                <stop offset="48%" stopColor="#cfd4da" />
                <stop offset="68%" stopColor="#e8dce6" />
                <stop offset="84%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#8d9196" />
              </>
            )}
          </linearGradient>
        </defs>

        {/* Serrated scalloped seal body */}
        <polygon points={polyPoints} fill={`url(#foil-${variant})`} />

        {/* Inner embossed ring */}
        <circle
          cx="50"
          cy="50"
          r="37"
          fill="none"
          stroke={isGold ? '#7a5612' : '#6c7077'}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="none"
          stroke={isGold ? '#fff8d4' : '#ffffff'}
          strokeOpacity="0.6"
          strokeWidth="0.9"
          strokeDasharray="2 2.4"
        />

        {/* Circular micro-caption */}
        <text
          x="50"
          y={isGold ? '31' : '30'}
          textAnchor="middle"
          fontSize="5.4"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
          letterSpacing="1.1"
          fill={isGold ? '#5c3f08' : '#4a4e54'}
          opacity="0.85"
        >
          {isGold ? 'VERIFIED BUILDER' : 'AUTHENTIC ISSUE'}
        </text>

        {/* Center embossed mark */}
        {isGold ? (
          <text
            x="50"
            y="58"
            textAnchor="middle"
            fontSize="24"
            fontFamily="Barlow Condensed, sans-serif"
            fontWeight="800"
            letterSpacing="0.5"
            fill="#5f4209"
            opacity="0.92"
          >
            {label ?? String(year)}
          </text>
        ) : (
          <g fill="none" stroke="#4f545c" strokeWidth="1.6" opacity="0.72">
            <text
              x="50"
              y="60"
              textAnchor="middle"
              fontSize="25"
              fontFamily="Fraunces, serif"
              fontStyle="italic"
              fontWeight="600"
              fill="#55585f"
              stroke="none"
            >
              {label ?? '8'}
            </text>
          </g>
        )}

        <text
          x="50"
          y={isGold ? '73' : '74'}
          textAnchor="middle"
          fontSize="5.2"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
          letterSpacing="1.1"
          fill={isGold ? '#5c3f08' : '#4a4e54'}
          opacity="0.78"
        >
          {isGold ? 'PASSPORT SEAL' : `${year} EDITION`}
        </text>
      </svg>
    </div>
  );
};
