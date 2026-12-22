/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  PhoneCall,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CuttingMat, LeafShadowOverlay } from './components/CuttingMat';
import {
  MOBILE_PAGES,
  MobilePassportBook,
  TOTAL_MOBILE_PAGES,
} from './components/MobilePassportBook';
import { PassportBook, TOTAL_SPREADS } from './components/PassportBook';
import {
  ArticleModal,
  ContactShareModal,
  ProductDetailModal,
} from './components/SanataModals';
import {
  SANATA_META,
  type BlogArticle,
  type ProductItem,
  type TeamMember,
} from './data/sanata';
import { SanataLogo } from './components/SanataLogo';
import { AboutBooklet } from './components/AboutBooklet';
import { IntroOverlay } from './components/IntroOverlay';
import { TeamBooklet } from './components/TeamBooklet';
import { playFlapToggle, playPageFlip, playStampSound } from './utils/sound';

const NAV_CHAPTERS = [
  { label: 'Beranda', spread: 0, mobilePage: 0 },
  { label: 'Perusahaan', spread: 1, mobilePage: 1 },
  { label: 'Klien', spread: 2, mobilePage: 4 },
  { label: 'Produk', spread: 3, mobilePage: 5 },
  { label: 'Wilayah', spread: 4, mobilePage: 7 },
  { label: 'Tim', spread: 5, mobilePage: 9 },
  { label: 'Blog & FAQ', spread: 6, mobilePage: 11 },
  { label: 'Kontak', spread: 7, mobilePage: 14 },
  { label: 'Penutup', spread: 8, mobilePage: 16 },
];

