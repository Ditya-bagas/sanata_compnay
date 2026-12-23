import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { PRODUCTS, SANATA_META, type BlogArticle, type ProductItem } from '../data/sanata';
import { SanataLogo } from './SanataLogo';

export const ProductDetailModal: React.FC<{
  product: ProductItem | null;
  onClose: () => void;
  onContact: () => void;
  onSelectProduct: (p: ProductItem) => void;
}> = ({ product, onClose, onContact, onSelectProduct }) => {
  if (!product) return null;

  const currentIdx = PRODUCTS.findIndex((p) => p.code === product.code);
  const goPrev = () => {
    const idx = (currentIdx - 1 + PRODUCTS.length) % PRODUCTS.length;
    onSelectProduct(PRODUCTS[idx]);
  };
  const goNext = () => {
    const idx = (currentIdx + 1) % PRODUCTS.length;
    onSelectProduct(PRODUCTS[idx]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#121a14]/55 p-5 backdrop-blur-[3px]">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Taped Polaroid / Printed Photo Frame */}
      <div
        key={product.code}
        role="dialog"
        aria-label={product.name}
        className="photo-paste relative z-10 w-full max-w-[440px] rounded-[4px] bg-[#faf8f1] p-3 pb-4 shadow-[0_28px_65px_rgba(8,14,10,0.58),0_2px_0_rgba(255,255,255,0.7)_inset] sm:p-4 sm:pb-5"
      >
        {/* Top-left translucent masking tape */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3.5 left-5 z-20 h-6 w-20 -rotate-[8deg] rounded-[1px] border-x border-[#c9be9a]/35 bg-[#efe3bc]/80 shadow-[0_2px_6px_rgba(20,16,8,0.18)] backdrop-blur-[1px]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 2px, transparent 2px, transparent 5px)',
          }}
        />
        {/* Top-right translucent masking tape */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3.5 right-6 z-20 h-6 w-20 rotate-[9deg] rounded-[1px] border-x border-[#c9be9a]/35 bg-[#efe3bc]/80 shadow-[0_2px_6px_rgba(20,16,8,0.18)] backdrop-blur-[1px]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 2px, transparent 2px, transparent 5px)',
          }}
        />

        {/* Close X button pinned cleanly at top-right corner */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup foto produk"
          className="absolute -right-3 -top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-[#1c1a18] text-white shadow-lg transition-transform hover:scale-105"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Crisp product photo print */}
        <div className="relative overflow-hidden rounded-[2px] border border-[#1c1a18]/10 bg-[#e8e5dc]">
          <img
            src={product.image}
            alt={`${product.code} — ${product.name}`}
            referrerPolicy="no-referrer"
            className="block max-h-[54vh] w-full object-contain sm:max-h-[58vh]"
          />

          {/* Quick prev / next photo arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Foto produk sebelumnya"
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition-colors hover:bg-black/75"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Foto produk berikutnya"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition-colors hover:bg-black/75"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Polaroid bottom caption chin */}
        <div className="mt-3 flex flex-col gap-2.5 px-1 sm:mt-3.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className="rounded-[2px] px-1.5 py-[2px] font-display text-[10px] font-black leading-none text-white"
                  style={{ backgroundColor: product.accent }}
                >
                  {product.code}
                </span>
                <span className="font-mono text-[9px] text-[#7a766d] tabular">
                  FOTO {currentIdx + 1}/{PRODUCTS.length}
                </span>
              </div>
              <h2 className="mt-1 font-serif text-[16px] font-semibold leading-tight text-[#1c1a18] sm:text-[18px]">
                {product.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onContact();
              }}
              className="shrink-0 rounded-[5px] bg-[#1c1a18] px-3 py-2 font-mono text-[10.5px] font-medium text-[#f5f2ea] transition-colors hover:bg-[#33302c]"
            >
              Minta Demo
            </button>
          </div>

          <p className="font-serif text-[12px] leading-snug text-[#4d4a44]">
            {product.summary}
          </p>
        </div>
      </div>
    </div>
  );
};

