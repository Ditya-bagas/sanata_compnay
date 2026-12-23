import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CAPABILITIES,
  CLIENTS,
  PRODUCTS,
  REASONS,
  SANATA_META,
  type ProductItem,
} from '../../data/sanata';
import { DotMatrixRibbon } from '../DotMatrixArt';
import { FoilSeal } from '../FoilSeal';
import { IndonesiaMap } from '../IndonesiaMap';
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
  <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.12em]">
    <span
      className={`rounded-[3px] px-1.5 py-[2.5px] leading-none tabular ${
        dark ? 'bg-[#f4c842] text-[#132645]' : 'bg-[#1b3560] text-[#f4c842]'
      }`}
    >
      {num}
    </span>
    <span className={dark ? 'text-white/95' : 'text-[#1b3560]/85'}>{label}</span>
  </div>
);

const MILESTONES = [
  {
    year: '2009',
    title: 'Awal Perjalanan',
    note: 'Didirikan di Denpasar, Bali untuk membangun perangkat lunak sistem informasi lokal yang andal.',
  },
  {
    year: '2014',
    title: 'Fokus Kesehatan',
    note: 'Memperkuat modul inti SIMRS, akuntansi, dan SDM untuk kebutuhan operasional rumah sakit.',
  },
  {
    year: '2019',
    title: 'Era Integrasi',
    note: 'Hadirnya EMR, HR Portal, dan bridging layanan kesehatan antar unit maupun pihak eksternal.',
  },
  {
    year: 'Kini',
    title: '30+ Mitra Aktif',
    note: 'Melayani rumah sakit & klinik di Bali, NTT, Bengkulu, dan Kalimantan dengan 50+ tenaga ahli.',
  },
];

const CAPABILITY_EXTRAS: Record<string, { detail: string; benefit: string }> = {
  mobile: {
    detail: 'Mendukung antrean pasien, HR Portal, dan akses M-Klinik langsung dari ponsel.',
    benefit: 'Akses cepat di lapangan tanpa bergantung pada meja kerja.',
  },
  web: {
    detail: 'Dashboard manajemen, rekam medis, dan laporan tersinkronisasi melalui browser.',
    benefit: 'Mudah dioperasikan lintas ruangan dan perangkat rumah sakit.',
  },
  desktop: {
    detail: 'Modul kritikal kasir, pendaftaran, dan farmasi tetap stabil di jaringan internal.',
    benefit: 'Menjaga kelancaran layanan pasien sepanjang waktu (24/7).',
  },
  bridging: {
    detail: 'Terhubung dengan BPJS/JKN, perangkat lab/radiologi, dan sistem pelaporan eksternal.',
    benefit: 'Mengurangi input ganda dan mempercepat alur kerja staf.',
  },
};

