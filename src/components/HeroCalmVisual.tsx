import React from 'react';
import { ArrowDown, ArrowRight, Check, MessageSquare, Mic } from 'lucide-react';

interface HeroCalmVisualProps {
  onOpenSimulator: () => void;
}

const CALM_WAVE_HEIGHTS = ['h-2', 'h-3.5', 'h-2.5', 'h-4.5', 'h-3', 'h-4', 'h-2.5', 'h-3.5', 'h-2'];

export const HeroCalmVisual: React.FC<HeroCalmVisualProps> = ({ onOpenSimulator }) => {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - 0.86 * circumference;

  return (
    <div className="w-full max-w-[560px] space-y-4">
      {/* Top Layer: Two Calm Automated Outreach Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* Channel 1: WhatsApp First */}
        <div className="rounded-xl border border-white/16 bg-white/[0.08] backdrop-blur-md p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
              <span className="w-7 h-7 rounded-lg bg-mint-accent/20 border border-mint-accent/35 flex items-center justify-center shrink-0">
                <MessageSquare className="w-3.5 h-3.5 text-mint-accent" />
              </span>
              <span>WhatsApp First</span>
            </span>
            <span className="font-mono text-[11px] text-white/65 tabular-nums">0 min</span>
          </div>
          <p className="text-xs text-white/85 leading-relaxed">
            “Yes, I live in Pune. Notice period is 30 days.”
          </p>
        </div>

        {/* Channel 2: Voice AI Follow-Up */}
        <div className="rounded-xl border border-white/16 bg-white/[0.08] backdrop-blur-md p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
              <span className="w-7 h-7 rounded-lg bg-dark-tertiary/20 border border-dark-tertiary/35 flex items-center justify-center shrink-0">
                <Mic className="w-3.5 h-3.5 text-dark-tertiary" />
              </span>
              <span>Voice AI Follow-Up</span>
            </span>
            <span className="font-mono text-[11px] text-white/65 tabular-nums">+2 hrs</span>
          </div>
          <div className="flex items-center justify-between gap-3 pt-0.5">
            <div className="flex items-center gap-1" aria-hidden="true">
              {CALM_WAVE_HEIGHTS.map((heightClass, idx) => (
                <span
                  key={idx}
                  className={`w-0.5 rounded-full ${heightClass} ${
                    idx % 2 === 0 ? 'bg-dark-tertiary' : 'bg-mint-accent/85'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-white/80 whitespace-nowrap">9 AM – 7 PM verified</span>
          </div>
        </div>
      </div>

      {/* Subtle Connector Flow */}
      <div className="flex items-center justify-center gap-3 text-xs text-white/70" aria-hidden="true">
        <span className="h-px w-12 bg-white/20" />
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-mint-accent">
          <ArrowDown className="w-3.5 h-3.5" />
          <span>Verified Shortlist</span>
        </span>
        <span className="h-px w-12 bg-white/20" />
      </div>

      {/* Single Focal Anchor: Clean White Verified Candidate Card */}
      <div className="rounded-2xl bg-light-surface-container-lowest text-light-on-surface border border-white/30 shadow-2xl p-6 space-y-5">
        <div className="flex items-center gap-5">
          {/* Crisp Vector AI Score Ring */}
          <div className="relative w-[72px] h-[72px] shrink-0 flex items-center justify-center">
            <svg className="w-[72px] h-[72px] -rotate-90" viewBox="0 0 72 72" aria-hidden="true">
              <circle cx="36" cy="36" r={radius} fill="none" stroke="#E6EEFF" strokeWidth="6" />
              <circle
                cx="36"
                cy="36"
                r={radius}
                fill="none"
                stroke="#10B981"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <span className="absolute font-display text-title-md font-bold text-light-on-surface tabular-nums">
              86%
            </span>
          </div>

          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-headline text-title-lg text-light-on-surface">Rohan Kulkarni</p>
              <span className="inline-flex items-center gap-1 text-label-sm text-success">
                <Check className="w-4 h-4" />
                <span>Ready to call</span>
              </span>
            </div>
            <p className="text-body-sm text-light-on-surface-variant">
              Senior Full Stack Developer · Pune · Screened on WhatsApp
            </p>
          </div>
        </div>

        {/* Clean Unboxed Fit Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-light-outline-variant/75 text-xs">
          {[
            { label: 'Experience', value: '5 years' },
            { label: 'Location', value: 'Pune' },
            { label: 'Notice', value: '30 days' },
            { label: 'Salary', value: 'In budget' },
          ].map((item) => (
            <div key={item.label} className="space-y-0.5">
              <p className="text-light-on-surface-variant">{item.label}</p>
              <p className="font-semibold text-light-on-surface tabular-nums">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Subtle Action Footer */}
        <div className="pt-3.5 border-t border-light-outline-variant/60 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-light-on-surface-variant">
            Sentiment: <strong className="text-success font-semibold">Positive</strong> · Asked when
            interviews begin
          </span>
          <button
            type="button"
            onClick={onOpenSimulator}
            className="inline-flex items-center gap-1 font-semibold text-light-primary hover:text-cobalt-deep transition-colors whitespace-nowrap shrink-0"
          >
            <span>Try Simulator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
