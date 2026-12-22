import React, { useCallback, useEffect, useRef, useState } from 'react';
import { DotMatrixRibbon } from './DotMatrixArt';

interface IntroOverlayProps {
  onDone: () => void;
}

/**
 * Brief branded opening curtain when entering the web experience.
 * Automatically lifts to reveal the passport book, or can be skipped anytime.
 */
export const IntroOverlay: React.FC<IntroOverlayProps> = ({ onDone }) => {
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(onDone);
  const exitTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);
  const exitingRef = useRef(false);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  const handleSkip = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
    doneTimerRef.current = window.setTimeout(() => doneRef.current(), 580);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const exitDelay = prefersReduced ? 350 : 2100;

    exitTimerRef.current = window.setTimeout(() => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      setExiting(true);
    }, exitDelay);
    doneTimerRef.current = window.setTimeout(() => doneRef.current(), exitDelay + 620);

    return () => {
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleSkip]);

  return (
    <div
      onClick={handleSkip}
      role="dialog"
      aria-label="Pembukaan PT Sanata System"
      className={`leather-texture fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden px-6 text-white select-none transition-transform duration-[620ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
      style={{
        background: 'linear-gradient(148deg, #244780 0%, #1b3560 48%, #0e1d36 100%)',
      }}
    >
      {/* Subtle diagonal soft spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(2, 158, 230, 0.22) 0%, rgba(16, 33, 61, 0) 58%)',
        }}
      />

      {/* Minimal top bar corners */}
      <div className="pointer-events-none absolute inset-x-6 top-5 z-10 flex items-center justify-between font-mono text-[9.5px] tracking-[0.16em] text-white/65 sm:inset-x-10 sm:top-7">
        <span>EST. 2009</span>
        <span className="text-[#f4c842]">17 TAHUN</span>
      </div>

      {/* Centered brand composition */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="intro-mark w-[132px] sm:w-[164px]">
          <DotMatrixRibbon
            className="h-auto w-full drop-shadow-[0_12px_28px_rgba(6,14,32,0.55)]"
            mode="foil"
          />
        </div>

        <div className="mt-5 overflow-hidden">
          <h1
            className="intro-title font-display text-[clamp(2.5rem,7.2vw,4.5rem)] font-black uppercase leading-[0.88] tracking-[0.04em] text-[#f8fafc]"
            style={{
              textShadow: '0 2px 0 rgba(8,15,32,0.72)',
            }}
          >
            SANATA
          </h1>
        </div>

        <div className="mt-1.5 overflow-hidden">
          <p className="intro-subtitle font-display text-[clamp(1.1rem,2.6vw,1.65rem)] font-bold uppercase tracking-[0.22em] text-[#f4c842]">
            IT SOLUTIONS
          </p>
        </div>

        <p className="intro-caption mt-4 font-mono text-[9.5px] tracking-[0.18em] text-white/75 sm:text-[10.5px]">
          PT SANATA SYSTEM · DENPASAR, BALI
        </p>

        {/* Minimal hairline loading bar */}
        <div className="mt-7 h-[2px] w-[160px] overflow-hidden rounded-full bg-white/15 sm:w-[196px]">
          <div className="intro-progress h-full w-full origin-left bg-gradient-to-r from-[#029ee6] via-[#7ee2ff] to-[#f4c842]" />
        </div>
      </div>

      {/* Subtle skip hint */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-[9.5px] tracking-[0.14em] text-white/80 backdrop-blur-sm transition-colors hover:bg-white/15 hover:text-white"
      >
        LEWATI
      </button>

      {/* Bottom edge yellow-cyan accent strip revealed as curtain lifts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[4px]"
      >
        <div className="w-[30%] bg-[#f4c842]" />
        <div className="w-[40%] bg-[#029ee6]" />
        <div className="flex-1 bg-[#132645]" />
      </div>
    </div>
  );
};