const SCOPE_MODULES: Array<{
  id: string;
  label: string;
  desc: string;
  items: string[];
}> = [
  {
    id: 'simrs',
    label: 'SIMRS',
    desc: 'Mengintegrasikan seluruh pelayanan medis dari pendaftaran hingga kasir.',
    items: ['Rawat Jalan & IGD', 'Rawat Inap', 'Rekam Medis (EMR)', 'Farmasi & Gudang', 'Lab & Radiologi', 'Billing Pasien'],
  },
  {
    id: 'akuntansi',
    label: 'Akuntansi',
    desc: 'Pencatatan keuangan rumah sakit yang transparan dan siap diaudit.',
    items: ['Jurnal & Buku Besar', 'Piutang Penjamin', 'Hutang Supplier', 'Kas & Bank', 'Aset & Penyusutan', 'Laporan Laba Rugi'],
  },
  {
    id: 'sdm',
    label: 'SDM',
    desc: 'Pengelolaan pegawai, jadwal dinas, dan penggajian dalam satu sistem.',
    items: ['Data Kepegawaian', 'Jadwal Shift Medis', 'Absensi & Lembur', 'Cuti & Izin', 'Payroll & Slip', 'Penilaian Kinerja'],
  },
];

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

      <div className="relative z-10 flex items-center justify-between pl-[5%]">
        <span className="font-mono text-[9.5px] font-medium tracking-[0.16em] text-white/80 tabular">
          EST. 2009
        </span>
        <span className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#f4c842] tabular">
          {SANATA_META.experienceYears} TAHUN
        </span>
      </div>

      <div className="relative z-10 mt-[3%] pl-[5%] text-center">
        <h1
          className="font-display text-[clamp(2.5rem,4.6vw,3.9rem)] font-black uppercase leading-[0.88] tracking-[0.025em] text-[#f8fafc]"
          style={{
            textShadow: '0 1.5px 0 rgba(10,18,45,0.72), 0 -0.5px 0 rgba(255,255,255,0.35)',
          }}
        >
          SANATA
        </h1>
        <p
          className="mt-1.5 font-display text-[clamp(1.35rem,2.4vw,2.05rem)] font-bold uppercase tracking-[0.14em] text-[#f4c842]"
          style={{
            textShadow: '0 1px 0 rgba(10,18,45,0.65)',
          }}
        >
          IT SOLUTIONS
        </p>
      </div>

      <div className="relative z-10 mx-auto my-auto flex w-[68%] max-w-[270px] items-center justify-center pl-[5%] transition-transform duration-500 group-hover:scale-[1.03]">
        <DotMatrixRibbon
          className="h-auto w-full drop-shadow-[0_2px_10px_rgba(10,18,45,0.45)]"
          mode="foil"
        />
      </div>

      <div className="relative z-10 pl-[5%] text-center">
        <p className="font-mono text-[9px] font-medium tracking-[0.16em] text-white/85">
          {SANATA_META.company.toUpperCase()} · DENPASAR, BALI
        </p>
      </div>
    </div>
  );
};

/** Spread 1 Left: "01 TENTANG PERUSAHAAN" with interactive timeline milestones */
export const SanataSpread1Left: React.FC<{ onOpenAbout: () => void }> = ({ onOpenAbout }) => {
  const [activeYear, setActiveYear] = useState<string>(MILESTONES[0].year);
  const currentMilestone = MILESTONES.find((m) => m.year === activeYear) ?? MILESTONES[0];

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#f8fafc] px-[7.5%] py-[6.5%] text-[#132645]">
      <div className="flex items-center justify-between">
        <PageKicker num="01" label="TENTANG PERUSAHAAN" />
        <span className="font-mono text-[9px] font-semibold tracking-[0.14em] text-[#0284c7]">
          EST. 2009
        </span>
      </div>

      <div className="my-auto flex flex-col justify-center gap-3.5 py-1.5">
        <div>
          <p className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#0284c7]">
            {SANATA_META.tagline.toUpperCase()}
          </p>
          <h2 className="mt-1 font-serif text-[27px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#132645] sm:text-[31px]">
            Berpengalaman Selama {SANATA_META.experienceYears} Tahun
          </h2>
        </div>

        <p className="font-serif text-[13px] leading-[1.58] text-[#334155]">
          {SANATA_META.aboutSummary}
        </p>

        {/* Key numbers strip */}
        <div className="grid grid-cols-4 gap-x-2 border-t border-b border-[#1b3560]/18 py-3">
          <div>
            <p className="font-display text-[36px] font-black leading-none text-[#1b3560] tabular">
              {SANATA_META.stats.clients}
            </p>
            <p className="mt-1 font-mono text-[8.5px] font-medium tracking-[0.1em] text-[#4b607e]">
              KLIEN
            </p>
          </div>
          <div>
            <p className="font-display text-[36px] font-black leading-none text-[#0284c7] tabular">
              {SANATA_META.stats.products}
            </p>
            <p className="mt-1 font-mono text-[8.5px] font-medium tracking-[0.1em] text-[#4b607e]">
              PRODUK
            </p>
          </div>
          <div>
            <p className="font-display text-[36px] font-black leading-none text-[#1b3560] tabular">
              {SANATA_META.stats.experts}
            </p>
            <p className="mt-1 font-mono text-[8.5px] font-medium tracking-[0.1em] text-[#4b607e]">
              AHLI
            </p>
          </div>
          <div>
            <p className="font-display text-[36px] font-black leading-none text-[#ca8a04] tabular">
              {SANATA_META.stats.media}
            </p>
            <p className="mt-1 font-mono text-[8.5px] font-medium tracking-[0.1em] text-[#4b607e]">
              MEDIA
            </p>
          </div>
        </div>

        {/* Interactive Milestone Explorer */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="rounded-[6px] border border-[#1b3560]/14 bg-white p-3 shadow-[0_3px_10px_rgba(19,38,69,0.05)]"
        >
          <div className="flex items-center justify-between gap-1 border-b border-[#1b3560]/10 pb-2">
            <span className="font-mono text-[8px] font-semibold tracking-[0.12em] text-[#4b607e]">
              JEJAK PERJALANAN
            </span>
            <div className="flex items-center gap-1">
              {MILESTONES.map((m) => (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => setActiveYear(m.year)}
                  className={`rounded-[3px] px-2 py-0.5 font-mono text-[9px] font-semibold transition-colors ${
                    activeYear === m.year
                      ? 'bg-[#1b3560] text-[#f4c842]'
                      : 'bg-[#edf3fa] text-[#1b3560] hover:bg-[#dce8f6]'
                  }`}
                >
                  {m.year}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2">
            <p className="font-display text-[15px] font-bold uppercase leading-tight text-[#132645]">
              {currentMilestone.title}
            </p>
            <p className="mt-0.5 font-serif text-[11.5px] leading-snug text-[#475569]">
              {currentMilestone.note}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-0.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenAbout();
            }}
            className="group inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0284c7] transition-colors hover:text-[#1b3560]"
          >
            <span>Baca selengkapnya</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
          <SanataLogo className="hidden h-7 sm:inline-flex" blend />
        </div>
      </div>

      <div className="select-none space-y-0.5 font-mono text-[8px] leading-tight tracking-[0.09em] text-[#4b607e]/70">
        <p className="truncate">P&lt;IDNSANATA&lt;SYSTEM&lt;&lt;MEDICAL&lt;SUITE&lt;&lt;</p>
        <p className="truncate">SIMRS&lt;EMR&lt;HR&lt;MKLINIK&lt;&lt;EST2009&lt;&lt;BNSP&lt;</p>
      </div>
    </div>
  );
};

