import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, X } from 'lucide-react';
import { FULL_MONTHS, type PassportData } from '../types/passport';
import { DotMatrixRibbon } from './DotMatrixArt';

interface ShareModalProps {
  open: boolean;
  data: PassportData;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ open, data, onClose }) => {
  const [copiedType, setCopiedType] = useState<'link' | 'summary' | null>(null);

  if (!open) return null;

  const summaryText = [
    `BUILDER PASSPORT · ${data.year}`,
    `${data.name}`,
    `Started in ${FULL_MONTHS[data.activeMonthIndex]} · ${data.daysBuilt} build days · ${data.appsBuilt} apps built`,
    `${data.promptsSent} prompts sent · ${data.tokensGenerated} tokens generated`,
    `Longest run: ${data.marathonSteps} steps on ${data.marathonApp}`,
    `Peak rhythm: ${data.bestDayName} ${data.bestPeriod} (${data.peakHoursLabel})`,
  ].join('\n');

  const copyText = async (text: string, kind: 'link' | 'summary') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedType(kind);
    window.setTimeout(() => setCopiedType(null), 1800);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `builder-passport-${data.year}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label="Share Builder Passport"
        className="paper-grain relative z-10 w-full max-w-[420px] overflow-hidden rounded-[12px] bg-[#f2efe7] text-[#1c1a18] shadow-[0_28px_60px_rgba(12,18,14,0.48)]"
      >
        {/* Cobalt header card */}
        <div
          className="leather-texture flex items-center justify-between px-6 py-5 text-white"
          style={{ background: 'linear-gradient(142deg, #4b5bb6 0%, #374598 100%)' }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-10 items-center justify-center rounded-[4px] bg-white/10 p-1">
              <DotMatrixRibbon className="h-full w-auto" mode="foil" />
            </div>
            <div>
              <p className="font-mono text-[8.5px] tracking-[0.14em] text-white/75">
                {data.year} EDITION
              </p>
              <h2 className="font-display text-[22px] font-black uppercase leading-none tracking-[0.02em]">
                Share Passport
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/22"
            aria-label="Close share modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          <div className="rounded-[6px] border border-[#1c1a18]/12 bg-white/80 p-3.5 font-mono text-[10.5px] leading-relaxed text-[#2c2925] whitespace-pre-line tabular">
            {summaryText}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => copyText(summaryText, 'summary')}
              className="flex items-center justify-center gap-2 rounded-[6px] bg-[#1c1a18] px-3.5 py-2.5 font-mono text-[11px] font-medium text-[#f5f2ea] transition-colors hover:bg-[#312e2a]"
            >
              {copiedType === 'summary' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#86bc92]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy recap</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => copyText(window.location.href, 'link')}
              className="flex items-center justify-center gap-2 rounded-[6px] border border-[#1c1a18]/18 bg-white px-3.5 py-2.5 font-mono text-[11px] font-medium text-[#1c1a18] transition-colors hover:bg-[#ebe7dd]"
            >
              {copiedType === 'link' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#36643f]" />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Copy link</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="flex w-full items-center justify-center gap-2 rounded-[6px] border border-dashed border-[#1c1a18]/25 px-3.5 py-2 font-mono text-[10.5px] text-[#555148] transition-colors hover:border-[#1c1a18]/50 hover:text-[#1c1a18]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download passport data (.json)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ProjectModalProps {
  open: boolean;
  data: PassportData;
  onClose: () => void;
  onEditProject: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  open,
  data,
  onClose,
  onEditProject,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label={data.marathonApp}
        className="paper-grain relative z-10 w-full max-w-[400px] overflow-hidden rounded-[12px] bg-[#ede9df] p-6 text-[#1c1a18] shadow-[0_28px_60px_rgba(12,18,14,0.48)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] font-medium tracking-[0.14em] text-[#5a8462]">
              UNSHIPPED DRAFT · {data.year}
            </p>
            <h2 className="mt-1 font-serif text-[26px] font-semibold leading-tight">
              {data.marathonApp}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1c1a18]/15 text-[#1c1a18]/70 hover:bg-[#1c1a18]/10 hover:text-[#1c1a18]"
            aria-label="Close project detail"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 font-serif text-[14px] leading-relaxed text-[#3a3731]">
          {data.projectNotes}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#1c1a18]/12 py-3.5 text-center">
          <div>
            <p className="font-display text-[22px] font-bold leading-none tabular">{data.marathonSteps}</p>
            <p className="mt-1 font-mono text-[8px] text-[#6d6960]">STEPS</p>
          </div>
          <div>
            <p className="font-display text-[22px] font-bold leading-none tabular">{data.unshippedTurns}</p>
            <p className="mt-1 font-mono text-[8px] text-[#6d6960]">TURNS</p>
          </div>
          <div>
            <p className="font-display text-[22px] font-bold leading-none tabular">{data.year + 1}</p>
            <p className="mt-1 font-mono text-[8px] text-[#6d6960]">TARGET</p>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEditProject();
            }}
            className="rounded-[6px] border border-[#1c1a18]/20 px-4 py-2 font-mono text-[11px] font-medium text-[#1c1a18] hover:bg-black/5"
          >
            Edit details
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-[6px] bg-[#1c1a18] px-4 py-2 font-mono text-[11px] font-medium text-[#f5f2ea] hover:bg-[#312e2a]"
          >
            Back to passport
          </button>
        </div>
      </div>
    </div>
  );
};
