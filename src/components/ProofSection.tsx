import React from 'react';
import { BUYER_TESTIMONIALS, BuyerFocus, OUTCOME_METRICS } from '../data/recruiterData';
import { Reveal } from './Reveal';

interface ProofSectionProps {
  buyerFocus: BuyerFocus;
  onResetFocus: () => void;
}

export const ProofSection: React.FC<ProofSectionProps> = ({ buyerFocus, onResetFocus }) => {
  const orderedTestimonials = [...BUYER_TESTIMONIALS].sort((a, b) => {
    if (buyerFocus === 'all') return 0;
    const targetSegment = buyerFocus === 'agency' ? 'Recruitment Agency' : 'Enterprise TA';
    const aMatch = a.segment === targetSegment ? 0 : 1;
    const bMatch = b.segment === targetSegment ? 0 : 1;
    return aMatch - bMatch;
  });

  const targetSegmentLabel =
    buyerFocus === 'agency'
      ? 'Recruitment Agency'
      : buyerFocus === 'enterprise'
        ? 'Enterprise TA'
        : null;

  return (
    <section
      id="proof"
      className="scroll-mt-20 bg-light-surface pb-16 lg:pb-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Quantitative Outcomes Strip */}
        <Reveal className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              Desk Performance
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface text-balance">
              Results at your Desk
            </h2>
          </div>

          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant/80">
              {OUTCOME_METRICS.map((metric, idx) => {
                const isEmphasized =
                  (buyerFocus === 'agency' && (idx === 0 || idx === 2)) ||
                  (buyerFocus === 'enterprise' && (idx === 1 || idx === 3));
                return (
                  <div
                    key={metric.label}
                    className={`p-7 space-y-2 transition-colors duration-300 ${
                      isEmphasized ? 'bg-light-surface-container/70' : ''
                    }`}
                  >
                    <p className="font-display text-display-lg-mobile md:text-[38px] md:leading-[44px] font-bold text-light-primary tabular-nums">
                      {metric.value}
                    </p>
                    <p className="font-headline text-title-md text-light-on-surface">
                      {metric.label}
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant text-pretty">
                      {metric.context}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Attributable Buyer Testimonials */}
        <div className="space-y-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                  Verified Outcomes
                </p>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface text-balance">
                  What recruiting leaders report after rollout
                </h2>
              </div>

              {targetSegmentLabel && (
                <div className="flex items-center gap-2 text-body-sm text-light-on-surface-variant shrink-0">
                  <span>Prioritizing {targetSegmentLabel}</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={onResetFocus}
                    className="text-light-primary font-semibold hover:text-cobalt-deep transition-colors"
                  >
                    Show all equally
                  </button>
                </div>
              )}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {orderedTestimonials.map((item, idx) => {
              const isMatch = targetSegmentLabel ? item.segment === targetSegmentLabel : false;
              const isMuted = targetSegmentLabel ? !isMatch : false;

              return (
                <Reveal key={item.id} delayMs={idx * 75} className="flex">
                  <article
                    className={`flex-1 rounded-xl border p-7 flex flex-col justify-between gap-6 transition-all duration-300 ${
                      isMatch
                        ? 'bg-light-surface-container-lowest border-light-primary/45 shadow-md'
                        : isMuted
                          ? 'bg-light-surface-container-lowest border-light-outline-variant/70 opacity-75 hover:opacity-100'
                          : 'bg-light-surface-container-lowest border-light-outline-variant shadow-xs'
                    }`}
                  >
                    <div className="space-y-4">
                      <p className="text-label-sm text-success">{item.impact}</p>
                      <blockquote className="text-body-md text-light-on-surface leading-relaxed text-pretty">
                        “{item.quote}”
                      </blockquote>
                    </div>

                    <div className="pt-4 border-t border-light-outline-variant/70 space-y-0.5">
                      <p className="font-headline text-title-md text-light-on-surface">
                        {item.author}
                      </p>
                      <p className="text-body-sm text-light-on-surface-variant">
                        {item.role}, {item.organization} · {item.segment}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