export default function App() {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [spreadIndex, setSpreadIndex] = useState<number>(0);
  const [mobilePage, setMobilePage] = useState<number>(0);
  const [wallOpen, setWallOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [activeTeam, setActiveTeam] = useState<TeamMember | null>(null);
  const [modalMode, setModalMode] = useState<'contact' | 'share' | null>(null);
  const [aboutOpen, setAboutOpen] = useState<boolean>(false);
  const [showIntro, setShowIntro] = useState<boolean>(true);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchTargetScrollable = useRef<{ el: HTMLElement; top: number; atBottom: boolean; atTop: boolean } | null>(null);
  const wheelLockUntil = useRef<number>(0);
  const wheelAccum = useRef<number>(0);
  const wheelResetTimer = useRef<number | null>(null);

  const hasModalOpen = Boolean(
    showIntro || activeProduct || activeArticle || activeTeam || modalMode || aboutOpen
  );

  // Detect viewport size to seamlessly switch between single-page mobile book and 2-page 3D spread desktop book
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handleChange = () => setIsMobile(mq.matches);
    handleChange();
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const changeSpread = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SPREADS, next));
      if (clamped === spreadIndex) return;
      if (soundEnabled) {
        playPageFlip(clamped > spreadIndex ? 'next' : 'prev');
      }
      if (clamped !== 2) {
        setWallOpen(false);
      }
      setSpreadIndex(clamped);
    },
    [soundEnabled, spreadIndex]
  );

  const changeMobilePage = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_MOBILE_PAGES, next));
      if (clamped === mobilePage) return;
      if (soundEnabled) {
        playPageFlip(clamped > mobilePage ? 'next' : 'prev');
      }
      setMobilePage(clamped);
    },
    [mobilePage, soundEnabled]
  );

  const stepPage = useCallback(
    (delta: number) => {
      if (isMobile) changeMobilePage(mobilePage + delta);
      else changeSpread(spreadIndex + delta);
    },
    [changeMobilePage, changeSpread, isMobile, mobilePage, spreadIndex]
  );

  const handleSoundStamp = useCallback(() => {
    if (soundEnabled) playStampSound();
  }, [soundEnabled]);

  const handleSoundFlap = useCallback(() => {
    if (soundEnabled) playFlapToggle();
  }, [soundEnabled]);

  // Smooth scroll-wheel navigation (scroll down = next page, scroll up = previous page)
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (hasModalOpen) return;

      const target = e.target as HTMLElement | null;
      const scrollEl = target?.closest('.overflow-y-auto') as HTMLElement | null;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;

      // Allow inner scrollable lists (like the 30 client directory) to scroll naturally until hitting an edge
      if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight + 6) {
        const atTop = scrollEl.scrollTop <= 2;
        const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 4;
        if ((delta > 0 && !atBottom) || (delta < 0 && !atTop)) {
          return;
        }
      }

      e.preventDefault();

      const now = Date.now();
      if (now < wheelLockUntil.current) {
        wheelAccum.current = 0;
        return;
      }

      if (Math.abs(delta) < 4) return;

      wheelAccum.current += delta;

      if (wheelResetTimer.current !== null) {
        window.clearTimeout(wheelResetTimer.current);
      }
      wheelResetTimer.current = window.setTimeout(() => {
        wheelAccum.current = 0;
      }, 160);

      const threshold = 40;
      if (Math.abs(wheelAccum.current) >= threshold) {
        const direction = wheelAccum.current > 0 ? 1 : -1;
        wheelAccum.current = 0;
        wheelLockUntil.current = now + (isMobile ? 420 : 720);
        stepPage(direction);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      if (wheelResetTimer.current !== null) {
        window.clearTimeout(wheelResetTimer.current);
      }
    };
  }, [hasModalOpen, isMobile, stepPage]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (hasModalOpen) {
        if (e.key === 'Escape') {
          setActiveProduct(null);
          setActiveArticle(null);
          setModalMode(null);
        }
        return;
      }
      if (e.key === 'ArrowRight') {
        stepPage(1);
      } else if (e.key === 'ArrowLeft') {
        stepPage(-1);
      } else if (e.key === 'Escape' && wallOpen) {
        handleSoundFlap();
        setWallOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSoundFlap, hasModalOpen, stepPage, wallOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;

    const target = e.target as HTMLElement | null;
    const scrollEl = target?.closest('.overflow-y-auto') as HTMLElement | null;
    if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight + 4) {
      const atTop = scrollEl.scrollTop <= 2;
      const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 4;
      touchTargetScrollable.current = { el: scrollEl, top: scrollEl.scrollTop, atTop, atBottom };
    } else {
      touchTargetScrollable.current = null;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (hasModalOpen || touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    const scrollableInfo = touchTargetScrollable.current;
    touchStartX.current = null;
    touchStartY.current = null;
    touchTargetScrollable.current = null;

    // Horizontal swipe always flips sheets
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) stepPage(1);
      else stepPage(-1);
      return;
    }

    // On mobile, vertical scroll/swipe flips sheets like a flipbook (unless actively scrolling an inner list)
    if (isMobile && Math.abs(dy) > 42 && Math.abs(dy) > Math.abs(dx) * 1.15) {
      if (scrollableInfo) {
        if (dy < 0 && !scrollableInfo.atBottom) return;
        if (dy > 0 && !scrollableInfo.atTop) return;
      }
      if (dy < 0) stepPage(1);
      else stepPage(-1);
    }
  };

  const currentMobileMeta = MOBILE_PAGES[mobilePage] ?? MOBILE_PAGES[0];

  return (
    <main
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex h-[100dvh] w-screen flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Self-healing green cutting mat background */}
      <CuttingMat studioLabel={SANATA_META.company.toUpperCase()} />

      {/* Minimal top bar */}
      <header className="fixed inset-x-3 top-3 z-40 flex items-center justify-between gap-2 sm:inset-x-6 sm:top-5">
        <button
          type="button"
          onClick={() => (isMobile ? changeMobilePage(0) : changeSpread(0))}
          aria-label="PT Sanata System — Kembali ke Sampul"
          className="flex h-9 items-center rounded-full bg-white/95 px-3 shadow-md backdrop-blur-sm transition-transform hover:scale-[1.02] hover:bg-white shrink-0 sm:px-3.5"
        >
          <SanataLogo className="h-[22px] sm:h-[24px]" />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            title={soundEnabled ? 'Bisukan suara halaman' : 'Aktifkan suara halaman'}
            aria-label={soundEnabled ? 'Bisukan suara halaman' : 'Aktifkan suara halaman'}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18211b]/70 text-white/90 backdrop-blur-sm transition-colors hover:bg-[#18211b]/85 focus-visible:outline-2 focus-visible:outline-white"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setModalMode('contact')}
            aria-label="Info Kontak"
            className="flex h-9 items-center gap-1.5 rounded-full bg-[#18211b]/70 px-3 text-[12px] font-medium text-white/95 backdrop-blur-sm transition-colors hover:bg-[#18211b]/85 focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap shrink-0 sm:px-3.5"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Kontak</span>
          </button>

          <button
            type="button"
            onClick={() => setModalMode('share')}
            aria-label="Bagikan Profil"
            className="flex h-9 items-center gap-1.5 rounded-full bg-[#18211b]/80 px-3.5 text-[12px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#18211b]/95 focus-visible:outline-2 focus-visible:outline-white whitespace-nowrap shrink-0 sm:px-4"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Bagikan</span>
          </button>
        </div>
      </header>

      {/* Desktop side floating arrows (hidden on mobile where arrows sit cleanly at the bottom) */}
      <button
        type="button"
        onClick={() => changeSpread(spreadIndex - 1)}
        disabled={spreadIndex === 0}
        aria-label="Halaman sebelumnya"
        className={`fixed left-4 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#161c17]/65 text-white shadow-lg backdrop-blur-sm transition-all md:flex lg:left-6 ${
          spreadIndex === 0
            ? 'pointer-events-none opacity-0'
            : 'opacity-90 hover:scale-105 hover:bg-[#161c17]/90'
        }`}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => changeSpread(spreadIndex + 1)}
        disabled={spreadIndex === TOTAL_SPREADS}
        aria-label="Halaman selanjutnya"
        className={`fixed right-4 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#161c17]/65 text-white shadow-lg backdrop-blur-sm transition-all md:flex lg:right-6 ${
          spreadIndex === TOTAL_SPREADS
            ? 'pointer-events-none opacity-0'
            : 'opacity-90 hover:scale-105 hover:bg-[#161c17]/90'
        }`}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Book Stage: Single-page crisp reader on mobile (< md), 2-page 3D spread on desktop (>= md) */}
      {isMobile ? (
        <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center">
          <MobilePassportBook
            pageIndex={mobilePage}
            onChangePage={changeMobilePage}
            onSoundStamp={handleSoundStamp}
            onSoundFlap={handleSoundFlap}
            onSelectProduct={setActiveProduct}
            onSelectArticle={setActiveArticle}
            onSelectTeam={(member) => {
              if (soundEnabled) playPageFlip('next');
              setActiveTeam(member);
            }}
            onOpenContact={() => setModalMode('contact')}
            onOpenAbout={() => {
              if (soundEnabled) playPageFlip('next');
              setAboutOpen(true);
            }}
          />
        </div>
      ) : (
        <div className="relative z-10 flex w-full flex-1 items-center justify-center">
          <PassportBook
            spreadIndex={spreadIndex}
            wallOpen={wallOpen}
            setWallOpen={setWallOpen}
            onChangeSpread={changeSpread}
            onSoundStamp={handleSoundStamp}
            onSoundFlap={handleSoundFlap}
            onSelectProduct={setActiveProduct}
            onSelectArticle={setActiveArticle}
            onSelectTeam={(member) => {
              if (soundEnabled) playPageFlip('next');
              setActiveTeam(member);
            }}
            onOpenContact={() => setModalMode('contact')}
            onOpenAbout={() => {
              if (soundEnabled) playPageFlip('next');
              setAboutOpen(true);
            }}
          />
        </div>
      )}

      {/* Mobile bottom stepper controls (large touch targets, zero overlap with page content) */}
      <div className="fixed inset-x-4 bottom-3 z-40 flex items-center justify-between gap-2 md:hidden">
        <button
          type="button"
          onClick={() => changeMobilePage(mobilePage - 1)}
          disabled={mobilePage === 0}
          aria-label="Halaman sebelumnya"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#161f18]/80 text-white shadow-lg backdrop-blur-sm transition-opacity active:scale-95 disabled:opacity-35"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#161f18]/75 px-4 py-2 text-white backdrop-blur-sm">
          <span className="truncate font-mono text-[10.5px] font-medium tracking-[0.06em]">
            {currentMobileMeta.label}
          </span>
          <span className="text-white/40">·</span>
          <span className="shrink-0 font-mono text-[10.5px] font-semibold text-[#f5cf58] tabular">
            {mobilePage + 1}/{TOTAL_MOBILE_PAGES + 1}
          </span>
        </div>

        <button
          type="button"
          onClick={() => changeMobilePage(mobilePage + 1)}
          disabled={mobilePage === TOTAL_MOBILE_PAGES}
          aria-label="Halaman selanjutnya"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#161f18]/80 text-white shadow-lg backdrop-blur-sm transition-opacity active:scale-95 disabled:opacity-35"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Desktop bottom chapter navigation bar */}
      <nav
        aria-label="Daftar halaman Sanata System"
        className="fixed bottom-5 left-1/2 z-40 hidden max-w-[92vw] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full bg-[#161f18]/55 px-2.5 py-1.5 backdrop-blur-[4px] md:flex"
      >
        {NAV_CHAPTERS.map((item) => {
          const active = item.spread === spreadIndex;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => changeSpread(item.spread)}
              aria-current={active ? 'page' : undefined}
              className={`rounded-full px-2.5 py-1 font-mono text-[10px] transition-all whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white font-semibold text-[#18211b]'
                  : 'text-white/75 hover:bg-white/15 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Subtle swaying dappled leaf shadows */}
      <LeafShadowOverlay />

      {/* Modals */}
      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onContact={() => setModalMode('contact')}
        onSelectProduct={(p) => {
          handleSoundStamp();
          setActiveProduct(p);
        }}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      <ContactShareModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
      />

      <AboutBooklet
        open={aboutOpen}
        soundEnabled={soundEnabled}
        onClose={() => setAboutOpen(false)}
        onOpenContact={() => setModalMode('contact')}
      />

      <TeamBooklet
        member={activeTeam}
        soundEnabled={soundEnabled}
        onClose={() => setActiveTeam(null)}
        onSelectMember={(next) => setActiveTeam(next)}
        onOpenContact={() => setModalMode('contact')}
      />

      {showIntro && <IntroOverlay onDone={() => setShowIntro(false)} />}
    </main>
  );
}
