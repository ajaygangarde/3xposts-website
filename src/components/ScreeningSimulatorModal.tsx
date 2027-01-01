import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  MessageSquare,
  Mic,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  EvidenceCandidate,
  EvidenceFitRow,
  SIMULATOR_SCENARIOS,
  SimulatorStepOption,
} from '../data/recruiterData';

interface ScreeningSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPushToDecisionCard: (candidate: EvidenceCandidate) => void;
}

type SimulatorChannel = 'whatsapp' | 'voice';

const SIM_WAVEFORM_HEIGHTS = [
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
  'h-4',
  'h-3',
  'h-5',
];

export const ScreeningSimulatorModal: React.FC<ScreeningSimulatorModalProps> = ({
  isOpen,
  onClose,
  onPushToDecisionCard,
}) => {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [channel, setChannel] = useState<SimulatorChannel>('whatsapp');
  const [answers, setAnswers] = useState<SimulatorStepOption[]>([]);

  // Voice AI simulation state
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [voiceStep, setVoiceStep] = useState(1);

  const scenario = SIMULATOR_SCENARIOS[scenarioIndex];
  const currentQuestionIndex = answers.length;
  const isWhatsAppComplete = currentQuestionIndex >= scenario.questions.length;

  useEffect(() => {
    if (!isOpen) {
      setVoicePlaying(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!voicePlaying) return;
    const timer = window.setInterval(() => {
      setVoiceStep((prev) => {
        if (prev >= scenario.voiceScript.length) {
          setVoicePlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [voicePlaying, scenario.voiceScript.length]);

  if (!isOpen) return null;

  const handleSwitchScenario = (idx: number) => {
    setScenarioIndex(idx);
    setAnswers([]);
    setVoicePlaying(false);
    setVoiceStep(1);
  };

  const handleReset = () => {
    if (channel === 'whatsapp') {
      setAnswers([]);
    } else {
      setVoicePlaying(false);
      setVoiceStep(1);
    }
  };

  const handleSelectOption = (option: SimulatorStepOption) => {
    if (isWhatsAppComplete) return;
    setAnswers((prev) => [...prev, option]);
  };

  const baseScore = 46;
  const computedScore = Math.min(
    96,
    baseScore + answers.reduce((sum, item) => sum + item.scoreDelta, 0)
  );
  const flagsCollected = answers.map((a) => a.flagNote).filter((n): n is string => Boolean(n));
  const fitsCount = answers.filter((a) => a.status === 'Fits').length;

  const handlePushCandidate = () => {
    const hygieneRows: EvidenceFitRow[] = scenario.questions.map((q, idx) => {
      const ans = answers[idx];
      return {
        label: q.field,
        value: ans ? ans.fitValue : 'Pending',
        status: ans ? ans.status : 'Review',
      };
    });

    const newCandidate: EvidenceCandidate = {
      id: `sim-${Date.now()}`,
      name: `${scenario.candidateName.split(' ')[0]} (Simulated)`,
      role: scenario.roleTitle,
      screenedVia:
        channel === 'whatsapp' ? 'Simulated on WhatsApp' : 'Simulated on Voice AI',
      aiScore: channel === 'whatsapp' ? computedScore : 89,
      scoreReason:
        channel === 'whatsapp'
          ? `Live WhatsApp simulation scored ${computedScore}% with ${fitsCount}/${scenario.questions.length} hygiene checks fitting role criteria.`
          : `Voice AI follow-up verified location, notice period, and interview interest inside 9 AM – 7 PM calling hours.`,
      scoreBreakdown:
        channel === 'whatsapp'
          ? scenario.questions.map((q, idx) => {
              const ans = answers[idx];
              return {
                label: q.field,
                score: ans ? (ans.status === 'Fits' ? 92 : 64) : 50,
                note: ans ? ans.fitValue : 'Pending response',
              };
            })
          : [
              { label: 'Voice responsiveness', score: 92, note: 'Answered +2 hr Voice AI call' },
              { label: 'Location & work mode', score: 90, note: scenario.locationLabel },
              { label: 'Notice readiness', score: 88, note: 'Confirmed 30-day availability' },
              { label: 'Engagement sentiment', score: 86, note: 'Positive interest in role' },
            ],
      hygieneRows:
        channel === 'whatsapp'
          ? hygieneRows
          : [
              { label: 'Experience', value: 'Verified on call', status: 'Fits' },
              { label: 'Location', value: scenario.locationLabel.split(' · ')[0], status: 'Fits' },
              { label: 'Notice', value: '30 days', status: 'Fits' },
              { label: 'Salary', value: 'Within budget', status: 'Fits' },
            ],
      flagTitle: 'Flag to check',
      flagDetail:
        channel === 'whatsapp' && flagsCollected.length > 0
          ? flagsCollected[0]
          : 'No blocking risk flags flagged on simulation',
      sentimentTitle: 'Sentiment: positive',
      sentimentDetail:
        channel === 'whatsapp'
          ? 'Engaged promptly across all 4 screening prompts'
          : 'Confirmed interest during +2 hr Voice AI follow-up',
      recruiterDecision: null,
      isExample: false,
    };

    onPushToDecisionCard(newCandidate);
    onClose();
    const el = document.getElementById('intelligence');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cobalt-deep/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="simulator-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-light-outline-variant/80 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="font-mono text-mono-sm uppercase tracking-wider text-light-primary">
              Interactive Screening Simulator
            </p>
            <h3
              id="simulator-modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Test WhatsApp &amp; Voice AI candidate screening
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors shrink-0"
            aria-label="Close screening simulator"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Controls Bar: Role + Channel Switcher */}
        <div className="px-6 py-3.5 bg-light-surface-container-low border-b border-light-outline-variant/70 flex flex-wrap items-center justify-between gap-3">
          {/* Role Selector */}
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-container">
            {SIMULATOR_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSwitchScenario(idx)}
                className={`px-3 py-1.5 rounded-md text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                  scenarioIndex === idx
                    ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {sc.roleTitle}
              </button>
            ))}
          </div>

          {/* Channel Mode Selector + Reset */}
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-container">
              <button
                type="button"
                onClick={() => {
                  setChannel('whatsapp');
                  setVoicePlaying(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                  channel === 'whatsapp'
                    ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-success" />
                <span>WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => setChannel('voice')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                  channel === 'voice'
                    ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <Mic className="w-3.5 h-3.5 text-light-primary" />
                <span>Voice AI (+2 hrs)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-light-outline-variant text-label-sm text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-lowest transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Main Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {channel === 'whatsapp' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Live WhatsApp Conversation */}
              <div className="lg:col-span-7 flex flex-col justify-between rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-light-outline-variant/60 pb-3 text-body-sm">
                  <span className="font-semibold text-light-on-surface">
                    {scenario.candidateName} · {scenario.locationLabel}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    Step {Math.min(answers.length + 1, scenario.questions.length)}/
                    {scenario.questions.length}
                  </span>
                </div>

                {/* Chat Transcript */}
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1 text-body-sm">
                  {/* Intro */}
                  <div className="rounded-lg bg-light-surface-container border border-light-outline-variant/60 px-3.5 py-2.5 text-light-on-surface max-w-[90%]">
                    {scenario.introMessage}
                  </div>
                  <div className="flex justify-end">
                    <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 text-light-on-surface">
                      Yes, go ahead.
                    </div>
                  </div>

                  {/* Answered Q&A pairs */}
                  {answers.map((ans, idx) => (
                    <React.Fragment key={scenario.questions[idx].id}>
                      <div className="rounded-lg bg-light-surface-container border border-light-outline-variant/60 px-3.5 py-2.5 text-light-on-surface max-w-[90%]">
                        {scenario.questions[idx].aiPrompt}
                      </div>
                      <div className="flex justify-end">
                        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant px-3.5 py-2 text-light-on-surface max-w-[85%]">
                          {ans.candidateReply}
                        </div>
                      </div>
                    </React.Fragment>
                  ))}

                  {/* Current active prompt or completion note */}
                  {!isWhatsAppComplete ? (
                    <div className="rounded-lg bg-light-surface-container border border-light-primary/35 px-3.5 py-2.5 text-light-on-surface max-w-[90%]">
                      {scenario.questions[currentQuestionIndex].aiPrompt}
                    </div>
                  ) : (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-light-on-surface max-w-[90%]">
                      Thanks {scenario.candidateName.split(' ')[0]}! All 4 checks are recorded for{' '}
                      {scenario.recruiterName}. We’ll keep you updated right here on WhatsApp.
                    </div>
                  )}
                </div>

                {/* Reply Picker */}
                <div className="pt-3 border-t border-light-outline-variant/70 space-y-2.5">
                  {!isWhatsAppComplete ? (
                    <>
                      <p className="text-label-sm text-light-on-surface-variant">
                        Choose a candidate reply to see how AI evaluates hygiene fit:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {scenario.questions[currentQuestionIndex].options.map((opt) => (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => handleSelectOption(opt)}
                            className="text-left rounded-lg border border-light-primary/30 bg-light-surface-container-lowest px-3.5 py-2.5 hover:bg-light-surface-container transition-colors"
                          >
                            <p className="text-label-sm text-light-primary">{opt.label}</p>
                            <p className="text-body-sm text-light-on-surface-variant line-clamp-1 mt-0.5">
                              “{opt.candidateReply}”
                            </p>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-body-sm text-success font-medium flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        <span>WhatsApp screening complete</span>
                      </span>
                      <button
                        type="button"
                        onClick={handlePushCandidate}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cobalt-hero text-on-cobalt-hero text-label-sm hover:bg-cobalt-deep transition-colors"
                      >
                        <span>View on Decision Card</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Live Computed Evidence Card */}
              <div className="lg:col-span-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-mono-sm uppercase tracking-wider text-light-primary">
                      Live Evidence Output
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant">
                      Updates as candidate replies
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-headline-md text-light-on-surface tabular-nums">
                      {answers.length === 0 ? '-' : `${computedScore}%`}
                    </p>
                    <p className="text-xs text-light-on-surface-variant">AI score</p>
                  </div>
                </div>

                <div className="border-t border-light-outline-variant/80 divide-y divide-light-outline-variant/70 text-body-sm">
                  {scenario.questions.map((q, idx) => {
                    const ans = answers[idx];
                    return (
                      <div key={q.id} className="grid grid-cols-12 items-center py-2.5 gap-2">
                        <span className="col-span-4 text-light-on-surface-variant">{q.field}</span>
                        <span className="col-span-5 text-light-on-surface font-medium truncate">
                          {ans ? ans.fitValue : 'Awaiting reply'}
                        </span>
                        <span
                          className={`col-span-3 text-right font-semibold ${
                            !ans
                              ? 'text-light-outline'
                              : ans.status === 'Fits'
                                ? 'text-success'
                                : 'text-amber-700'
                          }`}
                        >
                          {ans ? ans.status : 'Pending'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {flagsCollected.length > 0 ? (
                  <div className="rounded-lg bg-amber-50 border border-amber-200/80 p-3.5 space-y-1">
                    <p className="text-label-sm text-light-on-surface">Flag to check</p>
                    <p className="text-body-sm text-light-on-surface-variant">
                      {flagsCollected[0]}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/70 p-3.5 space-y-1">
                    <p className="text-label-sm text-light-on-surface">AI flags &amp; sentiment</p>
                    <p className="text-body-sm text-light-on-surface-variant">
                      {answers.length === 0
                        ? 'Select replies on the left to watch flags and fit score populate.'
                        : 'No hiring risk flags detected so far · Positive engagement.'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Voice AI Follow-Up Walkthrough Mode */
            <div className="space-y-6">
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (voiceStep >= scenario.voiceScript.length) {
                        setVoiceStep(1);
                        setVoicePlaying(true);
                      } else {
                        setVoicePlaying((p) => !p);
                      }
                    }}
                    className="w-11 h-11 rounded-full bg-cobalt-hero text-on-cobalt-hero flex items-center justify-center hover:bg-cobalt-deep transition-colors shrink-0"
                    aria-label={voicePlaying ? 'Pause Voice AI call' : 'Play Voice AI call'}
                  >
                    {voicePlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>

                  <div>
                    <p className="font-headline text-title-md text-light-on-surface">
                      Voice AI Follow-Up · {scenario.candidateName}
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant">
                      Auto-triggered 2 hours after unanswered WhatsApp · 9 AM – 7 PM window
                    </p>
                  </div>
                </div>

                {/* Live Waveform */}
                <div className="flex items-center gap-1 px-4 py-2 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/70 self-start sm:self-center">
                  {SIM_WAVEFORM_HEIGHTS.map((heightClass, idx) => (
                    <span
                      key={idx}
                      style={voicePlaying ? { animationDelay: `${(idx % 6) * 0.11}s` } : undefined}
                      className={`w-0.5 rounded-full ${heightClass} ${
                        voicePlaying ? 'bg-light-primary waveform-bar-active' : 'bg-light-primary/45'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Timed Transcript Steps */}
              <div className="space-y-3">
                {scenario.voiceScript.slice(0, voiceStep).map((line, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-light-surface-container-low border border-light-outline-variant/80 p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="font-mono text-mono-sm text-light-primary tabular-nums pt-0.5 shrink-0">
                        {line.timestamp}
                      </span>
                      <div className="space-y-1">
                        <p className="text-label-sm text-light-on-surface">{line.speaker}</p>
                        <p className="text-body-sm text-light-on-surface-variant">{line.text}</p>
                      </div>
                    </div>
                    {line.checkCaptured && (
                      <span className="inline-flex items-center gap-1.5 text-label-sm text-success shrink-0 sm:pt-0.5">
                        <Check className="w-3.5 h-3.5" />
                        <span>{line.checkCaptured}</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Voice Stepper Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-light-outline-variant/70">
                <span className="text-body-sm text-light-on-surface-variant flex items-center gap-1.5 tabular-nums">
                  <Clock className="w-4 h-4 text-light-primary" />
                  <span>
                    Showing {voiceStep} of {scenario.voiceScript.length} call turns
                  </span>
                </span>

                <div className="flex items-center gap-3">
                  {voiceStep < scenario.voiceScript.length && (
                    <button
                      type="button"
                      onClick={() => setVoiceStep((prev) => prev + 1)}
                      className="px-4 py-2 rounded-full border border-light-outline-variant text-label-sm text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                    >
                      Next Turn
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handlePushCandidate}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cobalt-hero text-on-cobalt-hero text-label-sm hover:bg-cobalt-deep transition-colors"
                  >
                    <span>View Verified Card</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
