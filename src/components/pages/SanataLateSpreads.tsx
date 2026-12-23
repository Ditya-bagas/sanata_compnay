import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  FAQS,
  SANATA_META,
  SUPPORT_DIVISIONS,
  TEAM_MEMBERS,
  TOTAL_TEAM_ROSTER,
  type BlogArticle,
  type TeamMember,
} from '../../data/sanata';
import { DotMatrixMedicalCross, DotMatrixRibbon } from '../DotMatrixArt';
import { FoilSeal } from '../FoilSeal';
import { SanataLogo } from '../SanataLogo';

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

/** Spread 5 Left: Deep Navy "05 TIM KAMI" */
export const SanataSpread5Left: React.FC = () => {
  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[7.5%] py-[6.5%] text-white"
      style={{
        background: 'linear-gradient(155deg, #21447a 0%, #1b3560 60%, #11223f 100%)',
      }}
    >
      <div>
        <PageKicker num="05" label="TIM KAMI" dark />
        <p className="mt-3.5 font-serif text-[18px] text-[#f4c842]">
          Wujudkan inovasi bersama
        </p>
        <h2 className="mt-1 font-serif text-[42px] font-semibold leading-[0.94] tracking-[-0.02em] text-white">
          {TOTAL_TEAM_ROSTER} Tenaga
          <br />
          Ahli.
        </h2>
      </div>

      {/* Taped real team photo */}
      <div className="relative my-auto flex flex-col items-center justify-center py-2">
        <div className="relative w-full max-w-[305px] -rotate-[1.5deg] rounded-[4px] bg-white p-2 pb-3 shadow-[0_14px_30px_rgba(8,15,32,0.48)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[2deg] rounded-[1px] border-x border-[#eab308]/35 bg-[#fde68a]/85 shadow-sm"
          />
          <div className="overflow-hidden rounded-[2px] border border-[#1b3560]/12 bg-[#132645]">
            <img
              src="/assets/aistudio/image_5d6525e2.png"
              alt="Rapat tim PT Sanata System"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </div>
          <div className="mt-2 flex items-center justify-between px-0.5">
            <span className="font-mono text-[8px] font-medium tracking-[0.1em] text-[#4b607e]">
              {TEAM_MEMBERS.length} DIVISI INTI + {SUPPORT_DIVISIONS.length} PENDUKUNG
            </span>
            <span className="font-display text-[12.5px] font-extrabold tracking-[0.04em] text-[#0284c7]">
              ENG · IMP · BD · QA
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-1.5 border-t border-white/18 pt-3">
        <p className="font-serif text-[12px] leading-snug text-white/90">
          Kolaborasi erat antara developer, implementor lapangan, konsultan bisnis, dan penjamin mutu.
        </p>
        <div className="flex items-center gap-2 font-mono text-[8.5px] tracking-[0.1em] text-[#f4c842]">
          <Users className="h-3.5 w-3.5" />
          <span>DENPASAR, BALI</span>
        </div>
      </div>
    </div>
  );
};

