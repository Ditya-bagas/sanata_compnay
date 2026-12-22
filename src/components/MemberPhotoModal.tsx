import React, { useEffect, useRef } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { MEMBER_PHOTOS } from '../data/sanata';

export interface ActivePerson {
  name: string;
  role: string;
  division: string;
  color: string;
}

interface MemberPhotoModalProps {
  person: ActivePerson | null;
  list: ActivePerson[];
  customPhotos: Record<string, string>;
  onSelectPerson: (next: ActivePerson) => void;
  onSavePhoto: (name: string, dataUrl: string) => void;
  onRemovePhoto: (name: string) => void;
  onClose: () => void;
}

const getInitials = (fullName: string): string => {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

const resizeImageFile = (file: File, maxSize = 420): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas tidak tersedia'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });

export const MemberPhotoModal: React.FC<MemberPhotoModalProps> = ({
  person,
  list,
  customPhotos,
  onSelectPerson,
  onSavePhoto,
  onRemovePhoto,
  onClose,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentIdx = person ? list.findIndex((p) => p.name === person.name && p.division === person.division) : -1;

  const goPrev = () => {
    if (list.length < 2 || currentIdx < 0) return;
    const prevIdx = (currentIdx - 1 + list.length) % list.length;
    onSelectPerson(list[prevIdx]);
  };

  const goNext = () => {
    if (list.length < 2 || currentIdx < 0) return;
    const nextIdx = (currentIdx + 1) % list.length;
    onSelectPerson(list[nextIdx]);
  };

  // Capture Escape & Arrow keys strictly for this Polaroid modal before TeamBooklet hears them
  useEffect(() => {
    if (!person) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.stopImmediatePropagation();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.stopImmediatePropagation();
        goNext();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [currentIdx, list, onClose, person]);

  if (!person) return null;

  const customPhoto = customPhotos[person.name];
  const staticPhoto = MEMBER_PHOTOS[person.name];
  const photoSrc = customPhoto || staticPhoto || null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await resizeImageFile(file);
      onSavePhoto(person.name, dataUrl);
    } catch {
      // Ignore unreadable files cleanly
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0c130e]/65 p-5 backdrop-blur-[3px]"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      onWheel={(e) => e.stopPropagation()}
    >
      {/* Taped Polaroid Portrait Card */}
      <div
        key={`${person.division}-${person.name}`}
        role="dialog"
        aria-label={`Foto profil ${person.name}`}
        onClick={(e) => e.stopPropagation()}
        className="photo-paste relative z-10 w-full max-w-[340px] rounded-[4px] bg-[#faf8f1] p-3 pb-4 shadow-[0_28px_65px_rgba(8,14,10,0.6),0_2px_0_rgba(255,255,255,0.72)_inset] sm:p-3.5 sm:pb-5"
      >
        {/* Translucent masking tape strip on top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-[3deg] rounded-[1px] border-x border-[#c9be9a]/40 bg-[#efe3bc]/85 shadow-[0_2px_6px_rgba(20,16,8,0.18)] backdrop-blur-[1px]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 2px, transparent 2px, transparent 5px)',
          }}
        />

        {/* Close X pinned cleanly at top-right */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup foto anggota"
          className="absolute -right-3 -top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-[#1c1a18] text-white shadow-lg transition-transform hover:scale-105"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Portrait Photo Area */}
        <div
          className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-[#1c1a18]/10"
          style={{
            background: photoSrc
              ? '#e6e2d9'
              : `linear-gradient(155deg, ${person.color}22 0%, ${person.color}48 100%)`,
          }}
        >
          {photoSrc ? (
            <img
              src={photoSrc}
              alt={`Foto ${person.name}`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/80 font-display text-[36px] font-black text-white shadow-[0_12px_28px_rgba(0,0,0,0.18)]"
                style={{ backgroundColor: person.color }}
              >
                {getInitials(person.name)}
              </div>
              <div className="mt-4 flex items-center gap-1.5 font-mono text-[9.5px] font-medium text-[#2d2924]/75">
                <User className="h-3.5 w-3.5" />
                <span>Foto belum dipasang</span>
              </div>
            </div>
          )}

          {/* Prev / Next arrows to flip through members */}
          {list.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Anggota sebelumnya"
                className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition-colors hover:bg-black/75"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Anggota berikutnya"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition-colors hover:bg-black/75"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Hidden file input for attaching real portrait photos */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Polaroid bottom caption chin */}
        <div className="mt-3.5 px-1">
          <div className="flex items-center justify-between gap-2 font-mono text-[8.5px] tracking-[0.08em] text-[#6d6960]">
            <span className="truncate font-semibold" style={{ color: person.color }}>
              {person.division.toUpperCase()}
            </span>
            {list.length > 1 && currentIdx >= 0 && (
              <span className="shrink-0 tabular">
                {String(currentIdx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
              </span>
            )}
          </div>

          <h2 className="mt-1 font-serif text-[22px] font-semibold leading-tight text-[#1c1a18] sm:text-[24px]">
            {person.name}
          </h2>
          <p className="mt-0.5 font-mono text-[10px] text-[#5c5850]">{person.role}</p>

          <div className="mt-3 flex items-center justify-between border-t border-[#1c1a18]/10 pt-2.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#1c1a18] px-3 py-1.5 font-mono text-[10px] font-medium text-[#f5f2ea] transition-colors hover:bg-[#33302c]"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{photoSrc ? 'Ganti Foto' : 'Pasang Foto'}</span>
            </button>

            {customPhoto && (
              <button
                type="button"
                onClick={() => onRemovePhoto(person.name)}
                aria-label="Hapus foto terpasang"
                className="inline-flex items-center gap-1 rounded-[5px] px-2.5 py-1.5 font-mono text-[9.5px] text-[#8d3535] transition-colors hover:bg-[#8d3535]/10"
              >
                <Trash2 className="h-3 w-3" />
                <span>Hapus</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
