import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Check,
  Download,
  MessageSquare,
  PhoneCall,
  Search,
  Sparkles,
  Upload,
} from 'lucide-react';

export interface CarouselSlideMeta {
  id: string;
  indexLabel: string;
  shortTab: string;
  title: string;
  caption: string;
}

export const HERO_CAROUSEL_SLIDES: CarouselSlideMeta[] = [
  {
    id: 'recruiter-intelligence',
    indexLabel: '01',
    shortTab: 'Intelligence',
    title: 'Agentic Recruitment Intelligence',
    caption: 'Proactive daily priorities - idle top candidates, unbooked interviews, and pending invites.',
  },
  {
    id: 'agency-agenda',
    indexLabel: '02',
    shortTab: 'Agenda Agent',
    title: 'Agency Agenda Setting Agent',
    caption: 'One morning view of recruiter workloads, interviews to schedule, and call-ready agendas.',
  },
  {
    id: 'banner-studio',
    indexLabel: '03',
    shortTab: 'Banner Studio',
    title: 'Job Banner Studio',
    caption: 'Generate brand-consistent Square & Portrait hiring creatives for social posts in seconds.',
  },
  {
    id: 'nl-xray-search',
    indexLabel: '04',
    shortTab: 'NL & X-Ray',
    title: 'Natural Language & LinkedIn X-Ray Search',
    caption: 'Query your talent database in plain English and rank public LinkedIn profiles instantly.',
  },
  {
    id: 'detailed-analysis',
    indexLabel: '05',
    shortTab: 'Analytics',
    title: 'Detailed Analysis & Funnel Trackers',
    caption: 'Live hiring funnel conversion, channel response splits, and client-ready performance trackers.',
  },
  {
    id: 'quick-job-onboarding',
    indexLabel: '06',
    shortTab: 'Quick Post',
    title: 'Quick Job Post & Candidate Onboarding',
    caption: 'Turn any JD into a live role with automated WhatsApp screening on the application layer.',
  },
];