/** Spread 5 Right: 4 Team Leads + Overhanging "Greetings from BALI" Postcard */
export const SanataSpread5Right: React.FC<{
  onSoundStamp: () => void;
  onSelectTeam: (member: TeamMember) => void;
}> = ({ onSoundStamp, onSelectTeam }) => {
  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#f8fafc] px-[7.5%] py-[6.5%] text-[#132645]">
      <div className="pr-24 md:pr-0">
        <h2 className="font-serif text-[27px] font-semibold leading-tight text-[#132645]">
          Kenali Tim Kami
        </h2>
        <p className="mt-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-[#0284c7]">
          PIMPINAN DIVISI UTAMA SANATA SYSTEM
        </p>
      </div>

      <div className="my-auto space-y-2.5 py-2">
        {TEAM_MEMBERS.map((member) => (
          <button
            key={member.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectTeam(member);
            }}
            aria-label={`Buka buku tenaga ahli ${member.division} — dipimpin ${member.name}`}
            className="group flex w-full items-center justify-between gap-3 rounded-[7px] border border-[#1b3560]/12 bg-white px-3.5 py-3 text-left shadow-[0_3px_10px_rgba(19,38,69,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0284c7]/55 hover:shadow-[0_8px_18px_rgba(19,38,69,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-[17px] font-black text-white shadow-inner transition-transform duration-150 group-hover:scale-105"
                style={{ backgroundColor: member.color }}
              >
                {member.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate font-serif text-[15.5px] font-semibold leading-tight text-[#132645]">
                  {member.name}
                </p>
                <p className="mt-0.5 truncate font-mono text-[9.5px] text-[#4b607e] tabular">
                  {member.role} · {member.members.length} orang
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#0284c7] transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[#1b3560]" />
          </button>
        ))}

        {/* Support divisions quick summary row */}
        <div className="rounded-[6px] border border-[#1b3560]/10 bg-[#eef4fb] px-3.5 py-2.5">
          <p className="font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#1b3560]">
            DIVISI PENDUKUNG OPERASIONAL
          </p>
          <p className="mt-1 font-serif text-[11.5px] text-[#334155]">
            {SUPPORT_DIVISIONS.map((d) => `${d.name} (${d.members.length})`).join(' · ')}
          </p>
        </div>
      </div>

      <p className="font-mono text-[8.5px] font-medium tracking-[0.1em] text-[#4b607e]">
        KLIK DIVISI UNTUK MEMBUKA BUKU DAFTAR ANGGOTA
      </p>

      {/* Overhanging tilted postcard sticker featuring real team photo */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
        }}
        className="absolute right-3 top-3 z-20 w-[28%] max-w-[108px] rotate-[4deg] overflow-hidden rounded-[4px] border-[3px] border-white bg-white shadow-[0_10px_18px_rgba(20,18,14,0.22)] transition-transform duration-200 hover:rotate-[2deg] hover:scale-105 md:-right-[10%] md:top-[6%] md:w-[36%] md:max-w-[138px] md:rotate-[6deg] md:border-[4px]"
        aria-label="Tim PT Sanata System — Denpasar, Bali"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2b3b55]">
          <img
            src="/assets/aistudio/image_c94f3b35.png"
            alt="Tim PT Sanata System di Denpasar, Bali"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(16,20,28,0.62) 0%, rgba(16,20,28,0.08) 55%, rgba(16,20,28,0.35) 100%)',
            }}
          />
          <div className="absolute inset-x-0 top-1.5 text-center text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            <p className="font-serif text-[7.5px] italic opacity-95">Greetings from</p>
            <p className="font-display text-[15px] font-black uppercase leading-none tracking-[0.05em]">
              BALI
            </p>
          </div>
        </div>
      </button>
    </div>
  );
};

