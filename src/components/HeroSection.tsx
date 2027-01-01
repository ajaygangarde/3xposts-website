import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HeroCalmVisual } from './HeroCalmVisual';

interface HeroSectionProps {
  onOpenSimulator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSimulator }) => {
  return (
    <section
      id="top"
      className="relative bg-gradient-to-br from-cobalt-deep via-cobalt-hero to-cobalt-glow text-on-cobalt-hero overflow-hidden pt-20"
    >
      {/* Hero Split Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-8 pb-32 lg:pt-12 lg:pb-44">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Crisp Copy & CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-label-sm uppercase tracking-widest text-mint-accent">
              Recruiter Intelligence Platform
            </p>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-cobalt-hero text-balance">
              Focused outreach that{' '}
              <span className="text-dark-tertiary">screens candidates</span> before your recruiter
              calls.
            </h1>

            <p className="text-body-lg text-on-cobalt-hero/85 text-pretty max-w-lg">
              AI agents orchestrate WhatsApp, Voice AI, and pipeline workflows - handing your
              recruiting team verified, interview-ready shortlists.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface-container-lowest text-cobalt-deep font-title text-label-lg shadow-sm hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0"
              >
                <span>Book a 20-Min Demo</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#product-tour"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-on-cobalt-hero/35 bg-light-surface-container-lowest/10 text-on-cobalt-deep font-title text-label-lg hover:bg-light-surface-container-lowest/20 transition-colors whitespace-nowrap shrink-0"
              >
                Explore Recruiter Intelligence
              </a>
            </div>
          </div>

          {/* Right Column: Calm Single-Focus Outreach to Shortlist Visual */}
          <div className="relative lg:col-span-7 flex justify-center lg:justify-end">
            <div
              className="pointer-events-none absolute -inset-4 rounded-full bg-cobalt-glow/35 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10 w-full flex justify-center lg:justify-end">
              <HeroCalmVisual onOpenSimulator={onOpenSimulator} />
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Diagonal White Cut */}
      <div
        className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 120" className="w-full h-16 md:h-28 block" preserveAspectRatio="none">
          <polygon points="0,16 1440,112 1440,120 0,120" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
};
