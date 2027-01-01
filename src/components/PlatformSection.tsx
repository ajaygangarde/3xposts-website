import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { JOB_HUB_PILLARS, PLATFORM_MODULES } from '../data/recruiterData';
import { Reveal } from './Reveal';

export const PlatformSection: React.FC = () => {
  const [expandedPillarId, setExpandedPillarId] = useState<string | null>(null);

  return (
    <section
      id="platform"
      className="scroll-mt-20 bg-gradient-to-b from-cobalt-deep via-[#091D45] to-cobalt-deep text-on-cobalt-deep py-16 lg:py-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Heading */}
        <Reveal className="space-y-3 max-w-3xl">
          <p className="font-mono text-mono-sm uppercase tracking-widest text-mint-accent">
            Recruiter Intelligence Platform
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-cobalt-deep text-balance">
            The platform behind the workflow
          </h2>
        </Reveal>

        {/* Featured Job Hub Container */}
        <Reveal delayMs={60}>
          <div className="rounded-xl bg-cobalt-hero/75 border border-white/12 p-7 sm:p-10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-display text-headline-lg-mobile md:text-[30px] md:leading-[38px] font-bold text-on-cobalt-hero">
                  Job Hub
                </h3>
                <p className="text-body-lg text-on-cobalt-hero/85 text-pretty leading-relaxed">
                  Our proprietary AI engine, built to amplify what a recruiter knows about the job
                  role and about the client company as an employer brand. Recruiters open every
                  conversation prepared, and can sell the role as well as investigate for it.
                </p>
              </div>

              {/* Right 3 Stacked Pillars */}
              <div className="lg:col-span-7 space-y-3.5">
                {JOB_HUB_PILLARS.map((pillar) => {
                  const isOpen = expandedPillarId === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() =>
                        setExpandedPillarId((prev) => (prev === pillar.id ? null : pillar.id))
                      }
                      aria-expanded={isOpen}
                      className={`w-full text-left rounded-lg border px-6 py-5 transition-colors ${
                        isOpen
                          ? 'bg-cobalt-glow/55 border-mint-accent/45'
                          : 'bg-cobalt-glow/30 border-white/12 hover:bg-cobalt-glow/45 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <h4 className="font-headline text-title-lg text-on-cobalt-hero">
                            {pillar.title}
                          </h4>
                          <p className="text-body-md text-on-cobalt-hero/80">{pillar.subtitle}</p>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-dark-tertiary shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      {isOpen && (
                        <p className="mt-3 pt-3 border-t border-white/12 text-body-sm text-on-cobalt-hero/90 leading-relaxed">
                          {pillar.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 6 Platform Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-2">
          {PLATFORM_MODULES.map((mod, idx) => (
            <Reveal key={mod.id} delayMs={(idx % 3) * 70}>
              <article className="space-y-4">
                <div
                  className="h-[2px] w-full bg-gradient-to-r from-mint-accent via-dark-tertiary/80 to-dark-tertiary/30 rounded-full"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <h3 className="font-headline text-headline-md text-on-cobalt-deep">
                    {mod.title}
                  </h3>
                  <p className="text-body-md text-on-cobalt-deep/80 text-pretty leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
