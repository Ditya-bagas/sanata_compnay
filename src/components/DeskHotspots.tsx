import React, { useEffect, useState } from 'react';
import { Eye, Leaf, Stethoscope } from 'lucide-react';
import doctorDeskImg from '../assets/images/doctor_office_desk_1797914801060.jpg';

export type DeskObjectId = 'glasses' | 'stethoscope' | 'plant';

interface DeskObjectConfig {
  id: DeskObjectId;
  label: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Exact hotspot rectangle in percentage of the desk photograph */
  box: { left: number; top: number; width: number; height: number };
}

const DESK_OBJECTS: DeskObjectConfig[] = [
  {
    id: 'glasses',
    label: 'KACAMATA',
    title: '“Melihat Lebih Jauh”',
    description: 'Analitik rumah sakit real-time untuk keputusan tepat.',
    icon: Eye,
    box: { left: 16.5, top: 15.5, width: 15, height: 21 },
  },
  {
    id: 'stethoscope',
    label: 'STETOSKOP',
    title: '“Mendengar Kebutuhan Pasien”',
    description: 'Pelayanan lebih cepat, antrean lebih tertata.',
    icon: Stethoscope,
    box: { left: 0.5, top: 17, width: 14.5, height: 74 },
  },
  {
    id: 'plant',
    label: 'TANAMAN',
    title: '“Hijaukan Operasional”',
    description: 'Digitalisasi dokumen untuk masa depan yang lebih bersih.',
    icon: Leaf,
    box: { left: 84, top: 2.5, width: 14.5, height: 26 },
  },
];

interface CoverRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface DeskHotspotsProps {
  active: boolean;
  hoveredItem: DeskObjectId | null;
  onHoverChange: (item: DeskObjectId | null) => void;
}

/**
 * Interactive hover regions pixel-locked to the real desk photo's
 * glasses, stethoscope, and succulent plant (accounting for object-cover cropping).
 */
export const DeskHotspots: React.FC<DeskHotspotsProps> = ({
  active,
  hoveredItem,
  onHoverChange,
}) => {
  const [imgRatio, setImgRatio] = useState<number>(16 / 9);
  const [rect, setRect] = useState<CoverRect>({ left: 0, top: 0, width: 1440, height: 810 });

  useEffect(() => {
    const img = new Image();
    img.src = doctorDeskImg;
    const updateRatio = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        setImgRatio(img.naturalWidth / img.naturalHeight);
      }
    };
    if (img.complete) updateRatio();
    else img.onload = updateRatio;
  }, []);

  useEffect(() => {
    const computeRect = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const viewRatio = vw / Math.max(vh, 1);

      let width: number;
      let height: number;
      if (viewRatio > imgRatio) {
        width = vw;
        height = vw / imgRatio;
      } else {
        height = vh;
        width = vh * imgRatio;
      }
      setRect({
        left: (vw - width) / 2,
        top: (vh - height) / 2,
        width,
        height,
      });
    };
    computeRect();
    window.addEventListener('resize', computeRect);
    return () => window.removeEventListener('resize', computeRect);
  }, [imgRatio]);

  useEffect(() => {
    if (!active && hoveredItem !== null) {
      onHoverChange(null);
    }
  }, [active, hoveredItem, onHoverChange]);

  const activeObj = DESK_OBJECTS.find((item) => item.id === hoveredItem) ?? null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[25] overflow-hidden"
      aria-hidden={!active}
    >
      {/* Image-matched coordinate frame so hotspots stay glued to the real objects on every viewport */}
      <div
        className="pointer-events-none absolute"
        style={{
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        }}
      >
        {active &&
          DESK_OBJECTS.map((item) => (
            <button
              key={item.id}
              type="button"
              tabIndex={-1}
              aria-label={`${item.label}: ${item.title}`}
              onMouseEnter={() => onHoverChange(item.id)}
              onMouseLeave={() => onHoverChange(null)}
              onFocus={() => onHoverChange(item.id)}
              onBlur={() => onHoverChange(null)}
              className="pointer-events-auto absolute rounded-full cursor-pointer focus:outline-none"
              style={{
                left: `${item.box.left}%`,
                top: `${item.box.top}%`,
                width: `${item.box.width}%`,
                height: `${item.box.height}%`,
              }}
            />
          ))}
      </div>

      {/* Smoothly fading editorial message card replacing the fading Information System Solution panel */}
      {DESK_OBJECTS.map((item) => {
        const Icon = item.icon;
        const isShown = active && activeObj?.id === item.id;
        return (
          <div
            key={item.id}
            aria-hidden={!isShown}
            className={`pointer-events-none fixed left-[18%] top-[60%] z-30 w-[min(365px,29.5vw)] transition-all duration-700 ease-out ${
              isShown
                ? '-translate-y-1/2 opacity-100'
                : 'translate-y-[calc(-50%+10px)] opacity-0'
            }`}
          >
            <div className="rounded-[12px] border border-[#f4c842]/40 bg-[#0f1d33]/80 p-6 text-white shadow-[0_20px_44px_rgba(8,14,26,0.42)] backdrop-blur-[6px]">
              <div className="flex items-center gap-2 font-mono text-[9.5px] font-semibold tracking-[0.16em] text-[#f4c842]">
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.label}</span>
              </div>
              <p className="mt-2.5 font-serif text-[clamp(1.4rem,2.15vw,1.9rem)] font-semibold leading-[1.12] text-white">
                {item.title}
              </p>
              <p className="mt-2.5 font-serif text-[clamp(0.86rem,1.05vw,0.98rem)] leading-relaxed text-white/90">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
