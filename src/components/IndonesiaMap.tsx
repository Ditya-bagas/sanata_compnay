import React, { useMemo, useState } from 'react';
import { MapPin } from 'lucide-react';
import { CLIENTS, type HospitalClient } from '../data/sanata';

export type MapPinId = 'bali' | 'ntt' | 'bengkulu' | 'banjarmasin';

interface MapPinConfig {
  id: MapPinId;
  label: string;
  shortLabel: string;
  x: number;
  y: number;
  color: string;
  hub?: boolean;
  subtitle: string;
  filter: (client: HospitalClient) => boolean;
}

const MAP_PINS: MapPinConfig[] = [
  {
    id: 'bali',
    label: 'Bali',
    shortLabel: 'Bali',
    x: 260,
    y: 185,
    color: '#1b3560',
    hub: true,
    subtitle: 'Kantor Pusat · 8 Kabupaten/Kota',
    filter: (c) => c.region === 'Bali',
  },
  {
    id: 'ntt',
    label: 'Kupang, NTT',
    shortLabel: 'NTT',
    x: 367,
    y: 204,
    color: '#0284c7',
    subtitle: 'Nusa Tenggara Timur',
    filter: (c) => c.region === 'NTT',
  },
  {
    id: 'bengkulu',
    label: 'Bengkulu',
    shortLabel: 'Bengkulu',
    x: 98,
    y: 129,
    color: '#ca8a04',
    subtitle: 'Sumatera Bagian Selatan',
    filter: (c) => c.location.toLowerCase().includes('bengkulu'),
  },
  {
    id: 'banjarmasin',
    label: 'Banjarmasin',
    shortLabel: 'Kalsel',
    x: 253,
    y: 123,
    color: '#1d5fa7',
    subtitle: 'Kalimantan Selatan',
    filter: (c) => c.location.toLowerCase().includes('banjarmasin'),
  },
];

// Connection arcs radiating from Denpasar, Bali headquarters to partner provinces
const HUB_X = 260;
const HUB_Y = 185;

function makeArcPath(tx: number, ty: number, lift: number): string {
  const mx = (HUB_X + tx) / 2;
  const my = Math.min(HUB_Y, ty) - lift;
  return `M ${HUB_X} ${HUB_Y} Q ${mx} ${my} ${tx} ${ty}`;
}

