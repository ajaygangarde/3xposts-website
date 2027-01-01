import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, Clock, RotateCcw } from 'lucide-react';
import {
  DECISION_POINTS,
  DecisionPointKey,
  EvidenceCandidate,
  RecruiterDecision,
} from '../data/recruiterData';
import { Reveal, useInView } from './Reveal';

interface DecisionPointsSectionProps {
  candidates: EvidenceCandidate[];
  selectedCandidateId: string;
  onSelectCandidate: (id: string) => void;
  onSetDecision: (candidateId: string, decision: RecruiterDecision) => void;
}

export const DecisionPointsSection: React.FC<DecisionPointsSectionProps> = ({
  candidates,
  selectedCandidateId,
  onSelectCandidate,
  onSetDecision,
}) => {
  const [activePoint, setActivePoint] = useState<DecisionPointKey | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const { ref: cardRef, inView: cardInView } = useInView(0.2);

  const candidate =
    candidates.find((c) => c.id === selectedCandidateId) ?? candidates[0];

  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    if (!cardInView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayScore(candidate.aiScore);
      return;
    }

    const startValue = displayScore;
    const targetValue = candidate.aiScore;
    const duration = 520;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(startValue + (targetValue - startValue) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [cardInView, candidate.aiScore]);

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const ringScore = cardInView ? candidate.aiScore : 0;
  const dashOffset = circumference - (ringScore / 100) * circumference;

  const breakdown = candidate.scoreBreakdown ?? [];
  const decision = candidate.recruiterDecision ?? null;

  return (
    <section
      id="intelligence"
      className="scroll-mt-20 bg-light-surface-container-low border-y border-light-outline-variant/70 py-16 lg:py-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative & 3 Interactive Decision Points */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                Recruiter Decision Evidence
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Three decision points
              </h2>
              <p className="text-body-lg text-light-on-surface-variant text-pretty">
                The pipeline puts the evidence in one place. Your recruiter makes the decision.
              </p>
            </div>

            <div className="divide-y divide-light-outline-variant border-t border-light-outline-variant">
              {DECISION_POINTS.map((point) => {
                const isActive = activePoint === point.key;
                return (
                  <button
                    key={point.key}
                    type="button"
                    onClick={() => {
                      const next = activePoint === point.key ? null : point.key;
                      setActivePoint(next);
                      if (point.key === 'score' && next === 'score') {
                        setShowBreakdown(true);
                      }
                    }}
                    onMouseEnter={() => setActivePoint(point.key)}
                    onMouseLeave={() => setActivePoint(null)}
                    className={`w-full text-left py-5 px-3 -mx-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-light-surface-container/80'
                        : 'hover:bg-light-surface-container/40'
                    }`}
                  >
                    <h3
                      className={`font-headline text-title-lg transition-colors ${
                        isActive ? 'text-light-primary' : 'text-light-on-surface'
                      }`}
                    >
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-body-md text-light-on-surface-variant text-pretty">
                      {point.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column: Interactive Candidate Evidence Card */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div
              ref={cardRef}
              className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-6 sm:p-8 space-y-6"
            >
              {/* Zone 1: Animated AI Score Ring & Candidate Identity */}
              <div
                className={`space-y-4 p-3 -m-3 rounded-lg transition-colors ${
                  activePoint === 'score'
                    ? 'bg-light-surface-container/70 ring-1 ring-light-primary/30'
                    : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="#E6EEFF"
                        strokeWidth="7"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                      />
                    </svg>
                    <span className="absolute font-display text-title-lg font-bold text-light-on-surface tabular-nums">
                      {displayScore}%
                    </span>
                  </div>

                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {candidate.name}
                      </h3>
                      {breakdown.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setShowBreakdown((prev) => !prev)}
                          aria-expanded={showBreakdown}
                          className="inline-flex items-center gap-1 text-label-sm text-light-primary hover:text-cobalt-deep transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{showBreakdown ? 'Hide breakdown' : `Why ${candidate.aiScore}%?`}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              showBreakdown ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    <p className="text-body-md text-light-on-surface-variant">
                      {candidate.role}. {candidate.screenedVia}
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant/90 pt-0.5">
                      {candidate.scoreReason}
                    </p>
                  </div>
                </div>

                {/* Expandable AI Score Breakdown */}
                {showBreakdown && breakdown.length > 0 && (
                  <div className="pt-3 border-t border-light-outline-variant/60 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {breakdown.map((factor) => (
                      <div key={factor.label} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-body-sm">
                          <span className="font-medium text-light-on-surface">{factor.label}</span>
                          <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                            {factor.score}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-light-surface-container overflow-hidden">
                          <div
                            style={{ transform: `scaleX(${factor.score / 100})` }}
                            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-light-primary to-mint-accent transition-transform duration-500"
                          />
                        </div>
                        <p className="text-xs text-light-on-surface-variant">{factor.note}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Zone 2: Hygiene Fit Data Rows */}
              <div
                className={`border-t border-light-outline-variant/80 divide-y divide-light-outline-variant/70 px-3 -mx-3 rounded-lg transition-colors ${
                  activePoint === 'hygiene'
                    ? 'bg-light-surface-container/70 ring-1 ring-light-primary/30'
                    : ''
                }`}
              >
                {candidate.hygieneRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-12 items-center py-3.5 gap-3 text-body-md"
                  >
                    <span className="col-span-4 text-light-on-surface-variant">{row.label}</span>
                    <span className="col-span-5 text-light-on-surface font-medium tabular-nums">
                      {row.value}
                    </span>
                    <span
                      className={`col-span-3 text-right font-semibold ${
                        row.status === 'Fits' ? 'text-success' : 'text-amber-700'
                      }`}
                    >
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Zone 3: AI Flags & Sentiment Callouts */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 -m-3 rounded-lg transition-colors ${
                  activePoint === 'flags'
                    ? 'bg-light-surface-container/70 ring-1 ring-light-primary/30'
                    : ''
                }`}
              >
                <div className="rounded-lg bg-amber-50/90 border border-amber-200/70 p-4 space-y-1">
                  <p className="font-headline text-title-md text-light-on-surface">
                    {candidate.flagTitle}
                  </p>
                  <p className="text-body-sm text-light-on-surface-variant">
                    {candidate.flagDetail}
                  </p>
                </div>

                <div className="rounded-lg bg-emerald-50/80 border border-emerald-200/70 p-4 space-y-1">
                  <p className="font-headline text-title-md text-light-on-surface">
                    {candidate.sentimentTitle}
                  </p>
                  <p className="text-body-sm text-light-on-surface-variant">
                    {candidate.sentimentDetail}
                  </p>
                </div>
              </div>

              {/* Tactile Recruiter Decision Bar */}
              <div className="pt-4 border-t border-light-outline-variant/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-body-sm">
                  {decision === 'approved' ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-success">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>CV approved - Interview Prep Kit queued</span>
                    </span>
                  ) : decision === 'hold' ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>Held for recruiter follow-up call</span>
                    </span>
                  ) : (
                    <span className="text-light-on-surface-variant">
                      Recruiter decision pending
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {decision !== null && (
                    <button
                      type="button"
                      onClick={() => onSetDecision(candidate.id, null)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-label-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Undo</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onSetDecision(candidate.id, decision === 'hold' ? null : 'hold')
                    }
                    className={`px-4 py-2 rounded-full border text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                      decision === 'hold'
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    Hold for Call
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSetDecision(candidate.id, decision === 'approved' ? null : 'approved')
                    }
                    className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                      decision === 'approved'
                        ? 'bg-success text-on-success hover:bg-success/90'
                        : 'bg-cobalt-hero text-on-cobalt-hero hover:bg-cobalt-deep'
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    <span>{decision === 'approved' ? 'CV Approved' : 'Approve & Submit CV'}</span>
                  </button>
                </div>
              </div>

              {/* Footer: Example label + interactive candidate switcher */}
              <div className="pt-3 border-t border-light-outline-variant/50 flex flex-wrap items-center justify-between gap-3">
                <span className="text-body-sm text-light-on-surface-variant">
                  {candidate.isExample ? 'Example candidate' : 'Submitted / simulated candidate'}
                </span>

                <div
                  className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-container"
                  role="group"
                  aria-label="Preview example candidates"
                >
                  {candidates.map((cand) => {
                    const isSelected = cand.id === candidate.id;
                    const suffix =
                      cand.recruiterDecision === 'approved'
                        ? ' ✓'
                        : cand.recruiterDecision === 'hold'
                          ? ' · Hold'
                          : '';
                    return (
                      <button
                        key={cand.id}
                        type="button"
                        onClick={() => onSelectCandidate(cand.id)}
                        className={`px-3 py-1 rounded-md text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                            : 'text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {cand.name.split(' ')[0]}
                        {suffix}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
