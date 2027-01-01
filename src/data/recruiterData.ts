export type AgentId = 'screening' | 'sourcing' | 'pipeline' | 'digest';
export type BuyerFocus = 'all' | 'agency' | 'enterprise';

export interface AgentInfo {
  id: AgentId;
  name: string;
  tagline: string;
  description: string;
  primaryChannel: string;
  turnaround: string;
  capabilities: string[];
  sampleOutputLabel: string;
  sampleOutputDetail: string;
}

export const AGENTS: AgentInfo[] = [
  {
    id: 'screening',
    name: 'Screening Agent',
    tagline: 'Multi-channel hygiene verification',
    description:
      'AI voice and WhatsApp outreach verifies experience, location, notice period, and salary fit before you call.',
    primaryChannel: 'WhatsApp · Voice AI · Email',
    turnaround: 'Under 2 hrs average',
    capabilities: [
      'Runs structured 3-to-5 question hygiene checks in natural conversation',
      'Automatically falls back from WhatsApp to Voice AI after 2 hours',
      'Sends an async email screening form when voice calls go unanswered',
      'Attaches audio transcript and verified answers to every candidate card',
    ],
    sampleOutputLabel: 'Sample Check Outcome',
    sampleOutputDetail:
      'Rohan Kulkarni · 86% AI score (5 years, Pune, 30-day notice, salary within budget).',
  },
  {
    id: 'sourcing',
    name: 'Sourcing Agent',
    tagline: 'AI + human talent discovery',
    description:
      'Hybrid AI + human talent search surfaces vetted silver-medalists and passive candidates by true skill fit.',
    primaryChannel: 'X-Ray Search · Talent Pool',
    turnaround: 'Same-day shortlist',
    capabilities: [
      'Ranks public profiles against Role DNA and searches your existing talent pool',
      'Re-engages past finalists and silver-medalists already inside your database',
      'Evaluates portfolios and career history beyond simple keyword overlap',
      'Pairs automated sourcing sweeps with recruiter curation before outreach',
    ],
    sampleOutputLabel: 'Sample Batch Delivered',
    sampleOutputDetail:
      '18 passive Full Stack engineers ranked for Pune hybrid role; 11 confirmed interest on first wave.',
  },
  {
    id: 'pipeline',
    name: 'Pipeline Agent',
    tagline: 'Zero-friction stage progression',
    description:
      'Automated workflows keep every stage, interview slot, and recruiter handoff organized in one view.',
    primaryChannel: 'WhatsApp · Voice AI · Pipeline',
    turnaround: 'Real-time updates',
    capabilities: [
      'Tracks every candidate from application to joining with three decision points on one card',
      'Automatically sends Interview Prep Kits and mock interview links on stage changes',
      'Confirms interview attendance via Voice AI before the scheduled round',
      'Keeps candidates updated at every stage so they do not chase recruiters',
    ],
    sampleOutputLabel: 'Sample Stage Trigger',
    sampleOutputDetail:
      'CV submitted to client · Interview Prep Kit sent automatically on WhatsApp.',
  },
  {
    id: 'digest',
    name: 'Daily Digest Agent',
    tagline: 'Agency intelligence & daily focus',
    description:
      'Real-time analytics, call proof, and hygiene flags surface each recruiter’s top hiring priorities daily.',
    primaryChannel: 'Agency Intelligence · Trackers',
    turnaround: '8:30 AM daily',
    capabilities: [
      'One consolidated report on how clients, recruiters, and open positions perform',
      'Flags hiring risks, job-change patterns, and positive sentiment signals early',
      'Provides downloadable hiring funnel, interview, and client trackers',
      'Highlights which clients and positions need immediate recruiter attention',
    ],
    sampleOutputLabel: 'Sample Morning Brief',
    sampleOutputDetail:
      '4 screened candidates ready for CV submission · 2 interviews tomorrow confirmed by Voice AI.',
  },
];

export type DecisionPointKey = 'score' | 'hygiene' | 'flags';

export interface DecisionPointItem {
  key: DecisionPointKey;
  title: string;
  description: string;
}

