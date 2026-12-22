import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  MEMBER_PHOTOS,
  SUPPORT_DIVISIONS,
  TEAM_MEMBERS,
  TOTAL_TEAM_ROSTER,
  type TeamMember,
} from '../data/sanata';
import { playPageFlip, playStampSound } from '../utils/sound';
import { DotMatrixRibbon } from './DotMatrixArt';
import { MemberPhotoModal, type ActivePerson } from './MemberPhotoModal';
import { SanataLogo } from './SanataLogo';

const PHOTO_STORAGE_KEY = 'sanata_member_photos_v1';

interface TeamBookletProps {
  member: TeamMember | null;
  soundEnabled: boolean;
  onClose: () => void;
  onSelectMember: (next: TeamMember) => void;
  onOpenContact: () => void;
}

const getInitials = (fullName: string): string => {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

const PageKicker: React.FC<{ num: string; label: string; dark?: boolean; accent?: string }> = ({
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

const TOTAL_TEAM_SPREADS = 2; // 0 = cover, 1 = profil divisi & daftar anggota divisi, 2 = divisi pendukung & pindah divisi

export const TeamBooklet: React.FC<TeamBookletProps> = ({
  member,
  soundEnabled,
  onClose,
  onSelectMember,
  onOpenContact,
}) => {
  const [spread, setSpread] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePerson, setActivePerson] = useState<ActivePerson | null>(null);
  const [activePersonList, setActivePersonList] = useState<ActivePerson[]>([]);
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>(() => {
    try {
      const saved = window.localStorage.getItem(PHOTO_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const handleSavePhoto = useCallback((name: string, dataUrl: string) => {
    setCustomPhotos((prev) => {
      const next = { ...prev, [name]: dataUrl };
      try {
        window.localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage full — keep in memory for this session
      }
      return next;
    });
  }, []);

  const handleRemovePhoto = useCallback((name: string) => {
    setCustomPhotos((prev) => {
      const next = { ...prev };
      delete next[name];
      try {
        window.localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const openPersonPhoto = useCallback(
    (person: ActivePerson, list: ActivePerson[]) => {
      if (soundEnabled) playStampSound();
      setActivePersonList(list);
      setActivePerson(person);
    },
    [soundEnabled]
  );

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

  // Open straight onto spread 1 on desktop or cover on mobile whenever a new team is chosen
  useEffect(() => {
    if (member) {
      setSpread(1);
      setMobilePage(0);
      setSearchQuery('');
      setActivePerson(null);
    }
  }, [member?.id]);

  const changeSpread = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_TEAM_SPREADS, next));
      if (clamped === spread) return;
      if (soundEnabled) playPageFlip(clamped > spread ? 'next' : 'prev');
      setSpread(clamped);
    },
    [soundEnabled, spread]
  );

  const changeMobile = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(4, next));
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

  useEffect(() => {
    if (!member) return;

    const onKey = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (e.key === 'Escape') onClose();
      else if (activeTag === 'INPUT') return;
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };

    const onWheel = (e: WheelEvent) => {
      if (activePerson) return;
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
  }, [activePerson, member, onClose, step]);

  const filteredMembers = useMemo(() => {
    if (!member) return [];
    const q = searchQuery.trim().toLowerCase();
    // Show team leader first, preserving rest of order
    const ordered = [
      ...member.members.filter((n) => n === member.name),
      ...member.members.filter((n) => n !== member.name),
    ];
    if (!q) return ordered;
    return ordered.filter((n) => n.toLowerCase().includes(q));
  }, [member, searchQuery]);

  if (!member) return null;

  const otherMembers = TEAM_MEMBERS.filter((item) => item.id !== member.id);

  const divisionPersonList: ActivePerson[] = filteredMembers.map((personName) => ({
    name: personName,
    role: personName === member.name ? member.role : `Anggota ${member.division}`,
    division: member.division,
    color: member.color,
  }));

  const supportPersonList: ActivePerson[] = SUPPORT_DIVISIONS.flatMap((div) =>
    div.members.map((personName) => ({
      name: personName,
      role: `Anggota ${div.name}`,
      division: div.name,
      color: div.color,
    }))
  );

  const getMemberPhoto = (name: string): string | null =>
    customPhotos[name] || MEMBER_PHOTOS[name] || null;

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
      className="group leather-texture relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[6px] rounded-r-[16px] px-[9%] py-[8%] text-white shadow-[0_24px_55px_rgba(12,20,16,0.52)]"
      style={{
        background: `linear-gradient(142deg, ${member.color} 0%, ${member.accentDark} 100%)`,
      }}
    >
      <div className="pointer-events-none absolute inset-y-0 left-[5.5%] w-[6px] bg-black/25" />

      <div className="flex items-center justify-between pl-[5%]">
        <div className="rounded-[6px] bg-white px-2.5 py-1 shadow-sm">
          <SanataLogo className="h-[18px] sm:h-[22px]" />
        </div>
        <span className="font-mono text-[8.5px] tracking-[0.14em] text-white/85 tabular">
          {member.members.length} ORANG
        </span>
      </div>

      <div className="my-auto pl-[5%] text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/60 bg-white/15 font-display text-[26px] font-black tracking-wide text-white shadow-inner sm:h-20 sm:w-20 sm:text-[30px]">
          {member.initials}
        </div>
        <p className="mt-4 font-mono text-[8.5px] tracking-[0.18em] text-white/85">
          SEMUA TIM AHLI · {member.shortCode}
        </p>
        <h2 className="mt-1.5 font-display text-[clamp(2rem,4vw,3.15rem)] font-black uppercase leading-[0.9] text-white">
          {member.division}
        </h2>
        <p className="mx-auto mt-3 max-w-[230px] font-serif text-[11px] leading-relaxed text-white/85 sm:text-[12px]">
          Dipimpin oleh {member.name}
        </p>
      </div>

      <div className="flex items-center justify-center pl-[5%]">
        <div className="flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white transition-transform group-hover:translate-x-1">
          <span>Buka Buku</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );

  const profileLeftFace = (
    <div
      className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-l-[10px] px-[8%] py-[7%] text-white"
      style={{
        background: `linear-gradient(155deg, ${member.color} 0%, ${member.accentDark} 100%)`,
      }}
    >
      <PageKicker num="01" label="PROFIL DIVISI" dark accent={member.accentDark} />

      <div className="my-auto space-y-4 py-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            const leadPerson: ActivePerson = {
              name: member.name,
              role: member.role,
              division: member.division,
              color: member.color,
            };
            openPersonPhoto(leadPerson, divisionPersonList);
          }}
          className="group flex w-full items-center gap-3.5 rounded-[8px] p-1 -m-1 text-left transition-colors hover:bg-white/10"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/55 bg-white/15 font-display text-[22px] font-black text-white shadow-inner transition-transform group-hover:scale-105">
            {getMemberPhoto(member.name) ? (
              <img
                src={getMemberPhoto(member.name)!}
                alt={member.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              member.initials
            )}
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[8px] tracking-[0.12em] text-white/80">
              TIM LEADER · LIHAT FOTO
            </p>
            <h3 className="truncate font-serif text-[clamp(1.25rem,2vw,1.6rem)] font-semibold leading-tight text-white">
              {member.name}
            </h3>
            <p className="truncate font-mono text-[8.5px] text-white/85">{member.role}</p>
          </div>
        </button>

        <div className="border-t border-white/20 pt-3">
          <h4 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] font-black uppercase leading-[0.95] text-white">
            {member.tagline}
          </h4>
          <p className="mt-2 font-serif text-[10.5px] leading-relaxed text-white/90 sm:text-[11.5px]">
            {member.overview}
          </p>
        </div>

        <div className="space-y-1.5 border-t border-white/20 pt-3 font-serif text-[10px] leading-snug text-white/90 sm:text-[10.5px]">
          <p className="font-mono text-[7.5px] font-medium tracking-[0.14em] text-white/70">
            FOKUS UTAMA
          </p>
          {member.responsibilities.map((item) => (
            <p key={item} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-[2px] text-white/75">
                ·
              </span>
              <span>{item}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[7.5px] tracking-[0.1em] text-white/80 tabular">
        <span>{member.members.length} ANGGOTA</span>
        <span>TOTAL {TOTAL_TEAM_ROSTER} TIM AHLI</span>
      </div>
    </div>
  );

  const rosterRightFace = (
    <div
      className="paper-grain flex h-full w-full flex-col overflow-hidden rounded-r-[10px] bg-[#f8fafc] px-[7%] py-[6.5%] text-[#132645]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <PageKicker num="02" label="DAFTAR ANGGOTA" />
          <h3 className="mt-2 font-serif text-[clamp(1.18rem,1.85vw,1.5rem)] font-semibold leading-tight text-[#132645]">
            {member.division}
          </h3>
        </div>
        <span
          className="mt-0.5 shrink-0 font-mono text-[9.5px] font-semibold tabular"
          style={{ color: member.color === '#eab308' ? '#b48305' : member.color }}
        >
          {filteredMembers.length}/{member.members.length}
        </span>
      </div>

      {/* Show search filter when the division has more than 8 members */}
      {member.members.length > 8 && (
        <label className="relative mt-2.5 block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4b607e]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Cari nama di ${member.division}...`}
            className="w-full rounded-[5px] border border-[#1b3560]/18 bg-white py-1.5 pl-8 pr-3 font-serif text-[11px] text-[#132645] placeholder:text-[#6b7f9c] focus:border-[#0284c7] focus:outline-none"
          />
        </label>
      )}

      {/* Scrollable real member roster */}
      <div className="mt-3 flex-1 overflow-y-auto pr-1">
        {filteredMembers.length > 0 ? (
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {filteredMembers.map((personName) => {
              const isLead = personName === member.name;
              const thumb = getMemberPhoto(personName);
              const personObj: ActivePerson = {
                name: personName,
                role: isLead ? member.role : `Anggota ${member.division}`,
                division: member.division,
                color: member.color,
              };
              return (
                <button
                  key={personName}
                  type="button"
                  onClick={() => openPersonPhoto(personObj, divisionPersonList)}
                  className={`group flex w-full items-center gap-2 rounded-[5px] border px-2.5 py-1.5 text-left transition-all duration-150 hover:-translate-y-[1px] hover:border-[#0284c7]/45 hover:bg-white hover:shadow-[0_4px_10px_rgba(19,38,69,0.08)] ${
                    isLead
                      ? 'border-[#1b3560]/25 bg-white shadow-[0_2px_8px_rgba(19,38,69,0.06)]'
                      : 'border-[#1b3560]/10 bg-white/85'
                  }`}
                >
                  <div
                    className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full font-display text-[10.5px] font-black text-white transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: isLead ? member.color : `${member.color}cc`,
                    }}
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={personName}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      getInitials(personName)
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-[11.5px] font-semibold leading-tight text-[#132645]">
                      {personName}
                    </p>
                    <p className="truncate font-mono text-[7.5px] text-[#4b607e]">
                      {isLead ? 'Ketua Tim' : member.division}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="py-6 text-center font-serif text-[11px] italic text-[#4b607e]">
            Tidak ada nama yang cocok dengan &ldquo;{searchQuery}&rdquo;.
          </p>
        )}
      </div>

      <div className="mt-2.5 flex items-center justify-between border-t border-[#1b3560]/12 pt-2 font-mono text-[7.5px] tracking-[0.08em] text-[#4b607e]">
        <span>KLIK NAMA UNTUK MELIHAT FOTO</span>
        <button
          type="button"
          onClick={() => (isMobile ? changeMobile(3) : changeSpread(2))}
          className="font-semibold text-[#1b3560] hover:text-[#0284c7] hover:underline"
        >
          Lanjut →
        </button>
      </div>
    </div>
  );

  const supportLeftFace = (
    <div className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-l-[10px] bg-[#fef9e7] px-[8%] py-[7%] text-[#132645]">
      <div>
        <PageKicker num="03" label="DIVISI PENDUKUNG" />
        <h3 className="mt-2.5 font-serif text-[clamp(1.2rem,1.9vw,1.58rem)] font-semibold leading-tight text-[#132645]">
          Tim Pendukung Lainnya
        </h3>
        <p className="mt-1 font-serif text-[10px] leading-snug text-[#334155]">
          Melengkapi seluruh ekosistem PT Sanata System bersama 4 divisi utama.
        </p>
      </div>

      <div className="my-auto divide-y divide-[#1b3560]/12 py-2">
        {SUPPORT_DIVISIONS.map((div) => (
          <div key={div.id} className="py-3 first:pt-1 last:pb-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-display text-[15px] font-bold uppercase tracking-[0.02em] text-[#132645]">
                {div.name}
              </p>
              <span className="font-mono text-[8.5px] text-[#4b607e] tabular">
                {div.members.length} orang
              </span>
            </div>

            <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2" onClick={(e) => e.stopPropagation()}>
              {div.members.map((personName) => {
                const thumb = getMemberPhoto(personName);
                const personObj: ActivePerson = {
                  name: personName,
                  role: `Anggota ${div.name}`,
                  division: div.name,
                  color: div.color,
                };
                return (
                  <button
                    key={personName}
                    type="button"
                    onClick={() => openPersonPhoto(personObj, supportPersonList)}
                    className="group flex w-full items-center gap-2 rounded-[5px] border border-[#1b3560]/12 bg-white/90 px-2.5 py-1.5 text-left transition-all duration-150 hover:-translate-y-[1px] hover:border-[#0284c7]/45 hover:bg-white hover:shadow-[0_4px_10px_rgba(19,38,69,0.08)]"
                  >
                    <div
                      className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full font-display text-[10.5px] font-black text-white transition-transform group-hover:scale-105"
                      style={{ backgroundColor: div.color }}
                    >
                      {thumb ? (
                        <img
                          src={thumb}
                          alt={personName}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        getInitials(personName)
                      )}
                    </div>
                    <p className="truncate font-serif text-[11.5px] font-semibold text-[#132645]">
                      {personName}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 font-mono text-[7.5px] tracking-[0.1em] text-[#4b607e] tabular">
        <Users className="h-3.5 w-3.5 text-[#1b3560]" />
        <span>TOTAL {TOTAL_TEAM_ROSTER} ORANG DI SEMUA TIM AHLI</span>
      </div>
    </div>
  );

  const otherDivisionsRightFace = (
    <div
      className="paper-grain flex h-full w-full flex-col justify-between overflow-y-auto rounded-r-[10px] px-[8%] py-[7%] text-[#132645]"
      style={{ background: 'linear-gradient(155deg, #e0efff 0%, #c7e0fb 100%)' }}
    >
      <div>
        <PageKicker num="04" label="DIVISI UTAMA LAIN" />
        <h3 className="mt-2.5 font-serif text-[clamp(1.2rem,1.9vw,1.55rem)] font-semibold leading-tight text-[#132645]">
          Jelajahi Buku Tim Lain
        </h3>
        <p className="mt-1 font-serif text-[10px] leading-snug text-[#334155]">
          Pilih pimpinan divisi di bawah untuk langsung berpindah ke daftar anggotanya.
        </p>
      </div>

      <div className="my-auto space-y-2 py-3" onClick={(e) => e.stopPropagation()}>
        {otherMembers.map((other) => (
          <button
            key={other.id}
            type="button"
            onClick={() => {
              if (soundEnabled) playStampSound();
              onSelectMember(other);
            }}
            className="group flex w-full items-center justify-between gap-3 rounded-[6px] border border-[#1b3560]/12 bg-white/90 px-3 py-2.5 text-left transition-all hover:border-[#0284c7]/45 hover:bg-white hover:shadow-[0_6px_14px_rgba(19,38,69,0.08)]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-black text-white shadow-inner"
                style={{ backgroundColor: other.color }}
              >
                {other.initials}
              </div>
              <div className="min-w-0">
                <p className="truncate font-serif text-[13px] font-semibold leading-tight text-[#132645]">
                  {other.division}
                </p>
                <p className="truncate font-mono text-[8px] text-[#4b607e] tabular">
                  {other.name} · {other.members.length} orang
                </p>
              </div>
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#0284c7] transition-transform group-hover:translate-x-1 group-hover:text-[#1b3560]" />
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#1b3560]/15 pt-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
            onOpenContact();
          }}
          className="rounded-[5px] bg-[#1b3560] px-3.5 py-2 font-mono text-[9.5px] font-medium text-white transition-colors hover:bg-[#132645]"
        >
          Hubungi {member.division}
        </button>
        <span className="font-mono text-[7.5px] text-[#334155]">© 2024 Sanata</span>
      </div>
    </div>
  );

  const backCoverFace = (
    <div
      onClick={() => changeSpread(1)}
      className="leather-texture flex h-full w-full flex-col items-center justify-center gap-4 rounded-l-[16px] rounded-r-[6px] p-6 text-white"
      style={{
        background: `linear-gradient(142deg, ${member.color} 0%, ${member.accentDark} 100%)`,
      }}
    >
      <div className="w-28 opacity-75">
        <DotMatrixRibbon className="h-auto w-full" mode="deboss" />
      </div>
      <div className="rounded-[6px] bg-white px-3 py-1">
        <SanataLogo className="h-6" />
      </div>
      <p className="font-mono text-[8px] tracking-[0.14em] text-white/80">
        {member.division.toUpperCase()}
      </p>
    </div>
  );

  const mobileFaces = [
    coverFace,
    profileLeftFace,
    rosterRightFace,
    supportLeftFace,
    otherDivisionsRightFace,
  ];

  const desktopLeaves = [
    { id: 0, front: coverFace, back: profileLeftFace },
    { id: 1, front: rosterRightFace, back: supportLeftFace },
    { id: 2, front: otherDivisionsRightFace, back: backCoverFace },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0c1a33]/78 p-4 backdrop-blur-[4px]"
      onClick={onClose}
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
      <div
        className="fixed inset-x-4 top-4 z-50 flex items-center justify-between sm:inset-x-6"
        onClick={(e) => e.stopPropagation()}
      >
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
          aria-label={`Tutup buku ${member.division}`}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Desktop 3D Book */}
      {!isMobile ? (
        <div
          className="book-stage relative flex w-full items-center justify-center px-12"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="book-3d relative aspect-[1.42/1] w-[min(90vw,860px,calc(74vh*1.42))]"
            style={{
              transform: `translateX(${spread === 0 ? '-25%' : '0%'})`,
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
                      if (idx > 0 && idx < TOTAL_TEAM_SPREADS) changeSpread(idx + 1);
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
            className="fixed left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-opacity hover:bg-black/80 disabled:opacity-0"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => changeSpread(spread + 1)}
            disabled={spread === TOTAL_TEAM_SPREADS}
            aria-label="Halaman selanjutnya"
            className="fixed right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white transition-opacity hover:bg-black/80 disabled:opacity-0"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      ) : (
        /* Mobile single-page booklet */
        <div
          className="relative h-[min(70dvh,540px)] w-[min(92vw,400px)]"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            key={`${member.id}-${mobilePage}`}
            className="mobile-page-enter h-full w-full overflow-hidden rounded-[12px] shadow-[0_24px_55px_rgba(0,0,0,0.5)] [&>*]:rounded-[12px]"
          >
            {mobileFaces[mobilePage]}
          </div>
        </div>
      )}

      {/* Bottom pagination indicator */}
      <div
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-black/55 px-4 py-1.5 text-white backdrop-blur-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={isMobile ? mobilePage === 0 : spread === 0}
          aria-label="Sebelumnya"
          className="disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-mono text-[10px] tracking-[0.08em] tabular whitespace-nowrap">
          {isMobile
            ? `${member.division} · ${mobilePage + 1}/${mobileFaces.length}`
            : `${member.division} · ${spread + 1}/${TOTAL_TEAM_SPREADS + 1}`}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={
            isMobile ? mobilePage === mobileFaces.length - 1 : spread === TOTAL_TEAM_SPREADS
          }
          aria-label="Berikutnya"
          className="disabled:opacity-35"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <MemberPhotoModal
        person={activePerson}
        list={activePersonList}
        customPhotos={customPhotos}
        onSelectPerson={(next) => {
          if (soundEnabled) playStampSound();
          setActivePerson(next);
        }}
        onSavePhoto={handleSavePhoto}
        onRemovePhoto={handleRemovePhoto}
        onClose={() => setActivePerson(null)}
      />
    </div>
  );
};
