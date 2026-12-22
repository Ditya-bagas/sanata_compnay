import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileSignature,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Presentation,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SANATA_META } from '../data/sanata';
import { playPageFlip, playStampSound } from '../utils/sound';
import { DotMatrixRibbon } from './DotMatrixArt';
import { FoilSeal } from './FoilSeal';
import { SanataLogo } from './SanataLogo';

interface AboutBookletProps {
  open: boolean;
  soundEnabled: boolean;
  onClose: () => void;
  onOpenContact: () => void;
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

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Konsultasi',
    desc: 'Diskusi bersama tim kami untuk memahami kebutuhan sistem informasi klien.',
    icon: MessageSquare,
  },
  {
    step: '02',
    title: 'Presentasi',
    desc: 'Mempresentasikan kerangka umum sistem informasi yang akan dibuat.',
    icon: Presentation,
  },
  {
    step: '03',
    title: 'Kontrak Kerja',
    desc: 'Setelah kontrak disetujui, proyek dilanjutkan ke tahap pengembangan.',
    icon: FileSignature,
  },
  {
    step: '04',
    title: 'Development',
    desc: 'Kami mulai membangun sistem informasi yang dibutuhkan secara terstruktur.',
    icon: Cpu,
  },
];

const VMV_TABS = {
  visi: {
    label: 'VISI',
    body: 'Menjadi penyedia solusi sistem informasi terbaik bagi entitas industri pelayanan kesehatan dalam mewujudkan pelayanan paripurna yang aman dan berkualitas.',
  },
  misi: {
    label: 'MISI',
    body: 'Mengembangkan dan mengimplementasikan perangkat lunak sistem informasi yang inovatif, tepat guna, aman, dan didukung tenaga ahli profesional untuk meningkatkan efisiensi layanan klien.',
  },
  values: {
    label: 'CORPORATE VALUES',
    body: 'Inovasi berkelanjutan · Kualitas & keamanan data · Keandalan tim ahli · Komitmen pelayanan paripurna bagi setiap rumah sakit dan klinik mitra.',
  },
} as const;

const TOTAL_ABOUT_SPREADS = 3; // 0 = cover, 1 = sejarah & era JKN, 2 = visi/misi & lingkup, 3 = alur kerja & mengapa kami