export const DECISION_POINTS: DecisionPointItem[] = [
  {
    key: 'score',
    title: 'AI score',
    description: 'How closely the resume matches the role, with the reasons behind it.',
  },
  {
    key: 'hygiene',
    title: 'Hygiene fit data',
    description:
      'Answers collected automatically on WhatsApp, voice or the form, checked against the role.',
  },
  {
    key: 'flags',
    title: 'AI flags and sentiment',
    description:
      'Points the AI engine thinks need a second look, and how keen the candidate sounded.',
  },
];

export interface ScoreFactor {
  label: string;
  score: number;
  note: string;
}

export interface EvidenceFitRow {
  label: string;
  value: string;
  status: 'Fits' | 'Review';
}

export type RecruiterDecision = 'approved' | 'hold' | null;

export interface EvidenceCandidate {
  id: string;
  name: string;
  role: string;
  screenedVia: string;
  aiScore: number;
  scoreReason: string;
  scoreBreakdown: ScoreFactor[];
  hygieneRows: EvidenceFitRow[];
  flagTitle: string;
  flagDetail: string;
  sentimentTitle: string;
  sentimentDetail: string;
  recruiterDecision?: RecruiterDecision;
  isExample?: boolean;
}

export const INITIAL_EVIDENCE_CANDIDATES: EvidenceCandidate[] = [
  {
    id: 'rohan-kulkarni',
    name: 'Rohan Kulkarni',
    role: 'Senior Full Stack Developer',
    screenedVia: 'Screened on WhatsApp',
    aiScore: 86,
    scoreReason:
      'Strong overlap with React, Node.js, and system ownership; minor gap on AWS multi-region architecture.',
    scoreBreakdown: [
      { label: 'React & TypeScript depth', score: 94, note: '5 yrs production frontend architecture' },
      { label: 'Node.js & API design', score: 88, note: 'Owned core microservices at scale' },
      { label: 'Cloud & AWS infrastructure', score: 72, note: 'Single-region AWS, limited multi-region' },
      { label: 'Role progression & ownership', score: 84, note: 'Led 4-person sprint pod' },
    ],
    hygieneRows: [
      { label: 'Experience', value: '5 years', status: 'Fits' },
      { label: 'Location', value: 'Pune', status: 'Fits' },
      { label: 'Notice', value: '30 days', status: 'Fits' },
      { label: 'Salary', value: 'Within budget', status: 'Fits' },
    ],
    flagTitle: 'Flag to check',
    flagDetail: 'Two job changes in 18 months',
    sentimentTitle: 'Sentiment: positive',
    sentimentDetail: 'Asked when interviews begin',
    recruiterDecision: null,
    isExample: true,
  },
  {
    id: 'ananya-desai',
    name: 'Ananya Desai',
    role: 'Senior Full Stack Developer',
    screenedVia: 'Screened on Voice AI',
    aiScore: 92,
    scoreReason:
      'Direct SaaS architecture experience across TypeScript, PostgreSQL, and CI/CD pipelines.',
    scoreBreakdown: [
      { label: 'React & TypeScript depth', score: 96, note: 'Staff-level UI architecture' },
      { label: 'PostgreSQL & backend APIs', score: 92, note: 'High-throughput fintech ledger' },
      { label: 'CI/CD & DevOps readiness', score: 89, note: 'Managed Kubernetes releases' },
      { label: 'Domain relevance', score: 91, note: 'B2B SaaS workflow platforms' },
    ],
    hygieneRows: [
      { label: 'Experience', value: '6.5 years', status: 'Fits' },
      { label: 'Location', value: 'Pune (Baner)', status: 'Fits' },
      { label: 'Notice', value: '15 days', status: 'Fits' },
      { label: 'Salary', value: 'Within budget', status: 'Fits' },
    ],
    flagTitle: 'Flag to check',
    flagDetail: 'Prefers hybrid 2–3 days per week',
    sentimentTitle: 'Sentiment: positive',
    sentimentDetail: 'Confirmed immediate interview availability',
    recruiterDecision: null,
    isExample: true,
  },
  {
    id: 'vikram-joshi',
    name: 'Vikram Joshi',
    role: 'Backend Platform Engineer',
    screenedVia: 'Screened via Email form',
    aiScore: 78,
    scoreReason:
      'Solid Go and microservice scaling track record; limited direct frontend exposure.',
    scoreBreakdown: [
      { label: 'Go & distributed systems', score: 91, note: 'Built high-QPS event queues' },
      { label: 'Database & query tuning', score: 84, note: 'PostgreSQL & Redis cluster ops' },
      { label: 'Frontend & React overlap', score: 54, note: 'Internal admin tooling only' },
      { label: 'Notice & onboarding fit', score: 74, note: '60-day notice requires check' },
    ],
    hygieneRows: [
      { label: 'Experience', value: '4.5 years', status: 'Fits' },
      { label: 'Location', value: 'Mumbai (relocating)', status: 'Fits' },
      { label: 'Notice', value: '60 days', status: 'Review' },
      { label: 'Salary', value: 'Within budget', status: 'Fits' },
    ],
    flagTitle: 'Flag to check',
    flagDetail: '60-day notice - check buyout option',
    sentimentTitle: 'Sentiment: positive',
    sentimentDetail: 'Completed async form within 12 minutes',
    recruiterDecision: null,
    isExample: true,
  },
];