export const IndonesiaMap: React.FC<{
  onSoundStamp: () => void;
}> = ({ onSoundStamp }) => {
  const [selectedPin, setSelectedPin] = useState<MapPinId>('bali');

  const activeConfig = MAP_PINS.find((p) => p.id === selectedPin) ?? MAP_PINS[0];

  const pinCounts = useMemo(() => {
    return MAP_PINS.reduce<Record<MapPinId, number>>(
      (acc, pin) => {
        acc[pin.id] = CLIENTS.filter(pin.filter).length;
        return acc;
      },
      { bali: 0, ntt: 0, bengkulu: 0, banjarmasin: 0 }
    );
  }, []);

  const activeClients = useMemo(() => {
    return CLIENTS.filter(activeConfig.filter);
  }, [activeConfig]);

  const handleSelect = (id: MapPinId) => {
    onSoundStamp();
    setSelectedPin(id);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex flex-col gap-2.5"
    >
      {/* Interactive Indonesia Archipelago SVG Map */}
      <div className="relative overflow-hidden rounded-[8px] border border-[#1b3560]/14 bg-[#e8f2fc] p-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(rgba(27,53,96,0.14) 0.8px, transparent 0.8px)',
            backgroundSize: '14px 14px',
          }}
        />

        <svg
          viewBox="0 0 580 232"
          className="relative z-10 h-auto w-full select-none"
          role="img"
          aria-label="Peta interaktif sebaran rumah sakit mitra PT Sanata System di Indonesia"
        >
          {/* Stylized geographically-projected Indonesia islands (matte archival cartography) */}
          <g fill="#c9dff5" stroke="#8eb4dc" strokeWidth="1" strokeLinejoin="round">
            {/* Sumatra */}
            <path d="M12,18 L34,26 L56,46 L76,68 L94,95 L112,118 L128,136 L142,150 L134,158 L116,144 L96,125 L78,104 L58,80 L38,56 L18,34 Z" />
            {/* Bangka & Belitung */}
            <ellipse cx="145" cy="119" rx="5" ry="4" />
            <ellipse cx="157" cy="126" rx="4" ry="3.5" />
            {/* Java */}
            <path d="M144,160 L168,162 L192,167 L218,171 L244,176 L248,184 L224,183 L198,180 L170,175 L144,170 Z" />
            {/* Madura */}
            <path d="M222,165 L238,166 L239,170 L222,169 Z" />
            {/* Bali (highlighted accent fill) */}
            <path
              d="M252,180 L268,181 L269,189 L253,189 Z"
              fill={selectedPin === 'bali' ? '#f4c842' : '#9cc2ea'}
              stroke="#1b3560"
              strokeWidth="1.2"
            />
            {/* Lombok & Sumbawa (NTB) */}
            <path d="M273,181 L285,182 L285,190 L273,189 Z" />
            <path d="M289,182 L314,184 L314,193 L290,192 Z" />
            {/* Flores, Sumba, Timor (NTT) */}
            <path
              d="M320,185 L356,184 L360,191 L322,193 Z"
              fill={selectedPin === 'ntt' ? '#7dd3fc' : '#c9dff5'}
            />
            <path d="M318,197 L336,198 L334,205 L318,203 Z" />
            <path
              d="M352,203 L386,195 L390,203 L355,212 Z"
              fill={selectedPin === 'ntt' ? '#7dd3fc' : '#c9dff5'}
            />
            {/* Kalimantan */}
            <path d="M180,82 L198,58 L224,42 L252,32 L276,38 L294,54 L286,74 L298,86 L284,104 L268,122 L252,130 L232,126 L212,122 L192,118 L182,102 Z" />
            {/* Sulawesi */}
            <path d="M306,118 L314,96 L326,82 L344,74 L368,68 L372,76 L352,82 L338,94 L358,100 L360,108 L334,104 L328,118 L342,130 L338,144 L328,142 L326,124 L316,138 L308,136 Z" />
            {/* Maluku */}
            <path d="M394,76 L402,72 L404,92 L396,94 Z" />
            <path d="M404,116 L430,118 L430,126 L404,124 Z" />
            {/* Papua */}
            <path d="M452,96 L472,88 L488,96 L484,110 L504,110 L534,106 L562,112 L564,174 L544,182 L526,164 L506,144 L484,132 L462,118 L452,108 Z" />
          </g>

          {/* Curved connection lines from Bali HQ to regional partners */}
          <g fill="none" strokeLinecap="round">
            <path
              d={makeArcPath(98, 129, 34)}
              stroke={selectedPin === 'bengkulu' ? '#ca8a04' : '#1b3560'}
              strokeWidth={selectedPin === 'bengkulu' ? '2' : '1.1'}
              strokeDasharray="4 4"
              opacity={selectedPin === 'bengkulu' ? 0.95 : 0.35}
            />
            <path
              d={makeArcPath(253, 123, 14)}
              stroke={selectedPin === 'banjarmasin' ? '#1d5fa7' : '#1b3560'}
              strokeWidth={selectedPin === 'banjarmasin' ? '2' : '1.1'}
              strokeDasharray="4 4"
              opacity={selectedPin === 'banjarmasin' ? 0.95 : 0.35}
            />
            <path
              d={makeArcPath(367, 204, 24)}
              stroke={selectedPin === 'ntt' ? '#0284c7' : '#1b3560'}
              strokeWidth={selectedPin === 'ntt' ? '2' : '1.1'}
              strokeDasharray="4 4"
              opacity={selectedPin === 'ntt' ? 0.95 : 0.35}
            />
          </g>

          {/* Clickable regional pins */}
          {MAP_PINS.map((pin) => {
            const isSelected = selectedPin === pin.id;
            const radius = pin.hub ? 9.5 : 7.5;
            return (
              <g
                key={pin.id}
                onClick={() => handleSelect(pin.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Lihat ${pinCounts[pin.id]} mitra di ${pin.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(pin.id);
                  }
                }}
              >
                {/* Invisible generous hit target */}
                <circle cx={pin.x} cy={pin.y} r="19" fill="transparent" />

                {/* Selection ring */}
                {isSelected && (
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={radius + 6}
                    fill={pin.color}
                    opacity="0.2"
                  />
                )}
                {isSelected && (
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={radius + 3.5}
                    fill="none"
                    stroke={pin.color}
                    strokeWidth="1.6"
                  />
                )}

                {/* Solid matte pin circle */}
                <circle
                  cx={pin.x}
                  cy={pin.y}
                  r={radius}
                  fill={isSelected ? pin.color : '#ffffff'}
                  stroke={pin.color}
                  strokeWidth="2.2"
                />

                {/* Exact partner count inside pin */}
                <text
                  x={pin.x}
                  y={pin.y + 3.3}
                  textAnchor="middle"
                  fontSize={pin.hub ? '9.5' : '8.5'}
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="700"
                  fill={isSelected ? '#f4c842' : pin.color}
                >
                  {pinCounts[pin.id]}
                </text>

                {/* Crisp map label */}
                <text
                  x={pin.x}
                  y={
                    pin.id === 'ntt'
                      ? pin.y + 22
                      : pin.id === 'bali'
                        ? pin.y + 22
                        : pin.y - 14
                  }
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="Barlow Condensed, sans-serif"
                  fontWeight="800"
                  letterSpacing="0.5"
                  fill="#132645"
                >
                  {pin.shortLabel.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="relative z-10 mt-1 flex items-center justify-between px-1 font-mono text-[7.5px] font-medium text-[#4b607e]">
          <span>KLIK PIN LOKASI</span>
          <span className="tabular font-semibold text-[#1b3560]">4 WILAYAH · 30 MITRA</span>
        </div>
      </div>

      {/* Compact region selector tabs */}
      <div className="grid grid-cols-4 gap-1">
        {MAP_PINS.map((pin) => {
          const active = selectedPin === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => handleSelect(pin.id)}
              className={`flex flex-col items-center rounded-[5px] border px-1.5 py-1.5 text-center transition-colors ${
                active
                  ? 'border-[#1b3560] bg-[#1b3560] text-white'
                  : 'border-[#1b3560]/12 bg-white text-[#132645] hover:bg-[#eef4fb]'
              }`}
            >
              <span
                className={`font-display text-[17px] font-black leading-none tabular ${
                  active ? 'text-[#f4c842]' : 'text-[#1b3560]'
                }`}
              >
                {pinCounts[pin.id]}
              </span>
              <span className="mt-0.5 truncate font-mono text-[7.5px] font-semibold">
                {pin.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Real partner hospital list for clicked pin */}
      <div
        onWheel={(e) => e.stopPropagation()}
        className="flex h-[138px] flex-col overflow-hidden rounded-[6px] border border-[#1b3560]/14 bg-white p-2.5"
      >
        <div className="flex items-center justify-between border-b border-[#1b3560]/10 pb-1.5">
          <span className="flex items-center gap-1.5 font-display text-[14px] font-bold uppercase text-[#132645]">
            <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: activeConfig.color }} />
            {activeConfig.label}
          </span>
          <span className="font-mono text-[8px] font-medium text-[#4b607e]">
            {activeConfig.subtitle}
          </span>
        </div>

        <div className="mt-1.5 flex-1 space-y-1 overflow-y-auto pr-1">
          {activeClients.map((client, idx) => (
            <div
              key={`${client.name}-${client.location}-${idx}`}
              className="flex items-center justify-between gap-2 rounded-[4px] bg-[#f4f8fc] px-2.5 py-1.5"
            >
              <span className="truncate font-serif text-[11px] font-medium text-[#132645]">
                {client.name}
              </span>
              <span className="shrink-0 font-mono text-[7.5px] text-[#4b607e]">
                {client.location.replace(', Bali', '').replace(', NTT', '')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
