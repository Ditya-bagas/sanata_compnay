import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FULL_MONTHS, MONTHS, type PassportData } from '../../types/passport';
import { formatDateKey, getYearDaysCount } from '../../utils/storage';
import { DotMatrixRibbon } from '../DotMatrixArt';
import { DuotonePortrait } from '../DuotonePortrait';
import { FoilSeal } from '../FoilSeal';

interface PageCommonProps {
  data: PassportData;
  onUpdateData: (updater: (prev: PassportData) => PassportData) => void;
  onSoundStamp: () => void;
  onSoundFlap: () => void;
}

const PageKicker: React.FC<{ num: string; label: string; dark?: boolean }> = ({
  num,
  label,
  dark = false,
}) => (
  <div className="flex items-center gap-2 text-[9px] font-mono font-medium tracking-[0.12em] sm:text-[10px]">
    <span
      className={`rounded-[3px] px-1.5 py-[2px] leading-none tabular ${
        dark ? 'bg-[#1a1816] text-white' : 'bg-[#1c1a18] text-[#f5f3ec]'
      }`}
    >
      {num}
    </span>
    <span className={dark ? 'text-white/85' : 'text-[#2b2926]/80'}>{label}</span>
  </div>
);

/** Leaf 0 Front: Cobalt Pebble-Grain Leatherette Cover */
export const FrontCoverFace: React.FC<{ data: PassportData; onOpen: () => void }> = ({
  data,
  onOpen,
}) => {
  return (
    <div
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label="Open Builder Passport"
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[6px] rounded-r-[16px] leather-texture px-[8%] py-[7%] text-white shadow-[0_24px_55px_rgba(12,20,16,0.52),inset_0_1px_1px_rgba(255,255,255,0.22),inset_-2px_0_4px_rgba(18,22,60,0.45)]"
      style={{
        background:
          'linear-gradient(142deg, #4b5bb6 0%, #3d4b9f 48%, #2e3b88 100%)',
      }}
    >
      {/* Vertical stitched book spine crease */}
      <div
        className="pointer-events-none absolute inset-y-0 left-[5.5%] w-[6px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(14,18,52,0.48) 0%, rgba(160,175,245,0.22) 50%, rgba(14,18,52,0.25) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-y-[2%] left-[8.8%] w-px border-l border-dashed border-white/15" />

      {/* Subtle directional sunlight glare */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45 transition-opacity duration-500 group-hover:opacity-65"
        style={{
          background:
            'linear-gradient(128deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 44%, rgba(14,20,56,0.2) 100%)',
        }}
      />

      {/* Top metadata */}
      <div className="relative z-10 flex items-start justify-between pl-[5%] font-mono text-[8.5px] font-medium tracking-[0.14em] text-white/80 sm:text-[9.5px]">
        <span>{data.studioLabel.split(' ')[0]} EDITION</span>
        <span className="tabular">{data.year}</span>
      </div>

      {/* Main foil stamped title */}
      <div className="relative z-10 mt-[2%] pl-[5%] text-center">
        <h1
          className="font-display text-[clamp(2.1rem,4.5vw,3.9rem)] font-black uppercase leading-[0.86] tracking-[0.02em] text-[#f5f7ff]"
          style={{
            textShadow: '0 1px 0 rgba(20,26,75,0.6), 0 -0.5px 0 rgba(255,255,255,0.35)',
          }}
        >
          BUILDER
          <br />
          PASSPORT
        </h1>
      </div>

      {/* Centerpiece Dot-Matrix Ribbon */}
      <div className="relative z-10 mx-auto my-auto flex w-[60%] max-w-[235px] items-center justify-center pl-[5%] transition-transform duration-500 group-hover:scale-[1.03]">
        <DotMatrixRibbon className="h-auto w-full drop-shadow-[0_2px_8px_rgba(14,19,58,0.38)]" mode="foil" />
      </div>

      {/* Bottom embossed name */}
      <div className="relative z-10 pl-[5%] text-center">
        <p className="truncate font-mono text-[8px] font-medium tracking-[0.16em] text-white/80 sm:text-[9px]">
          {data.name}
        </p>
      </div>
    </div>
  );
};

/** Leaf 0 Back: Spread 1 Left — "01 YOUR YEAR" Identity Page */
export const Spread1LeftFace: React.FC<PageCommonProps> = ({ data, onUpdateData }) => {
  const mrzLine1 = `P<${data.studioLabel.slice(0, 3).toUpperCase()}${data.name.replace(/[^A-Z]/gi, '<').toUpperCase().slice(0, 26)}`.padEnd(32, '<');
  const mrzLine2 = `${data.passportCode.replace(/[^A-Z0-9]/g, '')}<<${data.year}0${data.appsBuilt}<<0${data.daysBuilt}<<<<<<`.slice(0, 32);

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#edeae1] px-[8%] py-[7%] text-[#1f2128]">
      {/* Blue security guilloche header line */}
      <div className="flex items-center justify-between">
        <PageKicker num="01" label="YOUR YEAR" />
        <span className="font-mono text-[8px] tracking-[0.16em] text-[#4552c8]/70">
          NO. {data.passportCode.slice(-4)}
        </span>
      </div>

      {/* Main passport identity grid */}
      <div className="mt-[4%] flex flex-1 flex-col justify-center">
        <div className="grid grid-cols-[1.08fr_0.92fr] items-start gap-[8%]">
          <DuotonePortrait
            imageUrl={data.portraitDataUrl}
            name={data.name}
            onUpload={(url) => onUpdateData((prev) => ({ ...prev, portraitDataUrl: url }))}
          />

          <div className="flex flex-col gap-5 pt-2 sm:gap-7">
            <div>
              <p className="font-mono text-[8px] font-medium tracking-[0.14em] text-[#6d6c68] sm:text-[9px]">
                DAYS IN BUILD
              </p>
              <p className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-none text-[#4651c6] tabular">
                {data.daysBuilt}
              </p>
            </div>
            <div>
              <p className="font-mono text-[8px] font-medium tracking-[0.14em] text-[#6d6c68] sm:text-[9px]">
                APPS BUILT
              </p>
              <p className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-none text-[#4651c6] tabular">
                {data.appsBuilt}
              </p>
            </div>
            <div className="hidden border-t border-[#4651c6]/15 pt-2.5 sm:block">
              <p className="font-mono text-[7.5px] tracking-[0.12em] text-[#6d6c68]">
                ISSUED
              </p>
              <p className="font-mono text-[10px] font-medium text-[#2c2f3b] tabular">
                {MONTHS[data.activeMonthIndex]} {data.year}
              </p>
            </div>
          </div>
        </div>

        {/* Name banner */}
        <div className="mt-[9%] border-t border-b border-[#4651c6]/20 py-2.5 text-center">
          <p className="truncate font-display text-[clamp(1.02rem,1.9vw,1.5rem)] font-extrabold uppercase tracking-[0.03em] text-[#4651c6]">
            {data.name}
          </p>
        </div>
      </div>

      {/* Subtle passport MRZ zone */}
      <div className="mt-2 select-none space-y-0.5 font-mono text-[7px] leading-tight tracking-[0.09em] text-[#6c6b66]/65 sm:text-[8px]">
        <p className="truncate">{mrzLine1}</p>
        <p className="truncate">{mrzLine2}</p>
      </div>
    </div>
  );
};

/** Leaf 1 Front: Spread 1 Right — "YOUR YEAR, STAMPED" + Interactive HELLO sticker */
export const Spread1RightFace: React.FC<PageCommonProps> = ({
  data,
  onUpdateData,
  onSoundStamp,
}) => {
  const [stickerPop, setStickerPop] = useState(false);

  const handleStampMonth = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    onSoundStamp();
    onUpdateData((prev) => ({ ...prev, activeMonthIndex: idx }));
  };

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#f1eee6] px-[8%] py-[7%] text-[#1f2128]">
      {/* Header */}
      <div>
        <h2 className="font-display text-[clamp(1.65rem,3vw,2.65rem)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[#1c1a18]">
          YOUR YEAR, STAMPED
        </h2>
        <p className="mt-2 font-serif text-[clamp(0.76rem,1.05vw,0.92rem)] text-[#524f49]">
          You started in {FULL_MONTHS[data.activeMonthIndex]} and built on{' '}
          <span className="font-semibold text-[#1c1a18] tabular">{data.daysBuilt}</span> days.
        </p>
      </div>

      {/* 4x3 Month grid with interactive circular ink stamp */}
      <div className="my-auto grid grid-cols-3 gap-x-2 gap-y-[7%] py-4 sm:py-6">
        {MONTHS.map((month, idx) => {
          const isActive = idx === data.activeMonthIndex;
          return (
            <button
              key={month}
              type="button"
              onClick={(e) => handleStampMonth(idx, e)}
              className="group relative flex h-12 items-center justify-center rounded-md transition-colors hover:bg-[#4651c6]/5 focus-visible:outline-2 focus-visible:outline-[#4651c6] sm:h-16"
              aria-label={`Stamp ${FULL_MONTHS[idx]}`}
              title={`Click to stamp ${FULL_MONTHS[idx]}`}
            >
              {isActive ? (
                <div
                  key={`stamp-${idx}`}
                  className="stamp-pop ink-stamp pointer-events-none flex h-[54px] w-[54px] flex-col items-center justify-center rounded-full border-[2.5px] border-[#4550c9] bg-[#4550c9]/10 text-[#3c46b8] shadow-[inset_0_0_0_1.5px_rgba(69,80,201,0.5)] sm:h-[68px] sm:w-[68px]"
                >
                  <div className="flex h-[46px] w-[46px] flex-col items-center justify-center rounded-full border border-dashed border-[#4550c9]/70 sm:h-[58px] sm:w-[58px]">
                    <span className="font-display text-[13px] font-black leading-none tracking-[0.04em] sm:text-[16px]">
                      {month}
                    </span>
                    <span className="mt-0.5 font-mono text-[6.5px] font-semibold tracking-[0.08em] tabular sm:text-[7.5px]">
                      {data.daysBuilt} DAYS
                    </span>
                  </div>
                </div>
              ) : (
                <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-[#b4b0a7] transition-colors group-hover:text-[#4651c6]/70 sm:text-[13px]">
                  {month}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Subtle hint */}
      <p className="font-mono text-[8px] tracking-[0.1em] text-[#8d8980]">
        CLICK ANY MONTH TO RESTAMP
      </p>

      {/* Interactive red "HELLO my name is" sticker hanging off bottom-right */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
          setStickerPop(false);
          requestAnimationFrame(() => setStickerPop(true));
        }}
        style={{ ['--sticker-rot' as string]: '-8deg' }}
        className={`absolute -bottom-[4%] -right-[8%] z-20 w-[44%] max-w-[175px] -rotate-[8deg] overflow-hidden rounded-[9px] bg-white p-[5px] text-left shadow-[0_12px_26px_rgba(24,20,16,0.28)] transition-transform duration-200 hover:-translate-y-1 hover:-rotate-[5deg] focus-visible:outline-2 focus-visible:outline-[#c93c32] ${
          stickerPop ? 'sticker-bounce' : ''
        }`}
        aria-label={`Hello my name is ${data.greetingInitial}`}
      >
        <div className="rounded-[5px] border border-[#d6483e]/30 bg-white overflow-hidden">
          <div className="bg-[#d6483e] px-2 py-1 text-center text-white">
            <p className="font-display text-[14px] font-black uppercase leading-none tracking-[0.06em] sm:text-[18px]">
              HELLO
            </p>
            <p className="font-serif text-[7px] italic opacity-95 sm:text-[8px]">
              my name is
            </p>
          </div>
          <div className="flex h-10 items-center justify-center bg-[#faf9f5] sm:h-12">
            <span className="font-serif text-[22px] font-bold italic text-[#1f1d1a] sm:text-[26px]">
              {data.greetingInitial || data.name.charAt(0)}
            </span>
          </div>
          <div className="h-2 bg-[#d6483e]" />
        </div>
      </button>
    </div>
  );
};

/** Leaf 1 Back: Spread 2 Left — Coral "02 WHAT YOU BUILT" */
export const Spread2LeftFace: React.FC<PageCommonProps> = ({ data }) => {
  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[8%] py-[7%] text-[#1c1a18]"
      style={{
        background: 'linear-gradient(155deg, #ee827f 0%, #e67674 62%, #d96968 100%)',
      }}
    >
      <PageKicker num="02" label="WHAT YOU BUILT" />

      <div className="my-auto flex flex-col justify-center">
        <div
          className="font-display text-[clamp(8.5rem,17vw,14.5rem)] font-black leading-[0.82] tracking-[-0.04em] text-[#1e1b18] tabular"
          style={{ textShadow: '0 2px 0 rgba(255,255,255,0.12)' }}
        >
          {data.appsBuilt}
        </div>
        <p className="mt-2 font-serif text-[clamp(1.25rem,2.4vw,2rem)] font-normal text-[#1e1b18]">
          apps built.
        </p>
      </div>

      <div className="flex items-center justify-between font-mono text-[8.5px] tracking-[0.12em] text-[#1e1b18]/65">
        <span>PORTFOLIO RECORD</span>
        <span className="tabular">{data.year}</span>
      </div>
    </div>
  );
};

/** Leaf 2 Front: Spread 2 Right — Coral under-page + hinged "THE WALL" dark fold-out flap */
export const Spread2RightFace: React.FC<
  PageCommonProps & { wallOpen: boolean; setWallOpen: (open: boolean) => void }
> = ({ data, onUpdateData, onSoundFlap, wallOpen, setWallOpen }) => {
  const [hoveredDay, setHoveredDay] = useState<{ date: string; level: number } | null>(null);

  // Build 12 x 31 calendar grid
  const monthRows = useMemo(() => {
    return MONTHS.map((label, mIdx) => {
      const daysInMonth = getYearDaysCount(data.year, mIdx);
      const cells = Array.from({ length: 31 }, (_, dIdx) => {
        const day = dIdx + 1;
        if (day > daysInMonth) return null;
        const key = formatDateKey(data.year, mIdx, day);
        return { key, day, level: data.activeDates[key] ?? 0 };
      });
      return { label, mIdx, cells };
    });
  }, [data.activeDates, data.year]);

  const toggleDay = (dateKey: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onSoundFlap();
    onUpdateData((prev) => {
      const current = prev.activeDates[dateKey] ?? 0;
      const nextLevel = current >= 4 ? 0 : current + 2;
      const nextDates = { ...prev.activeDates };
      if (nextLevel === 0) {
        delete nextDates[dateKey];
      } else {
        nextDates[dateKey] = Math.min(4, nextLevel);
      }
      const nextDaysBuilt = Object.values(nextDates).filter((v) => v > 0).length;
      return {
        ...prev,
        activeDates: nextDates,
        daysBuilt: nextDaysBuilt,
      };
    });
  };

  return (
    <div
      className="relative flex h-full w-full overflow-visible rounded-r-[10px]"
      style={{
        background: 'linear-gradient(155deg, #e87a78 0%, #de6e6d 100%)',
      }}
    >
      {/* Under-layer (revealed when THE WALL flap unfolds) */}
      <div className="paper-grain relative flex h-full w-full flex-col justify-between px-[9%] py-[8%] text-[#1f1c19]">
        <div className="mt-[4%] flex items-baseline justify-between">
          <div>
            <p className="font-display text-[clamp(3.2rem,5.8vw,4.8rem)] font-light leading-none tabular">
              {data.appsBuilt}
            </p>
          </div>
          <p className="font-serif text-[clamp(0.85rem,1.2vw,1.05rem)] text-[#1f1c19]/80">
            web apps
          </p>
        </div>

        <div className="my-auto max-w-[210px] space-y-2 border-t border-[#1f1c19]/15 pt-4 font-mono text-[8.5px] leading-relaxed text-[#1f1c19]/75">
          <p className="font-semibold text-[#1f1c19]">SPOTLIGHT BUILD</p>
          <p>{data.marathonApp} — {data.marathonSteps} agent steps</p>
          <p className="tabular">{data.daysBuilt} active build days logged in {data.year}.</p>
        </div>

        <div className="flex items-end justify-between">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSoundFlap();
              setWallOpen(false);
            }}
            className="font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-[#1f1c19]/80 underline underline-offset-4 transition-colors hover:text-[#1f1c19]"
          >
            Close wall
          </button>

          {/* Embossed metallic silver seal */}
          <FoilSeal
            variant="silver"
            year={data.year}
            label="Z."
            className="h-[72px] w-[72px] sm:h-[88px] sm:w-[88px]"
          />
        </div>
      </div>

      {/* Hinged Dark Charcoal Gatefold Flap ("THE WALL") */}
      <div
        className={`wall-flap absolute inset-y-0 right-0 z-20 w-[86%] ${
          wallOpen ? 'wall-flap-open' : ''
        }`}
      >
        {/* Front of flap (closed state) */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onSoundFlap();
            setWallOpen(true);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              onSoundFlap();
              setWallOpen(true);
            }
          }}
          className="book-face dark-speckle group absolute inset-0 flex cursor-pointer flex-col justify-between overflow-hidden rounded-r-[10px] rounded-l-[4px] px-[10%] py-[8%] shadow-[-8px_0_24px_rgba(20,16,14,0.34),inset_1px_0_0_rgba(255,255,255,0.08)]"
        >
          <div>
            <h2 className="font-display text-[clamp(3.1rem,6.3vw,5.4rem)] font-black uppercase leading-[0.83] tracking-[-0.02em] text-[#ee7b78]">
              THE
              <br />
              WALL
            </h2>
            <p className="mt-4 max-w-[190px] font-serif text-[clamp(0.76rem,1.05vw,0.92rem)] leading-snug text-[#f2efe8]">
              Every square is a day of your year.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#ee7b78] transition-transform duration-200 group-hover:translate-x-1 sm:text-[10.5px]">
            <span>OPEN ME</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Back of flap (unfolded right panel showing full 365-day activity matrix) */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="book-face book-face-back paper-grain absolute inset-0 flex flex-col justify-between rounded-r-[12px] rounded-l-[2px] bg-[#edeae1] px-[7%] py-[6%] text-[#1f1c19] shadow-[10px_8px_28px_rgba(14,22,16,0.34)]"
        >
          <div className="flex items-center justify-between border-b border-[#1f1c19]/10 pb-2">
            <span className="font-mono text-[8.5px] font-medium tracking-[0.14em] text-[#6d6a62] tabular">
              {data.year}
            </span>
            <span className="font-mono text-[8px] text-[#6d6a62]">
              {hoveredDay
                ? `${hoveredDay.date} · ${hoveredDay.level > 0 ? `Level ${hoveredDay.level}` : 'Rest day'}`
                : 'Click any square to log'}
            </span>
          </div>

          {/* Vertical 12-month day grid */}
          <div className="my-auto flex flex-col gap-[5px] py-2 sm:gap-[7px]">
            {monthRows.map(({ label, mIdx, cells }) => (
              <div key={label} className="grid grid-cols-[26px_1fr] items-center gap-1.5">
                <span className="font-mono text-[7px] font-medium tracking-[0.06em] text-[#7a766e] sm:text-[8px]">
                  {label}
                </span>
                <div className="grid grid-cols-[repeat(31,minmax(0,1fr))] gap-[1.5px] sm:gap-[2px]">
                  {cells.map((cell, i) => {
                    if (!cell) {
                      return <span key={`${mIdx}-empty-${i}`} className="h-[11px] sm:h-[14px]" />;
                    }
                    const bg =
                      cell.level >= 4
                        ? '#1c1a18'
                        : cell.level === 3
                          ? '#4a4742'
                          : cell.level === 2
                            ? '#7d7971'
                            : cell.level === 1
                              ? '#b8b3a8'
                              : '#e2dfd6';
                    return (
                      <button
                        key={cell.key}
                        type="button"
                        onClick={(e) => toggleDay(cell.key, e)}
                        onMouseEnter={() => setHoveredDay({ date: cell.key, level: cell.level })}
                        onMouseLeave={() => setHoveredDay(null)}
                        aria-label={`${cell.key}, activity level ${cell.level}`}
                        className="h-[11px] w-full rounded-[1px] transition-transform hover:scale-125 sm:h-[14px]"
                        style={{ backgroundColor: bg }}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-[#1f1c19]/10 pt-2 font-mono text-[7.5px] tracking-[0.08em] text-[#6d6a62]">
            <div className="flex items-center gap-1">
              <span>LESS</span>
              <span className="inline-block h-2 w-2 rounded-[1px] bg-[#e2dfd6]" />
              <span className="inline-block h-2 w-2 rounded-[1px] bg-[#7d7971]" />
              <span className="inline-block h-2 w-2 rounded-[1px] bg-[#1c1a18]" />
              <span>MORE</span>
            </div>
            <span className="font-semibold text-[#1f1c19] tabular">
              {data.daysBuilt} DAYS BUILT
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