export interface SimulatorStepOption {
  label: string;
  candidateReply: string;
  fitLabel: string;
  fitValue: string;
  status: 'Fits' | 'Review';
  scoreDelta: number;
  flagNote?: string;
}

export interface SimulatorQuestion {
  id: string;
  field: 'Experience' | 'Location' | 'Notice' | 'Salary';
  aiPrompt: string;
  options: SimulatorStepOption[];
}

export interface SimulatorRoleScenario {
  id: string;
  roleTitle: string;
  locationLabel: string;
  recruiterName: string;
  candidateName: string;
  introMessage: string;
  questions: SimulatorQuestion[];
  voiceScript: Array<{
    timestamp: string;
    speaker: 'Voice AI' | 'Candidate';
    text: string;
    checkCaptured?: string;
  }>;
}

export const SIMULATOR_SCENARIOS: SimulatorRoleScenario[] = [
  {
    id: 'fullstack-pune',
    roleTitle: 'Senior Full Stack Developer',
    locationLabel: 'Pune · Hybrid',
    recruiterName: 'Neha',
    candidateName: 'Rohan Kulkarni',
    introMessage:
      'Hi Rohan, I’m the AI assistant for Neha at 3XPosts. Can I ask 4 quick hygiene questions about the Senior Full Stack Developer role in Pune?',
    questions: [
      {
        id: 'exp',
        field: 'Experience',
        aiPrompt: 'How many years of hands-on React and Node.js production experience do you have?',
        options: [
          {
            label: '5+ years (Fits)',
            candidateReply: 'I have 5.5 years building React and Node.js systems in production.',
            fitLabel: 'Experience',
            fitValue: '5.5 years',
            status: 'Fits',
            scoreDelta: 12,
          },
          {
            label: '2.5 years (Borderline)',
            candidateReply: 'Around 2.5 years, mostly focused on frontend React.',
            fitLabel: 'Experience',
            fitValue: '2.5 years',
            status: 'Review',
            scoreDelta: 4,
            flagNote: 'Below 4-year backend ownership threshold',
          },
        ],
      },
      {
        id: 'loc',
        field: 'Location',
        aiPrompt: 'This role is hybrid 3 days a week in Pune. Does that work for you?',
        options: [
          {
            label: 'Live in Pune (Fits)',
            candidateReply: 'Yes, I live in Pune so 3 days a week hybrid works easily.',
            fitLabel: 'Location',
            fitValue: 'Pune (Local)',
            status: 'Fits',
            scoreDelta: 10,
          },
          {
            label: 'Needs relocation (Review)',
            candidateReply: 'I am in Hyderabad currently, would need 4 weeks to relocate.',
            fitLabel: 'Location',
            fitValue: 'Relocating to Pune',
            status: 'Review',
            scoreDelta: 5,
            flagNote: 'Requires relocation logistics from Hyderabad',
          },
        ],
      },
      {
        id: 'notice',
        field: 'Notice',
        aiPrompt: 'What is your current notice period?',
        options: [
          {
            label: '30 days (Fits)',
            candidateReply: 'My official notice period is 30 days.',
            fitLabel: 'Notice',
            fitValue: '30 days',
            status: 'Fits',
            scoreDelta: 10,
          },
          {
            label: '90 days (Review)',
            candidateReply: '90 days officially, though buyout might be possible.',
            fitLabel: 'Notice',
            fitValue: '90 days (Buyout TBD)',
            status: 'Review',
            scoreDelta: 3,
            flagNote: '90-day notice exceeds 45-day client target',
          },
        ],
      },
      {
        id: 'salary',
        field: 'Salary',
        aiPrompt: 'Is your target compensation within the ₹22–28 LPA budget for this position?',
        options: [
          {
            label: 'Within budget (Fits)',
            candidateReply: 'Yes, I am targeting ₹25 LPA which fits the range. When do interviews start?',
            fitLabel: 'Salary',
            fitValue: 'Within budget (₹25 LPA)',
            status: 'Fits',
            scoreDelta: 10,
          },
          {
            label: 'Above budget (Review)',
            candidateReply: 'I am expecting closer to ₹32 LPA fixed.',
            fitLabel: 'Salary',
            fitValue: 'Above budget (₹32 LPA)',
            status: 'Review',
            scoreDelta: 2,
            flagNote: 'Salary ask is 14% above client ceiling',
          },
        ],
      },
    ],
    voiceScript: [
      {
        timestamp: '0:04',
        speaker: 'Voice AI',
        text: 'Hello Rohan, calling as the AI assistant for Neha at 3XPosts about the Senior Full Stack Developer role. Is now a good time for 2 minutes?',
      },
      {
        timestamp: '0:13',
        speaker: 'Candidate',
        text: 'Yes, two minutes is fine - go ahead.',
        checkCaptured: 'Consent & positive tone captured',
      },
      {
        timestamp: '0:21',
        speaker: 'Voice AI',
        text: 'Great. Could you confirm if you are open to working hybrid in Pune and your current notice period?',
      },
      {
        timestamp: '0:32',
        speaker: 'Candidate',
        text: 'I live in Pune, so hybrid is easy, and my notice period is 30 days.',
        checkCaptured: 'Location: Fits · Notice: 30 days (Fits)',
      },
      {
        timestamp: '0:41',
        speaker: 'Voice AI',
        text: 'Thank you, Rohan. I’m passing your verified summary to Neha today and will update you on WhatsApp.',
        checkCaptured: 'Evidence card ready for recruiter review',
      },
    ],
  },
  {
    id: 'enterprise-ae-blr',
    roleTitle: 'Enterprise Account Executive',
    locationLabel: 'Bengaluru · Field + Hybrid',
    recruiterName: 'Arjun',
    candidateName: 'Meera Nair',
    introMessage:
      'Hi Meera, I’m the AI assistant for Arjun at 3XPosts. Can we verify 4 quick details for the Enterprise AE role in Bengaluru?',
    questions: [
      {
        id: 'exp',
        field: 'Experience',
        aiPrompt: 'Have you closed enterprise B2B deals above ₹40L annual contract value in the last 3 years?',
        options: [
          {
            label: '6 yrs Enterprise B2B (Fits)',
            candidateReply: 'Yes, 6 years in enterprise SaaS with average deal sizes of ₹50L to ₹75L ACV.',
            fitLabel: 'Experience',
            fitValue: '6 years (₹50L–75L ACV)',
            status: 'Fits',
            scoreDelta: 12,
          },
          {
            label: 'SMB deals only (Review)',
            candidateReply: 'Mostly mid-market accounts around ₹12L to ₹18L ACV so far.',
            fitLabel: 'Experience',
            fitValue: 'Mid-market (₹15L ACV)',
            status: 'Review',
            scoreDelta: 4,
            flagNote: 'No verified ₹40L+ enterprise closing history',
          },
        ],
      },
      {
        id: 'loc',
        field: 'Location',
        aiPrompt: 'Are you based in Bengaluru and comfortable with regional client travel?',
        options: [
          {
            label: 'Bengaluru based (Fits)',
            candidateReply: 'Yes, based in Indiranagar and travel 2–3 times a month already.',
            fitLabel: 'Location',
            fitValue: 'Bengaluru (Fits)',
            status: 'Fits',
            scoreDelta: 10,
          },
          {
            label: 'Remote only (Review)',
            candidateReply: 'Prefer remote inside sales with minimal travel.',
            fitLabel: 'Location',
            fitValue: 'Remote preference',
            status: 'Review',
            scoreDelta: 4,
            flagNote: 'Role requires in-person enterprise meetings',
          },
        ],
      },
      {
        id: 'notice',
        field: 'Notice',
        aiPrompt: 'How soon could you join if selected?',
        options: [
          {
            label: '15–30 days (Fits)',
            candidateReply: 'I can join in 30 days - no active buyout blockers.',
            fitLabel: 'Notice',
            fitValue: '30 days',
            status: 'Fits',
            scoreDelta: 10,
          },
          {
            label: '60+ days (Review)',
            candidateReply: 'My current notice period is 60 days.',
            fitLabel: 'Notice',
            fitValue: '60 days',
            status: 'Review',
            scoreDelta: 5,
            flagNote: 'Check quarterly quota handoff timing',
          },
        ],
      },
      {
        id: 'salary',
        field: 'Salary',
        aiPrompt: 'Does an OTE structure of ₹32–40 LPA align with your expectations?',
        options: [
          {
            label: 'Aligned (Fits)',
            candidateReply: 'Yes, ₹36 LPA OTE aligns well. Happy to speak with Arjun this week.',
            fitLabel: 'Salary',
            fitValue: 'Within budget (₹36 LPA OTE)',
            status: 'Fits',
            scoreDelta: 10,
          },
          {
            label: 'Higher fixed needed (Review)',
            candidateReply: 'I need ₹42 LPA fixed before variable.',
            fitLabel: 'Salary',
            fitValue: 'Above budget',
            status: 'Review',
            scoreDelta: 2,
            flagNote: 'Base salary expectation exceeds approved band',
          },
        ],
      },
    ],
    voiceScript: [
      {
        timestamp: '0:05',
        speaker: 'Voice AI',
        text: 'Hello Meera, calling as the AI assistant for Arjun at 3XPosts regarding the Enterprise Account Executive role in Bengaluru. Do you have 2 minutes?',
      },
      {
        timestamp: '0:14',
        speaker: 'Candidate',
        text: 'Sure, I saw the WhatsApp message earlier - happy to talk now.',
        checkCaptured: 'Follow-up call connected (+2 hrs fallback)',
      },
      {
        timestamp: '0:23',
        speaker: 'Voice AI',
        text: 'Quick check: what is your current CTC, typical annual deal size, and is a 30-day notice feasible?',
      },
      {
        timestamp: '0:35',
        speaker: 'Candidate',
        text: 'My current CTC is ₹28 LPA, I close ₹50L to ₹75L ACV across BFSI accounts, and yes, 30 days notice works.',
        checkCaptured: 'Experience & CTC: Fits · Notice: 30 days (Fits)',
      },
      {
        timestamp: '0:44',
        speaker: 'Voice AI',
        text: 'Wonderful. Arjun will review your verified card shortly and share the Job Hub brief before your call.',
        checkCaptured: 'Evidence card queued for recruiter sign-off',
      },
    ],
  },
];

