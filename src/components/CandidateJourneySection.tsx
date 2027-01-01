import React, { useEffect, useState } from 'react';
import { Check, MessageSquare, Pause, PhoneCall, Play, RotateCcw } from 'lucide-react';
import { CANDIDATE_JOURNEY_STAGES } from '../data/recruiterData';
import { Reveal } from './Reveal';

const PROGRESS_SCALE = [0.12, 0.39, 0.67, 1];

export const CandidateJourneySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= CANDIDATE_JOURNEY_STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeIndex >= CANDIDATE_JOURNEY_STAGES.length - 1) {
      setActiveIndex(0);
    }
    setIsPlaying(true);
  };

  const handleSelectStage = (idx: number) => {
    setIsPlaying(false);
    setActiveIndex(idx);
  };

  const progressScale = PROGRESS_SCALE[activeIndex] ?? 1;
  const isAtEnd = !isPlaying && activeIndex === CANDIDATE_JOURNEY_STAGES.length - 1;

  return (
    <section id="journey" className="scroll-mt-20 bg-light-surface py-16 lg:py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Heading + Play Journey Controls */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                Candidate Engagement
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Candidates stay prepared and informed, right up to the interview
              </h2>
              <p className="text-body-lg text-light-on-surface-variant text-pretty">
                Screening is only the start. As a candidate moves through the pipeline, 3XPosts
                sends what they need for the next step and follows up on WhatsApp and Voice AI.
              </p>
            </div>

            <div className="flex items-center gap-4 self-start lg:self-auto shrink-0">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                Stage {activeIndex + 1} / {CANDIDATE_JOURNEY_STAGES.length}
              </span>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-light-primary/35 bg-light-surface-container text-light-primary font-title text-label-lg hover:bg-light-surface-container-high transition-colors whitespace-nowrap shrink-0"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : isAtEnd ? (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    <span>Replay Journey</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Play Journey</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* 4-Stage Horizontal Connected Animated Timeline */}
        <div className="relative">
          {/* Desktop Track & Animated Gradient Fill */}
          <div
            className="hidden lg:block absolute top-2.5 left-0 right-0 h-[3px] rounded-full bg-light-outline-variant/60 overflow-hidden"
            aria-hidden="true"
          >
            <div
              style={{ transform: `scaleX(${progressScale})` }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-mint-accent via-light-primary-container to-light-primary transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-stretch">
            {CANDIDATE_JOURNEY_STAGES.map((stage, idx) => {
              const isSelected = activeIndex === idx;
              const isCompleted = idx < activeIndex;
              const isVoice = stage.channel === 'Voice AI call';

              return (
                <Reveal key={stage.id} delayMs={idx * 70} className="flex">
                  <article
                    onClick={() => handleSelectStage(idx)}
                    className="flex-1 flex flex-col gap-6 cursor-pointer group"
                  >
                    <div className="space-y-5 lg:min-h-[184px]">
                      {/* Node + Mobile Index */}
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectStage(idx);
                          }}
                          aria-label={`Jump to stage ${idx + 1}: ${stage.title}`}
                          aria-pressed={isSelected}
                          className={`relative z-10 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isCompleted
                              ? 'bg-success border-2 border-success text-on-success'
                              : isSelected
                                ? 'bg-light-surface-container-lowest border-[4px] border-light-primary scale-125 shadow-sm'
                                : 'bg-light-surface-container-lowest border-[3px] border-light-outline-variant group-hover:border-light-primary-container'
                          }`}
                        >
                          {isCompleted && <Check className="w-3 h-3 stroke-[3]" />}
                        </button>
                        <span className="lg:hidden font-mono text-mono-sm text-light-primary tabular-nums">
                          {stage.stageNumber}
                        </span>
                      </div>

                      {/* Stage Narrative */}
                      <div className="space-y-2.5">
                        <h3
                          className={`font-headline text-title-lg transition-colors ${
                            isSelected
                              ? 'text-light-primary'
                              : 'text-light-on-surface group-hover:text-light-primary'
                          }`}
                        >
                          {stage.title}
                        </h3>
                        <p className="text-body-md text-light-on-surface-variant text-pretty">
                          {stage.description}
                        </p>
                      </div>
                    </div>

                    {/* Message Preview Card (uniform height & top alignment) */}
                    <div
                      className={`flex-1 flex flex-col rounded-xl p-3 border transition-all duration-300 ${
                        isSelected
                          ? 'bg-light-surface-container border-light-primary/40 shadow-md'
                          : isCompleted
                            ? 'bg-light-surface-container-low border-light-outline-variant'
                            : 'bg-light-surface-container-low border-light-outline-variant/80 opacity-85 group-hover:opacity-100 group-hover:border-light-primary/25'
                      }`}
                    >
                      <div className="flex-1 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/60 p-4 flex flex-col justify-start gap-2.5 min-h-[136px]">
                        <div className="flex items-center justify-between gap-2 text-label-sm text-light-on-surface-variant">
                          <span className="inline-flex items-center gap-1.5">
                            {isVoice ? (
                              <PhoneCall className="w-3.5 h-3.5 text-light-primary shrink-0" />
                            ) : (
                              <MessageSquare className="w-3.5 h-3.5 text-success shrink-0" />
                            )}
                            <span>{stage.channel}</span>
                          </span>
                          {isSelected && (
                            <span className="font-mono text-[11px] text-light-primary">
                              Active step
                            </span>
                          )}
                        </div>
                        <p className="text-body-sm text-light-on-surface leading-relaxed">
                          {stage.message}
                        </p>
                      </div>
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
