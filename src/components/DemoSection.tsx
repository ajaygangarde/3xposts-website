import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { BuyerFocus, DEMO_TIME_SLOTS } from '../data/recruiterData';
import { Reveal } from './Reveal';

export interface DemoSubmission {
  id: string;
  fullName: string;
  workEmail: string;
  company: string;
  teamType: 'Recruitment Agency' | 'Enterprise Hiring Team';
  monthlyVolume: string;
  preferredSlot: string;
  submittedAt: string;
}

interface DemoSectionProps {
  buyerFocus: BuyerFocus;
  onSyncBuyerFocus: (focus: BuyerFocus) => void;
  lastSubmission: DemoSubmission | null;
  onSubmitDemo: (submission: DemoSubmission) => void;
}

export const DemoSection: React.FC<DemoSectionProps> = ({
  buyerFocus,
  onSyncBuyerFocus,
  lastSubmission,
  onSubmitDemo,
}) => {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamType, setTeamType] = useState<'Recruitment Agency' | 'Enterprise Hiring Team'>(
    buyerFocus === 'enterprise' ? 'Enterprise Hiring Team' : 'Recruitment Agency'
  );
  const [monthlyVolume, setMonthlyVolume] = useState('300 – 1,000 candidates');
  const [preferredSlot, setPreferredSlot] = useState(DEMO_TIME_SLOTS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(Boolean(lastSubmission));
  // Honeypot: hidden from people, filled in by bots; the API drops requests that have it.
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (buyerFocus === 'agency') {
      setTeamType('Recruitment Agency');
    } else if (buyerFocus === 'enterprise') {
      setTeamType('Enterprise Hiring Team');
    }
  }, [buyerFocus]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!workEmail.trim()) {
      nextErrors.workEmail = 'Please enter your work email.';
    } else if (!emailPattern.test(workEmail.trim())) {
      nextErrors.workEmail = 'Please enter a valid email address.';
    }
    if (!company.trim()) {
      nextErrors.company = 'Please enter your company or agency name.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    const submission: DemoSubmission = {
      id: `demo-${Date.now()}`,
      fullName: fullName.trim(),
      workEmail: workEmail.trim(),
      company: company.trim(),
      teamType,
      monthlyVolume,
      preferredSlot,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const endpointUrl = import.meta.env.VITE_DEMO_WEBHOOK_URL?.trim();
    setSubmitError('');

    if (endpointUrl) {
      setIsSubmitting(true);
      try {
        const res = await fetch(endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...submission,
            source: '3xposts.ai',
            submittedAtIso: new Date().toISOString(),
            website: honeypotRef.current?.value ?? '',
          }),
        });
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`);
        }
      } catch {
        setSubmitError(
          'Could not send your request right now. Please try again or email admin@3xposts.ai.'
        );
        setIsSubmitting(false);
        return;
      } finally {
        setIsSubmitting(false);
      }
    }

    onSubmitDemo(submission);
    setShowSuccess(true);
    setErrors({});
  };

  const tailoredNote =
    teamType === 'Enterprise Hiring Team'
      ? 'Configured for branded enterprise TA teams & multi-location hiring.'
      : 'Configured for multi-client agency mandates & Agency Intelligence.';

  return (
    <section id="demo" className="scroll-mt-20 bg-light-surface py-16 lg:py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="rounded-xl bg-gradient-to-br from-cobalt-deep via-cobalt-hero to-cobalt-glow text-on-cobalt-hero overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between gap-10">
                <div className="space-y-5">
                  <p className="font-mono text-mono-sm uppercase tracking-widest text-mint-accent">
                    Book a 20-Min Demo &amp; Quote
                  </p>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-cobalt-hero text-balance">
                    See 3XPosts.ai screen your next role live.
                  </h2>
                  <p className="text-body-md text-on-cobalt-hero/85 text-pretty">
                    Bring one active job description. We’ll walk through WhatsApp, Voice AI, and
                    Job Hub on your real criteria - and share a tailored quote for your monthly
                    volume.
                  </p>
                </div>

                <div className="space-y-4 border-t border-white/15 pt-6 text-body-sm text-on-cobalt-hero/85">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-mint-accent mt-0.5 shrink-0" />
                    <span>Live walkthrough of a 3-channel screening campaign</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-mint-accent mt-0.5 shrink-0" />
                    <span>Voice AI call proof &amp; three-decision-point evidence card</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-mint-accent mt-0.5 shrink-0" />
                    <span>Custom pricing quote matched to your seats and volume</span>
                  </div>
                </div>
              </div>

              {/* Right Form Column */}
              <div className="lg:col-span-7 bg-light-surface-container-lowest text-light-on-surface p-8 lg:p-12">
                {showSuccess && lastSubmission ? (
                  <div className="h-full flex flex-col justify-center items-start space-y-6 py-4">
                    <div className="w-12 h-12 rounded-xl bg-success-container text-success flex items-center justify-center">
                      <CalendarCheck className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        Demo &amp; quote requested for {lastSubmission.fullName}
                      </h3>
                      <p className="text-body-md text-light-on-surface-variant text-pretty max-w-lg">
                        We’ve reserved{' '}
                        <strong className="text-light-on-surface font-semibold">
                          {lastSubmission.preferredSlot}
                        </strong>{' '}
                        for{' '}
                        <strong className="text-light-on-surface font-semibold">
                          {lastSubmission.company}
                        </strong>{' '}
                        ({lastSubmission.teamType} · {lastSubmission.monthlyVolume}). Your
                        calendar invite and tailored pricing overview will be sent to{' '}
                        {lastSubmission.workEmail}.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setShowSuccess(false);
                        setFullName('');
                        setWorkEmail('');
                        setCompany('');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-light-outline-variant text-label-sm text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                    >
                      Book another slot
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                      <label htmlFor="demo-website">Website</label>
                      <input ref={honeypotRef} id="demo-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-name"
                          className="block text-label-sm text-light-on-surface"
                        >
                          Full Name
                        </label>
                        <input
                          id="demo-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                          }}
                          placeholder="Neha Sharma"
                          className={`w-full px-3.5 py-2.5 rounded-lg border text-body-sm bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline focus:outline-none ${
                            errors.fullName
                              ? 'border-light-error'
                              : 'border-light-outline-variant focus:border-light-primary'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="text-xs text-light-error">{errors.fullName}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-email"
                          className="block text-label-sm text-light-on-surface"
                        >
                          Work Email
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          value={workEmail}
                          onChange={(e) => {
                            setWorkEmail(e.target.value);
                            if (errors.workEmail)
                              setErrors((prev) => ({ ...prev, workEmail: '' }));
                          }}
                          placeholder="neha@company.com"
                          className={`w-full px-3.5 py-2.5 rounded-lg border text-body-sm bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline focus:outline-none ${
                            errors.workEmail
                              ? 'border-light-error'
                              : 'border-light-outline-variant focus:border-light-primary'
                          }`}
                        />
                        {errors.workEmail && (
                          <p className="text-xs text-light-error">{errors.workEmail}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-company"
                          className="block text-label-sm text-light-on-surface"
                        >
                          Company or Agency
                        </label>
                        <input
                          id="demo-company"
                          type="text"
                          value={company}
                          onChange={(e) => {
                            setCompany(e.target.value);
                            if (errors.company) setErrors((prev) => ({ ...prev, company: '' }));
                          }}
                          placeholder="Northstar Talent Partners"
                          className={`w-full px-3.5 py-2.5 rounded-lg border text-body-sm bg-light-surface-container-low text-light-on-surface placeholder:text-light-outline focus:outline-none ${
                            errors.company
                              ? 'border-light-error'
                              : 'border-light-outline-variant focus:border-light-primary'
                          }`}
                        />
                        {errors.company && (
                          <p className="text-xs text-light-error">{errors.company}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-team-type"
                          className="block text-label-sm text-light-on-surface"
                        >
                          Team Type
                        </label>
                        <select
                          id="demo-team-type"
                          value={teamType}
                          onChange={(e) => {
                            const val = e.target.value as
                              | 'Recruitment Agency'
                              | 'Enterprise Hiring Team';
                            setTeamType(val);
                            onSyncBuyerFocus(
                              val === 'Enterprise Hiring Team' ? 'enterprise' : 'agency'
                            );
                          }}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant text-body-sm bg-light-surface-container-low text-light-on-surface focus:border-light-primary focus:outline-none"
                        >
                          <option value="Recruitment Agency">Recruitment Agency</option>
                          <option value="Enterprise Hiring Team">Enterprise Hiring Team</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-volume"
                          className="block text-label-sm text-light-on-surface"
                        >
                          Monthly Screening Volume
                        </label>
                        <select
                          id="demo-volume"
                          value={monthlyVolume}
                          onChange={(e) => setMonthlyVolume(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant text-body-sm bg-light-surface-container-low text-light-on-surface focus:border-light-primary focus:outline-none"
                        >
                          <option value="Under 300 candidates">Under 300 candidates</option>
                          <option value="300 – 1,000 candidates">300 – 1,000 candidates</option>
                          <option value="1,000 – 5,000 candidates">1,000 – 5,000 candidates</option>
                          <option value="5,000+ candidates">5,000+ candidates</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-slot"
                          className="block text-label-sm text-light-on-surface"
                        >
                          Preferred Slot
                        </label>
                        <select
                          id="demo-slot"
                          value={preferredSlot}
                          onChange={(e) => setPreferredSlot(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-light-outline-variant text-body-sm bg-light-surface-container-low text-light-on-surface focus:border-light-primary focus:outline-none"
                        >
                          {DEMO_TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {submitError && (
                      <p role="alert" className="text-xs text-light-error">
                        {submitError}
                      </p>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-body-sm text-light-on-surface-variant">{tailoredNote}</p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cobalt-hero text-on-cobalt-hero font-title text-label-lg hover:bg-cobalt-deep disabled:opacity-65 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{isSubmitting ? 'Sending Request...' : 'Book Demo & Get Quote'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