export interface JourneyStage {
  id: string;
  stageNumber: string;
  title: string;
  description: string;
  channel: 'WhatsApp' | 'Voice AI call';
  message: string;
}

export const CANDIDATE_JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'cv-submitted',
    stageNumber: '01',
    title: 'CV submitted',
    description:
      'The candidate gets the job description and an Interview Prep Kit with key skills, priorities and likely questions.',
    channel: 'WhatsApp',
    message:
      'Your CV is with the client. Here is the job description and your Interview Prep Kit with key skills and likely questions.',
  },
  {
    id: 'shortlisted',
    stageNumber: '02',
    title: 'Shortlisted',
    description:
      'A mock interview link arrives before the real one. They answer aloud and get feedback on each round.',
    channel: 'WhatsApp',
    message:
      'Good news, you are shortlisted. Use this mock interview link to practice aloud and get instant round-by-round feedback.',
  },
  {
    id: 'before-interview',
    stageNumber: '03',
    title: 'Before the interview',
    description:
      'Automated follow-ups confirm the time and catch problems while there is still time to act.',
    channel: 'Voice AI call',
    message: 'Your interview is tomorrow at 11 am. Can you still make it?',
  },
  {
    id: 'at-every-stage',
    stageNumber: '04',
    title: 'At every stage',
    description:
      'Regular status updates tell candidates where they stand, so they do not have to chase your recruiter.',
    channel: 'WhatsApp',
    message:
      'The client is reviewing your interview feedback. We will share the next step as soon as they confirm.',
  },
];