/** Spread 1 Right: "FITUR UNGGULAN" Interactive Capabilities + Dynamic Detail Panel */
export const SanataSpread1Right: React.FC<SoundProps> = ({ onSoundStamp }) => {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0].id);
  const [stickerPop, setStickerPop] = useState(false);

  const activeCap = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];
  const extra = CAPABILITY_EXTRAS[activeCap.id] ?? CAPABILITY_EXTRAS.mobile;

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#ffffff] px-[7.5%] py-[6.5%] text-[#132645]">
      <div>
        <h2 className="font-display text-[36px] font-black uppercase leading-[0.9] tracking-[-0.01em] text-[#132645]">
          FITUR UNGGULAN
        </h2>
        <p className="mt-1.5 font-serif text-[13px] text-[#4b607e]">
          Jadikan pelayanan lebih efektif, efisien, dan terintegrasi.
        </p>
      </div>

      <div className="my-auto space-y-3 py-2">
        {/* 2x2 interactive capability cards */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                    ? 'border-[#0284c7] bg-[#eef7ff] shadow-[0_6px_14px_rgba(2,132,199,0.14)]'
                    : 'border-[#1b3560]/12 bg-[#f8fafc] hover:border-[#0284c7]/50'
                }`}
              >
                <span className="font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#0284c7]">
                  {cap.tag}
                </span>
                <span className="mt-1 font-display text-[20px] font-bold uppercase leading-none text-[#132645]">
                  {cap.title}
                </span>
                <span className="mt-1.5 font-serif text-[11.5px] leading-snug text-[#334155]">
                  {cap.shortDesc}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live spotlight explanation panel for selected capability */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="rounded-[6px] bg-[#1b3560] px-3.5 py-3 text-white shadow-[0_6px_16px_rgba(19,38,69,0.18)]"
        >
          <p className="font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#f4c842]">
            {activeCap.title.toUpperCase()} · PENERAPAN NYATA
          </p>
          <p className="mt-1 font-serif text-[12px] leading-snug text-white/95">
            {extra.detail}
          </p>
          <p className="mt-1 font-mono text-[9px] text-[#7dd3fc]">{extra.benefit}</p>
        </div>
      </div>

      {/* Stamp mark + satisfaction note */}
      <div className="flex items-end justify-between">
        <div className="ink-stamp -rotate-[5deg] flex flex-col items-center justify-center rounded-[5px] border-[2px] border-double border-[#1b3560] bg-[#029ee6]/10 px-3 py-1.5 text-[#1b3560]">
          <span className="font-mono text-[7px] font-semibold tracking-[0.14em] text-[#0284c7]">
            SERTIFIKASI
          </span>
          <span className="font-display text-[17px] font-black leading-none tracking-[0.06em]">
            BNSP
          </span>
          <span className="mt-0.5 font-mono text-[6px] font-semibold tracking-[0.12em]">
            INDONESIA
          </span>
        </div>
        <span className="hidden font-mono text-[8.5px] font-medium tracking-[0.1em] text-[#4b607e] md:inline">
          {SANATA_META.stats.satisfaction} KLIEN PUAS
        </span>
      </div>

      {/* Bespoke die-cut Sanata System Luggage/Pass Tag sticker */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
          setStickerPop(false);
          requestAnimationFrame(() => setStickerPop(true));
        }}
        style={{ ['--sticker-rot' as string]: '7deg' }}
        className={`absolute bottom-3 right-3 z-20 w-[30%] max-w-[132px] rotate-[6deg] drop-shadow-[0_12px_20px_rgba(14,26,48,0.28)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-[3deg] md:-bottom-[5%] md:-right-[8%] md:w-[34%] md:max-w-[144px] md:rotate-[7deg] ${
          stickerPop ? 'sticker-bounce' : ''
        }`}
        aria-label="Stiker Sanata System IT Solutions"
      >
        <svg viewBox="0 0 156 106" className="h-auto w-full">
          <path
            d="M28 6 H142 A10 10 0 0 1 152 16 V90 A10 10 0 0 1 142 100 H28 L6 66 V40 Z"
            fill="#ffffff"
          />
          <path
            d="M31 12 H140 A5 5 0 0 1 145 17 V89 A5 5 0 0 1 140 94 H31 L13 64 V42 Z"
            fill="#1b3560"
          />
          <polygon points="94,12 145,12 145,42 112,42" fill="#029ee6" />
          <circle cx="24" cy="53" r="6" fill="#ffffff" />
          <circle cx="24" cy="53" r="3" fill="#2d4032" opacity="0.28" />
          <rect x="122" y="19" width="6" height="16" rx="1.5" fill="#ffffff" />
          <rect x="117" y="24" width="16" height="6" rx="1.5" fill="#ffffff" />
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

/** Spread 2 Left: Marigold Yellow "02 LINGKUP PEKERJAAN" with interactive module explorer */
export const SanataSpread2Left: React.FC = () => {
  const [activeScope, setActiveScope] = useState<string>(SCOPE_MODULES[0].id);
  const currentScope = SCOPE_MODULES.find((s) => s.id === activeScope) ?? SCOPE_MODULES[0];

  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[7.5%] py-[6.5%] text-[#132645]"
      style={{
        background: 'linear-gradient(155deg, #fbe073 0%, #f4c842 62%, #eab92c 100%)',
      }}
    >
      <PageKicker num="02" label="LINGKUP PEKERJAAN" />

      <div className="my-auto flex flex-col justify-center">
        <div className="font-display text-[clamp(5.8rem,12vw,9.4rem)] font-black leading-[0.8] tracking-[-0.04em] text-[#132645] tabular">
          {SANATA_META.stats.products}
        </div>
        <p className="mt-1.5 font-serif text-[23px] font-medium leading-tight text-[#132645]">
          produk &amp; modul software.
        </p>

        {/* Interactive module scope explorer filling the page richly */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-5 rounded-[8px] border border-[#132645]/18 bg-[#fffbeb]/85 p-3.5 shadow-[0_8px_20px_rgba(19,38,69,0.08)]"
        >
          <div className="flex items-center gap-1.5 border-b border-[#132645]/12 pb-2.5">
            {SCOPE_MODULES.map((scope) => (
              <button
                key={scope.id}
                type="button"
                onClick={() => setActiveScope(scope.id)}
                className={`rounded-[4px] px-2.5 py-1 font-mono text-[9.5px] font-semibold transition-colors ${
                  activeScope === scope.id
                    ? 'bg-[#132645] text-[#f4c842]'
                    : 'bg-[#f4c842]/45 text-[#132645] hover:bg-[#f4c842]/75'
                }`}
              >
                {scope.label}
              </button>
            ))}
          </div>

          <p className="mt-2.5 font-serif text-[12px] leading-snug text-[#1e293b]">
            {currentScope.desc}
          </p>

          <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono text-[9.5px] font-medium text-[#132645]">
            {currentScope.items.map((item) => (
              <div key={item} className="flex items-center gap-1.5 truncate">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284c7]" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] font-medium tracking-[0.12em] text-[#132645]/80">
        <span>PERANGKAT LUNAK BERKUALITAS</span>
        <span className="font-bold">{SANATA_META.stats.satisfaction}</span>
      </div>
    </div>
  );
};

/** Spread 2 Right: Hinged Deep Navy Gatefold Flap ("30 KLIEN") with live hospital search */
export const SanataSpread2Right: React.FC<
  SoundProps & { wallOpen: boolean; setWallOpen: (open: boolean) => void }
> = ({ onSoundFlap, wallOpen, setWallOpen }) => {
  const [regionFilter, setRegionFilter] = useState<'Semua' | 'Bali' | 'NTT' | 'Luar Bali'>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredClients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLIENTS.filter((c) => {
      const matchRegion = regionFilter === 'Semua' || c.region === regionFilter;
      const matchQuery =
        !q || c.name.toLowerCase().includes(q) || c.location.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });
  }, [regionFilter, searchQuery]);

  return (
    <div
      className="relative flex h-full w-full overflow-visible rounded-r-[10px]"
      style={{
        background: 'linear-gradient(155deg, #e0efff 0%, #c4ddfa 100%)',
      }}
    >
      {/* Under-layer (revealed when gatefold opens) */}
      <div className="paper-grain relative flex h-full w-full flex-col justify-between px-[8.5%] py-[7%] text-[#132645]">
        <div className="mt-[2%]">
          <p className="font-display text-[76px] font-light leading-none text-[#1b3560] tabular">
            {SANATA_META.stats.clients}
          </p>
          <p className="mt-1.5 font-serif text-[17px] font-medium leading-tight text-[#1b3560]">
            rumah sakit &amp; klinik mitra
          </p>
        </div>

        <div className="my-auto space-y-3 border-t border-[#1b3560]/18 pt-4">
          <p className="font-mono text-[9px] font-semibold tracking-[0.12em] text-[#132645]">
            MITRA STRATEGIS KAMI
          </p>
          <p className="font-serif text-[12.5px] leading-relaxed text-[#1b3560]/90">
            Mendukung efisiensi &amp; digitalisasi pelayanan pasien di Bali, Kupang (NTT),
            Bengkulu, dan Banjarmasin.
          </p>
          <div className="grid grid-cols-3 gap-2 border-t border-[#1b3560]/12 pt-3 font-mono text-[9px]">
            <div>
              <p className="font-display text-[22px] font-black leading-none text-[#1b3560] tabular">
                25
              </p>
              <p className="mt-0.5 text-[#4b607e]">Bali</p>
            </div>
            <div>
              <p className="font-display text-[22px] font-black leading-none text-[#0284c7] tabular">
                3
              </p>
              <p className="mt-0.5 text-[#4b607e]">NTT</p>
            </div>
            <div>
              <p className="font-display text-[22px] font-black leading-none text-[#b48305] tabular">
                2
              </p>
              <p className="mt-0.5 text-[#4b607e]">Luar Bali</p>
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSoundFlap();
              setWallOpen(false);
            }}
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1b3560] underline underline-offset-4 transition-colors hover:text-[#0284c7]"
          >
            Tutup daftar
          </button>

          <FoilSeal
            variant="silver"
            year={2024}
            label="17"
            className="h-[78px] w-[78px] sm:h-[90px] sm:w-[90px]"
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
          className="book-face dark-speckle group absolute inset-0 flex cursor-pointer flex-col justify-between overflow-hidden rounded-r-[10px] rounded-l-[4px] px-[9%] py-[7.5%] shadow-[-8px_0_24px_rgba(10,18,38,0.38),inset_1px_0_0_rgba(255,255,255,0.1)]"
        >
          <div>
            <h2 className="font-display text-[84px] font-black uppercase leading-[0.82] tracking-[-0.02em] text-[#f4c842]">
              30
              <br />
              KLIEN
            </h2>
            <p className="mt-4 max-w-[235px] font-serif text-[15.5px] leading-snug text-[#f1f5f9]">
              Dipercaya oleh rumah sakit &amp; klinik terkemuka di Indonesia.
            </p>
            <div className="mt-5 space-y-1.5 border-t border-white/15 pt-3.5 font-mono text-[9.5px] text-white/80">
              <p>· RSU Surya Husadha Group</p>
              <p>· RSUD Bali Mandara</p>
              <p>· RS PTN Universitas Udayana</p>
              <p>· RS St. Carolus Borromeus</p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7dd3fc] transition-transform duration-200 group-hover:translate-x-1">
            <span>LIHAT DAFTAR</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        {/* Back of flap (unfolded right panel: complete searchable client directory) */}
        <div
          onClick={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          className="book-face book-face-back paper-grain absolute inset-0 flex flex-col overflow-hidden rounded-r-[12px] rounded-l-[2px] bg-[#f8fafc] px-[5.5%] py-[5%] text-[#132645] shadow-[10px_8px_28px_rgba(14,22,16,0.34)]"
        >
          <div className="flex items-center justify-between border-b border-[#1b3560]/12 pb-2">
            <span className="font-display text-[17px] font-black uppercase tracking-[0.02em] text-[#132645]">
              Klien Sanata System
            </span>
            <span className="font-mono text-[9px] font-semibold text-[#0284c7] tabular">
              {filteredClients.length} MITRA
            </span>
          </div>

          {/* Search input for instant hospital lookup */}
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4b607e]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari rumah sakit atau kota..."
              aria-label="Cari rumah sakit atau kota"
              className="w-full rounded-[5px] border border-[#1b3560]/15 bg-white py-1.5 pl-8 pr-7 font-serif text-[11px] text-[#132645] placeholder:text-[#4b607e]/70 focus:border-[#0284c7] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#4b607e] hover:text-[#132645]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Interactive region filter tabs */}
          <div className="mt-2 flex items-center gap-1">
            {(['Semua', 'Bali', 'NTT', 'Luar Bali'] as const).map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionFilter(region)}
                className={`rounded px-2.5 py-1 font-mono text-[8.5px] font-medium transition-colors ${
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
            {filteredClients.length === 0 ? (
              <div className="flex h-full items-center justify-center py-8 text-center font-serif text-[12px] text-[#4b607e]">
                Tidak ada rumah sakit yang cocok dengan &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {filteredClients.map((client, idx) => (
                  <div
                    key={`${client.name}-${client.location}-${idx}`}
                    className="rounded-[4px] border border-[#1b3560]/10 bg-white px-2.5 py-2"
                  >
                    <p className="truncate font-display text-[12.5px] font-bold leading-tight text-[#132645]">
                      {client.name}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[8px] text-[#4b607e]">
                      {client.location}
                    </p>
                  </div>
                ))}
              </div>
            )}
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
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#f4f7fb] px-[7.5%] py-[6.5%] text-[#132645]">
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
        <h2 className="mt-2.5 font-serif text-[26px] font-semibold leading-tight text-[#132645]">
          Sistem Informasi Rumah Sakit
        </h2>
        <p className="mt-1 font-serif text-[12px] text-[#4b607e]">
          Empat modul utama yang saling terhubung untuk operasional medis.
        </p>
      </div>

      {/* 4 flagship products stacked richly */}
      <div className="relative z-10 my-auto flex flex-col gap-2.5 py-2">
        {PRODUCTS.map((product) => (
          <button
            key={product.code}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product);
            }}
            className="group flex items-center gap-3 rounded-[6px] border border-[#1b3560]/12 bg-white p-2.5 text-left transition-all hover:border-[#0284c7]/65 hover:shadow-[0_8px_16px_rgba(27,53,96,0.1)]"
          >
            <div className="relative h-14 w-16 shrink-0 -rotate-[1.5deg] overflow-hidden rounded-[3px] border-[2px] border-white bg-[#eef4fb] shadow-[0_3px_8px_rgba(20,35,60,0.18)] transition-transform group-hover:rotate-0 group-hover:scale-105">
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
                  className="rounded-[2px] px-1.5 py-[2px] font-display text-[10.5px] font-black leading-none text-white"
                  style={{ backgroundColor: product.accent }}
                >
                  {product.code}
                </span>
                <p className="truncate font-display text-[14.5px] font-bold uppercase leading-none text-[#132645]">
                  {product.name}
                </p>
              </div>
              <p className="mt-1 line-clamp-2 font-serif text-[11px] leading-snug text-[#475569]">
                {product.summary}
              </p>
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0284c7] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
          </button>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between rounded-[5px] bg-[#fef3c7] px-3 py-2 font-mono text-[8.5px] font-semibold text-[#132645]">
        <span>KLIK PRODUK UNTUK LIHAT DETAIL &amp; FOTO</span>
        <span>4 MODUL INTI</span>
      </div>
    </div>
  );
};

/** Spread 3 Right: Clean Navy-Blue "SANATA MEDICAL SUITE" Interactive Card */
export const SanataSpread3Right: React.FC = () => {
  const icons = [ShieldCheck, Layers, Cpu, CheckCircle2];
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <div className="paper-grain relative flex h-full w-full items-center justify-center overflow-hidden rounded-r-[10px] bg-[#eef4fb] px-[6.5%] py-[6%]">
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full -rotate-[0.8deg] flex-col justify-between overflow-hidden rounded-[8px] bg-white shadow-[0_16px_34px_rgba(19,38,69,0.16),inset_0_0_0_1px_rgba(27,53,96,0.1)] transition-transform duration-300 hover:rotate-0"
      >
        <div className="flex items-center justify-between bg-[#1b3560] px-5 py-3 text-white">
          <span className="font-display text-[15px] font-bold tracking-[0.07em]">
            SANATA MEDICAL SUITE
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#f4c842]">BNSP</span>
        </div>

        <div className="px-5 py-5 text-center">
          <p className="font-display text-[88px] font-black leading-[0.82] tracking-[-0.03em] text-[#132645] tabular">
            {SANATA_META.experienceYears}
          </p>
          <p className="mt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#0284c7]">
            TAHUN PENGALAMAN
          </p>
        </div>

        <div className="border-t border-dashed border-[#cbd5e1]" />

        <div className="flex-1 space-y-2 bg-[#f8fafc] px-4 py-3.5">
          {REASONS.map((r, i) => {
            const Icon = icons[i] ?? CheckCircle2;
            const isSelected = activeIdx === i;
            return (
              <button
                key={r.title}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`flex w-full items-start gap-2.5 rounded-[5px] border px-3 py-2.5 text-left transition-all ${
                  isSelected
                    ? 'border-[#0284c7]/55 bg-white shadow-[0_4px_12px_rgba(2,132,199,0.12)]'
                    : 'border-transparent hover:bg-white/75'
                }`}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" />
                <div className="min-w-0">
                  <p className="font-display text-[15px] font-bold uppercase leading-none text-[#132645]">
                    {r.title}
                  </p>
                  <p className="mt-1 font-serif text-[11px] leading-snug text-[#475569]">
                    {r.desc}
                  </p>
                </div>
              </button>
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
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[7.5%] py-[6.5%] text-white"
      style={{
        background: 'linear-gradient(155deg, #0284c7 0%, #0369a1 58%, #1b3560 100%)',
      }}
    >
      <div>
        <PageKicker num="04" label="SKALA & KEPERCAYAAN" dark />
        <h2 className="mt-3 font-display text-[84px] font-black leading-[0.82] tracking-[-0.025em] text-[#f4c842] tabular">
          {SANATA_META.stats.products}+
        </h2>
        <p className="mt-2 font-serif text-[16px] leading-snug text-white/95">
          solusi &amp; modul digital telah dikembangkan untuk pelayanan kesehatan modern.
        </p>
      </div>

      {/* Isometric stacked module blocks */}
      <div className="my-auto flex items-center justify-center py-2">
        <svg viewBox="0 0 280 120" className="h-auto w-[96%] max-w-[310px]" aria-hidden="true">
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

      {/* Grounded bottom metrics strip */}
      <div className="space-y-3 border-t border-white/25 pt-3.5">
        <div className="grid grid-cols-3 gap-2 font-mono text-[9px] text-white/85">
          <div>
            <p className="font-display text-[24px] font-bold leading-none text-white tabular">
              {SANATA_META.stats.clients}
            </p>
            <p className="mt-0.5">MITRA RS</p>
          </div>
          <div>
            <p className="font-display text-[24px] font-bold leading-none text-white tabular">
              {SANATA_META.stats.experts}+
            </p>
            <p className="mt-0.5">AHLI</p>
          </div>
          <div>
            <p className="font-display text-[24px] font-bold leading-none text-white tabular">
              {SANATA_META.experienceYears} TH
            </p>
            <p className="mt-0.5">REKAM JEJAK</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-display text-[34px] font-bold leading-none text-[#f4c842] tabular">
            {SANATA_META.stats.satisfaction}
          </span>
          <span className="font-serif text-[12px] leading-snug text-white/90">
            komitmen kualitas, keamanan data &amp; kepuasan klien.
          </span>
        </div>
      </div>
    </div>
  );
};

/** Spread 4 Right: Interactive Indonesia Archipelago Map + overhanging hexagonal sticker */
export const SanataSpread4Right: React.FC<{ onSoundStamp: () => void }> = ({ onSoundStamp }) => {
  const [pop, setPop] = useState(false);

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#f8fafc] px-[7%] py-[6%] text-[#132645]">
      <div>
        <h2 className="font-serif text-[25px] font-medium leading-[1.1] tracking-[-0.015em] text-[#132645]">
          Hadir di berbagai wilayah Indonesia.
        </h2>
        <p className="mt-1 font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#0284c7]">
          PETA SEBARAN RUMAH SAKIT &amp; KLINIK MITRA
        </p>
      </div>

      <div className="my-auto py-1.5">
        <IndonesiaMap onSoundStamp={onSoundStamp} />
      </div>

      <p className="font-mono text-[8px] font-medium tracking-[0.1em] text-[#4b607e]">
        ARAHKAN ATAU KLIK PIN PETA · TOTAL 30 FASILITAS
      </p>

      {/* Bespoke die-cut hexagonal healthcare shield sticker */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
          setPop(false);
          requestAnimationFrame(() => setPop(true));
        }}
        style={{ ['--sticker-rot' as string]: '-5deg' }}
        className={`absolute bottom-3 right-3 z-20 w-[26%] max-w-[100px] -rotate-[5deg] drop-shadow-[0_12px_20px_rgba(14,26,48,0.26)] transition-transform duration-200 hover:scale-105 hover:-rotate-[2deg] md:-right-[11%] md:bottom-[13%] md:w-[30%] md:max-w-[120px] ${
          pop ? 'sticker-bounce' : ''
        }`}
        aria-label="Stiker Sanata Medical Suite"
      >
        <svg viewBox="0 0 132 142" className="h-auto w-full">
          <polygon points="66,4 126,38 126,104 66,138 6,104 6,38" fill="#ffffff" />
          <polygon points="66,12 119,42 119,100 66,130 13,100 13,42" fill="#1b3560" />
          <polygon
            points="66,18 113,45 113,97 66,124 19,97 19,45"
            fill="none"
            stroke="#f4cf58"
            strokeWidth="1.5"
            strokeDasharray="3.5 2.5"
          />
          <polygon points="56,36 70,36 62,50 48,50" fill="#029ee6" />
          <polygon points="69,48 83,48 75,62 61,62" fill="#7dd3fc" />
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
          <rect x="40" y="87" width="52" height="2" rx="1" fill="#029ee6" />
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
