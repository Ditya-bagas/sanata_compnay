import React, { useEffect, useRef, useState } from 'react';
import { type BlogArticle, type ProductItem, type TeamMember } from '../data/sanata';
import {
  SanataFrontCover,
  SanataSpread1Left,
  SanataSpread1Right,
  SanataSpread2Left,
  SanataSpread2Right,
  SanataSpread3Left,
  SanataSpread3Right,
  SanataSpread4Left,
  SanataSpread4Right,
} from './pages/SanataEarlySpreads';
import {
  SanataBackCover,
  SanataSpread5Left,
  SanataSpread5Right,
  SanataSpread6Left,
  SanataSpread6Right,
  SanataSpread7Left,
  SanataSpread7Right,
} from './pages/SanataLateSpreads';

interface PassportBookProps {
  spreadIndex: number; // 0 = front cover, 1..7 = open spreads, 8 = back cover + contact card
  wallOpen: boolean;
  setWallOpen: (open: boolean) => void;
  onChangeSpread: (nextIndex: number) => void;
  onSoundStamp: () => void;
  onSoundFlap: () => void;
  onSelectProduct: (p: ProductItem) => void;
  onSelectArticle: (a: BlogArticle) => void;
  onSelectTeam: (member: TeamMember) => void;
  onOpenContact: () => void;
  onOpenAbout: () => void;
}

interface LeafDef {
  id: number;
  front: React.ReactNode;
  back: React.ReactNode;
}

export const TOTAL_SPREADS = 8;

