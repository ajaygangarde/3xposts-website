import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { EvidenceCandidate } from '../data/recruiterData';

interface ScreeningFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitCandidate: (candidate: EvidenceCandidate) => void;
}

export const ScreeningFormModal: React.FC<ScreeningFormModalProps> = ({
  isOpen,
  onClose,
  onSubmitCandidate,
}) => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Pune');
  const [experience, setExperience] = useState('5');
  const [noticePeriod, setNoticePeriod] = useState('30 days');
  const [salaryFit, setSalaryFit] = useState<'Within budget' | 'Above budget'>('Within budget');
  const [error, setError] = useState('');
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setError('');
      setSubmittedName(null);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const expNum = Number(experience);
    if (Number.isNaN(expNum) || expNum < 0 || expNum > 40) {
      setError('Please enter valid years of experience.');
      return;
    }

    const expFits = expNum >= 3;
    const locFits = location.trim().toLowerCase().includes('pune');
    const noticeFits = noticePeriod !== '60 days' && noticePeriod !== '90 days';
    const salaryFits = salaryFit === 'Within budget';

    const fitCount = [expFits, locFits, noticeFits, salaryFits].filter(Boolean).length;
    const aiScore = Math.min(96, Math.max(64, 62 + fitCount * 7 + (expNum >= 5 ? 4 : 0)));

    const flagDetail = !noticeFits
      ? `${noticePeriod} notice - confirm buyout flexibility`
      : !locFits
        ? `Currently in ${location.trim()} - verify relocation timeline`
        : !salaryFits
          ? 'Expected compensation slightly above target band'
          : 'No major risk flags detected on screening';

    const newCandidate: EvidenceCandidate = {
      id: `cand-${Date.now()}`,
      name: name.trim(),
      role: 'Senior Full Stack Developer',
      screenedVia: 'Screened via Email form',
      aiScore,
      scoreReason: `Scored ${aiScore}% based on ${expNum} years experience and ${fitCount}/4 hygiene checks verified via async form.`,
      scoreBreakdown: [
        {
          label: 'Experience & tenure match',
          score: expFits ? 92 : 68,
          note: `${expNum} yrs reported on screening form`,
        },
        {
          label: 'Location & commute fit',
          score: locFits ? 94 : 64,
          note: location.trim() || 'Location pending',
        },
        {
          label: 'Notice period readiness',
          score: noticeFits ? 90 : 62,
          note: noticePeriod,
        },
        {
          label: 'Compensation alignment',
          score: salaryFits ? 95 : 58,
          note: salaryFit,
        },
      ],
      hygieneRows: [
        {
          label: 'Experience',
          value: `${expNum} years`,
          status: expFits ? 'Fits' : 'Review',
        },
        {
          label: 'Location',
          value: location.trim() || 'Not specified',
          status: locFits ? 'Fits' : 'Review',
        },
        {
          label: 'Notice',
          value: noticePeriod,
          status: noticeFits ? 'Fits' : 'Review',
        },
        {
          label: 'Salary',
          value: salaryFit,
          status: salaryFits ? 'Fits' : 'Review',
        },
      ],
      flagTitle: 'Flag to check',
      flagDetail,
      sentimentTitle: 'Sentiment: positive',
      sentimentDetail: 'Completed async screening form promptly',
      recruiterDecision: null,
      isExample: false,
    };

    onSubmitCandidate(newCandidate);
    setSubmittedName(newCandidate.name);
    setError('');
    setName('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cobalt-deep/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="screening-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-mono-sm uppercase tracking-wider text-light-primary">
                Async Screening Form
              </p>
              <h3
                id="screening-modal-title"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Senior Full Stack Developer, Pune
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors shrink-0"
              aria-label="Close screening form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {submittedName ? (
            <div className="space-y-5 py-2">
              <div className="flex items-center gap-3 text-success">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <p className="font-headline text-title-lg text-light-on-surface">
                  Evidence card generated
                </p>
              </div>
              <p className="text-body-md text-light-on-surface-variant">
                <strong className="text-light-on-surface font-semibold">{submittedName}</strong>’s
                AI score and hygiene fit data are ready to inspect in the decision points preview.
              </p>
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmittedName(null)}
                  className="px-4 py-2.5 rounded-full border border-light-outline-variant text-label-sm text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  Submit Another
                </button>
                <a
                  href="#intelligence"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cobalt-hero text-on-cobalt-hero text-label-sm hover:bg-cobalt-deep transition-colors"
                >
                  <span>View Evidence Card</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="screen-name"
                  className="block text-label-sm text-light-on-surface"
                >
                  Candidate Name
                </label>
                <input
                  id="screen-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Priya Nair"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low text-body-sm text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="screen-location"
                    className="block text-label-sm text-light-on-surface"
                  >
                    Current Location
                  </label>
                  <input
                    id="screen-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="screen-exp"
                    className="block text-label-sm text-light-on-surface"
                  >
                    Years of Experience
                  </label>
                  <input
                    id="screen-exp"
                    type="number"
                    step="0.5"
                    min="0"
                    max="40"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low text-body-sm text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="screen-notice"
                    className="block text-label-sm text-light-on-surface"
                  >
                    Notice Period
                  </label>
                  <select
                    id="screen-notice"
                    value={noticePeriod}
                    onChange={(e) => setNoticePeriod(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option value="Immediate">Immediate</option>
                    <option value="15 days">15 days</option>
                    <option value="30 days">30 days</option>
                    <option value="60 days">60 days</option>
                    <option value="90 days">90 days</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="screen-salary"
                    className="block text-label-sm text-light-on-surface"
                  >
                    Salary Expectation
                  </label>
                  <select
                    id="screen-salary"
                    value={salaryFit}
                    onChange={(e) =>
                      setSalaryFit(e.target.value as 'Within budget' | 'Above budget')
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option value="Within budget">Within budget</option>
                    <option value="Above budget">Above budget</option>
                  </select>
                </div>
              </div>

              {error && <p className="text-xs text-light-error">{error}</p>}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-full border border-light-outline-variant text-label-sm text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-cobalt-hero text-on-cobalt-hero text-label-sm hover:bg-cobalt-deep transition-colors"
                >
                  <span>Submit Screening</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