/* -------------------------------------------------------------------------- */
/* Slide 1: Agentic Recruitment Intelligence (Modeled on Screenshot 1)        */
/* -------------------------------------------------------------------------- */
export const SlideRecruiterIntelligence: React.FC<{ onOpenSimulator: () => void }> = ({
  onOpenSimulator,
}) => {
  return (
    <div className="space-y-3.5">
      {/* Compact Pipeline Stage Strip */}
      <div className="flex items-center gap-4 border-b border-light-outline-variant/70 pb-2 text-[11px] overflow-x-auto">
        <span className="font-semibold text-light-primary border-b-2 border-light-primary pb-1.5 -mb-[9px] whitespace-nowrap">
          New Applications <strong className="font-mono tabular-nums ml-0.5">47</strong>
        </span>
        <span className="text-light-on-surface-variant whitespace-nowrap">
          Reviewed <span className="font-mono tabular-nums">12</span>
        </span>
        <span className="text-light-on-surface-variant whitespace-nowrap">
          Shortlisted <span className="font-mono tabular-nums">5</span>
        </span>
        <span className="text-light-on-surface-variant whitespace-nowrap">
          Interviews <span className="font-mono tabular-nums">3</span>
        </span>
      </div>

      {/* Two-Column Recruiter Workspace */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
        {/* Left: Candidate Cards */}
        <div className="sm:col-span-7 space-y-2.5">
          {[
            {
              score: '84%',
              match: 'Good match',
              mustHaves: '5/6 must-haves',
              flag: '1 Flag · Low',
              name: 'Rohan Kulkarni',
              meta: '5.0 yrs · 30d notice · Pune',
              channel: 'Screened · WhatsApp',
            },
            {
              score: '82%',
              match: 'Good match',
              mustHaves: '5/6 must-haves',
              flag: null,
              name: 'Ananya Desai',
              meta: '6.2 yrs · Immediate · Pune',
              channel: 'Screened · Voice AI',
            },
          ].map((cand) => (
            <div
              key={cand.name}
              className="rounded-lg border border-light-outline-variant/85 bg-light-surface-container-lowest p-3 flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="shrink-0 w-14 text-left">
                  <p className="font-display text-lg font-bold text-success leading-none tabular-nums">
                    {cand.score}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-success mt-1">
                    {cand.match}
                  </p>
                  <p className="text-[10px] text-light-on-surface-variant mt-0.5 tabular-nums">
                    {cand.mustHaves}
                  </p>
                </div>

                <div className="min-w-0 border-l border-light-outline-variant/60 pl-3 space-y-0.5">
                  <p className="font-headline text-xs font-semibold text-light-on-surface truncate">
                    {cand.name}
                  </p>
                  <p className="text-[11px] text-light-on-surface-variant truncate">{cand.meta}</p>
                  <p className="text-[11px] text-success font-medium">{cand.channel}</p>
                  {cand.flag && (
                    <p className="text-[10px] text-amber-700 font-medium">{cand.flag}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onOpenSimulator}
                  className="px-2.5 py-1 rounded-md bg-cobalt-deep text-on-cobalt-deep text-[10px] font-semibold hover:bg-cobalt-hero transition-colors"
                >
                  Review
                </button>
                <span className="px-2.5 py-1 rounded-md border border-emerald-200 bg-emerald-50/70 text-success text-[10px] font-semibold text-center">
                  WhatsApp
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Proactive Recruiter Intelligence Sidebar */}
        <div className="sm:col-span-5 rounded-lg border border-light-outline-variant/85 bg-light-surface-container-low/80 p-3 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between border-b border-light-outline-variant/70 pb-2">
            <span className="font-headline text-xs font-semibold text-light-on-surface">
              Needs your attention
            </span>
            <span className="font-mono text-[11px] font-semibold text-light-primary tabular-nums">
              3
            </span>
          </div>

          <div className="space-y-2 text-[11px]">
            <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/70 p-2.5 space-y-0.5">
              <p className="font-semibold text-light-on-surface">Interview to schedule</p>
              <p className="text-light-on-surface-variant leading-snug">
                Shortlisted · 1 candidate waiting for slot
              </p>
              <p className="text-light-primary font-semibold pt-0.5">Schedule interview →</p>
            </div>

            <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/70 p-2.5 space-y-0.5">
              <p className="font-semibold text-light-on-surface">Good candidate idle</p>
              <p className="text-light-on-surface-variant leading-snug">
                Scored 72+, untouched for 2+ days (9)
              </p>
              <p className="text-light-primary font-semibold pt-0.5">Review 9 candidates →</p>
            </div>

            <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/70 p-2.5 space-y-0.5">
              <p className="font-semibold text-light-on-surface">Screening invite pending</p>
              <p className="text-light-on-surface-variant leading-snug">
                8 eligible applicants waiting for outreach
              </p>
              <p className="text-light-primary font-semibold pt-0.5">Prepare 8 invites →</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 2: Agency Agenda Setting Agent (Modeled on Screenshot 2)             */
/* -------------------------------------------------------------------------- */
export const SlideAgencyAgenda: React.FC = () => {
  const [focusedRecruiter, setFocusedRecruiter] = useState<string | null>(null);

  const recruiters = [
    { name: 'Neha Sharma', jobs: 42, toSchedule: 21, attention: 14, note: '21 shortlisted profiles need client interview slots today.' },
    { name: 'Arjun Patel', jobs: 28, toSchedule: 8, attention: 9, note: '3 senior candidates awaiting offer confirmation.' },
    { name: 'Sakshi Deshmukh', jobs: 16, toSchedule: 5, attention: 3, note: 'All active roles screened within 4-hour SLA.' },
  ];

  return (
    <div className="space-y-3.5">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-headline text-sm font-semibold text-light-on-surface">
            Today’s team agenda
          </p>
          <p className="text-[11px] text-light-on-surface-variant">
            Start a call to open a recruiter’s agenda and what needs attention
          </p>
        </div>
        <span className="font-mono text-[11px] text-light-primary tabular-nums shrink-0">
          Live Standup View
        </span>
      </div>

      {/* 5-Counter Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { label: 'Interviews Today', value: '6', highlight: false },
          { label: 'Interviews Tomorrow', value: '9', highlight: false },
          { label: 'To Schedule', value: '34', highlight: true },
          { label: 'Joining', value: '3', highlight: false },
          { label: 'Offers', value: '4', highlight: false },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`rounded-lg border px-2.5 py-2 flex flex-col justify-between ${
              stat.highlight
                ? 'bg-light-surface-container border-light-primary/35'
                : 'bg-light-surface-container-low border-light-outline-variant/80'
            }`}
          >
            <p
              className={`font-display text-base font-bold tabular-nums leading-tight ${
                stat.highlight ? 'text-light-primary' : 'text-light-on-surface'
              }`}
            >
              {stat.value}
            </p>
            <p className="text-[10px] leading-tight uppercase tracking-wide text-light-on-surface-variant mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Recruiter Workload Table */}
      <div className="rounded-lg border border-light-outline-variant/85 bg-light-surface-container-lowest overflow-hidden">
        <div className="grid grid-cols-12 px-3 py-2 bg-light-surface-container-low border-b border-light-outline-variant/70 text-[10px] font-mono uppercase tracking-wider text-light-on-surface-variant">
          <span className="col-span-4">Recruiter</span>
          <span className="col-span-2 text-right">Jobs</span>
          <span className="col-span-2 text-right">Schedule</span>
          <span className="col-span-2 text-right">Attention</span>
          <span className="col-span-2 text-right">Action</span>
        </div>

        <div className="divide-y divide-light-outline-variant/60 text-xs">
          {recruiters.map((rec) => {
            const isOpen = focusedRecruiter === rec.name;
            return (
              <div key={rec.name}>
                <div className="grid grid-cols-12 items-center px-3 py-2.5">
                  <span className="col-span-4 font-semibold text-light-on-surface truncate">
                    {rec.name}
                  </span>
                  <span className="col-span-2 text-right font-mono text-light-on-surface-variant tabular-nums">
                    {rec.jobs}
                  </span>
                  <span className="col-span-2 text-right font-mono font-semibold text-light-on-surface tabular-nums">
                    {rec.toSchedule}
                  </span>
                  <span className="col-span-2 text-right font-mono font-semibold text-amber-700 tabular-nums">
                    {rec.attention}
                  </span>
                  <div className="col-span-2 text-right">
                    <button
                      type="button"
                      onClick={() => setFocusedRecruiter(isOpen ? null : rec.name)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-light-primary hover:text-cobalt-deep transition-colors whitespace-nowrap"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>{isOpen ? 'Close' : 'Start call'}</span>
                    </button>
                  </div>
                </div>
                {isOpen && (
                  <div className="px-3 pb-2.5 pt-0.5 text-[11px] text-light-on-surface-variant bg-light-surface-container/50">
                    <strong className="text-light-on-surface">Agenda brief:</strong> {rec.note}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 3: Job Banner Studio (Modeled on Screenshot 3, 3XPosts Branded)      */
/* -------------------------------------------------------------------------- */
export const SlideBannerStudio: React.FC = () => {
  const [template, setTemplate] = useState<'modern' | 'cobalt' | 'editorial'>('modern');
  const [format, setFormat] = useState<'square' | 'portrait'>('portrait');

  const bannerStyles: Record<'modern' | 'cobalt' | 'editorial', string> = {
    modern: 'bg-gradient-to-br from-[#061425] via-cobalt-deep to-[#102F6B] text-white',
    cobalt: 'bg-gradient-to-br from-cobalt-hero via-light-primary-container to-cobalt-deep text-white',
    editorial: 'bg-gradient-to-br from-[#F8FAFF] to-[#E6EEFF] text-light-on-surface border border-light-outline-variant',
  };

  const isLightBanner = template === 'editorial';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
      {/* Left Studio Controls */}
      <div className="sm:col-span-5 rounded-lg border border-light-outline-variant/85 bg-light-surface-container-low/75 p-3.5 flex flex-col justify-between gap-3">
        <div className="space-y-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-light-primary">
              Job Banner Studio
            </p>
            <p className="font-headline text-xs font-semibold text-light-on-surface mt-0.5">
              AI Engineer · 4–7 Years
            </p>
            <p className="text-[11px] text-light-on-surface-variant">Bengaluru · Hyderabad</p>
          </div>

          {/* Template Picker */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-mono uppercase tracking-wider text-light-on-surface-variant">
              Creative Template
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'modern', label: 'Tech Dark' },
                  { id: 'cobalt', label: 'Cobalt' },
                  { id: 'editorial', label: 'Editorial' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTemplate(item.id)}
                  className={`py-1.5 px-2 rounded-md text-[11px] font-semibold border transition-colors ${
                    template === item.id
                      ? 'bg-light-surface-container-lowest border-light-primary text-light-primary shadow-xs'
                      : 'bg-light-surface-container-lowest/70 border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Output Format */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-mono uppercase tracking-wider text-light-on-surface-variant">
              Output Format
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setFormat('square')}
                className={`py-1.5 px-2 rounded-md text-[11px] font-semibold border transition-colors ${
                  format === 'square'
                    ? 'bg-cobalt-hero text-white border-cobalt-hero'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                Square 1:1
              </button>
              <button
                type="button"
                onClick={() => setFormat('portrait')}
                className={`py-1.5 px-2 rounded-md text-[11px] font-semibold border transition-colors ${
                  format === 'portrait'
                    ? 'bg-cobalt-hero text-white border-cobalt-hero'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant'
                }`}
              >
                Portrait 4:5
              </button>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-light-outline-variant/60 flex items-center justify-between text-[11px] text-light-on-surface-variant">
          <span>Unlimited template edits</span>
          <span className="inline-flex items-center gap-1 font-semibold text-light-primary">
            <Download className="w-3 h-3" />
            <span>Export</span>
          </span>
        </div>
      </div>

      {/* Right Live Branded Poster Preview */}
      <div className="sm:col-span-7 flex items-center justify-center rounded-lg bg-light-surface-container/60 border border-light-outline-variant/70 p-4">
        <div
          className={`w-full transition-all duration-300 rounded-xl p-5 shadow-lg flex flex-col justify-between gap-4 ${
            format === 'square' ? 'max-w-[260px] aspect-square' : 'max-w-[280px] min-h-[230px]'
          } ${bannerStyles[template]}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[10px] uppercase tracking-widest font-semibold ${
                isLightBanner ? 'text-light-primary' : 'text-mint-accent'
              }`}
            >
              We Are Hiring
            </span>
            <span
              className={`font-display text-xs font-extrabold tracking-tight ${
                isLightBanner ? 'text-cobalt-deep' : 'text-white'
              }`}
            >
              3XPosts.ai
            </span>
          </div>

          <div className="space-y-2">
            <h4 className="font-display text-xl font-bold leading-tight">AI Engineer</h4>
            <p
              className={`text-[11px] ${
                isLightBanner ? 'text-light-on-surface-variant' : 'text-white/80'
              }`}
            >
              4–7 Years · Remote or Hybrid · Bengaluru &amp; Hyderabad
            </p>
            <p
              className={`text-[11px] font-medium pt-1 ${
                isLightBanner ? 'text-light-primary' : 'text-dark-tertiary'
              }`}
            >
              Python · LLM APIs · Vector DBs · Agentic Workflows
            </p>
          </div>

          <div
            className={`pt-2.5 border-t flex items-center justify-between text-[11px] ${
              isLightBanner
                ? 'border-light-outline-variant text-light-on-surface'
                : 'border-white/15 text-white/90'
            }`}
          >
            <span>Instant apply via WhatsApp</span>
            <span className="font-mono font-semibold">3xposts.ai</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 4: Natural Language Database Search & LinkedIn X-Ray Sourcing        */
/* -------------------------------------------------------------------------- */
export const SlideNaturalLanguageSearch: React.FC = () => {
  const [sourceMode, setSourceMode] = useState<'db' | 'xray'>('db');
  const [queuedIds, setQueuedIds] = useState<string[]>(['c1']);

  const results =
    sourceMode === 'db'
      ? [
          {
            id: 'c1',
            name: 'Siddharth Rao',
            headline: 'Senior Full Stack · React, Node, Postgres · Pune',
            origin: 'Talent Pool · Past Finalist',
            score: '94%',
          },
          {
            id: 'c2',
            name: 'Priya Kulkarni',
            headline: 'Staff UI Engineer · TypeScript, GraphQL · Pune',
            origin: 'Talent Pool · 15d Notice',
            score: '90%',
          },
          {
            id: 'c3',
            name: 'Karan Mehta',
            headline: 'Backend Engineer · Node.js, AWS · Hybrid Pune',
            origin: 'Talent Pool · Screened 2m ago',
            score: '87%',
          },
        ]
      : [
          {
            id: 'x1',
            name: 'Aditi Joshi',
            headline: 'Lead Software Engineer · React / Node · Pune Area',
            origin: 'LinkedIn X-Ray · Public Profile',
            score: '92%',
          },
          {
            id: 'x2',
            name: 'Devendra Patil',
            headline: 'Full Stack Developer · SaaS Payments · Pune',
            origin: 'LinkedIn X-Ray · Public Profile',
            score: '88%',
          },
          {
            id: 'x3',
            name: 'Nikhil Verma',
            headline: 'Senior Product Engineer · TypeScript · Pune',
            origin: 'LinkedIn X-Ray · Public Profile',
            score: '85%',
          },
        ];

  const toggleQueue = (id: string) => {
    setQueuedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-3.5">
      {/* Natural Language Prompt Bar */}
      <div className="rounded-lg border border-light-primary/35 bg-light-surface-container-low p-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Search className="w-4 h-4 text-light-primary shrink-0" />
          <p className="text-xs font-medium text-light-on-surface truncate">
            “Senior React &amp; Node engineers in Pune, 4–7 yrs, notice under 30 days”
          </p>
        </div>
        <span className="font-mono text-[10px] text-light-primary uppercase tracking-wider shrink-0">
          Parsed
        </span>
      </div>

      {/* Source Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-container">
          <button
            type="button"
            onClick={() => setSourceMode('db')}
            className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors ${
              sourceMode === 'db'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Our Talent Database (142)
          </button>
          <button
            type="button"
            onClick={() => setSourceMode('xray')}
            className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors ${
              sourceMode === 'xray'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-xs'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            LinkedIn X-Ray Search
          </button>
        </div>

        <span className="text-[11px] text-light-on-surface-variant">
          Ranked against Role DNA
        </span>
      </div>

      {/* Ranked Candidates */}
      <div className="rounded-lg border border-light-outline-variant/85 bg-light-surface-container-lowest divide-y divide-light-outline-variant/60">
        {results.map((item) => {
          const isQueued = queuedIds.includes(item.id);
          return (
            <div key={item.id} className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-success tabular-nums">
                    {item.score}
                  </span>
                  <p className="font-headline text-xs font-semibold text-light-on-surface truncate">
                    {item.name}
                  </p>
                  <span className="text-[10px] text-light-on-surface-variant hidden sm:inline">
                    · {item.origin}
                  </span>
                </div>
                <p className="text-[11px] text-light-on-surface-variant truncate">
                  {item.headline}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleQueue(item.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isQueued
                    ? 'bg-emerald-50 text-success border border-emerald-200'
                    : 'bg-light-surface-container text-light-primary hover:bg-light-surface-container-high'
                }`}
              >
                {isQueued ? 'In Campaign ✓' : '+ Add to Campaign'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 5: Detailed Analysis & Funnel Trackers                               */
/* -------------------------------------------------------------------------- */
export const SlideDetailedAnalysis: React.FC = () => {
  const funnel = [
    { stage: 'Applied & Sourced', count: 142, width: '100%' },
    { stage: 'AI Hygiene Screened', count: 96, width: '68%' },
    { stage: 'Recruiter Shortlisted', count: 28, width: '36%' },
    { stage: 'Client Interviews', count: 11, width: '22%' },
    { stage: 'Offers Extended', count: 4, width: '12%' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
      {/* Left: Hiring Funnel Analysis */}
      <div className="sm:col-span-7 rounded-lg border border-light-outline-variant/85 bg-light-surface-container-lowest p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-light-primary" />
            <p className="font-headline text-xs font-semibold text-light-on-surface">
              Hiring Funnel Conversion
            </p>
          </div>
          <span className="font-mono text-[11px] text-light-on-surface-variant">Last 30 days</span>
        </div>

        <div className="space-y-2.5">
          {funnel.map((row) => (
            <div key={row.stage} className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-light-on-surface-variant">{row.stage}</span>
                <span className="font-mono font-semibold text-light-on-surface tabular-nums">
                  {row.count}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-light-surface-container overflow-hidden">
                <div
                  style={{ width: row.width }}
                  className="h-full rounded-full bg-gradient-to-r from-light-primary to-mint-accent"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Channel Mix & Exportable Client Trackers */}
      <div className="sm:col-span-5 flex flex-col justify-between gap-3">
        <div className="rounded-lg border border-light-outline-variant/85 bg-light-surface-container-low/80 p-3.5 space-y-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-light-primary">
            Channel Completion Split
          </p>
          <div className="divide-y divide-light-outline-variant/60 text-xs">
            <div className="flex items-center justify-between py-1.5">
              <span className="text-light-on-surface-variant">WhatsApp First</span>
              <span className="font-mono font-semibold text-success tabular-nums">54%</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-light-on-surface-variant">Voice AI (+2 hrs)</span>
              <span className="font-mono font-semibold text-light-primary tabular-nums">29%</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-light-on-surface-variant">Email Fallback</span>
              <span className="font-mono font-semibold text-light-on-surface tabular-nums">
                17%
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-light-outline-variant/85 bg-light-surface-container-lowest p-3.5 space-y-1.5">
          <p className="font-headline text-xs font-semibold text-light-on-surface">
            Shareable Client Trackers
          </p>
          <p className="text-[11px] text-light-on-surface-variant leading-snug">
            Export recruiter SLA, interview attendance, and funnel reports in one click.
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Slide 6: Quick Job Post Creation & Candidate Onboarding Layer              */
/* -------------------------------------------------------------------------- */
export const SlideQuickJobOnboarding: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
      {/* Left: Quick Job Creation */}
      <div className="sm:col-span-6 rounded-lg border border-light-outline-variant/85 bg-light-surface-container-low/80 p-4 flex flex-col justify-between gap-3">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-light-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>1 · Quick Job Post</span>
            </span>
            <span className="font-mono text-[10px] text-success font-semibold">45 sec setup</span>
          </div>

          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant/75 p-3 space-y-1.5">
            <div className="flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-light-primary shrink-0" />
              <p className="font-headline text-xs font-semibold text-light-on-surface">
                Senior Full Stack Developer
              </p>
            </div>
            <p className="text-[11px] text-light-on-surface-variant">
              Auto-extracted Role DNA, 5 must-have skills, and 4 hygiene screening questions.
            </p>
          </div>

          <div className="space-y-1.5 text-[11px]">
            {[
              'Role DNA & Recruiter brief generated',
              'WhatsApp + Voice AI cadence armed',
              'Branded application link published',
            ].map((step) => (
              <div key={step} className="flex items-center gap-2 text-light-on-surface">
                <Check className="w-3.5 h-3.5 text-success shrink-0" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Candidate Onboarding on Application Layer */}
      <div className="sm:col-span-6 rounded-lg border border-light-primary/30 bg-light-surface-container-lowest p-4 flex flex-col justify-between gap-3 shadow-xs">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-light-primary">
              2 · Application Layer
            </span>
            <span className="font-mono text-[10px] text-light-on-surface-variant">
              Zero login friction
            </span>
          </div>

          <div className="rounded-md border border-dashed border-light-primary/35 bg-light-surface-container-low p-3 text-center space-y-1">
            <Upload className="w-4 h-4 text-light-primary mx-auto" />
            <p className="text-xs font-semibold text-light-on-surface">Drop resume · 15-sec apply</p>
            <p className="text-[10px] text-light-on-surface-variant">
              Auto-parses profile &amp; triggers instant WhatsApp welcome
            </p>
          </div>

          <div className="rounded-md bg-emerald-50/85 border border-emerald-200/70 p-2.5 flex items-start gap-2 text-[11px]">
            <MessageSquare className="w-3.5 h-3.5 text-success mt-0.5 shrink-0" />
            <span className="text-light-on-surface leading-snug">
              Candidate onboarded instantly - hygiene check starts on WhatsApp within 30 seconds.
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-light-outline-variant/60 flex items-center justify-between text-[11px] font-semibold text-light-primary">
          <span>Every applicant gets an immediate response</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </div>
      </div>
    </div>
  );
};