export const ArticleModal: React.FC<{
  article: BlogArticle | null;
  onClose: () => void;
}> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label={article.title}
        className="paper-grain relative z-10 w-full max-w-[440px] overflow-hidden rounded-[12px] bg-[#f2efe7] p-6 text-[#1c1a18] shadow-[0_28px_60px_rgba(12,18,14,0.48)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] font-semibold tracking-[0.12em] text-[#4651c6]">
              {article.category.toUpperCase()} · {article.date}
            </p>
            <h2 className="mt-1 font-display text-[22px] font-black leading-tight text-[#1c1a18]">
              {article.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1c1a18]/15 text-[#1c1a18]/70 hover:bg-[#1c1a18]/10"
            aria-label="Tutup artikel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 font-serif text-[13.5px] leading-relaxed text-[#3f3c36]">
          {article.excerpt}
        </p>

        <div className="mt-4 space-y-2 border-t border-[#1c1a18]/12 pt-4">
          <p className="font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#6d6960]">
            RINGKASAN LANGKAH
          </p>
          {article.fullSummary.map((line, i) => (
            <p key={i} className="font-serif text-[12.5px] leading-snug text-[#2f2c27]">
              {i + 1}. {line}
            </p>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[6px] bg-[#1c1a18] px-4 py-2 font-mono text-[11px] font-medium text-[#f5f2ea] hover:bg-[#312e2a]"
          >
            Kembali ke Buku
          </button>
        </div>
      </div>
    </div>
  );
};

export const ContactShareModal: React.FC<{
  mode: 'contact' | 'share' | null;
  onClose: () => void;
}> = ({ mode, onClose }) => {
  const [copied, setCopied] = useState<string | null>(null);

  if (!mode) return null;

  const summary = [
    `${SANATA_META.company} — ${SANATA_META.tagline}`,
    `${SANATA_META.experienceYears} Tahun Pengalaman · BNSP Certified`,
    `30 Klien · 120 Produk · 50 Tenaga Ahli · 100 Media`,
    `Alamat: ${SANATA_META.address}`,
    `Email: ${SANATA_META.email} | Telp: ${SANATA_META.phone}`,
  ].join('\n');

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      document.body.removeChild(t);
    }
    setCopied(id);
    window.setTimeout(() => setCopied(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1a33]/55 p-4 backdrop-blur-[3px]">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label={mode === 'contact' ? 'Kontak PT Sanata System' : 'Bagikan Profil'}
        className="relative z-10 w-full max-w-[420px] overflow-hidden rounded-[12px] bg-[#f8fafc] text-[#132645] shadow-[0_28px_60px_rgba(8,14,26,0.48)]"
      >
        <div
          className="relative flex items-center justify-between px-6 py-5 text-white"
          style={{ background: 'linear-gradient(142deg, #244780 0%, #1b3560 55%, #132645 100%)' }}
        >
          <div className="flex items-center gap-3">
            <div className="rounded-[6px] bg-white px-2.5 py-1 shadow-sm">
              <SanataLogo className="h-6" />
            </div>
            <div>
              <p className="font-mono text-[8px] tracking-[0.14em] text-[#f4c842]">
                {SANATA_META.shortName}
              </p>
              <h2 className="font-display text-[22px] font-black uppercase leading-none">
                {mode === 'contact' ? 'Info Kontak' : 'Bagikan Profil'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            aria-label="Tutup jendela"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          {mode === 'contact' ? (
            <div className="space-y-3 font-serif text-[13px] text-[#334155]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" />
                <span>{SANATA_META.address}</span>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-[6px] border border-[#1b3560]/12 bg-white px-3 py-2">
                <div className="flex items-center gap-2 font-mono text-[11.5px] text-[#132645]">
                  <Mail className="h-3.5 w-3.5 text-[#0284c7]" />
                  <span>{SANATA_META.email}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SANATA_META.email, 'email')}
                  className="font-mono text-[10px] font-semibold text-[#0284c7] hover:underline"
                >
                  {copied === 'email' ? 'Disalin' : 'Salin'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-[6px] border border-[#1b3560]/12 bg-white px-3 py-2">
                <div className="flex items-center gap-2 font-mono text-[11.5px] text-[#132645] tabular">
                  <Phone className="h-3.5 w-3.5 text-[#0284c7]" />
                  <span>{SANATA_META.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SANATA_META.phone, 'phone')}
                  className="font-mono text-[10px] font-semibold text-[#0284c7] hover:underline"
                >
                  {copied === 'phone' ? 'Disalin' : 'Salin'}
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-[6px] border border-[#1b3560]/12 bg-white p-3.5 font-mono text-[10.5px] leading-relaxed text-[#132645] whitespace-pre-line">
              {summary}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleCopy(summary, 'summary')}
              className="flex items-center justify-center gap-2 rounded-[6px] bg-[#1b3560] px-3.5 py-2.5 font-mono text-[11px] font-medium text-white hover:bg-[#132645]"
            >
              {copied === 'summary' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#f4c842]" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Salin Ringkasan</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleCopy(window.location.href, 'link')}
              className="flex items-center justify-center gap-2 rounded-[6px] border border-[#1b3560]/18 bg-white px-3.5 py-2.5 font-mono text-[11px] font-medium text-[#132645] hover:bg-[#e0efff]"
            >
              {copied === 'link' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0284c7]" />
                  <span>Link Disalin</span>
                </>
              ) : (
                <>
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Salin Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
