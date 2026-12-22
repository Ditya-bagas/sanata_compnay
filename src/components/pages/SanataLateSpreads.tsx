import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Mail, MapPin, Phone, Users } from 'lucide-react';
import {
  BLOG_ARTICLES,
  FAQS,
  SANATA_META,
  TEAM_MEMBERS,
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

/** Spread 5 Left: Deep Navy "05 TIM KAMI" */
export const SanataSpread5Left: React.FC = () => {
  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] px-[8%] py-[7%] text-white"
      style={{
        background: 'linear-gradient(155deg, #21447a 0%, #1b3560 60%, #11223f 100%)',
      }}
    >
      <div>
        <PageKicker num="05" label="TIM KAMI" dark />
        <p className="mt-4 font-serif text-[clamp(0.95rem,1.45vw,1.25rem)] text-[#f4c842]">
          Wujudkan inovasi bersama
        </p>
        <h2 className="mt-1 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[0.95] tracking-[-0.02em] text-white">
          {SANATA_META.stats.experts} Tenaga
          <br />
          Ahli.
        </h2>
      </div>

      {/* Taped real team photo replacing the yellow sunburst dial */}
      <div className="relative my-auto flex flex-col items-center justify-center py-2">
        <div className="relative w-full max-w-[265px] -rotate-[1.5deg] rounded-[4px] bg-white p-2 pb-3 shadow-[0_14px_30px_rgba(8,15,32,0.48)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03]">
          {/* Subtle yellow masking tape strip */}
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
            <span className="font-mono text-[7px] font-medium tracking-[0.1em] text-[#4b607e]">
              4 DIVISI INTI
            </span>
            <span className="font-display text-[11px] font-extrabold tracking-[0.04em] text-[#0284c7]">
              ENG · IMP · BD · QA
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 font-mono text-[8px] tracking-[0.1em] text-white/80">
        <Users className="h-3.5 w-3.5 text-[#f4c842]" />
        <span>KOLABORASI DARI DENPASAR, BALI</span>
      </div>
    </div>
  );
};

/** Spread 5 Right: 4 Team Leads + Overhanging "Greetings from BALI" Postcard with real team photo */
export const SanataSpread5Right: React.FC<{
  onSoundStamp: () => void;
  onSelectTeam: (member: TeamMember) => void;
}> = ({ onSoundStamp, onSelectTeam }) => {
  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-visible rounded-r-[10px] bg-[#f8fafc] px-[8%] py-[7%] text-[#132645]">
      <div className="pr-24 md:pr-0">
        <h2 className="font-serif text-[clamp(1.25rem,1.95vw,1.65rem)] font-medium text-[#132645]">
          Kenali Tim Kami
        </h2>
        <p className="mt-1 font-mono text-[7.5px] font-medium tracking-[0.12em] text-[#0284c7]">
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
            className="group flex w-full items-center justify-between gap-3 rounded-[6px] border border-[#1b3560]/10 bg-white px-3 py-2.5 text-left shadow-[0_3px_10px_rgba(19,38,69,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0284c7]/45 hover:shadow-[0_8px_18px_rgba(19,38,69,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284c7]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[15px] font-black text-white shadow-inner transition-transform duration-150 group-hover:scale-105"
                style={{ backgroundColor: member.color }}
              >
                {member.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate font-serif text-[13.5px] font-semibold leading-tight text-[#132645]">
                  {member.name}
                </p>
                <p className="truncate font-mono text-[8px] text-[#4b607e] tabular">
                  {member.role} · {member.members.length} orang
                </p>
              </div>
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0284c7] transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[#1b3560]" />
          </button>
        ))}
      </div>

      <p className="font-mono text-[7.5px] tracking-[0.1em] text-[#4b607e]">
        KLIK TIM UNTUK MEMBUKA BUKU TENAGA AHLI
      </p>

      {/* Overhanging tilted postcard sticker featuring real team photo */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSoundStamp();
        }}
        className="absolute right-3 top-3 z-20 w-[28%] max-w-[108px] rotate-[4deg] overflow-hidden rounded-[4px] border-[3px] border-white bg-white shadow-[0_10px_18px_rgba(20,18,14,0.22)] transition-transform duration-200 hover:rotate-[2deg] hover:scale-105 md:-right-[10%] md:top-[6%] md:w-[38%] md:max-w-[140px] md:rotate-[6deg] md:border-[4px]"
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