export const PassportBook: React.FC<PassportBookProps> = ({
  spreadIndex,
  wallOpen,
  setWallOpen,
  onChangeSpread,
  onSoundStamp,
  onSoundFlap,
  onSelectProduct,
  onSelectArticle,
  onSelectTeam,
  onOpenContact,
  onOpenAbout,
}) => {
  const isClosedFront = spreadIndex === 0;
  const isClosedBack = spreadIndex === TOTAL_SPREADS;

  const tiltRef = useRef<HTMLDivElement | null>(null);
  const bookRef = useRef<HTMLDivElement | null>(null);
  const [bookScale, setBookScale] = useState<number>(1);

  // Dynamically scale the 920x648 editorial book up to fit the screen clearly
  // so every heading, body paragraph, photo, and stamp scales harmoniously.
  useEffect(() => {
    const computeScale = () => {
      const baseW = 920;
      const baseH = baseW / 1.42;
      const availW = Math.max(320, window.innerWidth - 92);
      const availH = Math.max(260, window.innerHeight - 94);
      const next = Math.min(availW / baseW, availH / baseH, 1.34);
      setBookScale(Math.max(0.6, Number(next.toFixed(3))));
    };
    computeScale();
    window.addEventListener('resize', computeScale);
    return () => window.removeEventListener('resize', computeScale);
  }, []);

  // Cursor-proximity 3D tilt, lift, and zoom ONLY when the front cover is closed.
  // While the book is open, keep it completely still for comfortable reading.
  useEffect(() => {
    const tiltEl = tiltRef.current;
    if (!isClosedFront) {
      if (tiltEl) tiltEl.style.transform = '';
      return;
    }
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId: number | null = null;
    const current = { rx: 0, ry: 0, ty: 0, sc: 1 };
    const target = { rx: 0, ry: 0, ty: 0, sc: 1 };

    const animate = () => {
      current.rx += (target.rx - current.rx) * 0.14;
      current.ry += (target.ry - current.ry) * 0.14;
      current.ty += (target.ty - current.ty) * 0.14;
      current.sc += (target.sc - current.sc) * 0.14;

      if (tiltRef.current) {
        tiltRef.current.style.transform = `perspective(1200px) translate3d(0, ${current.ty.toFixed(2)}px, 0) scale(${current.sc.toFixed(4)}) rotateX(${current.rx.toFixed(2)}deg) rotateY(${current.ry.toFixed(2)}deg)`;
      }

      const settled =
        Math.abs(target.rx - current.rx) < 0.01 &&
        Math.abs(target.ry - current.ry) < 0.01 &&
        Math.abs(target.ty - current.ty) < 0.03 &&
        Math.abs(target.sc - current.sc) < 0.0004;

      if (!settled) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const bookEl = bookRef.current;
      if (!bookEl) return;
      const rect = bookEl.getBoundingClientRect();
      // When closed on the front cover, the visual cover occupies the right half of book-3d
      const visualLeft = rect.left + rect.width * 0.5;
      const visualWidth = rect.width * 0.5;
      const cx = visualLeft + visualWidth * 0.5;
      const cy = rect.top + rect.height * 0.5;

      const dx = (e.clientX - cx) / Math.max(visualWidth * 0.5, 1);
      const dy = (e.clientY - cy) / Math.max(rect.height * 0.5, 1);

      const dist = Math.hypot(dx, dy);
      if (dist > 2.2) {
        target.rx = 0;
        target.ry = 0;
        target.ty = 0;
        target.sc = 1;
      } else {
        const proximity = Math.max(0, Math.min(1, 1 - Math.max(0, dist - 0.85) / 1.35));
        const clampedX = Math.max(-1, Math.min(1, dx));
        const clampedY = Math.max(-1, Math.min(1, dy));

        target.ry = clampedX * 10.5 * proximity;
        target.rx = -clampedY * 7.2 * proximity;
        target.ty = -14 * proximity;
        target.sc = 1 + 0.042 * proximity;
      }
      schedule();
    };

    const onMouseLeave = () => {
      target.rx = 0;
      target.ry = 0;
      target.ty = 0;
      target.sc = 1;
      schedule();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (tiltEl) tiltEl.style.transform = '';
    };
  }, [isClosedFront]);

  const isGatefoldOpen = spreadIndex === 2 && wallOpen;
  // When the 3-panel 30-client gatefold unfolds, keep all 3 panels centered inside the viewport.
  const activeScale = isGatefoldOpen
    ? Number((bookScale * 0.76).toFixed(3))
    : bookScale;

  const bookShiftX = isClosedFront
    ? '0%'
    : isClosedBack
      ? `${(25 * activeScale).toFixed(2)}%`
      : isGatefoldOpen
        ? `${(-24 * activeScale).toFixed(2)}%`
        : '0%';

  const leaves: LeafDef[] = [
    {
      id: 0,
      front: <SanataFrontCover onOpen={() => onChangeSpread(1)} />,
      back: <SanataSpread1Left onOpenAbout={onOpenAbout} />,
    },
    {
      id: 1,
      front: <SanataSpread1Right onSoundStamp={onSoundStamp} onSoundFlap={onSoundFlap} />,
      back: <SanataSpread2Left />,
    },
    {
      id: 2,
      front: (
        <SanataSpread2Right
          onSoundStamp={onSoundStamp}
          onSoundFlap={onSoundFlap}
          wallOpen={wallOpen}
          setWallOpen={setWallOpen}
        />
      ),
      back: <SanataSpread3Left onSelectProduct={onSelectProduct} />,
    },
    {
      id: 3,
      front: <SanataSpread3Right />,
      back: <SanataSpread4Left />,
    },
    {
      id: 4,
      front: <SanataSpread4Right onSoundStamp={onSoundStamp} />,
      back: <SanataSpread5Left />,
    },
    {
      id: 5,
      front: <SanataSpread5Right onSoundStamp={onSoundStamp} onSelectTeam={onSelectTeam} />,
      back: <SanataSpread6Left onSoundStamp={onSoundStamp} />,
    },
    {
      id: 6,
      front: <SanataSpread6Right onSelectArticle={onSelectArticle} />,
      back: <SanataSpread7Left />,
    },
    {
      id: 7,
      front: <SanataSpread7Right onSoundStamp={onSoundStamp} />,
      back: (
        <SanataBackCover
          onFlipBack={() => onChangeSpread(7)}
          onOpenContact={onOpenContact}
          onRestart={() => onChangeSpread(0)}
        />
      ),
    },
  ];

  return (
    <div className="book-stage pointer-events-none relative flex w-full items-center justify-center px-3 py-1 sm:px-6">
      <div
        ref={tiltRef}
        className="pointer-events-none flex w-full items-center justify-center will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
      <div
        ref={bookRef}
        className="book-3d pointer-events-none relative aspect-[1.42/1] w-[920px] shrink-0"
        style={{
          transform: `translateX(${bookShiftX}) scale(${activeScale})`,
        }}
      >
        {/* Hardcover backing shadow beneath the open book — fades in softly after cover opens */}
        <div
          className={`pointer-events-none absolute inset-y-[-1.4%] left-[-1.4%] right-[-1.4%] rounded-[14px] bg-[#162c52] shadow-[0_28px_60px_rgba(10,18,14,0.52)] transition-opacity ${
            isClosedFront || isClosedBack
              ? 'opacity-0 duration-150 delay-0'
              : 'opacity-100 duration-400 delay-350'
          }`}
        />

        {/* Peeking Sanata tag sticker corner tucked behind closed front cover */}
        <button
          type="button"
          onClick={() => onChangeSpread(1)}
          aria-label="Buka profil perusahaan"
          className={`absolute bottom-[6%] right-[-3.2%] z-0 h-[22%] w-[10%] rotate-[7deg] rounded-[7px] border-[3px] border-white bg-[#1b3560] shadow-[0_10px_22px_rgba(12,18,14,0.34)] transition-all hover:translate-x-1 overflow-hidden ${
            isClosedFront
              ? 'pointer-events-auto opacity-100 duration-300 delay-300'
              : 'pointer-events-none opacity-0 duration-150 delay-0'
          }`}
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[28%] bg-[#029ee6]"
          />
        </button>

        {/* Stacked paper edges — fade in ONLY after the turning cover lands so they never float in mid-air */}
        <div
          className={`pointer-events-none absolute inset-y-[1.2%] left-[-0.9%] w-[1.2%] rounded-l-[4px] transition-opacity ${
            isClosedFront || isClosedBack
              ? 'opacity-0 duration-100 delay-0'
              : 'opacity-100 duration-350 delay-450'
          }`}
          style={{
            background:
              'repeating-linear-gradient(90deg, #dedad0 0px, #f7f4ec 1px, #d2cec4 2px)',
          }}
        />
        <div
          className={`pointer-events-none absolute inset-y-[1.2%] right-[-0.9%] w-[1.2%] rounded-r-[4px] transition-opacity ${
            isClosedBack
              ? 'opacity-0 duration-100 delay-0'
              : 'opacity-100 duration-350 delay-200'
          }`}
          style={{
            background:
              'repeating-linear-gradient(90deg, #d2cec4 0px, #f7f4ec 1px, #dedad0 2px)',
          }}
        />

        {/* 8 Double-Sided Turning Leaves anchored at spine (left: 50%) */}
        {leaves.map((leaf, idx) => {
          const isFlipped = spreadIndex > idx;
          const isTopRight = !isFlipped && idx === spreadIndex;
          const isTopLeft = isFlipped && idx === spreadIndex - 1;
          const isBackCoverTop = isClosedBack && idx === leaves.length - 1;
          const zIndex = isBackCoverTop ? 32 : isFlipped ? 2 + idx : 24 - idx;

          return (
            <div
              key={leaf.id}
              className="book-leaf absolute inset-y-0 left-1/2 w-1/2"
              style={{
                transform: `rotateY(${isFlipped ? -180 : 0}deg)`,
                zIndex,
                pointerEvents: isTopRight || isTopLeft ? 'auto' : 'none',
              }}
            >
              {/* Front face (right page when unflipped) */}
              <div
                onClick={() => {
                  if (idx > 0 && idx < leaves.length - 1 && !(idx === 2 && wallOpen)) {
                    onChangeSpread(idx + 1);
                  }
                }}
                style={{ pointerEvents: isTopRight && !isFlipped ? 'auto' : 'none' }}
                className="book-face absolute inset-0 cursor-pointer"
              >
                {leaf.front}
                {idx > 0 && (
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-[10%] rounded-l-[2px]"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(20,18,14,0.22) 0%, rgba(20,18,14,0.08) 38%, rgba(20,18,14,0) 100%)',
                    }}
                  />
                )}
              </div>

              {/* Back face (left page when flipped) */}
              <div
                onClick={() => {
                  if (idx < leaves.length - 1) {
                    onChangeSpread(idx);
                  }
                }}
                style={{
                  transform: 'rotateY(180deg) translateZ(1px)',
                  pointerEvents: isTopLeft && isFlipped ? 'auto' : 'none',
                }}
                className="book-face book-face-back absolute inset-0 cursor-pointer"
              >
                {leaf.back}
                {idx < leaves.length - 1 && (
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 w-[10%] rounded-r-[2px]"
                    style={{
                      background:
                        'linear-gradient(270deg, rgba(20,18,14,0.22) 0%, rgba(20,18,14,0.08) 38%, rgba(20,18,14,0) 100%)',
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}

        {/* Central sewn spine seam shadow (matte) */}
        <div
          className={`pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[3px] -translate-x-1/2 transition-opacity ${
            isClosedFront || isClosedBack
              ? 'opacity-0 duration-100 delay-0'
              : 'opacity-100 duration-350 delay-350'
          }`}
          style={{
            background:
              'linear-gradient(90deg, rgba(16,14,12,0.28) 0%, rgba(16,14,12,0.12) 50%, rgba(16,14,12,0.28) 100%)',
          }}
        />
      </div>
      </div>
    </div>
  );
};