export interface JobHubPillar {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
}

export const JOB_HUB_PILLARS: JobHubPillar[] = [
  {
    id: 'role-dna',
    title: 'Role DNA',
    subtitle: 'Success profile, hiring risks and the questions to ask',
    detail:
      'Distills the JD into non-negotiable skills, typical failure modes in past hires, and sharp probing questions for first calls.',
  },
  {
    id: 'company-dna',
    title: 'Company DNA',
    subtitle: 'What the client stands for, and why a candidate would join',
    detail:
      'Captures team culture, growth trajectory, and real differentiators so recruiters pitch the opportunity with conviction.',
  },
  {
    id: 'recruiter-brief',
    title: 'Recruiter brief',
    subtitle: 'The role in plain words, ready before the first call',
    detail:
      'A one-page plain-English brief covering team context, compensation range, and key selling points before outreach starts.',
  },
];

export interface PlatformModule {
  id: string;
  title: string;
  description: string;
}

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'campaigns',
    title: 'Campaigns',
    description:
      'WhatsApp, Voice AI and email outreach with delivery status, transcripts and completion rate.',
  },
  {
    id: 'pipeline',
    title: 'Pipeline',
    description:
      'Every candidate from application to joining, with the three decision points on one card.',
  },
  {
    id: 'candidate-engagement',
    title: 'Candidate Engagement',
    description:
      'Interview Prep Kit, mock interviews, status updates and follow-ups, sent as each stage changes.',
  },
  {
    id: 'agency-intelligence',
    title: 'Agency Intelligence',
    description: 'One report on how clients, recruiters and positions are performing.',
  },
  {
    id: 'reports-analytics',
    title: 'Reports and analytics',
    description:
      'Hiring funnel, recruiter, interview and client trackers to download and share.',
  },
  {
    id: 'xray-talent-pool',
    title: 'X-Ray Search and Talent Pool',
    description:
      'Rank public profiles against the role, and search the candidates you already have.',
  },
];

