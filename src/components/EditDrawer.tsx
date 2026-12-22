import React, { useRef } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { FULL_MONTHS, type PassportData } from '../types/passport';

interface EditDrawerProps {
  open: boolean;
  data: PassportData;
  onClose: () => void;
  onUpdateData: (updater: (prev: PassportData) => PassportData) => void;
  onReset: () => void;
}

export const EditDrawer: React.FC<EditDrawerProps> = ({
  open,
  data,
  onClose,
  onUpdateData,
  onReset,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateData((prev) => ({ ...prev, portraitDataUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const setField = <K extends keyof PassportData>(key: K, value: PassportData[K]) => {
    onUpdateData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-label="Edit Builder Passport"
        className="paper-grain relative z-10 flex h-full w-full max-w-[380px] flex-col bg-[#f2efe7] text-[#1c1a18] shadow-[-16px_0_40px_rgba(12,18,14,0.38)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1c1a18]/12 px-6 py-4">
          <div>
            <h2 className="font-display text-[22px] font-black uppercase leading-none tracking-[0.02em]">
              Customize Passport
            </h2>
            <p className="mt-1 font-mono text-[9px] tracking-[0.12em] text-[#6d6960]">
              SAVED LOCALLY IN BROWSER
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1c1a18]/15 text-[#1c1a18]/75 transition-colors hover:bg-[#1c1a18]/10 hover:text-[#1c1a18]"
            aria-label="Close editor"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable form */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Identity */}
          <section className="space-y-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4651c6]">
              Identity
            </h3>
            <label className="block space-y-1">
              <span className="font-mono text-[9.5px] text-[#5e5a52]">Full Name</span>
              <input
                type="text"
                value={data.name}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdateData((prev) => ({
                    ...prev,
                    name: val,
                    greetingInitial: val.trim().charAt(0).toUpperCase() || 'B',
                  }));
                }}
                className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-display text-[15px] font-bold uppercase tracking-[0.03em] text-[#1c1a18] focus:border-[#4651c6] focus:outline-none"
              />
            </label>

            <div className="flex items-center gap-3">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-mono text-[10.5px] font-medium text-[#1c1a18] transition-colors hover:bg-[#eae6dc]"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{data.portraitDataUrl ? 'Replace Portrait' : 'Upload Portrait'}</span>
              </button>
              {data.portraitDataUrl && (
                <button
                  type="button"
                  onClick={() => setField('portraitDataUrl', null)}
                  className="rounded-md border border-[#1c1a18]/18 px-3 py-2 font-mono text-[10.5px] text-[#6b675e] hover:text-[#1c1a18]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Start Month</span>
                <select
                  value={data.activeMonthIndex}
                  onChange={(e) => setField('activeMonthIndex', Number(e.target.value))}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-2.5 py-2 text-[12px] text-[#1c1a18] focus:border-[#4651c6] focus:outline-none"
                >
                  {FULL_MONTHS.map((m, idx) => (
                    <option key={m} value={idx}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Sticker Initial</span>
                <input
                  type="text"
                  maxLength={2}
                  value={data.greetingInitial}
                  onChange={(e) => setField('greetingInitial', e.target.value.toUpperCase())}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-serif text-[13px] font-semibold italic text-[#1c1a18] focus:border-[#4651c6] focus:outline-none"
                />
              </label>
            </div>
          </section>

          <hr className="border-[#1c1a18]/10" />

          {/* Build Numbers */}
          <section className="space-y-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4651c6]">
              Year Numbers
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Apps Built</span>
                <input
                  type="number"
                  min={0}
                  max={999}
                  value={data.appsBuilt}
                  onChange={(e) => setField('appsBuilt', Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-mono text-[12px] tabular focus:border-[#4651c6] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Days in Build</span>
                <input
                  type="number"
                  min={0}
                  max={366}
                  value={data.daysBuilt}
                  onChange={(e) => setField('daysBuilt', Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-mono text-[12px] tabular focus:border-[#4651c6] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Prompts Sent</span>
                <input
                  type="number"
                  min={0}
                  value={data.promptsSent}
                  onChange={(e) => setField('promptsSent', Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-mono text-[12px] tabular focus:border-[#4651c6] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Steps / Prompt</span>
                <input
                  type="number"
                  min={1}
                  value={data.avgStepsPerPrompt}
                  onChange={(e) => setField('avgStepsPerPrompt', Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-mono text-[12px] tabular focus:border-[#4651c6] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Tokens Generated</span>
                <input
                  type="text"
                  value={data.tokensGenerated}
                  onChange={(e) => setField('tokensGenerated', e.target.value)}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-mono text-[12px] tabular focus:border-[#4651c6] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Longest Streak</span>
                <input
                  type="number"
                  min={1}
                  max={365}
                  value={data.longestStreak}
                  onChange={(e) => setField('longestStreak', Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-mono text-[12px] tabular focus:border-[#4651c6] focus:outline-none"
                />
              </label>
            </div>
          </section>

          <hr className="border-[#1c1a18]/10" />

          {/* Featured App & Rhythm */}
          <section className="space-y-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4651c6]">
              Spotlight &amp; Rhythm
            </h3>
            <label className="block space-y-1">
              <span className="font-mono text-[9.5px] text-[#5e5a52]">Marathon Project Name</span>
              <input
                type="text"
                value={data.marathonApp}
                onChange={(e) => setField('marathonApp', e.target.value)}
                className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-serif text-[13px] font-medium focus:border-[#4651c6] focus:outline-none"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Marathon Steps</span>
                <input
                  type="number"
                  min={1}
                  value={data.marathonSteps}
                  onChange={(e) => setField('marathonSteps', Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-3 py-2 font-mono text-[12px] tabular focus:border-[#4651c6] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-mono text-[9.5px] text-[#5e5a52]">Peak Day</span>
                <select
                  value={data.bestDayName}
                  onChange={(e) => setField('bestDayName', e.target.value)}
                  className="w-full rounded-md border border-[#1c1a18]/18 bg-white px-2.5 py-2 text-[12px] focus:border-[#4651c6] focus:outline-none"
                >
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#1c1a18]/12 px-6 py-4">
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 font-mono text-[10.5px] text-[#6d6960] transition-colors hover:text-[#1c1a18]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#1c1a18] px-4 py-2 font-mono text-[11px] font-medium text-[#f5f2ea] transition-colors hover:bg-[#312e2a]"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
};
