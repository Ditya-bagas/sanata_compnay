import React, { useState } from 'react';
import { ArrowRight, Moon, Sparkles } from 'lucide-react';
import { type PassportData } from '../../types/passport';
import { DotMatrixMedicalCross, DotMatrixRibbon } from '../DotMatrixArt';
import { FoilSeal } from '../FoilSeal';

interface PageCommonProps {
  data: PassportData;
  onSoundStamp: () => void;
}

const PageKicker: React.FC<{ num: string; label: string; dark?: boolean }> = ({
  num,
  label,
  dark = false,
}) => (
  <div className="flex items-center gap-2 font-mono text-[9px] font-medium tracking-[0.12em] sm:text-[10px]">
    <span
      className={`rounded-[3px] px-1.5 py-[2px] leading-none tabular ${
        dark ? 'bg-white text-[#2f399f]' : 'bg-[#1c1a18] text-[#f5f3ec]'
      }`}
    >
      {num}
    </span>
    <span className={dark ? 'text-white/85' : 'text-[#2b2926]/80'}>{label}</span>
  </div>
);

/** Leaf 2 Back: Spread 3 Left — "03 HOW YOU BUILT IT" */
export const Spread3LeftFace: React.FC<PageCommonProps> = ({ data }) => {
  const meters = Math.round(data.marathonSteps * 0.75);
  const sprintPct = Math.min(100, Math.round((meters / 500) * 100));

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#edeae3] px-[8%] py-[7%] text-[#1f2128]">
      {/* Faint technical graph ruling */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(70,81,198,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(70,81,198,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10">
        <PageKicker num="03" label="HOW YOU BUILT IT" />
      </div>

      <div className="relative z-10 my-auto space-y-6 py-4 sm:space-y-8">
        <div>
          <p className="font-display text-[clamp(3.2rem,5.8vw,4.9rem)] font-medium leading-[0.88] tracking-[-0.02em] text-[#4651c6] tabular">
            {data.promptsSent}
          </p>
          <p className="mt-1 font-serif text-[clamp(0.85rem,1.25vw,1.05rem)] text-[#2a2824]">
            prompts sent.
          </p>
        </div>

        <div>
          <p className="font-display text-[clamp(3.2rem,5.8vw,4.9rem)] font-medium leading-[0.88] tracking-[-0.02em] text-[#4651c6] tabular">
            {data.avgStepsPerPrompt}
          </p>
          <p className="mt-1 font-serif text-[clamp(0.85rem,1.25vw,1.05rem)] text-[#2a2824]">
            steps per prompt, on average.
          </p>
        </div>
      </div>

      {/* Mint footstep ruler track */}
      <div className="relative z-10 rounded-[6px] bg-[#d6e4d8] px-3.5 py-3 shadow-[inset_0_0_0_1px_rgba(32,62,38,0.12)] sm:px-4">
        <div className="flex items-start justify-between gap-2 text-[8.5px] leading-snug text-[#273c2b] sm:text-[9.5px]">
          <span className="max-w-[130px] font-serif italic">
            If each agent step is a footstep…
          </span>
          <span className="max-w-[135px] text-right font-mono text-[7.5px] font-medium tabular sm:text-[8.5px]">
            That&apos;s {meters} m, {sprintPct}% of the way to a 500 m sprint.
          </span>
        </div>

        {/* Ruler bar */}
        <div className="relative mt-4 h-6 border-b border-[#273c2b]/40">
          {/* Progress track */}
          <div
            className="absolute bottom-[1px] left-0 h-[3px] bg-[#36643f]"
            style={{ width: `${Math.min(100, (meters / 450) * 100)}%` }}
          />
          {/* Runner dot */}
          <div
            className="absolute bottom-[-3px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-[#d6e4d8] bg-[#273c2b]"
            style={{ left: `${Math.min(98, (meters / 450) * 100)}%` }}
          />
          {/* Tick marks */}
          {[0, 100, 200, 300, 400].map((mark) => (
            <div
              key={mark}
              className="absolute bottom-0 flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${(mark / 450) * 100}%` }}
            >
              <span className="mb-1 font-mono text-[7px] text-[#35503a] tabular">{mark}</span>
              <span className="h-2 w-px bg-[#273c2b]/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/** Leaf 3 Front: Spread 3 Right — Marathon Bib Sticker */
export const Spread3RightFace: React.FC<PageCommonProps> = ({ data }) => {
  return (
    <div className="paper-grain relative flex h-full w-full items-center justify-center overflow-hidden rounded-r-[10px] bg-[#eceae2] px-[8%] py-[8%]">
      {/* Subtle tilted marathon bib */}
      <div
        className="relative flex w-full max-w-[275px] -rotate-[1.5deg] flex-col justify-between overflow-hidden rounded-[6px] bg-[#fbfaf6] shadow-[0_14px_30px_rgba(24,22,18,0.18),inset_0_0_0_1px_rgba(28,26,24,0.09)] transition-transform duration-300 hover:rotate-0"
      >
        {/* Corner safety-pin dots */}
        <span className="absolute left-2.5 top-2.5 h-2 w-2 rounded-full border border-black/20 bg-[#dcd9d0]" />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border border-black/20 bg-[#dcd9d0]" />

        {/* Green race banner */}
        <div className="flex items-center justify-between bg-[#5a8462] px-4 py-2.5 text-white">
          <span className="font-display text-[11px] font-bold tracking-[0.08em] sm:text-[13px]">
            BUILD MARATHON
          </span>
          <span className="font-mono text-[9.5px] font-semibold tabular sm:text-[11px]">
            {data.year}
          </span>
        </div>

        {/* Bib Number */}
        <div className="px-5 py-7 text-center sm:py-9">
          <p className="font-display text-[clamp(4.4rem,8vw,6.8rem)] font-black leading-[0.86] tracking-[-0.03em] text-[#1c1a18] tabular">
            {data.marathonSteps}
          </p>
          <p className="mt-2 font-mono text-[8px] font-medium tracking-[0.14em] text-[#7a766d] sm:text-[9px]">
            LONGEST RUN (STEPS)
          </p>
        </div>

        {/* Tear perforation line */}
        <div className="border-t border-dashed border-[#c5c0b5]" />

        {/* App info footer */}
        <div className="flex items-center justify-between bg-[#f4f2ec] px-4 py-3.5">
          <div>
            <p className="font-serif text-[14px] font-semibold leading-tight text-[#1c1a18] sm:text-[16px]">
              {data.marathonApp}
            </p>
            <p className="font-mono text-[8.5px] text-[#78746c] tabular">
              {data.marathonTurns} turns
            </p>
          </div>
          <span className="font-mono text-[7.5px] tracking-[0.12em] text-[#5a8462]">
            VERIFIED
          </span>
        </div>

        {/* Subtle side cutout tabs */}
        <div className="absolute inset-y-[32%] -left-1.5 w-3 rounded-full bg-[#eceae2]" />
        <div className="absolute inset-y-[32%] -right-1.5 w-3 rounded-full bg-[#eceae2]" />
      </div>
    </div>
  );
};

/** Leaf 3 Back: Spread 4 Left — Marigold Yellow "04 MOST OF YEAR" */
export const Spread4LeftFace: React.FC<PageCommonProps> = ({ data }) => {
  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[8%] py-[7%] text-[#1c1a18]"
      style={{
        background: 'linear-gradient(155deg, #f6d365 0%, #efc54f 58%, #e4b63d 100%)',
      }}
    >
      <div>
        <PageKicker num="04" label="MOST OF YEAR" />
        <h2 className="mt-4 font-display text-[clamp(3.3rem,6.3vw,5.4rem)] font-black leading-[0.86] tracking-[-0.025em] text-[#1c1a18] tabular">
          {data.tokensGenerated}
        </h2>
        <p className="mt-2 max-w-[230px] font-serif text-[clamp(0.84rem,1.2vw,1.02rem)] leading-snug text-[#2b2619]">
          tokens generated, enough to fill{' '}
          <span className="font-semibold tabular">{data.tokensPages}</span> pages.
        </p>
      </div>

      {/* Isometric stacked paper reams illustration */}
      <div className="my-auto flex items-center justify-center py-2">
        <svg
          viewBox="0 0 280 120"
          className="h-auto w-[92%] max-w-[270px]"
          role="img"
          aria-label="Stacked printed pages representation"
        >
          {/* Left short stack */}
          <g transform="translate(22, 46)">
            <polygon points="0,12 42,0 82,12 40,24" fill="#faf8f0" />
            <polygon points="0,12 40,24 40,56 0,44" fill="#e6e1d3" />
            <polygon points="40,24 82,12 82,44 40,56" fill="#d3ccba" />
            {[18, 25, 32, 39].map((y) => (
              <line key={y} x1="42" y1={y} x2="80" y2={y - 11} stroke="#b6af9e" strokeWidth="0.7" />
            ))}
          </g>
          {/* Middle tall stack */}
          <g transform="translate(100, 18)">
            <polygon points="0,12 42,0 82,12 40,24" fill="#fffdf6" />
            <polygon points="0,12 40,24 40,84 0,72" fill="#e9e4d7" />
            <polygon points="40,24 82,12 82,72 40,84" fill="#d4cdbc" />
            {[20, 28, 36, 44, 52, 60, 68].map((y) => (
              <line key={y} x1="42" y1={y} x2="80" y2={y - 11} stroke="#b6af9e" strokeWidth="0.7" />
            ))}
          </g>
          {/* Right medium stack */}
          <g transform="translate(178, 36)">
            <polygon points="0,12 42,0 82,12 40,24" fill="#fbf9f2" />
            <polygon points="0,12 40,24 40,66 0,54" fill="#e6e1d3" />
            <polygon points="40,24 82,12 82,54 40,66" fill="#cfc8b6" />
            {[19, 27, 35, 43, 51].map((y) => (
              <line key={y} x1="42" y1={y} x2="80" y2={y - 11} stroke="#b6af9e" strokeWidth="0.7" />
            ))}
          </g>
        </svg>
      </div>

      {/* Thinking tokens footnote */}
      <div className="flex items-end gap-3 border-t border-[#1c1a18]/15 pt-3">
        <span className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-none text-[#1c1a18] tabular">
          {data.thinkingTokens}
        </span>
        <span className="max-w-[165px] font-serif text-[8.5px] leading-snug text-[#2f291c] sm:text-[9.5px]">
          tokens of thinking before it answered you.
        </span>
      </div>
    </div>
  );
};

/** Leaf 4 Front: Spread 4 Right — "New skills you picked up." + overhanging book sticker */
export const Spread4RightFace: React.FC<PageCommonProps> = ({ data, onSoundStamp }) => {
  const letters = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const [pop, setPop] = useState(false);

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#edeae2] px-[8%] py-[7%] text-[#1f1d1a]">
      <div>
        <h2 className="font-serif text-[clamp(1.35rem,2.1vw,1.8rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#1c1a18]">
          New skills you picked up.
        </h2>
        <p className="mt-1.5 font-mono text-[8px] tracking-[0.12em] text-[#7c786e]">
          AND WHEN YOU FIRST TRIED EACH ONE
        </p>
      </div>

      {/* Timeline axis + stamps */}
      <div className="relative my-auto flex flex-1 flex-col pt-4">
        <div className="grid grid-cols-12 border-b border-[#b9b4a8] pb-1.5 text-center font-mono text-[7.5px] font-medium text-[#7e7a70]">
          {letters.map((l, idx) => (
            <span key={idx} className={idx === data.activeMonthIndex ? 'font-bold text-[#1c1a18]' : ''}>
              {l}
            </span>
          ))}
        </div>

        {/* Hairline vertical tracks */}
        <div className="relative flex-1">
          <div className="pointer-events-none absolute inset-0 grid grid-cols-12">
            {letters.map((_, idx) => (
              <div key={idx} className="border-r border-[#1c1a18]/[0.04]" />
            ))}
          </div>

          {/* Skill stamp cards */}
          <div className="relative z-10 flex flex-col gap-5 pt-7">
            {data.skills.map((skill, idx) => {
              const leftPct = Math.min(54, Math.max(8, (skill.monthIndex / 11) * 58));
              return (
                <div
                  key={skill.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSoundStamp();
                  }}
                  style={{
                    marginLeft: `${leftPct - (idx % 2) * 8}%`,
                    transform: `rotate(${idx % 2 === 0 ? -3 : 2.5}deg)`,
                  }}
                  className="group flex w-[132px] cursor-pointer items-center gap-2 rounded-[3px] border-[3px] border-white bg-[#faf8f2] p-1.5 shadow-[0_6px_14px_rgba(24,22,18,0.16)] transition-transform duration-200 hover:scale-105 hover:rotate-0 sm:w-[152px]"
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] text-white"
                    style={{ backgroundColor: skill.color }}
                  >
                    <Sparkles className="h-4 w-4" style={{ color: skill.accent }} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-[11px] font-bold leading-none text-[#1c1a18] sm:text-[12px]">
                      {skill.title}
                    </p>
                    <p className="mt-1 font-mono text-[6.5px] tracking-[0.06em] text-[#706c64] tabular">
                      {skill.dateLabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Overhanging die-cut stacked books sticker */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
          setPop(false);
          requestAnimationFrame(() => setPop(true));
        }}
        style={{ ['--sticker-rot' as string]: '4deg' }}
        className={`absolute -right-[14%] bottom-[16%] z-20 w-[34%] max-w-[130px] rotate-[4deg] drop-shadow-[0_12px_20px_rgba(22,20,16,0.28)] transition-transform duration-200 hover:scale-105 ${
          pop ? 'sticker-bounce' : ''
        }`}
        aria-label="Built in Tokens book stack sticker"
      >
        <svg viewBox="0 0 130 140" className="h-auto w-full">
          {/* White die-cut sticker border */}
          <path
            d="M16 116 L12 88 L22 72 L18 46 L48 16 L88 22 L116 48 L112 96 L120 118 L72 132 Z"
            fill="#ffffff"
          />
          {/* Book 3 bottom (blue) */}
          <rect x="20" y="92" width="90" height="22" rx="4" fill="#4651c6" transform="rotate(-6 65 103)" />
          <rect x="24" y="97" width="80" height="10" rx="2" fill="#e9ecf9" transform="rotate(-6 65 103)" />
          {/* Book 2 middle (yellow) */}
          <rect x="22" y="68" width="84" height="22" rx="4" fill="#efc54f" transform="rotate(5 64 79)" />
          <rect x="26" y="73" width="74" height="9" rx="2" fill="#fdf7df" transform="rotate(5 64 79)" />
          {/* Book 1 top (coral) */}
          <rect x="28" y="42" width="78" height="24" rx="4" fill="#e67674" transform="rotate(-8 67 54)" />
          <rect x="33" y="47" width="66" height="9" rx="2" fill="#fcebe9" transform="rotate(-8 67 54)" />
          {/* Stamp ribbon label */}
          <rect x="18" y="108" width="94" height="18" rx="4" fill="#2d6044" transform="rotate(-3 65 117)" />
          <text
            x="65"
            y="120"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="Barlow Condensed, sans-serif"
            fontWeight="800"
            letterSpacing="0.8"
            fill="#ffffff"
            transform="rotate(-3 65 117)"
          >
            BUILT IN TOKENS
          </text>
        </svg>
      </button>
    </div>
  );
};

/** Leaf 4 Back: Spread 5 Left — Deep Cobalt "05 YOUR RHYTHM" */
export const Spread5LeftFace: React.FC<PageCommonProps> = ({ data }) => {
  // Build sunburst radial clock wedges for peak hours (e.g. 7AM - 12PM)
  const ticks = Array.from({ length: 24 }, (_, hour) => {
    const isPeak = hour >= data.peakStartHour && hour <= data.peakEndHour;
    const angleDeg = (hour / 24) * 360 - 90;
    const angleRad = (angleDeg * Math.PI) / 180;
    const inner = 36;
    const outer = isPeak ? (hour === 9 || hour === 10 ? 74 : 62) : 44;
    return { hour, isPeak, angleRad, inner, outer };
  });

  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[8%] py-[7%] text-white"
      style={{
        background: 'linear-gradient(155deg, #4b56cf 0%, #3d48bc 60%, #323ca8 100%)',
      }}
    >
      <div>
        <PageKicker num="05" label="YOUR RHYTHM" dark />
        <p className="mt-5 font-serif text-[clamp(1.05rem,1.65vw,1.38rem)] font-normal text-white/95">
          You build best on
        </p>
        <h2 className="mt-1 font-serif text-[clamp(2.2rem,3.9vw,3.3rem)] font-semibold leading-[0.95] tracking-[-0.02em] text-white">
          {data.bestDayName}
          <br />
          {data.bestPeriod}.
        </h2>
      </div>

      {/* Moon + radial clock sunburst */}
      <div className="relative my-auto flex flex-col items-center justify-center pt-4">
        <div className="mb-1 flex items-center gap-1.5 text-[#f6d365]/90">
          <Moon className="h-5 w-5 fill-[#f6d365]/90" />
        </div>

        <svg viewBox="0 0 180 180" className="h-auto w-[74%] max-w-[215px]">
          <circle cx="90" cy="90" r="34" fill="#2c3599" fillOpacity="0.65" />
          <circle
            cx="90"
            cy="90"
            r="34"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          {ticks.map(({ hour, isPeak, angleRad, inner, outer }) => {
            const x1 = 90 + Math.cos(angleRad) * inner;
            const y1 = 90 + Math.sin(angleRad) * inner;
            const x2 = 90 + Math.cos(angleRad) * outer;
            const y2 = 90 + Math.sin(angleRad) * outer;
            return (
              <line
                key={hour}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isPeak ? '#f5cf58' : 'rgba(255,255,255,0.25)'}
                strokeWidth={isPeak ? 9 : 2.5}
                strokeLinecap="round"
              />
            );
          })}
          <text
            x="90"
            y="84"
            textAnchor="middle"
            fontSize="6.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="0.8"
            fill="rgba(255,255,255,0.72)"
          >
            PEAK HOURS
          </text>
          <text
            x="90"
            y="99"
            textAnchor="middle"
            fontSize="11.5"
            fontFamily="Barlow Condensed, sans-serif"
            fontWeight="800"
            letterSpacing="0.5"
            fill="#f5cf58"
          >
            {data.peakHoursLabel}
          </text>
        </svg>
      </div>
    </div>
  );
};

/** Leaf 5 Front: Spread 5 Right — Streak + Weekly Bars + "Greetings from" Postcard */
export const Spread5RightFace: React.FC<PageCommonProps> = ({ data, onSoundStamp }) => {
  const maxScore = Math.max(10, ...data.weeklyPattern.map((d) => d.score));

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#f1eee6] px-[8%] py-[7%] text-[#1c1a18]">
      <div>
        <p className="font-serif text-[clamp(0.95rem,1.4vw,1.15rem)] text-[#36332f]">
          Your longest streak
        </p>
        <p className="mt-1 font-display text-[clamp(4rem,7vw,5.8rem)] font-black leading-[0.82] text-[#4651c6] tabular">
          {data.longestStreak}
        </p>
        <p className="mt-1 font-serif text-[clamp(0.92rem,1.35vw,1.12rem)] text-[#2a2824]">
          days in a row.
        </p>

        {/* Three yellow streak tiles */}
        <div className="mt-5 flex items-center gap-2">
          {data.streakDays.map((day, idx) => (
            <div
              key={`${day}-${idx}`}
              className="flex h-10 w-10 flex-col items-center justify-center rounded-[4px] border border-[#c99e2d]/50 bg-[#f6d365] shadow-[0_2px_0_rgba(145,108,20,0.28)] sm:h-11 sm:w-11"
            >
              <span className="font-mono text-[8px] font-bold tracking-[0.06em] text-[#2f250d]">
                {day}
              </span>
              <span className="mt-0.5 h-1 w-3 rounded-full bg-[#2f250d]/55" />
            </div>
          ))}
        </div>
      </div>

      {/* Weekly typical bar chart */}
      <div className="mt-auto pt-4">
        <p className="mb-3 font-mono text-[7.5px] font-medium tracking-[0.14em] text-[#78746c]">
          WHAT YOUR TYPICAL WEEK LOOKS LIKE
        </p>
        <div className="flex h-[96px] items-end justify-between gap-2 border-b border-[#b9b4a8] pb-1 sm:h-[118px]">
          {data.weeklyPattern.map((item) => {
            const hPct = Math.max(4, Math.round((item.score / maxScore) * 100));
            const isPeak = item.score === maxScore && item.score > 0;
            return (
              <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <div
                  className="w-full rounded-t-[2px] transition-all duration-300"
                  style={{
                    height: `${item.score === 0 ? 3 : hPct}%`,
                    backgroundColor: isPeak ? '#4651c6' : item.score > 0 ? '#9ea5e8' : '#d5d1c7',
                  }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[7px] font-medium text-[#7e7a71] sm:text-[8px]">
          {data.weeklyPattern.map((item) => (
            <span key={item.day} className="flex-1 text-center">
              {item.day}
            </span>
          ))}
        </div>
      </div>

      {/* Overhanging tilted postcard sticker */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
        }}
        className="absolute -right-[10%] top-[6%] z-20 w-[40%] max-w-[148px] rotate-[6deg] overflow-hidden rounded-[4px] border-[4px] border-white bg-white shadow-[0_12px_22px_rgba(20,18,14,0.28)] transition-transform duration-200 hover:rotate-[2deg] hover:scale-105"
        aria-label={`Greetings from ${data.bestDayName}`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2b3b55]">
          <svg viewBox="0 0 160 120" className="h-full w-full">
            <defs>
              <linearGradient id="postSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9ec2d8" />
                <stop offset="60%" stopColor="#dce7e2" />
                <stop offset="100%" stopColor="#f4cfa0" />
              </linearGradient>
            </defs>
            <rect width="160" height="120" fill="url(#postSky)" />
            <circle cx="116" cy="46" r="14" fill="#fff4d1" opacity="0.9" />
            <polygon points="0,120 42,60 88,120" fill="#516b78" />
            <polygon points="48,120 100,48 160,120" fill="#2f4454" />
            <polygon points="20,120 68,78 124,120" fill="#6b857e" opacity="0.88" />
          </svg>
          <div className="absolute inset-x-0 top-1.5 text-center">
            <p className="font-serif text-[8px] italic text-[#1e2c3a]">Greetings from</p>
            <p className="font-display text-[17px] font-black uppercase leading-none tracking-[0.04em] text-[#1c1a18]">
              {data.bestDayName.slice(0, 6)}
            </p>
          </div>
        </div>
      </button>
    </div>
  );
};

/** Leaf 5 Back: Spread 6 Left — "06 EXIT 2026" Summary with highlight tapes */
export const Spread6LeftFace: React.FC<PageCommonProps> = ({ data }) => {
  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#edeae2] px-[8%] py-[7%] text-[#1c1a18]">
      <div>
        <PageKicker num="06" label={`EXIT ${data.year}`} />
        <h2 className="mt-4 font-serif text-[clamp(1.35rem,2.2vw,1.85rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#1c1a18]">
          Your year,
          <br />
          by the numbers.
        </h2>
      </div>

      {/* Stacked numbers with colored tilted highlight tapes */}
      <div className="my-auto space-y-5 py-4 sm:space-y-6">
        <div className="flex items-center justify-between border-b border-[#1c1a18]/10 pb-3">
          <span className="font-display text-[clamp(2.4rem,4.4vw,3.8rem)] font-medium leading-none tabular">
            {data.appsBuilt}
          </span>
          <span className="-rotate-[3deg] bg-[#ea7a77] px-2.5 py-1 font-mono text-[8.5px] font-semibold text-[#1e1b18] shadow-[0_2px_6px_rgba(0,0,0,0.12)] sm:text-[9.5px]">
            apps built
          </span>
        </div>

        <div className="flex items-center justify-between border-b border-[#1c1a18]/10 pb-3">
          <span className="font-display text-[clamp(2.4rem,4.4vw,3.8rem)] font-medium leading-none tabular">
            {data.tokensGenerated}
          </span>
          <span className="rotate-[2deg] bg-[#f4cf58] px-2.5 py-1 font-mono text-[8.5px] font-semibold text-[#1e1b18] shadow-[0_2px_6px_rgba(0,0,0,0.12)] sm:text-[9.5px]">
            tokens generated
          </span>
        </div>

        <div className="flex items-center justify-between border-b border-[#1c1a18]/10 pb-3">
          <span className="font-display text-[clamp(2.4rem,4.4vw,3.8rem)] font-medium leading-none tabular">
            {data.promptsSent}
          </span>
          <span className="-rotate-[2deg] bg-[#86bc92] px-2.5 py-1 font-mono text-[8.5px] font-semibold text-[#1e1b18] shadow-[0_2px_6px_rgba(0,0,0,0.12)] sm:text-[9.5px]">
            prompts sent
          </span>
        </div>
      </div>

      {/* Mini passport card stub */}
      <div className="flex w-[72%] max-w-[205px] items-center gap-2.5 rounded-[5px] border border-[#1c1a18]/12 bg-white p-2 shadow-[0_6px_14px_rgba(24,20,16,0.12)]">
        <div className="flex h-11 w-9 shrink-0 items-center justify-center rounded-[3px] bg-[#3f4ca8] p-1">
          <DotMatrixRibbon className="h-full w-auto" mode="foil" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-mono text-[7px] font-semibold tracking-[0.08em] text-[#4651c6]">
            PASSPORT {data.year}
          </p>
          <p className="truncate font-display text-[11px] font-bold uppercase text-[#1c1a18]">
            {data.name.split(' ').slice(0, 3).join(' ')}
          </p>
          <p className="font-mono text-[6.5px] text-[#7c786f] tabular">
            {data.passportCode}
          </p>
        </div>
      </div>
    </div>
  );
};

/** Leaf 6 Front: Spread 6 Right — Mint-Sage "SHIP IT IN 2027?" + Gold Foil Seal */
export const Spread6RightFace: React.FC<PageCommonProps> = ({ data, onSoundStamp }) => {
  const [stamped, setStamped] = useState(true);

  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-[10px] px-[8%] py-[8%] text-[#1c1a18]"
      style={{
        background: 'linear-gradient(155deg, #dce8de 0%, #d2e0d4 100%)',
      }}
    >
      <div>
        <h2 className="font-display text-[clamp(2.8rem,5.4vw,4.5rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-[#df6c69]">
          SHIP IT
          <br />
          IN {data.year + 1}?
        </h2>

        <div className="mt-6 space-y-1">
          <p className="font-mono text-[8.5px] tracking-[0.12em] text-[#4c5e50]">
            YOU STILL HAVE
          </p>
          <p className="font-serif text-[clamp(1.25rem,2vw,1.65rem)] font-semibold leading-tight text-[#1c1a18]">
            {data.marathonApp}
          </p>
          <p className="font-mono text-[8.5px] text-[#4c5e50] tabular">
            {data.unshippedTurns} turns in, not shipped yet.
          </p>
        </div>
      </div>

      {/* Bottom stamps & gold foil seal */}
      <div className="flex items-end justify-between">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSoundStamp();
            setStamped(false);
            requestAnimationFrame(() => setStamped(true));
          }}
          className={`ink-stamp -rotate-[4deg] rounded-[4px] border-[2.5px] border-[#1f2420] px-3 py-2 text-center transition-transform hover:scale-105 ${
            stamped ? 'stamp-pop' : ''
          }`}
        >
          <p className="font-display text-[17px] font-black leading-none tracking-[0.04em] text-[#1f2420] sm:text-[20px]">
            EXIT {data.year}
          </p>
          <p className="mt-0.5 font-mono text-[7px] font-semibold tracking-[0.16em] text-[#1f2420]/85">
            CLEARED
          </p>
        </button>

        <FoilSeal
          variant="gold"
          year={data.year + 1}
          label={String(data.year + 1)}
          className="h-[80px] w-[80px] sm:h-[96px] sm:w-[96px]"
        />
      </div>
    </div>
  );
};

/** Leaf 6 Back: Back Cover (Cobalt leatherette with debossed emblem) */
export const BackCoverFace: React.FC<{ data: PassportData; onFlipToFront: () => void }> = ({
  data,
  onFlipToFront,
}) => {
  return (
    <div
      onClick={onFlipToFront}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFlipToFront();
        }
      }}
      aria-label="Flip back to previous page"
      className="leather-texture relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-l-[16px] rounded-r-[6px] px-[8%] py-[8%] shadow-[0_24px_55px_rgba(12,20,16,0.48),inset_0_1px_1px_rgba(255,255,255,0.2)]"
      style={{
        background: 'linear-gradient(142deg, #4b5bb6 0%, #3d4b9f 55%, #303d8a 100%)',
      }}
    >
      {/* Spine groove on right side of back cover */}
      <div
        className="pointer-events-none absolute inset-y-0 right-[5.5%] w-[6px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(14,18,52,0.24) 0%, rgba(160,175,245,0.2) 50%, rgba(14,18,52,0.48) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-y-[2%] right-[8.8%] w-px border-r border-dashed border-white/15" />

      <div className="h-4" />

      <div className="flex w-[42%] max-w-[165px] items-center justify-center opacity-75">
        <DotMatrixRibbon className="h-auto w-full" mode="deboss" />
      </div>

      <p className="font-mono text-[8px] tracking-[0.2em] text-white/55">
        {data.studioLabel} · {data.year}
      </p>
    </div>
  );
};

/** Standalone cream card next to the closed back cover */
export const NextProjectCard: React.FC<{
  data: PassportData;
  onOpenProject: () => void;
  onStartNew: () => void;
}> = ({ data, onOpenProject, onStartNew }) => {
  return (
    <div className="paper-grain flex h-full w-full flex-col justify-between rounded-[14px] bg-[#ede9df] px-[9%] py-[8%] text-[#1c1a18] shadow-[0_24px_55px_rgba(12,20,16,0.42),inset_0_1px_0_rgba(255,255,255,0.75)]">
      <div className="flex items-start justify-between gap-4">
        <h3 className="max-w-[140px] font-serif text-[clamp(1.05rem,1.5vw,1.3rem)] font-medium leading-tight text-[#1c1a18]">
          What Will You Build Next?
        </h3>
        <div className="text-right font-mono text-[9.5px] leading-snug text-[#4d4a44] tabular sm:text-[10.5px]">
          <p>{data.studioLabel.split(' ')[0]} Edition</p>
          <p className="font-semibold text-[#1c1a18]">{data.year + 1}</p>
        </div>
      </div>

      {/* Dot matrix gift box centerpiece */}
      <div className="my-auto flex items-center justify-center py-4">
        <DotMatrixMedicalCross className="h-auto w-[68%] max-w-[215px]" />
      </div>

      {/* Actions */}
      <div className="space-y-2.5">
        <p className="font-mono text-[8px] font-medium tracking-[0.14em] text-[#7a766d]">
          CONTINUE PROJECT
        </p>

        <button
          type="button"
          onClick={onOpenProject}
          className="group flex w-full items-center justify-between border-b border-[#1c1a18]/18 pb-2.5 text-left transition-colors hover:border-[#1c1a18]"
        >
          <span className="truncate font-serif text-[14px] font-medium text-[#1c1a18] sm:text-[15.5px]">
            Open &ldquo;{data.marathonApp}&rdquo; app
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#1c1a18]/75 transition-transform group-hover:translate-x-1" />
        </button>

        <button
          type="button"
          onClick={onStartNew}
          className="group flex w-full items-center justify-between rounded-[6px] bg-[#1c1a18] px-4 py-3 text-[12.5px] font-medium text-[#f5f2ea] transition-colors hover:bg-[#312e2a] sm:text-[13.5px]"
        >
          <span>Start a new app</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