export interface AudienceGroup {
  id: string;
  title: string;
  lead: string;
  points: string[];
}

export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    id: 'agencies',
    title: 'Recruitment agencies',
    lead: 'Work more client positions with the team you have.',
    points: [
      'Screen applicants for several clients at once',
      'Send CVs with hygiene data your client can trust',
      'Send better-prepared candidates to client interviews',
      'See which clients and positions need attention',
    ],
  },
  {
    id: 'enterprises',
    title: 'Enterprises',
    lead: "Give every applicant a prompt first conversation, in your company's name.",
    points: [
      'Handle high application volumes across locations',
      'Ask the same screening questions of every candidate',
      'Give hiring managers a shortlist with its reasons',
      'Keep every candidate updated, which protects your employer brand',
    ],
  },
];

export interface OutcomeMetric {
  value: string;
  label: string;
  context: string;
}

export const OUTCOME_METRICS: OutcomeMetric[] = [
  {
    value: '3.1×',
    label: 'Screened shortlists per recruiter',
    context: 'Measured weekly across 90-day agency rollouts',
  },
  {
    value: '68%',
    label: 'Candidate screening completion',
    context: 'Combined WhatsApp, 2-hr Voice AI, and Email fallback',
  },
  {
    value: '42%',
    label: 'Fewer client interview no-shows',
    context: 'With automated Voice AI pre-interview confirmations',
  },
  {
    value: '< 4 hrs',
    label: 'Application to verified evidence card',
    context: 'Median turnaround during 9 AM – 7 PM calling hours',
  },
];

