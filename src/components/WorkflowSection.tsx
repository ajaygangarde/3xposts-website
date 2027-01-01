import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Mail, MessageSquare, Mic, Pause, Play } from 'lucide-react';

interface WorkflowSectionProps {
  onOpenScreeningForm: () => void;
  onOpenSimulator: () => void;
}

const WAVEFORM_HEIGHTS = [
  'h-2',
  'h-4',
  'h-3',
  'h-5',
  'h-2.5',
  'h-4',
  'h-2',
  'h-5',
  'h-3.5',
  'h-2',
  'h-4',
  'h-2.5',
  'h-4.5',
  'h-3',
  'h-2',
];

const VOICE_LINES = [
  {
    speaker: 'AI',
    text: 'Hello Rohan, calling for Neha at 3XPosts about the Developer role. Is this a good time for 2 minutes?',
  },
  {
    speaker: 'Candidate',
    text: 'Yes, two minutes is fine',
  },
  {
    speaker: 'AI',
    text: 'Thank you. Are you open to working in Pune?',
  },
  {
    speaker: 'Candidate',
    text: 'Yes, I live in Pune',
  },
];

export const WorkflowSection: React.FC<WorkflowSectionProps> = ({
  onOpenScreeningForm,
  onOpenSimulator,
}) => {
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [activeLineIndex, setActiveLineIndex] = useState<number>(-1);

  useEffect(() => {
    if (!isPlayingVoice) return;

    setActiveLineIndex(0);
    const interval = window.setInterval(() => {
      setActiveLineIndex((prev) => {
        if (prev >= VOICE_LINES.length - 1) {
          setIsPlayingVoice(false);
          return -1;
        }
        return prev + 1;
      });
    }, 1800);

    return () => window.clearInterval(interval);
  }, [isPlayingVoice]);

  const toggleVoicePreview = () => {
    if (isPlayingVoice) {
      setIsPlayingVoice(false);
      setActiveLineIndex(-1);
    } else {
      setIsPlayingVoice(true);
    }
  };

  return (
    <section id="workflow" className="scroll-mt-20 bg-light-surface py-12 lg:py-16 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              Outreach &amp; Screening
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Three channels do the first screening. Your recruiter takes it from there.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenSimulator}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-light-primary/35 bg-light-surface-container text-light-primary font-title text-label-lg hover:bg-light-surface-container-high transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-4 h-4" />
            <span>Try Screening Simulator</span>
          </button>
        </div>

        {/* 3-Step Fallback Sequence */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch relative">
          {/* Step 1: WhatsApp First */}
          <article className="relative rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col justify-between gap-5 shadow-sm hover:shadow-md transition-shadow">
            {/* Desktop Connector Arrow to Step 2 */}
            <div
              className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant items-center justify-center text-light-primary shadow-xs"
              aria-hidden="true"
            >
              <ArrowRight className="w-3 h-3" />
            </div>

            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                        01
                      </span>
                      <h3 className="font-headline text-title-md text-light-on-surface">
                        WhatsApp First
                      </h3>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant">Hygiene screening</p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0 tabular-nums">
                  0 min
                </span>
              </div>

              <div className="space-y-2.5 text-body-sm">
                <div className="rounded-lg bg-light-surface-container border border-light-outline-variant/60 px-3.5 py-2.5 text-light-on-surface max-w-[92%]">
                  Hi Rohan, I’m the AI assistant for Neha at 3XPosts. Can I ask 3 quick questions
                  about the Developer role?
                </div>
                <div className="flex justify-end">
                  <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 text-light-on-surface">
                    Yes, go ahead
                  </div>
                </div>
                <div className="rounded-lg bg-light-surface-container border border-light-outline-variant/60 px-3.5 py-2 text-light-on-surface max-w-[85%]">
                  What is your notice period?
                </div>
                <div className="flex justify-end">
                  <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 text-light-on-surface">
                    30 days
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-1 flex items-center gap-1.5 text-label-sm text-light-on-surface">
              <Check className="w-4 h-4 text-success shrink-0" />
              <span>5/5 Hygiene checks met</span>
            </div>
          </article>

          {/* Step 2: Voice AI Follow-Up */}
          <article className="relative rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col justify-between gap-5 shadow-sm hover:shadow-md transition-shadow">
            {/* Desktop Connector Arrow to Step 3 */}
            <div
              className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant items-center justify-center text-light-primary shadow-xs"
              aria-hidden="true"
            >
              <ArrowRight className="w-3 h-3" />
            </div>

            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0">
                    <Mic className="w-5 h-5 text-light-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                        02
                      </span>
                      <h3 className="font-headline text-title-md text-light-on-surface">
                        Voice AI Follow-Up
                      </h3>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant">
                      If no reply in 2 hours
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0 tabular-nums">
                  +2 hrs
                </span>
              </div>

              {/* Interactive Waveform Bar */}
              <div className="h-9 flex items-center justify-between gap-3 px-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant/60">
                <button
                  type="button"
                  onClick={toggleVoicePreview}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-light-surface-container text-light-primary hover:bg-light-surface-container-high transition-colors shrink-0"
                  aria-label={isPlayingVoice ? 'Pause call preview' : 'Play call preview'}
                >
                  {isPlayingVoice ? (
                    <Pause className="w-3 h-3" />
                  ) : (
                    <Play className="w-3 h-3 ml-0.5" />
                  )}
                </button>

                <div className="flex-1 flex items-center justify-center gap-1" aria-hidden="true">
                  {WAVEFORM_HEIGHTS.map((heightClass, index) => (
                    <span
                      key={index}
                      style={
                        isPlayingVoice
                          ? { animationDelay: `${(index % 6) * 0.12}s` }
                          : undefined
                      }
                      className={`w-0.5 rounded-full transition-colors ${heightClass} ${
                        isPlayingVoice
                          ? 'bg-light-primary waveform-bar-active'
                          : index % 3 === 0
                            ? 'bg-light-primary'
                            : index % 2 === 0
                              ? 'bg-light-primary/70'
                              : 'bg-light-primary/40'
                      }`}
                    />
                  ))}
                </div>

                <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums shrink-0">
                  {isPlayingVoice ? 'Playing' : '0:42'}
                </span>
              </div>

              <div className="space-y-2.5 text-body-sm">
                {VOICE_LINES.map((line, idx) => {
                  const isActive = activeLineIndex === idx;
                  const isAI = line.speaker === 'AI';
                  return (
                    <div
                      key={idx}
                      className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className={`rounded-lg px-3.5 py-2 border transition-colors ${
                          isAI ? 'max-w-[92%]' : ''
                        } ${
                          isActive
                            ? 'bg-light-surface-container-high border-light-primary text-light-on-surface'
                            : isAI
                              ? 'bg-light-surface-container border-light-outline-variant/60 text-light-on-surface'
                              : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'
                        }`}
                      >
                        {line.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-1 flex items-center gap-1.5 text-label-sm text-light-on-surface">
              <Check className="w-4 h-4 text-success shrink-0" />
              <span>Voice verified · 9 AM – 7 PM</span>
            </div>
          </article>

          {/* Step 3: Email Fallback */}
          <article className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col justify-between gap-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-light-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                        03
                      </span>
                      <h3 className="font-headline text-title-md text-light-on-surface">
                        Email Fallback
                      </h3>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant">
                      If still unanswered
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0">
                  Final
                </span>
              </div>

              <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4 space-y-3">
                <h4 className="font-headline text-title-md text-light-on-surface text-balance">
                  Senior Full Stack Developer, Pune - Job Details &amp; Screening Form
                </h4>
                <p className="text-body-sm text-light-on-surface-variant text-pretty">
                  Hi Rohan, we tried reaching you about this role. If interested, our screening
                  form takes 2 minutes.
                </p>
                <button
                  type="button"
                  onClick={onOpenScreeningForm}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-light-primary/30 bg-light-surface-container text-light-primary font-title text-label-lg hover:bg-light-surface-container-high transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Screening Form</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="pt-1 flex items-center gap-1.5 text-label-sm text-light-on-surface">
              <Check className="w-4 h-4 text-success shrink-0" />
              <span>Async screening</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
