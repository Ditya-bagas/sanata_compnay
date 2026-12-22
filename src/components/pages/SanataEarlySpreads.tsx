import React, { useMemo, useState } from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2, Layers, Cpu } from 'lucide-react';
import {
  CAPABILITIES,
  CLIENTS,
  PRODUCTS,
  REASONS,
  REGION_SUMMARY,
  SANATA_META,
  type ProductItem,
} from '../../data/sanata';
import { DotMatrixRibbon } from '../DotMatrixArt';
import { FoilSeal } from '../FoilSeal';
import { SanataLogo } from '../SanataLogo';

interface SoundProps {
  onSoundStamp: () => void;
  onSoundFlap: () => void;
}

const PageKicker: React.FC<{ num: string; label: string; dark?: boolean }> = ({
  num,
  label,
  dark = false,
}) => (
  <div className="flex items-center gap-2 font-mono text-[9px] font-medium tracking-[0.12em] sm:text-[10px]">
    <span
      className={`rounded-[3px] px-1.5 py-[2px] leading-none tabular ${
        dark ? 'bg-[#f4c842] text-[#132645]' : 'bg-[#1b3560] text-[#f4c842]'
      }`}
    >
      {num}
    </span>
    <span className={dark ? 'text-white/90' : 'text-[#1b3560]/80'}>{label}</span>
  </div>
);