export interface BuyerTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  segment: 'Recruitment Agency' | 'Enterprise TA';
  impact: string;
}

export const BUYER_TESTIMONIALS: BuyerTestimonial[] = [
  {
    id: 'crestline',
    quote:
      'Before 3XPosts, our recruiters spent half the week chasing basic notice-period and salary checks across 14 open client mandates. Now every CV goes out with verified hygiene data and call proof, and our client shortlist acceptance rate jumped within the first month.',
    author: 'Siddharth Deshpande',
    role: 'Managing Partner',
    organization: 'Crestline Staffing Solutions',
    segment: 'Recruitment Agency',
    impact: '2.8× faster CV submission across multi-client mandates',
  },
  {
    id: 'finstack',
    quote:
      'High-volume engineering drives used to leave hundreds of applicants waiting for a callback. With WhatsApp screening and automated stage updates in our company name, hiring managers receive structured shortlists with clear reasons and our candidate drop-off fell sharply.',
    author: 'Kavita Menon',
    role: 'VP of Talent Acquisition',
    organization: 'FinStack Technologies',
    segment: 'Enterprise TA',
    impact: '100% of applicants screened within 4 hours of applying',
  },
  {
    id: 'vertex',
    quote:
      'The Interview Prep Kit and pre-interview Voice AI check-ins solved our biggest leak - late reschedules and under-prepared candidates. Clients immediately noticed the difference in first-round interview quality.',
    author: 'Pranav Kulkarni',
    role: 'Delivery Lead, Technology Hiring',
    organization: 'Vertex Search Partners',
    segment: 'Recruitment Agency',
    impact: '42% drop in interview no-shows in 60 days',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'replace-ats',
    question: 'Do we have to replace our ATS?',
    answer:
      'No. Start with 3XPosts for outreach and screening, and keep your current system in place.',
  },
  {
    id: 'ai-disclosure',
    question: 'Will candidates know they are talking to an AI?',
    answer:
      'Yes. Every WhatsApp message and Voice AI call introduces itself clearly as the AI assistant for your recruiter and company, so candidates know who is reaching out and why.',
  },
  {
    id: 'voice-ai-timing',
    question: 'When does Voice AI call a candidate?',
    answer:
      'Voice AI automatically follows up only if a candidate has not replied on WhatsApp within 2 hours, and calls are strictly placed inside configured daytime calling hours (9 AM – 7 PM).',
  },
  {
    id: 'who-decides',
    question: 'Who decides which candidates move forward?',
    answer:
      'Your recruiter always makes the decision. 3XPosts gathers the AI score, hygiene fit data, flags, and sentiment onto one card - no CV is submitted or rejected without human sign-off.',
  },
  {
    id: 'candidate-receives',
    question: 'What does the candidate receive?',
    answer:
      'Once their CV is submitted, candidates receive the job description and an Interview Prep Kit. When shortlisted, they get an AI mock interview link with feedback, plus pre-interview confirmations and stage updates.',
  },
  {
    id: 'pricing-work',
    question: 'How does pricing work?',
    answer:
      'Pricing is tailored to your monthly screening volume, recruiter seats, and whether you run agency multi-client workflows or enterprise branded outreach. Book a 20-minute demo and we will share an exact quote after reviewing your role volume.',
  },
];

export const DEMO_TIME_SLOTS = [
  'Tomorrow · 10:30 AM IST',
  'Tomorrow · 3:00 PM IST',
  'Thursday · 11:00 AM IST',
  'Friday · 2:30 PM IST',
];
