import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  HERO_CAROUSEL_SLIDES,
  SlideAgencyAgenda,
  SlideBannerStudio,
  SlideDetailedAnalysis,
  SlideNaturalLanguageSearch,
  SlideQuickJobOnboarding,
  SlideRecruiterIntelligence,
} from './HeroCarouselSlides';
import { Reveal } from './Reveal';

const SLIDE_DURATION_MS = 6000;
const TICK_MS = 50;

interface PlatformProductTourProps {
  onOpenSimulator: () => void;
}

export const PlatformProductTour: React.FC<PlatformProductTourProps> = ({ onOpenSimulator }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion.current) {
      setIsPaused(true);
    }
  }, []);

  useEffect(() => {
    if (isPaused || isHovered) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (TICK_MS / SLIDE_DURATION_MS) * 100;
        if (next >= 100) {
          setActiveIndex((idx) => (idx + 1) % HERO_CAROUSEL_SLIDES.length);
          return 0;
        }
        return next;
      });
    }, TICK_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovered]);

  const goToSlide = (idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_CAROUSEL_SLIDES.length) % HERO_CAROUSEL_SLIDES.length);
    setProgress(0);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length);
    setProgress(0);
  };

  const currentMeta = HERO_CAROUSEL_SLIDES[activeIndex];

  const renderSlide = () => {
    switch (activeIndex) {
      case 0:
        return <SlideRecruiterIntelligence onOpenSimulator={onOpenSimulator} />;
      case 1:
        return <SlideAgencyAgenda />;
      case 2:
        return <SlideBannerStudio />;
      case 3:
        return <SlideNaturalLanguageSearch />;
      case 4:
        return <SlideDetailedAnalysis />;
      case 5:
        return <SlideQuickJobOnboarding />;
      default:
        return <SlideRecruiterIntelligence onOpenSimulator={onOpenSimulator} />;
    }
  };

  return (
    <section
      id="product-tour"
      className="scroll-mt-20 bg-light-surface pt-2 pb-14 lg:pb-20 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="rounded-2xl bg-gradient-to-br from-cobalt-deep via-cobalt-hero to-[#0B2559] border border-cobalt-glow/40 p-6 sm:p-8 lg:p-10 space-y-6 shadow-xl text-on-cobalt-hero"
            role="region"
            aria-roledescription="carousel"
            aria-label="Interactive 3XPosts Recruiter Intelligence product tour"
          >
            {/* Tour Header + Controls */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="font-mono text-mono-sm uppercase tracking-widest text-mint-accent">
                  Interactive Product Tour · {currentMeta.indexLabel} / 06
                </p>
                <h2 className="font-headline text-headline-lg-mobile md:text-[28px] md:leading-[34px] text-on-cobalt-hero text-balance">
                  Inside the 3XPosts Recruiter Intelligence Workspace
                </h2>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/20 bg-white/[0.06] text-xs font-semibold text-on-cobalt-hero hover:bg-white/[0.14] transition-colors whitespace-nowrap shrink-0"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Resume Tour</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Tour</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous platform feature"
                  className="w-8 h-8 rounded-full border border-white/20 bg-white/[0.06] flex items-center justify-center text-on-cobalt-hero hover:bg-white/[0.14] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next platform feature"
                  className="w-8 h-8 rounded-full border border-white/20 bg-white/[0.06] flex items-center justify-center text-on-cobalt-hero hover:bg-white/[0.14] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Full-Width 12-Column Interactive Layout: Left Feature Rail + Right Spacious Stage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Feature Rail */}
              <div
                className="lg:col-span-4 flex flex-col gap-2"
                role="tablist"
                aria-label="Choose platform feature to inspect"
              >
                {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => goToSlide(idx)}
                      className={`relative overflow-hidden text-left rounded-xl px-4 py-3.5 border transition-colors ${
                        isActive
                          ? 'bg-cobalt-glow/55 border-mint-accent/50 text-on-cobalt-hero'
                          : 'bg-white/[0.04] border-white/10 text-on-cobalt-hero/80 hover:bg-white/[0.08] hover:border-white/20 hover:text-on-cobalt-hero'
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-mono text-xs tabular-nums shrink-0 ${
                            isActive ? 'text-mint-accent font-semibold' : 'text-white/50'
                          }`}
                        >
                          {slide.indexLabel}
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <p className="font-headline text-title-md leading-snug">{slide.title}</p>
                          {isActive && (
                            <p className="text-xs text-on-cobalt-hero/80 leading-relaxed pt-0.5">
                              {slide.caption}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Progress hairline on active rail item */}
                      {isActive && (
                        <div
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10"
                          aria-hidden="true"
                        >
                          <div
                            style={{ transform: `scaleX(${progress / 100})` }}
                            className="h-full w-full origin-left bg-gradient-to-r from-mint-accent to-dark-tertiary transition-transform duration-75 linear"
                          />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right Full-Size Interactive Product Stage */}
              <div className="lg:col-span-8 rounded-xl bg-light-surface-container-lowest text-light-on-surface border border-white/20 shadow-2xl overflow-hidden flex flex-col">
                <div className="px-6 py-4 bg-light-surface-container-low border-b border-light-outline-variant/80 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-headline text-title-md text-light-on-surface">
                      {currentMeta.title}
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant">
                      {currentMeta.caption}
                    </p>
                  </div>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0">
                    {currentMeta.indexLabel} / 06
                  </span>
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-center min-h-[340px]">
                  <div key={currentMeta.id} className="w-full">
                    {renderSlide()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