/** Spread 6 Left: "06 FAQ" Interactive Accordion */
export const SanataSpread6Left: React.FC<{ onSoundStamp: () => void }> = ({ onSoundStamp }) => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#fef9e7] px-[8%] py-[7%] text-[#132645]">
      <div>
        <PageKicker num="06" label="PERTANYAAN UMUM" />
        <h2 className="mt-3 font-serif text-[clamp(1.25rem,1.9vw,1.62rem)] font-semibold leading-tight text-[#132645]">
          FAQs — Panduan Singkat
        </h2>
      </div>

      <div className="my-auto space-y-2 py-2">
        {FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={faq.question}
              className={`rounded-[5px] border transition-colors ${
                isOpen
                  ? 'border-[#0284c7]/55 bg-white shadow-[0_4px_12px_rgba(19,38,69,0.08)]'
                  : 'border-[#1b3560]/12 bg-white/65'
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSoundStamp();
                  setOpenIdx(isOpen ? -1 : idx);
                }}
                className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left"
              >
                <span className="font-display text-[13.5px] font-bold text-[#132645]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-[#0284c7] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#1b3560]/10 px-3 pb-3 pt-2 font-serif text-[9.5px] leading-relaxed text-[#334155] sm:text-[10.5px]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="font-mono text-[7.5px] tracking-[0.1em] text-[#4b607e]">
        KLIK PERTANYAAN UNTUK MEMBUKA JAWABAN
      </p>
    </div>
  );
};

/** Spread 6 Right: "ARTIKEL POPULER" Latest Blog Posts */
export const SanataSpread6Right: React.FC<{
  onSelectArticle: (a: BlogArticle) => void;
}> = ({ onSelectArticle }) => {
  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-[10px] bg-[#ffffff] px-[8%] py-[7%] text-[#132645]">
      <div>
        <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-black uppercase leading-[0.94] text-[#132645]">
          ARTIKEL POPULER
        </h2>
        <p className="mt-1 font-serif text-[9.5px] text-[#4b607e]">
          Terbaru dari blog teknologi &amp; panduan sistem kami.
        </p>
      </div>

      <div className="my-auto space-y-2.5 py-2">
        {BLOG_ARTICLES.map((article) => (
          <button
            key={article.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectArticle(article);
            }}
            className="group block w-full rounded-[6px] border border-[#1b3560]/12 bg-[#f8fafc] px-3 py-2.5 text-left transition-all hover:border-[#0284c7]/60 hover:bg-white hover:shadow-[0_6px_14px_rgba(19,38,69,0.08)]"
          >
            <div className="flex items-center justify-between font-mono text-[7.5px] tracking-[0.08em] text-[#4b607e]">
              <span className="font-semibold text-[#0284c7]">{article.category.toUpperCase()}</span>
              <span>{article.date}</span>
            </div>
            <p className="mt-1 font-display text-[13px] font-bold leading-snug text-[#132645] group-hover:text-[#0284c7]">
              {article.title}
            </p>
            <p className="mt-0.5 line-clamp-2 font-serif text-[9px] leading-snug text-[#475569]">
              {article.excerpt}
            </p>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[7.5px] tracking-[0.1em] text-[#4b607e]">
        <span>KLIK ARTIKEL UNTUK RINGKASAN</span>
        <span>3 PANDUAN</span>
      </div>
    </div>
  );
};

/** Spread 7 Left: "07 RINGKASAN ANGKA" with tilted highlight tapes in blue/navy/yellow */
export const SanataSpread7Left: React.FC = () => {
  const rows = [
    { num: SANATA_META.stats.clients, label: 'klien rumah sakit', bg: '#f4c842', text: '#132645', rot: '-3deg' },
    { num: SANATA_META.stats.products, label: 'produk & modul', bg: '#0284c7', text: '#ffffff', rot: '2deg' },
    { num: SANATA_META.stats.experts, label: 'tenaga ahli', bg: '#1b3560', text: '#f4c842', rot: '-2deg' },
    { num: SANATA_META.stats.media, label: 'media & publikasi', bg: '#bae6fd', text: '#132645', rot: '1.5deg' },
  ];

  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[10px] bg-[#f8fafc] px-[8%] py-[7%] text-[#132645]">
      <div>
        <PageKicker num="07" label="RINGKASAN SANATA" />
        <h2 className="mt-3 font-serif text-[clamp(1.25rem,2vw,1.7rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#132645]">
          Sanata System,
          <br />
          dalam angka.
        </h2>
      </div>

      <div className="my-auto space-y-2.5 py-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between border-b border-[#1b3560]/12 pb-2"
          >
            <span className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-none text-[#132645] tabular">
              {row.num}
            </span>
            <span
              className="px-2.5 py-1 font-mono text-[8px] font-semibold shadow-[0_2px_6px_rgba(19,38,69,0.14)] sm:text-[9px]"
              style={{ backgroundColor: row.bg, color: row.text, transform: `rotate(${row.rot})` }}
            >
              {row.label}
            </span>
          </div>
        ))}
      </div>

      {/* Mini Sanata Passport stub */}
      <div className="flex w-[84%] max-w-[235px] items-center justify-between gap-2.5 rounded-[5px] border border-[#1b3560]/14 bg-white px-2.5 py-2 shadow-[0_6px_14px_rgba(19,38,69,0.12)]">
        <SanataLogo className="h-7 shrink-0" />
        <div className="min-w-0 text-right">
          <p className="truncate font-mono text-[6.5px] font-semibold tracking-[0.08em] text-[#0284c7]">
            BNSP CERTIFIED
          </p>
          <p className="font-mono text-[6.5px] text-[#4b607e]">DENPASAR · BALI</p>
        </div>
      </div>
    </div>
  );
};

/** Spread 7 Right: Sky-Blue "MARI TERHUBUNG" Contact Page + Gold Foil Seal */
export const SanataSpread7Right: React.FC<{ onSoundStamp: () => void }> = ({ onSoundStamp }) => {
  const [stamped, setStamped] = useState(true);

  return (
    <div
      className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-[10px] px-[8%] py-[7%] text-[#132645]"
      style={{
        background: 'linear-gradient(155deg, #e0efff 0%, #c7e0fb 100%)',
      }}
    >
      <div>
        <h2 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-[#1b3560]">
          MARI
          <br />
          TERHUBUNG
        </h2>

        <div className="mt-4 space-y-2.5 font-serif text-[10.5px] leading-snug text-[#132645] sm:text-[11.5px]">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284c7]" />
            <span>{SANATA_META.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#0284c7]" />
            <span className="font-mono text-[10px]">{SANATA_META.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#0284c7]" />
            <span className="font-mono text-[10px] tabular">{SANATA_META.phone}</span>
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSoundStamp();
            setStamped(false);
            requestAnimationFrame(() => setStamped(true));
          }}
          className={`ink-stamp -rotate-[6deg] rounded-full border-[2.5px] border-double border-[#1b3560] bg-[#1b3560]/[0.05] px-4 py-2 text-center transition-transform hover:scale-105 ${
            stamped ? 'stamp-pop' : ''
          }`}
        >
          <p className="font-mono text-[5.5px] font-semibold tracking-[0.16em] text-[#0284c7]">
            EST · 2009
          </p>
          <p className="font-display text-[15px] font-black leading-none tracking-[0.06em] text-[#1b3560] sm:text-[18px]">
            SANATA
          </p>
          <p className="mt-0.5 font-mono text-[6px] font-semibold tracking-[0.14em] text-[#1b3560]/80">
            DENPASAR · BALI
          </p>
        </button>

        <FoilSeal
          variant="gold"
          year={2024}
          label="17 TH"
          className="h-[74px] w-[74px] sm:h-[90px] sm:w-[90px]"
        />
      </div>
    </div>
  );
};

/** Back Cover: Deep Navy Leatherette with Debossed S-Ribbon */
export const SanataBackCover: React.FC<{ onFlipBack: () => void }> = ({ onFlipBack }) => {
  return (
    <div
      onClick={onFlipBack}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFlipBack();
        }
      }}
      aria-label="Kembali ke halaman sebelumnya"
      className="leather-texture relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-l-[16px] rounded-r-[6px] px-[8%] py-[8%] shadow-[0_24px_55px_rgba(12,20,16,0.48),inset_0_1px_1px_rgba(255,255,255,0.2)]"
      style={{
        background: 'linear-gradient(142deg, #244780 0%, #1b3560 55%, #10213d 100%)',
      }}
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-[5.5%] w-[6px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,18,38,0.24) 0%, rgba(125,211,252,0.18) 50%, rgba(10,18,38,0.48) 100%)',
        }}
      />
      <div className="pointer-events-none absolute inset-y-[2%] right-[8.8%] w-px border-r border-dashed border-white/15" />

      <div className="h-4" />
      <div className="flex flex-col items-center gap-4">
        <div className="flex w-[42%] max-w-[155px] items-center justify-center opacity-75">
          <DotMatrixRibbon className="h-auto w-full" mode="deboss" />
        </div>
        <div className="rounded-[8px] bg-white px-3.5 py-1.5 shadow-[0_6px_18px_rgba(8,15,32,0.34)]">
          <SanataLogo className="h-[26px] sm:h-[30px]" />
        </div>
      </div>
      <p className="text-center font-mono text-[7.5px] tracking-[0.14em] text-[#f4c842]/80">
        {SANATA_META.copyright}
      </p>
    </div>
  );
};

/** Standalone crisp white & navy card next to the closed back cover */
export const SanataNextCard: React.FC<{
  onOpenContact: () => void;
  onRestart: () => void;
}> = ({ onOpenContact, onRestart }) => {
  return (
    <div className="paper-grain relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[14px] bg-[#f8fafc] px-[9%] py-[8%] text-[#132645] shadow-[0_24px_55px_rgba(12,20,38,0.44),inset_0_1px_0_rgba(255,255,255,0.9)]">
      {/* Sanata System navy / blue / yellow top ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex h-[5px]"
      >
        <div className="w-[24%] bg-[#f4c842]" />
        <div className="w-[34%] bg-[#029ee6]" />
        <div className="flex-1 bg-[#1b3560]" />
      </div>

      <div className="flex items-start justify-between gap-4 pt-1">
        <div>
          <p className="font-mono text-[8px] font-semibold tracking-[0.14em] text-[#0284c7]">
            DIGITALISASI KESEHATAN
          </p>
          <h3 className="mt-1 max-w-[185px] font-serif text-[clamp(1.02rem,1.45vw,1.25rem)] font-medium leading-tight text-[#132645]">
            Siap Transformasi Rumah Sakit Anda?
          </h3>
        </div>
        <div className="text-right font-mono text-[9px] leading-snug text-[#4b607e]">
          <p>Denpasar</p>
          <p className="font-semibold text-[#1b3560]">Bali</p>
        </div>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-3">
        <DotMatrixMedicalCross className="h-auto w-[68%] max-w-[205px]" />
        <p className="mt-2.5 font-mono text-[7.5px] tracking-[0.16em] text-[#4b607e]">
          SIMRS · EMR · HR PORTAL · M-KLINIK
        </p>
      </div>

      <div className="space-y-2.5 border-t border-dashed border-[#1b3560]/20 pt-3">
        <p className="font-mono text-[8px] font-medium tracking-[0.14em] text-[#4b607e]">
          INFO KONTAK
        </p>

        <button
          type="button"
          onClick={onRestart}
          className="group flex w-full items-center justify-between border-b border-[#1b3560]/18 pb-2 text-left transition-colors hover:border-[#0284c7]"
        >
          <span className="truncate font-serif text-[13.5px] font-medium text-[#132645]">
            Baca ulang dari Sampul
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#0284c7] transition-transform group-hover:translate-x-1" />
        </button>

        <button
          type="button"
          onClick={onOpenContact}
          className="group flex w-full items-center justify-between rounded-[6px] bg-[#1b3560] px-4 py-3 text-[12.5px] font-medium text-white transition-colors hover:bg-[#132645]"
        >
          <span>Hubungi {SANATA_META.shortName}</span>
          <ArrowRight className="h-4 w-4 text-[#f4c842] transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