/** Leaf 0 Front: Cobalt Pebble-Grain Leatherette Cover */
export const SanataFrontCover: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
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
      aria-label="Buka profil PT Sanata System"
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[6px] rounded-r-[16px] leather-texture px-[8%] py-[7%] text-white shadow-[0_24px_55px_rgba(12,20,16,0.52),inset_0_1px_1px_rgba(255,255,255,0.22),inset_-2px_0_4px_rgba(10,18,38,0.5)]"
      style={{
        background: 'linear-gradient(142deg, #244780 0%, #1b3560 48%, #10213d 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-[5.5%] z-10 w-[6px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(14,18,52,0.52) 0%, rgba(160,175,245,0.22) 50%, rgba(14,18,52,0.28) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-y-[2%] left-[8.8%] z-10 w-px border-l border-dashed border-white/18" />

      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-40 transition-opacity duration-500 group-hover:opacity-60"
        style={{
          background:
            'linear-gradient(128deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 44%, rgba(14,20,56,0.22) 100%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between pl-[5%]">
        <span className="font-mono text-[8.5px] font-medium tracking-[0.16em] text-white/75 tabular sm:text-[9.5px]">
          EST. 2009
        </span>
        <span className="font-mono text-[8.5px] font-semibold tracking-[0.14em] text-[#f4c842] tabular sm:text-[9.5px]">
          {SANATA_META.experienceYears} TAHUN
        </span>
      </div>

      <div className="relative z-10 mt-[3%] pl-[5%] text-center">
        <h1
          className="font-display text-[clamp(2.25rem,4.3vw,3.65rem)] font-black uppercase leading-[0.9] tracking-[0.025em] text-[#f8fafc]"
          style={{
            textShadow: '0 1.5px 0 rgba(10,18,45,0.72), 0 -0.5px 0 rgba(255,255,255,0.35)',
          }}
        >
          SANATA
        </h1>
        <p
          className="mt-1 font-display text-[clamp(1.25rem,2.3vw,1.95rem)] font-bold uppercase tracking-[0.14em] text-[#f4c842]"
          style={{
            textShadow: '0 1px 0 rgba(10,18,45,0.65)',
          }}
        >
          IT SOLUTIONS
        </p>
      </div>

      <div className="relative z-10 mx-auto my-auto flex w-[64%] max-w-[250px] items-center justify-center pl-[5%] transition-transform duration-500 group-hover:scale-[1.03]">
        <DotMatrixRibbon
          className="h-auto w-full drop-shadow-[0_2px_10px_rgba(10,18,45,0.45)]"
          mode="foil"
        />
      </div>

      <div className="relative z-10 pl-[5%] text-center">
        <p className="font-mono text-[8px] font-medium tracking-[0.16em] text-white/85 sm:text-[9px]">
          {SANATA_META.company.toUpperCase()} · DENPASAR, BALI
        </p>
      </div>
    </div>
  );
};

/** Spread 1 Left: "01 TENTANG PERUSAHAAN" */
export const SanataSpread1Left: React.FC<{ onOpenAbout: () => void }> = ({ onOpenAbout }) => {
  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#f8fafc] px-[8%] py-[7%] text-[#132645]">
      <div className="flex items-center justify-between">
        <PageKicker num="01" label="TENTANG PERUSAHAAN" />
        <span className="font-mono text-[8px] font-semibold tracking-[0.16em] text-[#0284c7]">
          EST. 2009
        </span>
      </div>

      <div className="my-auto flex flex-col justify-center gap-3.5 py-2">
        <div>
          <p className="font-mono text-[8.5px] font-semibold tracking-[0.14em] text-[#0284c7]">
            {SANATA_META.tagline.toUpperCase()}
          </p>
          <h2 className="mt-1 font-serif text-[clamp(1.45rem,2.45vw,2.15rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#132645]">
            Berpengalaman Selama {SANATA_META.experienceYears} Tahun
          </h2>
        </div>

        <p className="font-serif text-[clamp(0.75rem,1vw,0.88rem)] leading-relaxed text-[#334155]">
          {SANATA_META.aboutSummary}
        </p>

        {/* Key numbers strip */}
        <div className="grid grid-cols-4 gap-x-2 border-t border-b border-[#1b3560]/18 py-3">
          <div>
            <p className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-black leading-none text-[#1b3560] tabular">
              {SANATA_META.stats.clients}
            </p>
            <p className="mt-0.5 font-mono text-[7px] tracking-[0.1em] text-[#4b607e]">
              KLIEN
            </p>
          </div>
          <div>
            <p className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-black leading-none text-[#0284c7] tabular">
              {SANATA_META.stats.products}
            </p>
            <p className="mt-0.5 font-mono text-[7px] tracking-[0.1em] text-[#4b607e]">
              PRODUK
            </p>
          </div>
          <div>
            <p className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-black leading-none text-[#1b3560] tabular">
              {SANATA_META.stats.experts}
            </p>
            <p className="mt-0.5 font-mono text-[7px] tracking-[0.1em] text-[#4b607e]">
              AHLI
            </p>
          </div>
          <div>
            <p className="font-display text-[clamp(1.65rem,2.6vw,2.3rem)] font-black leading-none text-[#ca8a04] tabular">
              {SANATA_META.stats.media}
            </p>
            <p className="mt-0.5 font-mono text-[7px] tracking-[0.1em] text-[#4b607e]">
              MEDIA
            </p>
          </div>
        </div>

        {/* Dedicated CTA matching the editorial LIHAT DAFTAR → link style */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenAbout();
            }}
            className="group inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0284c7] transition-colors hover:text-[#1b3560] sm:text-[10.5px]"
          >
            <span>Baca selengkapnya</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
          <SanataLogo className="hidden h-7 sm:inline-flex" blend />
        </div>
      </div>

      <div className="select-none space-y-0.5 font-mono text-[7px] leading-tight tracking-[0.09em] text-[#4b607e]/65 sm:text-[7.5px]">
        <p className="truncate">P&lt;IDNSANATA&lt;SYSTEM&lt;&lt;MEDICAL&lt;SUITE&lt;&lt;</p>
        <p className="truncate">SIMRS&lt;EMR&lt;HR&lt;MKLINIK&lt;&lt;EST2009&lt;&lt;BNSP&lt;</p>
      </div>
    </div>
  );
};

/** Spread 1 Right: "FITUR-FITUR" Interactive Capabilities + Blue Ink Stamp + HELLO Sticker */
export const SanataSpread1Right: React.FC<SoundProps> = ({ onSoundStamp }) => {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const [stickerPop, setStickerPop] = useState(false);

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#ffffff] px-[8%] py-[7%] text-[#132645]">
      <div>
        <h2 className="font-display text-[clamp(1.65rem,2.9vw,2.45rem)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[#132645]">
          FITUR UNGGULAN
        </h2>
        <p className="mt-1.5 font-serif text-[clamp(0.74rem,1vw,0.88rem)] text-[#4b607e]">
          Jadikan pelayanan lebih efektif, efisien, dan terintegrasi.
        </p>
      </div>

      {/* 2x2 capability stamp cards */}
      <div className="my-auto grid grid-cols-1 gap-2.5 py-3 sm:grid-cols-2 sm:gap-3">
        {CAPABILITIES.map((cap) => {
          const isActive = cap.id === activeId;
          return (
            <button
              key={cap.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSoundStamp();
                setActiveId(cap.id);
              }}
              className={`flex flex-col items-start rounded-[6px] border p-3 text-left transition-all ${
                isActive
                  ? 'border-[#0284c7] bg-[#f0f8ff] shadow-[0_6px_14px_rgba(2,132,199,0.12)]'
                  : 'border-[#1b3560]/12 bg-[#f8fafc] hover:border-[#0284c7]/50'
              }`}
            >
              <span className="font-mono text-[7px] font-semibold tracking-[0.12em] text-[#0284c7]">
                {cap.tag}
              </span>
              <span className="mt-1 font-display text-[17px] font-bold uppercase leading-none text-[#132645]">
                {cap.title}
              </span>
              <span className="mt-1.5 font-serif text-[10px] leading-snug text-[#334155] sm:text-[10.5px]">
                {cap.shortDesc}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stamp mark + hint */}
      <div className="flex items-end justify-between">
        <div className="ink-stamp -rotate-[5deg] flex flex-col items-center justify-center rounded-[5px] border-[2px] border-double border-[#1b3560] bg-[#029ee6]/10 px-2.5 py-1.5 text-[#1b3560] sm:px-3 sm:py-2">
          <span className="font-mono text-[6px] font-semibold tracking-[0.14em] text-[#0284c7]">
            SERTIFIKASI
          </span>
          <span className="font-display text-[15px] font-black leading-none tracking-[0.06em]">
            BNSP
          </span>
          <span className="mt-0.5 font-mono text-[5.5px] font-semibold tracking-[0.12em]">
            INDONESIA
          </span>
        </div>
        <span className="hidden font-mono text-[7.5px] tracking-[0.1em] text-[#7c786e] md:inline">
          {SANATA_META.stats.satisfaction} KLIEN PUAS
        </span>
      </div>

      {/* Bespoke die-cut Sanata System Luggage/Pass Tag sticker replacing the red HELLO tag */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
          setStickerPop(false);
          requestAnimationFrame(() => setStickerPop(true));
        }}
        style={{ ['--sticker-rot' as string]: '7deg' }}
        className={`absolute bottom-3 right-3 z-20 w-[30%] max-w-[132px] rotate-[6deg] drop-shadow-[0_12px_20px_rgba(14,26,48,0.28)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-[3deg] md:-bottom-[5%] md:-right-[8%] md:w-[37%] md:max-w-[148px] md:rotate-[7deg] ${
          stickerPop ? 'sticker-bounce' : ''
        }`}
        aria-label="Stiker Sanata System IT Solutions"
      >
        <svg viewBox="0 0 156 106" className="h-auto w-full">
          {/* Thick white die-cut luggage tag outline */}
          <path
            d="M28 6 H142 A10 10 0 0 1 152 16 V90 A10 10 0 0 1 142 100 H28 L6 66 V40 Z"
            fill="#ffffff"
          />
          {/* Inner Sanata Navy body */}
          <path
            d="M31 12 H140 A5 5 0 0 1 145 17 V89 A5 5 0 0 1 140 94 H31 L13 64 V42 Z"
            fill="#1b3560"
          />
          {/* Slanted bright Sanata cyan corner slash */}
          <polygon points="94,12 145,12 145,42 112,42" fill="#029ee6" />
          {/* Punched eyelet hole */}
          <circle cx="24" cy="53" r="6" fill="#ffffff" />
          <circle cx="24" cy="53" r="3" fill="#2d4032" opacity="0.28" />
          {/* Crisp medical cross icon */}
          <rect x="122" y="19" width="6" height="16" rx="1.5" fill="#ffffff" />
          <rect x="117" y="24" width="16" height="6" rx="1.5" fill="#ffffff" />
          {/* Label typography */}
          <text
            x="40"
            y="38"
            fontSize="7.5"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            letterSpacing="1.1"
            fill="#7dd3fc"
          >
            EST · 2009
          </text>
          <text
            x="40"
            y="64"
            fontSize="24"
            fontFamily="Barlow Condensed, sans-serif"
            fontWeight="900"
            letterSpacing="0.8"
            fill="#ffffff"
          >
            SANATA
          </text>
          <text
            x="40"
            y="79"
            fontSize="8.5"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="500"
            letterSpacing="1.2"
            fill="#e2e8f0"
          >
            SIMRS · BALI
          </text>
        </svg>
      </button>
    </div>
  );
};

/** Spread 2 Left: Marigold Yellow "02 LINGKUP PEKERJAAN" */
export const SanataSpread2Left: React.FC = () => {
  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[8%] py-[7%] text-[#132645]"
      style={{
        background: 'linear-gradient(155deg, #fbe073 0%, #f4c842 62%, #eab92c 100%)',
      }}
    >
      <PageKicker num="02" label="LINGKUP PEKERJAAN" />

      <div className="my-auto flex flex-col justify-center">
        <div className="font-display text-[clamp(5.6rem,11.5vw,9.2rem)] font-black leading-[0.82] tracking-[-0.04em] text-[#132645] tabular">
          {SANATA_META.stats.products}
        </div>
        <p className="mt-1.5 font-serif text-[clamp(1.1rem,1.9vw,1.55rem)] font-normal text-[#132645]">
          produk &amp; modul software.
        </p>

        <div className="mt-5 space-y-1.5 border-t border-[#132645]/20 pt-3 font-mono text-[8.5px] leading-snug text-[#132645]/90 sm:text-[9.5px]">
          <p className="font-semibold">FOKUS UTAMA PENGEMBANGAN</p>
          <p>· Sistem Informasi Manajemen Rumah Sakit</p>
          <p>· Sistem Informasi Akuntansi</p>
          <p>· Sistem Informasi Sumber Daya Manusia</p>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[8.5px] tracking-[0.12em] text-[#132645]/75">
        <span>PERANGKAT LUNAK BERKUALITAS</span>
        <span className="font-semibold">{SANATA_META.stats.satisfaction}</span>
      </div>
    </div>
  );
};

/** Spread 2 Right: Hinged Deep Navy Gatefold Flap ("30 KLIEN") */
export const SanataSpread2Right: React.FC<
  SoundProps & { wallOpen: boolean; setWallOpen: (open: boolean) => void }
> = ({ onSoundFlap, wallOpen, setWallOpen }) => {
  const [regionFilter, setRegionFilter] = useState<'Semua' | 'Bali' | 'NTT' | 'Luar Bali'>('Semua');

  const filteredClients = useMemo(() => {
    if (regionFilter === 'Semua') return CLIENTS;
    return CLIENTS.filter((c) => c.region === regionFilter);
  }, [regionFilter]);

  return (
    <div
      className="relative flex h-full w-full overflow-visible rounded-r-[10px]"
      style={{
        background: 'linear-gradient(155deg, #e0efff 0%, #c4ddfa 100%)',
      }}
    >
      {/* Under-layer (revealed when gatefold opens) */}
      <div className="paper-grain relative flex h-full w-full flex-col justify-between px-[9%] py-[8%] text-[#132645]">
        <div className="mt-[4%]">
          <p className="font-display text-[clamp(3.2rem,5.5vw,4.5rem)] font-light leading-none text-[#1b3560] tabular">
            {SANATA_META.stats.clients}
          </p>
          <p className="mt-1 font-serif text-[clamp(0.85rem,1.2vw,1.05rem)] text-[#1b3560]/85">
            rumah sakit &amp; klinik mitra
          </p>
        </div>

        <div className="my-auto max-w-[200px] space-y-2 border-t border-[#1b3560]/18 pt-4 font-mono text-[8.5px] leading-relaxed text-[#1b3560]/85">
          <p className="font-semibold text-[#132645]">MITRA STRATEGIS</p>
          <p>
            Mendukung efisiensi &amp; pelayanan pasien di Bali, Kupang (NTT), Bengkulu, dan
            Banjarmasin.
          </p>
        </div>

        <div className="flex items-end justify-between">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSoundFlap();
              setWallOpen(false);
            }}
            className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#1b3560] underline underline-offset-4 transition-colors hover:text-[#0284c7]"
          >
            Tutup daftar
          </button>

          <FoilSeal
            variant="silver"
            year={2024}
            label="17"
            className="h-[72px] w-[72px] sm:h-[86px] sm:w-[86px]"
          />
        </div>
      </div>

      {/* Hinged Gatefold Flap: 30 KLIEN */}
      <div
        className={`wall-flap absolute inset-y-0 right-0 z-20 w-[86%] ${
          wallOpen ? 'wall-flap-open' : ''
        }`}
      >
        {/* Front of closed flap */}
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
          className="book-face dark-speckle group absolute inset-0 flex cursor-pointer flex-col justify-between overflow-hidden rounded-r-[10px] rounded-l-[4px] px-[10%] py-[8%] shadow-[-8px_0_24px_rgba(10,18,38,0.38),inset_1px_0_0_rgba(255,255,255,0.1)]"
        >
          <div>
            <h2 className="font-display text-[clamp(3.1rem,6vw,5rem)] font-black uppercase leading-[0.84] tracking-[-0.02em] text-[#f4c842]">
              30
              <br />
              KLIEN
            </h2>
            <p className="mt-4 max-w-[200px] font-serif text-[clamp(0.76rem,1.02vw,0.92rem)] leading-snug text-[#f1f5f9]">
              Dipercaya oleh rumah sakit &amp; klinik terkemuka di Indonesia.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#7dd3fc] transition-transform duration-200 group-hover:translate-x-1 sm:text-[10.5px]">
            <span>LIHAT DAFTAR</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Back of flap (unfolded right panel: complete deduplicated client directory) */}
        <div
          onClick={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          className="book-face book-face-back paper-grain absolute inset-0 flex flex-col overflow-hidden rounded-r-[12px] rounded-l-[2px] bg-[#f8fafc] px-[6%] py-[5.5%] text-[#132645] shadow-[10px_8px_28px_rgba(14,22,16,0.34)]"
        >
          <div className="flex items-center justify-between border-b border-[#1b3560]/12 pb-2">
            <span className="font-display text-[15px] font-black uppercase tracking-[0.02em] text-[#132645]">
              Klien Sanata System
            </span>
            <span className="font-mono text-[8px] font-semibold text-[#0284c7] tabular">
              {filteredClients.length} MITRA
            </span>
          </div>

          {/* Interactive region filter tabs */}
          <div className="mt-2 flex items-center gap-1">
            {(['Semua', 'Bali', 'NTT', 'Luar Bali'] as const).map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`rounded px-2 py-1 font-mono text-[7.5px] font-medium transition-colors ${
                  regionFilter === region
                    ? 'bg-[#1b3560] text-[#f4c842]'
                    : 'bg-[#e6eef8] text-[#1b3560] hover:bg-[#d3e2f4]'
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          {/* Scrollable compact hospital grid */}
          <div className="mt-2.5 flex-1 overflow-y-auto pr-1">
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {filteredClients.map((client, idx) => (
                <div
                  key={`${client.name}-${client.location}-${idx}`}
                  className="rounded-[4px] border border-[#1b3560]/10 bg-white px-2.5 py-1.5"
                >
                  <p className="truncate font-display text-[11px] font-bold leading-tight text-[#132645]">
                    {client.name}
                  </p>
                  <p className="truncate font-mono text-[7px] text-[#4b607e]">
                    {client.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Spread 3 Left: "03 PRODUK UNGGULAN" */
export const SanataSpread3Left: React.FC<{
  onSelectProduct: (p: ProductItem) => void;
}> = ({ onSelectProduct }) => {
  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#f4f7fb] px-[8%] py-[7%] text-[#132645]">
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(2,132,199,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,132,199,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative z-10">
        <PageKicker num="03" label="PRODUK UNGGULAN" />
        <h2 className="mt-2.5 font-serif text-[clamp(1.25rem,1.95vw,1.6rem)] font-semibold leading-tight text-[#132645]">
          Sistem Informasi Rumah Sakit
        </h2>
      </div>

      {/* 4 flagship products stacked cleanly */}
      <div className="relative z-10 my-auto flex flex-col gap-2 py-2">
        {PRODUCTS.map((product) => (
          <button
            key={product.code}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="group flex items-center gap-2.5 rounded-[5px] border border-[#1b3560]/10 bg-white p-2 text-left transition-all hover:border-[#0284c7]/60 hover:shadow-[0_6px_14px_rgba(27,53,96,0.1)]"
          >
            {/* Mini taped polaroid thumbnail */}
            <div className="relative h-11 w-12 shrink-0 -rotate-[2deg] overflow-hidden rounded-[2px] border-[2px] border-white bg-[#eef4fb] shadow-[0_2px_6px_rgba(20,35,60,0.16)] transition-transform group-hover:rotate-0 group-hover:scale-105">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span
                  className="rounded-[2px] px-1 py-[1px] font-display text-[9.5px] font-black leading-none text-white"
                  style={{ backgroundColor: product.accent }}
                >
                  {product.code}
                </span>
                <p className="truncate font-display text-[12.5px] font-bold uppercase leading-none text-[#132645]">
                  {product.name}
                </p>
              </div>
              <p className="mt-1 line-clamp-1 font-serif text-[9.5px] leading-snug text-[#475569]">
                {product.summary}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between rounded-[5px] bg-[#fef3c7] px-3 py-2 font-mono text-[7.5px] font-semibold text-[#132645]">
        <span>KLIK PRODUK UNTUK LIHAT FOTO</span>
        <span>4 MODUL INTI</span>
      </div>
    </div>
  );
};

/** Spread 3 Right: Clean Navy-Blue "SANATA MEDICAL SUITE" Card */
export const SanataSpread3Right: React.FC = () => {
  const icons = [ShieldCheck, Layers, Cpu, CheckCircle2];
  return (
    <div className="paper-grain relative flex h-full w-full items-center justify-center overflow-hidden rounded-r-[10px] bg-[#eef4fb] px-[8%] py-[7%]">
      <div className="relative flex w-full max-w-[295px] -rotate-[1.2deg] flex-col justify-between overflow-hidden rounded-[6px] bg-white shadow-[0_14px_30px_rgba(19,38,69,0.16),inset_0_0_0_1px_rgba(27,53,96,0.1)] transition-transform duration-300 hover:rotate-0">
        <span className="absolute left-2.5 top-2.5 h-2 w-2 rounded-full border border-white/30 bg-[#029ee6]" />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full border border-white/30 bg-[#f4c842]" />

        <div className="flex items-center justify-between bg-[#1b3560] px-7 py-2 text-white">
          <span className="font-display text-[11px] font-bold tracking-[0.08em] sm:text-[12.5px]">
            SANATA MEDICAL SUITE
          </span>
          <span className="font-mono text-[9px] font-semibold text-[#f4c842]">BNSP</span>
        </div>

        <div className="px-4 py-4 text-center">
          <p className="font-display text-[clamp(3.6rem,6vw,4.9rem)] font-black leading-[0.84] tracking-[-0.03em] text-[#132645] tabular">
            {SANATA_META.experienceYears}
          </p>
          <p className="mt-1 font-mono text-[7.5px] font-medium tracking-[0.14em] text-[#0284c7]">
            TAHUN PENGALAMAN
          </p>
        </div>

        <div className="border-t border-dashed border-[#cbd5e1]" />

        <div className="space-y-2 bg-[#f8fafc] px-4 py-3">
          {REASONS.map((r, i) => {
            const Icon = icons[i] ?? CheckCircle2;
            return (
              <div key={r.title} className="flex items-start gap-2">
                <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284c7]" />
                <div className="min-w-0">
                  <p className="font-display text-[11.5px] font-bold uppercase leading-none text-[#132645]">
                    {r.title}
                  </p>
                  <p className="mt-0.5 font-serif text-[8.5px] leading-tight text-[#475569]">
                    {r.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** Spread 4 Left: Vibrant Sanata Blue "04 SKALA & KEPERCAYAAN" */
export const SanataSpread4Left: React.FC = () => {
  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[8%] py-[7%] text-white"
      style={{
        background: 'linear-gradient(155deg, #0284c7 0%, #0369a1 58%, #1b3560 100%)',
      }}
    >
      <div>
        <PageKicker num="04" label="SKALA & KEPERCAYAAN" dark />
        <h2 className="mt-3 font-display text-[clamp(3.3rem,6.2vw,5.2rem)] font-black leading-[0.86] tracking-[-0.025em] text-[#f4c842] tabular">
          {SANATA_META.stats.products}+
        </h2>
        <p className="mt-1.5 max-w-[235px] font-serif text-[clamp(0.82rem,1.15vw,0.98rem)] leading-snug text-white/90">
          solusi &amp; modul digital telah dikembangkan untuk kesehatan modern.
        </p>
      </div>

      {/* Isometric stacked paper/module blocks */}
      <div className="my-auto flex items-center justify-center py-2">
        <svg viewBox="0 0 280 120" className="h-auto w-[90%] max-w-[260px]" aria-hidden="true">
          <g transform="translate(22, 46)">
            <polygon points="0,12 42,0 82,12 40,24" fill="#fef3c7" />
            <polygon points="0,12 40,24 40,56 0,44" fill="#f4c842" />
            <polygon points="40,24 82,12 82,44 40,56" fill="#d9a406" />
          </g>
          <g transform="translate(100, 18)">
            <polygon points="0,12 42,0 82,12 40,24" fill="#ffffff" />
            <polygon points="0,12 40,24 40,84 0,72" fill="#e2e8f0" />
            <polygon points="40,24 82,12 82,72 40,84" fill="#cbd5e1" />
          </g>
          <g transform="translate(178, 36)">
            <polygon points="0,12 42,0 82,12 40,24" fill="#e0f2fe" />
            <polygon points="0,12 40,24 40,66 0,54" fill="#7dd3fc" />
            <polygon points="40,24 82,12 82,54 40,66" fill="#38bdf8" />
          </g>
        </svg>
      </div>

      <div className="flex items-end gap-3 border-t border-white/20 pt-3">
        <span className="font-display text-[clamp(1.6rem,2.5vw,2.15rem)] font-bold leading-none text-[#f4c842] tabular">
          {SANATA_META.stats.satisfaction}
        </span>
        <span className="max-w-[175px] font-serif text-[8.5px] leading-snug text-white/85 sm:text-[9.5px]">
          komitmen kualitas, keamanan data &amp; kepuasan klien.
        </span>
      </div>
    </div>
  );
};

/** Spread 4 Right: "Sebaran Wilayah" + overhanging hexagonal Sanata sticker */
export const SanataSpread4Right: React.FC<{ onSoundStamp: () => void }> = ({ onSoundStamp }) => {
  const [pop, setPop] = useState(false);

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#f8fafc] px-[8%] py-[7%] text-[#132645]">
      <div>
        <h2 className="font-serif text-[clamp(1.3rem,2vw,1.72rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#132645]">
          Hadir di berbagai wilayah Indonesia.
        </h2>
        <p className="mt-1.5 font-mono text-[8px] font-medium tracking-[0.12em] text-[#0284c7]">
          SEBARAN RUMAH SAKIT &amp; KLINIK MITRA
        </p>
      </div>

      <div className="my-auto space-y-3.5 py-3">
        {REGION_SUMMARY.map((item) => {
          const widthPct = Math.round((item.count / 30) * 100);
          return (
            <div key={item.region} className="space-y-1">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[14px] font-bold uppercase text-[#132645]">
                  {item.region}
                </span>
                <span
                  className="font-display text-[18px] font-black leading-none tabular"
                  style={{ color: item.color === '#eab308' ? '#b48305' : item.color }}
                >
                  {item.count}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-[2px] bg-[#e2e8f0]">
                <div
                  className="h-full rounded-[2px]"
                  style={{ width: `${Math.max(10, widthPct)}%`, backgroundColor: item.color }}
                />
              </div>
              <p className="font-serif text-[9px] leading-snug text-[#475569]">{item.note}</p>
            </div>
          );
        })}
      </div>

      <p className="font-mono text-[7.5px] tracking-[0.1em] text-[#4b607e]">
        TOTAL 30 FASILITAS KESEHATAN AKTIF
      </p>

      {/* Bespoke die-cut hexagonal healthcare shield sticker replacing stacked-books sticker */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
          setPop(false);
          requestAnimationFrame(() => setPop(true));
        }}
        style={{ ['--sticker-rot' as string]: '-5deg' }}
        className={`absolute bottom-3 right-3 z-20 w-[26%] max-w-[100px] -rotate-[5deg] drop-shadow-[0_12px_20px_rgba(14,26,48,0.26)] transition-transform duration-200 hover:scale-105 hover:-rotate-[2deg] md:-right-[12%] md:bottom-[14%] md:w-[33%] md:max-w-[126px] ${
          pop ? 'sticker-bounce' : ''
        }`}
        aria-label="Stiker Sanata Medical Suite"
      >
        <svg viewBox="0 0 132 142" className="h-auto w-full">
          {/* Outer white die-cut hexagon */}
          <polygon
            points="66,4 126,38 126,104 66,138 6,104 6,38"
            fill="#ffffff"
          />
          {/* Deep navy inner hex */}
          <polygon
            points="66,12 119,42 119,100 66,130 13,100 13,42"
            fill="#1b3560"
          />
          {/* Thin gold dashed inner frame */}
          <polygon
            points="66,18 113,45 113,97 66,124 19,97 19,45"
            fill="none"
            stroke="#f4cf58"
            strokeWidth="1.5"
            strokeDasharray="3.5 2.5"
          />
          {/* Crisp top emblem: dual slanted Sanata cyan & green bars */}
          <polygon points="56,36 70,36 62,50 48,50" fill="#029ee6" />
          <polygon points="69,48 83,48 75,62 61,62" fill="#7dd3fc" />
          {/* Headline */}
          <text
            x="66"
            y="81"
            textAnchor="middle"
            fontSize="16"
            fontFamily="Barlow Condensed, sans-serif"
            fontWeight="900"
            letterSpacing="0.8"
            fill="#ffffff"
          >
            HEALTH IT
          </text>
          {/* Thin cyan divider */}
          <rect x="40" y="87" width="52" height="2" rx="1" fill="#029ee6" />
          {/* Subtext */}
          <text
            x="66"
            y="100"
            textAnchor="middle"
            fontSize="7"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight="600"
            letterSpacing="1"
            fill="#f4cf58"
          >
            30+ MITRA RS
          </text>
        </svg>
      </button>
    </div>
  );
};
