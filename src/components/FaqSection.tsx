import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/recruiterData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="scroll-mt-20 bg-light-surface-container-low border-y border-light-outline-variant/70 py-16 lg:py-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Title Column */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-8">
            <p className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              FAQ
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Common questions
            </h2>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              Straight answers on ATS compatibility, candidate transparency, and recruiter control.
            </p>
            <div className="pt-2">
              <a
                href="#demo"
                className="inline-flex items-center gap-1.5 text-label-lg text-light-primary hover:text-cobalt-deep transition-colors"
              >
                <span>Ask us on a 20-min demo</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8 border-t border-light-outline-variant divide-y divide-light-outline-variant">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-light-primary shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-body-md text-light-on-surface-variant leading-relaxed text-pretty">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
