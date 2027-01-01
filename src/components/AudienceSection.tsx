import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AUDIENCE_GROUPS, BuyerFocus } from '../data/recruiterData';
import { Reveal } from './Reveal';

interface AudienceSectionProps {
  buyerFocus: BuyerFocus;
  onChangeFocus: (focus: BuyerFocus) => void;
}

const FOCUS_OPTIONS: Array<{ value: BuyerFocus; label: string }> = [
  { value: 'all', label: 'All Teams' },
  { value: 'agency', label: 'Recruitment Agencies' },
  { value: 'enterprise', label: 'Enterprises' },
];

export const AudienceSection: React.FC<AudienceSectionProps> = ({
  buyerFocus,
  onChangeFocus,
}) => {
  return (
    <section id="teams" className="scroll-mt-20 bg-light-surface py-16 lg:py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                Who It’s For
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Built for agencies and enterprise hiring teams
              </h2>
            </div>

            {/* Linked Buyer Focus Segmented Toggle */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container border border-light-outline-variant/80 self-start lg:self-auto"
              role="group"
              aria-label="Tailor outcomes and demo for team type"
            >
              {FOCUS_OPTIONS.map((opt) => {
                const isActive = buyerFocus === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeFocus(opt.value)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 rounded-full text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {AUDIENCE_GROUPS.map((group, idx) => {
            const cardFocus: BuyerFocus = group.id === 'agencies' ? 'agency' : 'enterprise';
            const isFocused = buyerFocus === cardFocus;
            const isDimmed = buyerFocus !== 'all' && !isFocused;

            return (
              <Reveal key={group.id} delayMs={idx * 80} className="flex">
                <article
                  onClick={() => onChangeFocus(isFocused ? 'all' : cardFocus)}
                  className={`flex-1 rounded-xl border p-8 lg:p-10 flex flex-col justify-between gap-8 cursor-pointer transition-all duration-300 ${
                    isFocused
                      ? 'bg-light-surface-container/65 border-light-primary/50 shadow-md'
                      : isDimmed
                        ? 'bg-light-surface-container-low border-light-outline-variant/70 opacity-75 hover:opacity-100'
                        : 'bg-light-surface-container-low border-light-outline-variant hover:border-light-primary/35 hover:shadow-xs'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="font-headline text-headline-md text-light-on-surface">
                          {group.title}
                        </h3>
                        <p className="text-body-md text-light-on-surface-variant text-pretty">
                          {group.lead}
                        </p>
                      </div>
                      {isFocused && (
                        <span className="inline-flex items-center gap-1 text-label-sm text-light-primary shrink-0 pt-1">
                          <Check className="w-4 h-4" />
                          <span>Focused</span>
                        </span>
                      )}
                    </div>

                    <ul className="border-t border-light-outline-variant divide-y divide-light-outline-variant/80">
                      {group.points.map((point) => (
                        <li
                          key={point}
                          className="py-4 text-body-md text-light-on-surface font-medium"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4 text-label-sm">
                    <span className="text-light-on-surface-variant">
                      {isFocused
                        ? 'Proof & demo tailored below'
                        : `Select to tailor proof & demo`}
                    </span>
                    <a
                      href="#demo"
                      onClick={(e) => {
                        e.stopPropagation();
                        onChangeFocus(cardFocus);
                      }}
                      className="inline-flex items-center gap-1.5 text-light-primary hover:text-cobalt-deep transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>
                        {cardFocus === 'agency' ? 'Book Agency Demo' : 'Book Enterprise Demo'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
