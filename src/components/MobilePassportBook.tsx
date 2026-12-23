import React, { useMemo, useState } from 'react';
import {
  CLIENTS,
  SANATA_META,
  type BlogArticle,
  type ProductItem,
  type TeamMember,
} from '../data/sanata';
import {
  SanataFrontCover,
  SanataSpread1Left,
  SanataSpread1Right,
  SanataSpread2Left,
  SanataSpread3Left,
  SanataSpread3Right,
  SanataSpread4Left,
  SanataSpread4Right,
} from './pages/SanataEarlySpreads';
import {
  SanataBackCover,
  SanataNextCard,
  SanataSpread5Left,
  SanataSpread5Right,
  SanataSpread6Left,
  SanataSpread6Right,
  SanataSpread7Left,
  SanataSpread7Right,
} from './pages/SanataLateSpreads';

/** Mobile-native full-page directory for the 30 hospital & clinic clients */
const MobileClientsPage: React.FC = () => {
  const [regionFilter, setRegionFilter] = useState<'Semua' | 'Bali' | 'NTT' | 'Luar Bali'>('Semua');

  const filteredClients = useMemo(() => {
    if (regionFilter === 'Semua') return CLIENTS;
    return CLIENTS.filter((c) => c.region === regionFilter);
  }, [regionFilter]);

  return (
    <div
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
      className="paper-grain relative flex h-full w-full flex-col overflow-hidden rounded-[12px] bg-[#f8fafc] px-5 py-5 text-[#132645]"
    >
      <div className="flex items-start justify-between border-b border-[#1b3560]/12 pb-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[9px] font-medium tracking-[0.12em]">
            <span className="rounded-[3px] bg-[#1b3560] px-1.5 py-[2px] text-[#f4c842]">
              02
            </span>
            <span className="text-[#1b3560]/80">KLIEN SANATA SYSTEM</span>
          </div>
          <h2 className="mt-1.5 font-display text-[26px] font-black uppercase leading-none text-[#132645]">
            {SANATA_META.stats.clients} Rumah Sakit &amp; Klinik
          </h2>
        </div>
        <span className="font-mono text-[10px] font-semibold text-[#0284c7] tabular">
          {filteredClients.length} mitra
        </span>
      </div>

      {/* Filter tabs */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {(['Semua', 'Bali', 'NTT', 'Luar Bali'] as const).map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => setRegionFilter(region)}
            className={`rounded-md px-3 py-1.5 font-mono text-[10px] font-medium transition-colors ${
              regionFilter === region
                ? 'bg-[#1b3560] text-white'
                : 'bg-[#e6eef8] text-[#1b3560] active:bg-[#d3e2f4]'
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      {/* Scrollable hospital list */}
      <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-1">
        {filteredClients.map((client, idx) => (
          <div
            key={`${client.name}-${client.location}-${idx}`}
            className="flex items-center justify-between gap-2 rounded-[6px] border border-[#1b3560]/10 bg-white px-3 py-2"
          >
            <div className="min-w-0">
              <p className="truncate font-display text-[13.5px] font-bold leading-tight text-[#132645]">
                {client.name}
              </p>
              <p className="truncate font-mono text-[9px] text-[#4b607e]">
                {client.location}
              </p>
            </div>
            <span className="shrink-0 font-mono text-[8.5px] font-medium text-[#0284c7]">
              {client.region}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-2 border-t border-[#1b3560]/10 pt-2 text-center font-mono text-[8.5px] tracking-[0.08em] text-[#4b607e]">
        GESER LIST DI ATAS · GUNAKAN TOMBOL BAWAH UNTUK PINDAH
      </p>
    </div>
  );
};

export interface MobilePageDef {
  id: string;
  chapter: string;
  label: string;
}

export const MOBILE_PAGES: MobilePageDef[] = [
  { id: 'cover', chapter: 'Beranda', label: 'Sampul' },
  { id: 'about', chapter: 'Perusahaan', label: 'Tentang' },
  { id: 'features', chapter: 'Perusahaan', label: 'Fitur' },
  { id: 'scope', chapter: 'Klien', label: 'Lingkup' },
  { id: 'clients', chapter: 'Klien', label: '30 Klien' },
  { id: 'products', chapter: 'Produk', label: 'Produk' },
  { id: 'why', chapter: 'Produk', label: 'Keunggulan' },
  { id: 'scale', chapter: 'Wilayah', label: 'Skala' },
  { id: 'regions', chapter: 'Wilayah', label: 'Sebaran' },
  { id: 'team-intro', chapter: 'Tim', label: '50 Ahli' },
  { id: 'team-leads', chapter: 'Tim', label: 'Pimpinan' },
  { id: 'faqs', chapter: 'Blog & FAQ', label: 'FAQ' },
  { id: 'blog', chapter: 'Blog & FAQ', label: 'Artikel' },
  { id: 'numbers', chapter: 'Kontak', label: 'Angka' },
  { id: 'contact', chapter: 'Kontak', label: 'Kontak' },
  { id: 'back', chapter: 'Penutup', label: 'Belakang' },
  { id: 'next', chapter: 'Penutup', label: 'Selesai' },
];

export const TOTAL_MOBILE_PAGES = MOBILE_PAGES.length - 1;

interface MobilePassportBookProps {
  pageIndex: number;
  onChangePage: (next: number) => void;
  onSoundStamp: () => void;
  onSoundFlap: () => void;
  onSelectProduct: (p: ProductItem) => void;
  onSelectArticle: (a: BlogArticle) => void;
  onSelectTeam: (member: TeamMember) => void;
  onOpenContact: () => void;
  onOpenAbout: () => void;
}

export const MobilePassportBook: React.FC<MobilePassportBookProps> = ({
  pageIndex,
  onChangePage,
  onSoundStamp,
  onSoundFlap,
  onSelectProduct,
  onSelectArticle,
  onSelectTeam,
  onOpenContact,
  onOpenAbout,
}) => {
  const renderPage = (idx: number) => {
    switch (idx) {
      case 0:
        return <SanataFrontCover onOpen={() => onChangePage(1)} />;
      case 1:
        return <SanataSpread1Left onOpenAbout={onOpenAbout} />;
      case 2:
        return <SanataSpread1Right onSoundStamp={onSoundStamp} onSoundFlap={onSoundFlap} />;
      case 3:
        return <SanataSpread2Left />;
      case 4:
        return <MobileClientsPage />;
      case 5:
        return <SanataSpread3Left onSelectProduct={onSelectProduct} />;
      case 6:
        return <SanataSpread3Right />;
      case 7:
        return <SanataSpread4Left />;
      case 8:
        return <SanataSpread4Right onSoundStamp={onSoundStamp} />;
      case 9:
        return <SanataSpread5Left />;
      case 10:
        return <SanataSpread5Right onSoundStamp={onSoundStamp} onSelectTeam={onSelectTeam} />;
      case 11:
        return <SanataSpread6Left onSoundStamp={onSoundStamp} />;
      case 12:
        return <SanataSpread6Right onSelectArticle={onSelectArticle} />;
      case 13:
        return <SanataSpread7Left />;
      case 14:
        return <SanataSpread7Right onSoundStamp={onSoundStamp} />;
      case 15:
        return <SanataBackCover onFlipBack={() => onChangePage(14)} />;
      case 16:
        return (
          <SanataNextCard
            onOpenContact={onOpenContact}
            onRestart={() => onChangePage(0)}
          />
        );
      default:
        return <SanataFrontCover onOpen={() => onChangePage(1)} />;
    }
  };

  return (
    <div className="relative flex w-full items-center justify-center">
      <div
        className={`relative w-[min(97vw,470px)] transition-[height] duration-500 ease-out ${
          pageIndex === 0 ? 'h-[min(60dvh,490px)]' : 'h-[min(80dvh,690px)]'
        }`}
        style={{ perspective: '1600px' }}
      >
        {/* Subtle stacked deck layers behind active page for tactile book thickness */}
        {pageIndex < TOTAL_MOBILE_PAGES && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 -right-1.5 inset-x-1.5 top-1.5 rounded-[14px] bg-[#dbe6f4] shadow-[0_18px_40px_rgba(12,20,16,0.42)]"
          />
        )}
        {pageIndex > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-1 inset-y-2 w-2 rounded-l-[6px] bg-[#162c52]/95"
          />
        )}

        {/* Active single page with smooth slide/tilt transition */}
        <div
          key={pageIndex}
          className="mobile-page-enter relative h-full w-full overflow-hidden rounded-[12px] shadow-[0_22px_48px_rgba(12,20,16,0.45)] [&>*]:h-full [&>*]:w-full [&>*]:overflow-y-auto [&>*]:rounded-[12px]"
        >
          {renderPage(pageIndex)}
        </div>
      </div>
    </div>
  );
};
