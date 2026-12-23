import React, { useMemo } from 'react';

/**
 * Halftone dot-matrix emblem sculpted exactly after PT Sanata System's
 * official two-bar slanted parallelogram logo mark.
 */
export const DotMatrixRibbon: React.FC<{
  className?: string;
  mode?: 'foil' | 'deboss';
}> = ({ className = '', mode = 'foil' }) => {
  const dots = useMemo(() => {
    const items: { x: number; y: number; r: number; o: number; shade: string }[] = [];
    const cols = 36;
    const rows = 30;
    const cell = 5;

    // Exact isotropic SVG-unit dimensions matched to /assets/aistudio/image_acd7f4e0.png
    const barW = 60;
    const barH = 82;
    const slant = -0.74;

    const topBar = { xTopLeft: 72, yTop: 10 };
    // At y = 58 (41.5% vertical overlap), top bar right edge is 132 - 0.74 * 48 = 96.48
    // Add a crisp 12-unit horizontal channel (~9.6 perpendicular) between the two bars
    const bottomBar = { xTopLeft: 108.5, yTop: 58 };

    const getBarHit = (
      px: number,
      py: number,
      bar: { xTopLeft: number; yTop: number }
    ): { hit: boolean; u: number; v: number } => {
      const v = (py - bar.yTop) / barH;
      if (v < 0 || v > 1) return { hit: false, u: 0, v: 0 };
      const xLeft = bar.xTopLeft + slant * (py - bar.yTop);
      const u = (px - xLeft) / barW;
      if (u < 0 || u > 1) return { hit: false, u: 0, v: 0 };
      return { hit: true, u, v };
    };

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const px = col * cell + cell / 2;
        const py = row * cell + cell / 2;

        const topHit = getBarHit(px, py, topBar);
        const botHit = topHit.hit ? { hit: false, u: 0, v: 0 } : getBarHit(px, py, bottomBar);

        if (!topHit.hit && !botHit.hit) continue;

        const isTop = topHit.hit;
        const u = isTop ? topHit.u : botHit.u;
        const v = isTop ? topHit.v : botHit.v;

        // Subtle diagonal halftone gradient across each bar for tactile depth
        const strength = isTop
          ? 0.48 + 0.52 * (0.65 * (1 - v) + 0.35 * u)
          : 0.46 + 0.54 * (0.65 * v + 0.35 * (1 - u));

        const r = mode === 'deboss' ? 1.55 : 1.08 + strength * 1.02;
        const shade =
          mode === 'foil'
            ? isTop
              ? strength > 0.78
                ? '#7ee2ff'
                : strength > 0.62
                  ? '#2cc2f5'
                  : '#029ee6'
              : strength > 0.78
                ? '#ffffff'
                : strength > 0.62
                  ? '#dbeafe'
                  : '#a5c4f0'
            : isTop
              ? '#0b1e3f'
              : '#112952';

        items.push({
          x: px,
          y: py,
          r,
          o: mode === 'deboss' ? (isTop ? 0.68 : 0.48) : 0.72 + strength * 0.28,
          shade,
        });
      }
    }
    return items;
  }, [mode]);

  return (
    <svg
      viewBox="0 0 180 150"
      className={className}
      role="img"
      aria-label="Logo dot-matrix PT Sanata System"
    >
      {dots.map((d, idx) => (
        <rect
          key={idx}
          x={d.x - d.r}
          y={d.y - d.r}
          width={d.r * 2}
          height={d.r * 2}
          rx={mode === 'deboss' ? 0.45 : 0.35}
          fill={d.shade}
          opacity={d.o}
        />
      ))}
    </svg>
  );
};

/**
 * Bespoke dot-matrix Medical Cross with ECG heartbeat pulse for PT Sanata System
 * replacing the original reference gift box illustration.
 */
export const DotMatrixMedicalCross: React.FC<{
  className?: string;
  surface?: 'light' | 'sticky';
}> = ({ className = '', surface = 'light' }) => {
  const dots = useMemo(() => {
    const cols = 19;
    const rows = 17;
    // Key points of a crisp ECG heartbeat pulse sweeping left-to-right across row 8
    const pulseKeys = new Set([
      '0,8',
      '1,8',
      '2,8',
      '3,8',
      '4,8',
      '5,8',
      '6,7',
      '7,5',
      '7,6',
      '8,4',
      '8,5',
      '8,6',
      '8,7',
      '8,8',
      '9,8',
      '9,9',
      '9,10',
      '9,11',
      '9,12',
      '10,10',
      '10,11',
      '10,12',
      '11,8',
      '11,9',
      '12,7',
      '13,8',
      '14,8',
      '15,8',
      '16,8',
      '17,8',
      '18,8',
    ]);

    const items: {
      x: number;
      y: number;
      kind: 'bg' | 'cross' | 'pulse' | 'gap';
    }[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Bold rounded medical cross silhouette centered at (9, 8)
        const inVertical = c >= 6 && c <= 12 && r >= 1 && r <= 15;
        const inHorizontal = r >= 5 && r <= 11 && c >= 2 && c <= 16;
        const inCross =
          (inVertical || inHorizontal) &&
          // Softly clip the 4 outer corners of the vertical & horizontal bars
          !(
            ((c === 6 || c === 12) && (r === 1 || r === 15)) ||
            ((c === 2 || c === 16) && (r === 5 || r === 11))
          );

        const isPulse = pulseKeys.has(`${c},${r}`);
        // Subtle 1-row cutout cushion above/below the flat pulse inside the cross for high contrast
        const nearPulseVert =
          inCross &&
          !isPulse &&
          (pulseKeys.has(`${c},${r - 1}`) || pulseKeys.has(`${c},${r + 1}`));

        const kind: 'bg' | 'cross' | 'pulse' | 'gap' = isPulse
          ? 'pulse'
          : nearPulseVert
            ? 'gap'
            : inCross
              ? 'cross'
              : 'bg';

        items.push({ x: c * 10 + 5, y: r * 10 + 5, kind });
      }
    }
    return items;
  }, []);

  const isSticky = surface === 'sticky';

  return (
    <svg
      viewBox="0 0 190 170"
      className={className}
      role="img"
      aria-label="Ilustrasi tanda medis dan detak jantung PT Sanata System"
    >
      {dots.map((d, idx) => {
        if (d.kind === 'gap') {
          return (
            <rect
              key={idx}
              x={d.x - 2.3}
              y={d.y - 2.3}
              width={4.6}
              height={4.6}
              rx={0.6}
              fill={isSticky ? '#fef5b5' : '#f8fafc'}
              opacity={0.55}
            />
          );
        }
        const size = d.kind === 'pulse' ? 6.2 : d.kind === 'cross' ? 5.4 : 4.2;
        const fill =
          d.kind === 'pulse'
            ? '#0284c7'
            : d.kind === 'cross'
              ? '#1b3560'
              : isSticky
                ? '#d6be58'
                : '#bfd4eb';
        const opacity = d.kind === 'pulse' ? 1 : d.kind === 'cross' ? 0.96 : isSticky ? 0.34 : 0.4;

        return (
          <rect
            key={idx}
            x={d.x - size / 2}
            y={d.y - size / 2}
            width={size}
            height={size}
            rx={d.kind === 'pulse' ? 1.2 : 0.8}
            fill={fill}
            opacity={opacity}
          />
        );
      })}
    </svg>
  );
};