export const AboutBooklet: React.FC<AboutBookletProps> = ({
  open,
  soundEnabled,
  onClose,
  onOpenContact,
}) => {
  const [spread, setSpread] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [vmvTab, setVmvTab] = useState<keyof typeof VMV_TABS>('visi');

  const wheelLockUntil = useRef<number>(0);
  const wheelAccum = useRef<number>(0);
  const wheelResetTimer = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Reset to opening spread when opened
  useEffect(() => {
    if (open) {
      setSpread(0);
      setMobilePage(0);
    }
  }, [open]);

  const changeSpread = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_ABOUT_SPREADS, next));
      if (clamped === spread) return;
      if (soundEnabled) playPageFlip(clamped > spread ? 'next' : 'prev');
      setSpread(clamped);
    },
    [soundEnabled, spread]
  );

  const changeMobile = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(6, next));
      if (clamped === mobilePage) return;
      if (soundEnabled) playPageFlip(clamped > mobilePage ? 'next' : 'prev');
      setMobilePage(clamped);
    },
    [mobilePage, soundEnabled]
  );

  const step = useCallback(
    (delta: number) => {
      if (isMobile) changeMobile(mobilePage + delta);
      else changeSpread(spread + delta);
    },
    [changeMobile, changeSpread, isMobile, mobilePage, spread]
  );

  // Keyboard & wheel navigation inside the About booklet
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };

    const onWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      const scrollEl = target?.closest('.overflow-y-auto') as HTMLElement | null;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;

      if (scrollEl && scrollEl.scrollHeight > scrollEl.clientHeight + 6) {
        const atTop = scrollEl.scrollTop <= 2;
        const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 4;
        if ((delta > 0 && !atBottom) || (delta < 0 && !atTop)) {
          return;
        }
      }

      e.preventDefault();
      e.stopPropagation();

      const now = Date.now();
      if (now < wheelLockUntil.current) {
        wheelAccum.current = 0;
        return;
      }

      if (Math.abs(delta) < 4) return;
      wheelAccum.current += delta;

      if (wheelResetTimer.current !== null) window.clearTimeout(wheelResetTimer.current);
      wheelResetTimer.current = window.setTimeout(() => {
        wheelAccum.current = 0;
      }, 160);

      if (Math.abs(wheelAccum.current) >= 38) {
        const dir = wheelAccum.current > 0 ? 1 : -1;
        wheelAccum.current = 0;
        wheelLockUntil.current = now + 520;
        step(dir);
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      if (wheelResetTimer.current !== null) window.clearTimeout(wheelResetTimer.current);
    };
  }, [onClose, open, step]);

  if (!open) return null;

  // Individual page faces shared between Desktop 3D leaves and Mobile reader
  const coverFace = (
    <div
      onClick={() => (isMobile ? changeMobile(1) : changeSpread(1))}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          isMobile ? changeMobile(1) : changeSpread(1);
        }
      }}
      className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[6px] rounded-r-[16px] leather-texture px-[9%] py-[8%] text-white shadow-[0_24px_55px_rgba(12,20,16,0.52)]"
      style={{
        background: 'linear-gradient(142deg, #2b4a7d 0%, #1d3560 55%, #132545 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-y-0 left-[5.5%] w-[6px] bg-black/25" />
      <div className="flex items-center justify-between pl-[5%]">
        <div className="rounded-[6px] bg-white px-2.5 py-1 shadow-sm">
          <SanataLogo className="h-[20px] sm:h-[24px]" />
        </div>
        <span className="font-mono text-[8.5px] tracking-[0.14em] text-white/80">
          EST. 2009
        </span>
      </div>

      <div className="my-auto pl-[5%] text-center">
        <p className="font-mono text-[9px] tracking-[0.18em] text-[#7ed6f7]">
          ABOUT US · BUKU PROFIL
        </p>
        <h2 className="mt-2 font-display text-[clamp(2.3rem,4.6vw,3.8rem)] font-black uppercase leading-[0.86] text-white">
          TENTANG
          <br />
          KAMI
        </h2>
        <p className="mx-auto mt-4 max-w-[240px] font-serif text-[11px] leading-relaxed text-white/80 sm:text-[12px]">
          Didukung tim berpengalaman untuk menghadirkan solusi digital yang efisien &amp; berkelanjutan.
        </p>
      </div>

      <div className="flex items-center justify-center pl-[5%]">
        <div className="flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#7ed6f7] transition-transform group-hover:translate-x-1">
          <span>Buka Buku</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );

  const historyLeftFace = (
    <div className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-l-[10px] bg-[#f8fafc] px-[8%] py-[7%] text-[#132645]">
      <PageKicker num="01" label="SEJARAH KAMI" />

      <div className="my-auto space-y-3 py-3">
        <h3 className="font-serif text-[clamp(1.3rem,2.1vw,1.75rem)] font-semibold leading-tight text-[#132645]">
          Didirikan Tahun 2009 di Bali
        </h3>
        <p className="font-serif text-[11px] leading-relaxed text-[#334155] sm:text-[11.5px]">
          <strong>PT Sanata System</strong> didirikan pada tahun 2009 oleh beberapa anak muda Bali
          yang ingin berkontribusi menggarap potensi pengembangan teknologi informasi seiring
          pertumbuhan ekonomi dan industri jasa pariwisata Bali.
        </p>
        <p className="font-serif text-[11px] leading-relaxed text-[#334155] sm:text-[11.5px]">
          Seiring tren globalisasi dan digitalisasi industri, produk teknologi informasi menjadi
          tulang punggung. Dalam konteks inilah, PT Sanata System sebagai &ldquo;pemain&rdquo; lokal
          hadir dengan keyakinan diri untuk mampu bersaing.
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[#1b3560]/12 pt-2.5 font-mono text-[8px] text-[#4b607e]">
        <span>DENPASAR, BALI</span>
        <span>2009 — SEKARANG</span>
      </div>
    </div>
  );

  const jknRightFace = (
    <div className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-r-[10px] bg-[#ffffff] px-[8%] py-[7%] text-[#132645]">
      <PageKicker num="02" label="ERA JKN & KESEHATAN" />

      <div className="my-auto space-y-3 py-3">
        <h3 className="font-serif text-[clamp(1.25rem,2vw,1.65rem)] font-semibold leading-tight text-[#132645]">
          Pelayanan Paripurna untuk Pasien
        </h3>
        <p className="font-serif text-[11px] leading-relaxed text-[#334155] sm:text-[11.5px]">
          Dalam satu dekade terakhir, industri pelayanan kesehatan khususnya rumah sakit berkembang
          pesat. Pemberlakuan <strong>Jaminan Kesehatan Nasional (JKN)</strong> serta tingginya
          standar layanan wisata di Bali mendorong kebutuhan sistem yang andal.
        </p>
        <div className="rounded-[6px] border border-[#0284c7]/25 bg-[#e0f2fe]/55 p-3 font-serif text-[11px] italic leading-relaxed text-[#132645]">
          &ldquo;Sanata System turut tumbuh dan berkembang mendukung manajemen rumah sakit melalui
          implementasi SIMRS untuk mewujudkan pelayanan paripurna kepada pasien.&rdquo;
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[8px] text-[#4b607e]">
        <span>FOKUS KESEHATAN</span>
        <span>SIMRS · EMR</span>
      </div>
    </div>
  );

  const vmvLeftFace = (
    <div
      className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-l-[10px] px-[8%] py-[7%] text-white"
      style={{ background: 'linear-gradient(155deg, #0284c7 0%, #1b3560 100%)' }}
    >
      <PageKicker num="03" label="VISI, MISI & VALUES" dark />

      <div className="my-auto space-y-4 py-3">
        {/* Interactive VMV segmented buttons */}
        <div className="flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
          {(Object.keys(VMV_TABS) as (keyof typeof VMV_TABS)[]).map((key) => {
            const active = vmvTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  if (soundEnabled) playStampSound();
                  setVmvTab(key);
                }}
                className={`rounded-md px-2.5 py-1.5 font-mono text-[8.5px] font-semibold tracking-[0.08em] transition-colors ${
                  active
                    ? 'bg-[#f5cf58] text-[#132645]'
                    : 'bg-white/15 text-white/90 hover:bg-white/25'
                }`}
              >
                {VMV_TABS[key].label}
              </button>
            );
          })}
        </div>

        <div>
          <p className="font-mono text-[8px] tracking-[0.14em] text-[#f5cf58]">
            {VMV_TABS[vmvTab].label}
          </p>
          <p className="mt-2 font-serif text-[clamp(0.95rem,1.5vw,1.25rem)] font-medium leading-relaxed text-white">
            {VMV_TABS[vmvTab].body}
          </p>
        </div>
      </div>

      <p className="font-mono text-[7.5px] tracking-[0.12em] text-white/70">
        KLIK TAB UNTUK MEMBACA
      </p>
    </div>
  );

  const scopeRightFace = (
    <div
      className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-r-[10px] px-[8%] py-[7%] text-[#132645]"
      style={{ background: 'linear-gradient(155deg, #fae078 0%, #f1c63c 100%)' }}
    >
      <PageKicker num="04" label="LINGKUP PEKERJAAN" />

      <div className="my-auto space-y-3 py-3">
        <h3 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-black uppercase leading-[0.9] text-[#132645]">
          Software Sesuai Kebutuhan Anda
        </h3>
        <p className="font-serif text-[11px] leading-relaxed text-[#1e314f] sm:text-[11.5px]">
          Kami menawarkan solusi pengembangan dan implementasi perangkat lunak sistem informasi yang
          berkualitas dan tepat guna pada bidang:
        </p>
        <div className="space-y-1.5 border-t border-[#132645]/20 pt-2.5 font-mono text-[9.5px] font-medium text-[#132645]">
          <p>· Sistem Informasi Manajemen Rumah Sakit</p>
          <p>· Sistem Informasi Akuntansi</p>
          <p>· Sistem Informasi Sumber Daya Manusia</p>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="font-display text-[32px] font-black leading-none text-[#132645] tabular">100%</p>
          <p className="font-mono text-[8px] tracking-[0.1em] text-[#132645]/80">
            KLIEN PUAS
          </p>
        </div>
        <FoilSeal variant="silver" year={2024} label="OK" className="h-14 w-14 sm:h-16 sm:w-16" />
      </div>
    </div>
  );

  const workflowLeftFace = (
    <div
      className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-l-[10px] px-[8%] py-[7%] text-[#132645]"
      style={{ background: 'linear-gradient(155deg, #f9dc6d 0%, #f0c43c 100%)' }}
    >
      <div>
        <PageKicker num="05" label="ALUR KERJA" />
        <h3 className="mt-2.5 font-serif text-[clamp(1.2rem,1.9vw,1.55rem)] font-semibold leading-tight text-[#132645]">
          Bagaimana Proses Kerja Kami
        </h3>
      </div>

      <div className="my-auto space-y-2 py-2">
        {WORKFLOW_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="flex items-start gap-2.5 rounded-[5px] border border-[#132645]/12 bg-white/90 p-2"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-[#1b3560] text-[#f4c842]">
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-[13px] font-bold uppercase leading-none text-[#132645]">
                  {item.step}. {item.title}
                </p>
                <p className="mt-0.5 font-serif text-[9.5px] leading-snug text-[#334155]">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="font-mono text-[7.5px] tracking-[0.1em] text-[#132645]/75">
        MITRA STRATEGIS EFISIENSI &amp; PELAYANAN
      </p>
    </div>
  );

  const whyContactRightFace = (
    <div
      className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-r-[10px] px-[8%] py-[7%] text-[#132645]"
      style={{ background: 'linear-gradient(155deg, #e0efff 0%, #c8e0fb 100%)' }}
    >
      <div>
        <PageKicker num="06" label="MENGAPA MEMILIH KAMI" />
        <h3 className="mt-2 font-serif text-[clamp(1.1rem,1.7vw,1.42rem)] font-semibold leading-tight text-[#132645]">
          Developer Profesional &amp; Tersertifikasi
        </h3>
      </div>

      <div className="my-auto space-y-2 py-2">
        {[
          { icon: ShieldCheck, title: 'Tersertifikasi BNSP', desc: 'Badan Nasional Sertifikasi Profesi.' },
          { icon: Layers, title: 'Fitur Lengkap', desc: 'Sesuai kebutuhan operasional rumah sakit.' },
          { icon: Cpu, title: 'Tenaga Ahli', desc: 'Ditangani langsung tim berpengalaman.' },
          { icon: CheckCircle2, title: 'Berpengalaman', desc: '17 tahun di bidang sistem informasi.' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-start gap-2 rounded-[4px] bg-white/85 px-2.5 py-1.5">
              <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284c7]" />
              <div>
                <p className="font-display text-[11.5px] font-bold uppercase leading-none text-[#132645]">
                  {item.title}
                </p>
                <p className="font-serif text-[9px] text-[#334155]">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-1.5 border-t border-[#1b3560]/15 pt-2.5 text-[9.5px] text-[#132645]">
        <div className="flex items-start gap-1.5">
          <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[#0284c7]" />
          <span className="font-serif leading-tight">{SANATA_META.address}</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px]">
          <span className="inline-flex items-center gap-1">
            <Mail className="h-3 w-3 text-[#0284c7]" />
            {SANATA_META.email}
          </span>
          <span className="inline-flex items-center gap-1 tabular">
            <Phone className="h-3 w-3 text-[#0284c7]" />
            {SANATA_META.phone}
          </span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
              onOpenContact();
            }}
            className="rounded-[4px] bg-[#1b3560] px-3 py-1.5 font-mono text-[9.5px] font-medium text-white hover:bg-[#132645]"
          >
            Hubungi Kami
          </button>
          <span className="font-mono text-[7px] text-[#334155]">© 2024 PT Sanata System</span>
        </div>
      </div>
    </div>
  );

  const mobileFaces = [
    coverFace,
    historyLeftFace,
    jknRightFace,
    vmvLeftFace,
    scopeRightFace,
    workflowLeftFace,
    whyContactRightFace,
  ];

  const desktopLeaves = [
    { id: 0, front: coverFace, back: historyLeftFace },
    { id: 1, front: jknRightFace, back: vmvLeftFace },
    { id: 2, front: scopeRightFace, back: workflowLeftFace },
    { id: 3, front: whyContactRightFace, back: (
      <div
        onClick={() => changeSpread(2)}
        className="leather-texture flex h-full w-full flex-col items-center justify-center gap-4 rounded-l-[16px] rounded-r-[6px] p-6 text-white"
        style={{ background: 'linear-gradient(142deg, #2b4a7d 0%, #132545 100%)' }}
      >
        <div className="w-28 opacity-75">
          <DotMatrixRibbon className="h-auto w-full" mode="deboss" />
        </div>
        <div className="rounded-[6px] bg-white px-3 py-1">
          <SanataLogo className="h-6" />
        </div>
      </div>
    ) },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0c1a33]/78 p-4 backdrop-blur-[4px]"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
        touchStartY.current = e.touches[0].clientY;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || touchStartY.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        const dy = e.changedTouches[0].clientY - touchStartY.current;
        touchStartX.current = null;
        touchStartY.current = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          step(dx < 0 ? 1 : -1);
        } else if (isMobile && Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx) * 1.2) {
          step(dy < 0 ? 1 : -1);
        }
      }}
    >
      {/* Top control bar */}
      <div className="fixed inset-x-4 top-4 z-50 flex items-center justify-between sm:inset-x-6">
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 items-center gap-1.5 rounded-full bg-white/95 px-3.5 font-mono text-[11px] font-medium text-[#132645] shadow-md transition-transform hover:scale-[1.02]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Buku Utama</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup buku Tentang Kami"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Desktop 3D Book */}
      {!isMobile ? (
        <div className="book-stage relative flex w-full items-center justify-center px-12">
          <div
            className="book-3d relative aspect-[1.42/1] w-[min(90vw,860px,calc(74vh*1.42))]"
            style={{
              transform: `translateX(${spread === 0 ? '-25%' : spread === TOTAL_ABOUT_SPREADS ? '0%' : '0%'})`,
            }}
          >
            {desktopLeaves.map((leaf, idx) => {
              const isFlipped = spread > idx;
              const zIndex = isFlipped ? 2 + idx : 20 - idx;
              const isTopRight = !isFlipped && idx === spread;
              const isTopLeft = isFlipped && idx === spread - 1;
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
                  <div
                    onClick={() => {
                      if (idx > 0 && idx < TOTAL_ABOUT_SPREADS) changeSpread(idx + 1);
                    }}
                    className="book-face absolute inset-0 cursor-pointer"
                  >
                    {leaf.front}
                  </div>
                  <div
                    onClick={() => {
                      if (idx < desktopLeaves.length) changeSpread(idx);
                    }}
                    className="book-face book-face-back absolute inset-0 cursor-pointer"
                  >
                    {leaf.back}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => changeSpread(spread - 1)}
            disabled={spread === 0}
            aria-label="Halaman sebelumnya"
            className="fixed left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-opacity disabled:opacity-0 hover:bg-black/80"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => changeSpread(spread + 1)}
            disabled={spread === TOTAL_ABOUT_SPREADS}
            aria-label="Halaman selanjutnya"
            className="fixed right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-opacity disabled:opacity-0 hover:bg-black/80"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      ) : (
        /* Mobile single-page booklet */
        <div className="relative h-[min(70dvh,540px)] w-[min(92vw,400px)]">
          <div
            key={mobilePage}
            className="mobile-page-enter h-full w-full overflow-hidden rounded-[12px] shadow-[0_24px_55px_rgba(0,0,0,0.5)] [&>*]:rounded-[12px]"
          >
            {mobileFaces[mobilePage]}
          </div>
        </div>
      )}

      {/* Bottom pagination indicator */}
      <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-black/55 px-4 py-1.5 text-white backdrop-blur-sm">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={isMobile ? mobilePage === 0 : spread === 0}
          aria-label="Sebelumnya"
          className="disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-mono text-[10px] tracking-[0.08em] tabular">
          {isMobile
            ? `Tentang Kami · ${mobilePage + 1}/${mobileFaces.length}`
            : `Tentang Kami · ${spread + 1}/${TOTAL_ABOUT_SPREADS + 1}`}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={isMobile ? mobilePage === mobileFaces.length - 1 : spread === TOTAL_ABOUT_SPREADS}
          aria-label="Berikutnya"
          className="disabled:opacity-35"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