/** Spread 6 Left: "06 FAQ" Interactive Accordion with tactile matte die-cut stickers */
export const SanataSpread6Left: React.FC<{ onSoundStamp: () => void }> = ({ onSoundStamp }) => {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [bouncedSticker, setBouncedSticker] = useState<string | null>(null);

  const triggerSticker = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onSoundStamp();
    setBouncedSticker(null);
    requestAnimationFrame(() => setBouncedSticker(id));
  };

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#fef9e7] px-[7.5%] py-[6.5%] text-[#132645]">
      <div className="relative pr-[84px]">
        <PageKicker num="06" label="PERTANYAAN UMUM" />
        <h2 className="mt-2.5 font-serif text-[27px] font-semibold leading-tight text-[#132645]">
          FAQs — Panduan Singkat
        </h2>
        <p className="mt-1 font-serif text-[12px] text-[#4b607e]">
          Penjelasan ringkas mengenai sistem utama PT Sanata System.
        </p>

        {/* Top-right die-cut Q&A speech bubble sticker */}
        <button
          type="button"
          onClick={(e) => triggerSticker('qa', e)}
          style={{ ['--sticker-rot' as string]: '7deg' }}
          aria-label="Stiker Tanya Jawab FAQ"
          className={`absolute -right-1 -top-1 z-10 w-[82px] rotate-[7deg] drop-shadow-[0_6px_12px_rgba(19,38,69,0.2)] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-[3deg] ${
            bouncedSticker === 'qa' ? 'sticker-bounce' : ''
          }`}
        >
          <svg viewBox="0 0 112 86" className="h-auto w-full">
            <path
              d="M22 6 H90 A16 16 0 0 1 106 22 V52 A16 16 0 0 1 90 68 H44 L22 80 V68 H22 A16 16 0 0 1 6 52 V22 A16 16 0 0 1 22 6 Z"
              fill="#ffffff"
            />
            <path
              d="M23 11 H89 A11 11 0 0 1 100 22 V51 A11 11 0 0 1 89 62 H41 L27 70 V62 H23 A11 11 0 0 1 12 51 V22 A11 11 0 0 1 23 11 Z"
              fill="#0284c7"
            />
            <circle cx="88" cy="21" r="6" fill="#f4c842" />
            <text
              x="54"
              y="34"
              textAnchor="middle"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="700"
              letterSpacing="1.6"
              fill="#dbeafe"
            >
              TANYA?
            </text>
            <text
              x="54"
              y="54"
              textAnchor="middle"
              fontSize="24"
              fontFamily="Barlow Condensed, sans-serif"
              fontWeight="900"
              letterSpacing="0.8"
              fill="#ffffff"
            >
              Q &amp; A
            </text>
          </svg>
        </button>
      </div>

      <div className="my-auto space-y-2.5 py-2">
        {FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={faq.question}
              className={`rounded-[6px] border transition-colors ${
                isOpen
                  ? 'border-[#0284c7]/60 bg-white shadow-[0_6px_14px_rgba(19,38,69,0.08)]'
                  : 'border-[#1b3560]/12 bg-white/75 hover:bg-white'
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSoundStamp();
                  setOpenIdx(isOpen ? -1 : idx);
                }}
                className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left"
              >
                <span className="font-display text-[16px] font-bold text-[#132645]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#0284c7] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#1b3560]/10 px-3.5 pb-3.5 pt-2.5 font-serif text-[12.5px] leading-[1.58] text-[#334155]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Playful matte die-cut sticker strip seated neatly above the page caption */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-0.5 pt-1">
          {/* Navy & gold 24/7 Support ticket sticker */}
          <button
            type="button"
            onClick={(e) => triggerSticker('support', e)}
            style={{ ['--sticker-rot' as string]: '-3.5deg' }}
            aria-label="Stiker Siap Bantu 24/7"
            className={`w-[138px] rotate-[-3.5deg] drop-shadow-[0_6px_12px_rgba(19,38,69,0.2)] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-[-1deg] ${
              bouncedSticker === 'support' ? 'sticker-bounce' : ''
            }`}
          >
            <svg viewBox="0 0 184 62" className="h-auto w-full">
              <rect x="2" y="2" width="180" height="58" rx="10" fill="#ffffff" />
              <rect x="7" y="7" width="170" height="48" rx="6" fill="#132645" />
              <rect x="7" y="7" width="52" height="48" rx="6" fill="#f4c842" />
              <rect x="52" y="7" width="7" height="48" fill="#f4c842" />
              <line
                x1="59"
                y1="10"
                x2="59"
                y2="52"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text
                x="33"
                y="34"
                textAnchor="middle"
                fontSize="20"
                fontFamily="Barlow Condensed, sans-serif"
                fontWeight="900"
                fill="#132645"
              >
                24/7
              </text>
              <text
                x="33"
                y="46"
                textAnchor="middle"
                fontSize="7.5"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="700"
                fill="#132645"
              >
                ONLINE
              </text>
              <text
                x="118"
                y="29"
                textAnchor="middle"
                fontSize="16"
                fontFamily="Barlow Condensed, sans-serif"
                fontWeight="800"
                letterSpacing="0.8"
                fill="#ffffff"
              >
                SIAP BANTU
              </text>
              <text
                x="118"
                y="44"
                textAnchor="middle"
                fontSize="7.5"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
                letterSpacing="1"
                fill="#7dd3fc"
              >
                TIM IMPLEMENTASI
              </text>
            </svg>
          </button>

          {/* Yellow matte tape-badge sticker */}
          <button
            type="button"
            onClick={(e) => triggerSticker('solusi', e)}
            style={{ ['--sticker-rot' as string]: '2.5deg' }}
            aria-label="Stiker Solusi Jelas"
            className={`w-[116px] rotate-[2.5deg] drop-shadow-[0_5px_10px_rgba(19,38,69,0.16)] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-[0deg] ${
              bouncedSticker === 'solusi' ? 'sticker-bounce' : ''
            }`}
          >
            <svg viewBox="0 0 154 48" className="h-auto w-full">
              <rect x="2" y="2" width="150" height="44" rx="22" fill="#ffffff" />
              <rect x="6" y="6" width="142" height="36" rx="18" fill="#f4c842" />
              <circle cx="26" cy="24" r="10" fill="#132645" />
              <path
                d="M21.5 24.3 L24.7 27.5 L30.8 20.8"
                fill="none"
                stroke="#f4c842"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="87"
                y="29"
                textAnchor="middle"
                fontSize="14"
                fontFamily="Barlow Condensed, sans-serif"
                fontWeight="900"
                letterSpacing="0.8"
                fill="#132645"
              >
                SOLUSI JELAS
              </text>
            </svg>
          </button>

          {/* Compact round sky-blue "BNSP" mini sticker */}
          <button
            type="button"
            onClick={(e) => triggerSticker('bnsp', e)}
            style={{ ['--sticker-rot' as string]: '-7deg' }}
            aria-label="Stiker Panduan Resmi BNSP"
            className={`w-[58px] rotate-[-7deg] drop-shadow-[0_5px_10px_rgba(19,38,69,0.18)] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-[-2deg] ${
              bouncedSticker === 'bnsp' ? 'sticker-bounce' : ''
            }`}
          >
            <svg viewBox="0 0 76 76" className="h-auto w-full">
              <circle cx="38" cy="38" r="36" fill="#ffffff" />
              <circle cx="38" cy="38" r="31" fill="#0284c7" />
              <circle
                cx="38"
                cy="38"
                r="26"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.2"
                strokeDasharray="3 2.5"
                opacity="0.85"
              />
              <text
                x="38"
                y="34"
                textAnchor="middle"
                fontSize="7"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="700"
                letterSpacing="1"
                fill="#f4c842"
              >
                RESMI
              </text>
              <text
                x="38"
                y="50"
                textAnchor="middle"
                fontSize="16"
                fontFamily="Barlow Condensed, sans-serif"
                fontWeight="900"
                letterSpacing="0.8"
                fill="#ffffff"
              >
                BNSP
              </text>
            </svg>
          </button>
        </div>

        <p className="font-mono text-[8.5px] font-medium tracking-[0.1em] text-[#4b607e]">
          KLIK PERTANYAAN ATAU STIKER UNTUK INTERAKSI
        </p>
      </div>
    </div>
  );
};

/** Spread 6 Right: "ARTIKEL POPULER" Latest Blog Posts */
export const SanataSpread6Right: React.FC<{
  onSelectArticle: (a: BlogArticle) => void;
}> = ({ onSelectArticle }) => {
  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-[10px] bg-[#ffffff] px-[7.5%] py-[6.5%] text-[#132645]">
      <div>
        <h2 className="font-display text-[35px] font-black uppercase leading-[0.9] text-[#132645]">
          ARTIKEL POPULER
        </h2>
        <p className="mt-1.5 font-serif text-[12.5px] text-[#4b607e]">
          Terbaru dari blog teknologi &amp; panduan sistem kami.
        </p>
      </div>

      <div className="my-auto space-y-3 py-2">
        {BLOG_ARTICLES.map((article) => (
          <button
            key={article.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectArticle(article);
            }}
            className="group block w-full rounded-[7px] border border-[#1b3560]/12 bg-[#f8fafc] px-3.5 py-3 text-left transition-all hover:border-[#0284c7]/65 hover:bg-white hover:shadow-[0_8px_16px_rgba(19,38,69,0.09)]"
          >
            <div className="flex items-center justify-between font-mono text-[8.5px] tracking-[0.08em] text-[#4b607e]">
              <span className="font-semibold text-[#0284c7]">{article.category.toUpperCase()}</span>
              <span>{article.date}</span>
            </div>
            <p className="mt-1.5 font-display text-[16px] font-bold leading-snug text-[#132645] group-hover:text-[#0284c7]">
              {article.title}
            </p>
            <p className="mt-1 line-clamp-2 font-serif text-[11.5px] leading-snug text-[#475569]">
              {article.excerpt}
            </p>
            <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.1em] text-[#0284c7]">
              <span>Baca ringkasan</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[8.5px] font-medium tracking-[0.1em] text-[#4b607e]">
        <span>KLIK ARTIKEL UNTUK PANDUAN LENGKAP</span>
        <span>3 PANDUAN</span>
      </div>
    </div>
  );
};

/** Spread 7 Left: "07 RINGKASAN ANGKA" with tilted highlight tapes in blue/navy/yellow */
export const SanataSpread7Left: React.FC = () => {
  const rows = [
    { num: SANATA_META.stats.clients, label: 'klien rumah sakit', bg: '#f4c842', text: '#132645', rot: '-2.5deg' },
    { num: SANATA_META.stats.products, label: 'produk & modul', bg: '#0284c7', text: '#ffffff', rot: '2deg' },
    { num: TOTAL_TEAM_ROSTER, label: 'personel & tenaga ahli', bg: '#1b3560', text: '#f4c842', rot: '-1.5deg' },
    { num: SANATA_META.stats.media, label: 'media & publikasi', bg: '#bae6fd', text: '#132645', rot: '1.5deg' },
  ];

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#f8fafc] px-[7.5%] py-[6.5%] text-[#132645]">
      <div>
        <PageKicker num="07" label="RINGKASAN SANATA" />
        <h2 className="mt-2.5 font-serif text-[29px] font-semibold leading-[1.06] tracking-[-0.015em] text-[#132645]">
          Sanata System,
          <br />
          dalam angka.
        </h2>
      </div>

      <div className="my-auto space-y-3 py-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between border-b border-[#1b3560]/12 pb-2.5"
          >
            <span className="font-display text-[48px] font-semibold leading-none text-[#132645] tabular">
              {row.num}
            </span>
            <span
              className="px-3 py-1.5 font-mono text-[10.5px] font-semibold shadow-[0_3px_8px_rgba(19,38,69,0.14)]"
              style={{ backgroundColor: row.bg, color: row.text, transform: `rotate(${row.rot})` }}
            >
              {row.label}
            </span>
          </div>
        ))}
      </div>

      {/* Mini Sanata Passport stub */}
      <div className="flex w-full items-center justify-between gap-3 rounded-[6px] border border-[#1b3560]/14 bg-white px-3.5 py-2.5 shadow-[0_6px_16px_rgba(19,38,69,0.1)]">
        <SanataLogo className="h-8 shrink-0" />
        <div className="min-w-0 text-right">
          <p className="truncate font-mono text-[8px] font-semibold tracking-[0.1em] text-[#0284c7]">
            BNSP CERTIFIED · EST. 2009
          </p>
          <p className="font-mono text-[8px] text-[#4b607e]">
            DENPASAR, BALI · INDONESIA
          </p>
        </div>
      </div>
    </div>
  );
};

/** Spread 7 Right: Refined Editorial Sky-Blue "MARI TERHUBUNG" Contact Page */
export const SanataSpread7Right: React.FC<{ onSoundStamp: () => void }> = ({ onSoundStamp }) => {
  const [stamped, setStamped] = useState(true);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (field: 'email' | 'phone', value: string) => {
    onSoundStamp();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 1600);
  };

  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-[10px] px-[7.5%] py-[6%] text-[#132645]"
      style={{
        background:
          'linear-gradient(158deg, #edf5ff 0%, #d5e8fd 56%, #c3dcf9 100%)',
      }}
    >
      {/* Subtle architectural dot matrix backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(27,53,96,0.11) 0.9px, transparent 0.9px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Delicate inset passport border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3.5%] rounded-[6px] border border-[#1b3560]/12"
      />

      {/* Header + Unified Contact Card */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 font-mono text-[8.5px] font-semibold tracking-[0.14em] text-[#1b3560]/75">
          <span className="flex items-center gap-2">
            <span className="h-[2px] w-4 rounded-full bg-[#f4c842]" aria-hidden="true" />
            KONTAK RESMI
          </span>
          <span className="text-[#0284c7]">DENPASAR · BALI</span>
        </div>

        <h2 className="mt-2 font-display text-[43px] font-black uppercase leading-[0.84] tracking-[-0.02em] text-[#1b3560]">
          MARI
          <br />
          <span className="text-[#0284c7]">TERHUBUNG</span>
        </h2>

        {/* Single crisp white editorial contact card */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-3 overflow-hidden rounded-[8px] border border-[#1b3560]/10 bg-white/95 shadow-[0_10px_24px_rgba(19,38,69,0.09)]"
        >
          <div className="flex items-start gap-2.5 border-b border-[#1b3560]/8 px-3 py-2.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef6ff] text-[#0284c7]">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            <p className="font-serif text-[11px] leading-[1.42] text-[#334155]">
              {SANATA_META.address}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleCopy('email', SANATA_META.email)}
            className="group flex w-full items-center justify-between gap-2 border-b border-[#1b3560]/8 px-3 py-2 text-left transition-colors hover:bg-[#f4f9ff]"
            title="Salin email"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef6ff] text-[#0284c7]">
                <Mail className="h-3.5 w-3.5" />
              </span>
              <span className="truncate font-mono text-[10.5px] font-medium text-[#132645]">
                {SANATA_META.email}
              </span>
            </span>
            {copiedField === 'email' ? (
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[8.5px] font-semibold text-[#0284c7]">
                <Check className="h-3 w-3" /> Disalin
              </span>
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 text-[#64748b] transition-colors group-hover:text-[#0284c7]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleCopy('phone', SANATA_META.phone)}
            className="group flex w-full items-center justify-between gap-2 px-3 py-2 text-left transition-colors hover:bg-[#f4f9ff]"
            title="Salin nomor telepon"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef6ff] text-[#0284c7]">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="font-mono text-[10.5px] font-medium text-[#132645] tabular">
                {SANATA_META.phone}
              </span>
            </span>
            {copiedField === 'phone' ? (
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[8.5px] font-semibold text-[#0284c7]">
                <Check className="h-3 w-3" /> Disalin
              </span>
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0 text-[#64748b] transition-colors group-hover:text-[#0284c7]" />
            )}
          </button>
        </div>
      </div>

      {/* Framed real Sanata System office signage Polaroid matching exact 357x256 photo ratio */}
      <div className="relative z-10 my-auto flex justify-center py-2">
        <div className="relative w-full max-w-[272px] -rotate-[1.2deg] rounded-[5px] bg-white p-2 pb-2.5 shadow-[0_16px_32px_rgba(19,38,69,0.22),0_2px_0_rgba(255,255,255,0.9)_inset] transition-transform duration-200 hover:rotate-0 hover:scale-[1.02]">
          {/* Dual translucent corner masking tapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-4 z-20 h-4 w-12 -rotate-[8deg] rounded-[1px] border-x border-[#d9a406]/30 bg-[#fde68a]/85 shadow-sm"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 right-4 z-20 h-4 w-12 rotate-[7deg] rounded-[1px] border-x border-[#0284c7]/25 bg-[#bae6fd]/85 shadow-sm"
          />

          <div className="overflow-hidden rounded-[2px] border border-[#1b3560]/12 bg-[#5c4532]">
            <img
              src="/assets/aistudio/image_5c41eb65.png"
              alt="Kantor PT Sanata System — Denpasar, Bali"
              referrerPolicy="no-referrer"
              className="aspect-[357/256] w-full object-cover object-center"
            />
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-[#1b3560]/10 pt-1.5 font-mono text-[7px] font-semibold tracking-[0.12em]">
            <span className="text-[#1b3560]">KANTOR PUSAT</span>
            <span className="text-[#0284c7]">BALI · INDONESIA</span>
          </div>
        </div>
      </div>

      {/* Balanced certification footer */}
      <div className="relative z-10 flex items-end justify-between gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSoundStamp();
            setStamped(false);
            requestAnimationFrame(() => setStamped(true));
          }}
          className={`ink-stamp -rotate-[6deg] rounded-full border-[2.5px] border-double border-[#1b3560] bg-white/40 px-4 py-1.5 text-center backdrop-blur-[1px] transition-transform hover:scale-105 ${
            stamped ? 'stamp-pop' : ''
          }`}
        >
          <p className="font-mono text-[6px] font-semibold tracking-[0.16em] text-[#0284c7]">
            EST · 2009
          </p>
          <p className="font-display text-[17px] font-black leading-none tracking-[0.06em] text-[#1b3560]">
            SANATA
          </p>
          <p className="mt-0.5 font-mono text-[5.5px] font-semibold tracking-[0.14em] text-[#1b3560]/80">
            DENPASAR · BALI
          </p>
        </button>

        <FoilSeal
          variant="gold"
          year={2024}
          label="17 TH"
          className="h-[68px] w-[68px] drop-shadow-[0_6px_12px_rgba(19,38,69,0.2)] sm:h-[76px] sm:w-[76px]"
        />
      </div>
    </div>
  );
};

/** Back Cover: Deep Navy Leatherette with the sticky note permanently attached to its surface */
export const SanataBackCover: React.FC<{
  onFlipBack: () => void;
  onOpenContact?: () => void;
  onRestart?: () => void;
}> = ({ onFlipBack, onOpenContact, onRestart }) => {
  const hasStickyNote = Boolean(onOpenContact && onRestart);

  return (
    <div
      className="leather-texture relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-l-[16px] rounded-r-[6px] px-[8%] py-[5.5%] shadow-[0_24px_55px_rgba(12,20,16,0.48),inset_0_1px_1px_rgba(255,255,255,0.2)]"
      style={{
        background: 'linear-gradient(142deg, #244780 0%, #1b3560 55%, #10213d 100%)',
      }}
    >
      {/* Dedicated background button so clicking the leather margin flips back without nesting buttons */}
      <button
        type="button"
        onClick={onFlipBack}
        aria-label="Kembali ke halaman sebelumnya"
        className="absolute inset-0 z-[5] cursor-pointer bg-transparent"
      />

      <div
        className="pointer-events-none absolute inset-y-0 right-[5.5%] z-10 w-[6px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,18,38,0.24) 0%, rgba(125,211,252,0.18) 50%, rgba(10,18,38,0.48) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-y-[2%] right-[8.8%] z-10 w-px border-r border-dashed border-white/15" />

      {hasStickyNote && onOpenContact && onRestart ? (
        <div
          className="pointer-events-auto relative z-20 my-auto flex h-[85%] w-[90%] items-center justify-center"
          style={{ transform: 'rotate(-1.8deg) translateZ(4px)' }}
        >
          <SanataNextCard onOpenContact={onOpenContact} onRestart={onRestart} />
        </div>
      ) : (
        <>
          <div className="h-4" />
          <div className="pointer-events-none relative z-10 flex flex-col items-center gap-4">
            <div className="flex w-[42%] max-w-[155px] items-center justify-center opacity-75">
              <DotMatrixRibbon className="h-auto w-full" mode="deboss" />
            </div>
            <div className="rounded-[8px] bg-white px-3.5 py-1.5 shadow-[0_6px_18px_rgba(8,15,32,0.34)]">
              <SanataLogo className="h-[26px] sm:h-[30px]" />
            </div>
          </div>
        </>
      )}

      <p className="pointer-events-none relative z-10 text-center font-mono text-[8px] tracking-[0.14em] text-[#f4c842]/90">
        {SANATA_META.copyright}
      </p>
    </div>
  );
};

/** Tactile sticky note placed directly on the back cover of the closed book */
export const SanataNextCard: React.FC<{
  onOpenContact: () => void;
  onRestart: () => void;
}> = ({ onOpenContact, onRestart }) => {
  return (
    <div
      className="pointer-events-auto relative flex h-full w-full flex-col justify-between overflow-hidden rounded-t-[2px] rounded-b-[4px] px-[8%] py-[6.5%] text-[#132645]"
      style={{
        background:
          'linear-gradient(172deg, #f9e36d 0%, #fef098 11%, #fef6ba 65%, #fceca0 100%)',
        boxShadow:
          '0 1px 0 rgba(255,255,255,0.65) inset, 0 18px 28px -8px rgba(8,14,26,0.48), 8px 14px 20px -10px rgba(8,14,26,0.34)',
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Slightly darker glued adhesive strip along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[10%] border-b border-[#b48305]/10 bg-[#f6da54]/45"
      />

      {/* Translucent sky-blue tape piece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-1px] h-[14px] w-[66px] -translate-x-1/2 rotate-[1deg] rounded-b-[2px] bg-[#bae6fd]/75 shadow-[0_1px_2px_rgba(19,38,69,0.16)]"
      />

      <div className="relative z-10 flex items-start justify-between gap-3 pt-2">
        <div>
          <p className="font-mono text-[8.5px] font-semibold tracking-[0.14em] text-[#0284c7]">
            DIGITALISASI KESEHATAN
          </p>
          <h3 className="mt-1 max-w-[230px] font-serif text-[21px] font-semibold leading-tight text-[#132645]">
            Siap Transformasi Rumah Sakit Anda?
          </h3>
        </div>
        <div className="shrink-0 text-right font-mono text-[9.5px] leading-snug text-[#132645]/80">
          <p>Denpasar</p>
          <p className="font-semibold text-[#1b3560]">Bali</p>
        </div>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-2">
        <DotMatrixMedicalCross
          className="h-auto w-[66%] max-w-[195px]"
          surface="sticky"
        />
        <p className="mt-2 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#132645]/70">
          SIMRS · EMR · HR PORTAL · M-KLINIK
        </p>
      </div>

      <div className="relative z-20 space-y-2.5 border-t border-dashed border-[#132645]/25 pt-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRestart();
          }}
          className="pointer-events-auto group flex w-full cursor-pointer items-center justify-between border-b border-[#132645]/20 pb-2 text-left transition-colors hover:border-[#0284c7]"
        >
          <span className="truncate font-serif text-[14.5px] font-semibold text-[#132645]">
            Baca ulang dari Sampul
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#0284c7] transition-transform group-hover:translate-x-1" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenContact();
          }}
          className="pointer-events-auto group flex w-full cursor-pointer items-center justify-between rounded-[6px] bg-[#1b3560] px-4 py-3 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#132645]"
        >
          <span>Hubungi {SANATA_META.shortName}</span>
          <ArrowRight className="h-4 w-4 text-[#f4c842] transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
