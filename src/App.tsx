import { useEffect, useState } from 'react';
import {
  AgentInfo,
  BuyerFocus,
  EvidenceCandidate,
  INITIAL_EVIDENCE_CANDIDATES,
  RecruiterDecision,
} from './data/recruiterData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OutcomeCardsSection } from './components/OutcomeCardsSection';
import { PlatformProductTour } from './components/PlatformProductTour';
import { WorkflowSection } from './components/WorkflowSection';
import { DecisionPointsSection } from './components/DecisionPointsSection';
import { CandidateJourneySection } from './components/CandidateJourneySection';
import { PlatformSection } from './components/PlatformSection';
import { AudienceSection } from './components/AudienceSection';
import { ProofSection } from './components/ProofSection';
import { FaqSection } from './components/FaqSection';
import { DemoSection, DemoSubmission } from './components/DemoSection';
import { Footer } from './components/Footer';
import { AgentDetailModal } from './components/AgentDetailModal';
import { ScreeningFormModal } from './components/ScreeningFormModal';
import { ScreeningSimulatorModal } from './components/ScreeningSimulatorModal';
import { initAnalytics, trackEvent } from './utils/analytics';

const EVIDENCE_STORAGE_KEY = '3xposts_evidence_candidates_v2';
const DEMO_STORAGE_KEY = '3xposts_last_demo_v2';

function loadEvidenceCandidates(): EvidenceCandidate[] {
  try {
    const raw = window.localStorage.getItem(EVIDENCE_STORAGE_KEY);
    if (!raw) return INITIAL_EVIDENCE_CANDIDATES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_EVIDENCE_CANDIDATES;
  } catch {
    return INITIAL_EVIDENCE_CANDIDATES;
  }
}

function loadLastDemo(): DemoSubmission | null {
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DemoSubmission;
  } catch {
    return null;
  }
}

export default function App() {
  const [selectedAgent, setSelectedAgent] = useState<AgentInfo | null>(null);
  const [screeningModalOpen, setScreeningModalOpen] = useState(false);
  const [simulatorOpen, setSimulatorOpen] = useState(false);
  const [buyerFocus, setBuyerFocus] = useState<BuyerFocus>('all');
  // Start from the defaults so the pre-rendered HTML and the first client render match;
  // saved browser state is loaded after hydration.
  const [evidenceCandidates, setEvidenceCandidates] = useState<EvidenceCandidate[]>(
    INITIAL_EVIDENCE_CANDIDATES
  );
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>(
    INITIAL_EVIDENCE_CANDIDATES[0].id
  );
  const [lastDemo, setLastDemo] = useState<DemoSubmission | null>(null);
  const [storageLoaded, setStorageLoaded] = useState(false);

  useEffect(() => {
    initAnalytics();
    const saved = loadEvidenceCandidates();
    setEvidenceCandidates(saved);
    setSelectedCandidateId(saved[0]?.id ?? INITIAL_EVIDENCE_CANDIDATES[0].id);
    setLastDemo(loadLastDemo());
    setStorageLoaded(true);
  }, []);

  useEffect(() => {
    if (!storageLoaded) return;
    try {
      window.localStorage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify(evidenceCandidates));
    } catch {
      // Ignore storage quota errors
    }
  }, [evidenceCandidates, storageLoaded]);

  const handleOpenSimulator = (source: string) => {
    setSimulatorOpen(true);
    trackEvent('simulator_opened', { source });
  };

  const handleOpenScreeningForm = () => {
    setScreeningModalOpen(true);
    trackEvent('screening_form_opened', { source: 'workflow_email_fallback' });
  };

  const handleAddEvidenceCandidate = (candidate: EvidenceCandidate) => {
    setEvidenceCandidates((prev) => [candidate, ...prev.slice(0, 4)]);
    setSelectedCandidateId(candidate.id);
    trackEvent('candidate_screened_preview', { channel: candidate.screenedVia, score: candidate.aiScore });
  };

  const handleSetRecruiterDecision = (candidateId: string, decision: RecruiterDecision) => {
    setEvidenceCandidates((prev) =>
      prev.map((cand) =>
        cand.id === candidateId ? { ...cand, recruiterDecision: decision } : cand
      )
    );
    if (decision) {
      trackEvent('candidate_decision_clicked', { decision });
    }
  };

  const handleDemoSubmit = (submission: DemoSubmission) => {
    setLastDemo(submission);
    trackEvent('demo_form_submitted', {
      team_type: submission.teamType,
      monthly_volume: submission.monthlyVolume,
    });
    try {
      window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(submission));
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      {/* Persistent Sticky Cobalt Glass Navbar with Scroll-Spy */}
      <Header />

      <main className="flex-1 flex flex-col">
        {/* 1. Apple-Inspired Cobalt Hero */}
        <HeroSection onOpenSimulator={() => handleOpenSimulator('hero')} />

        {/* 2. Four Overlapping 3XPosts Outcome Cards */}
        <OutcomeCardsSection onSelectAgent={setSelectedAgent} />

        {/* 3. Full-Width Interactive 6-Feature Product Tour */}
        <PlatformProductTour onOpenSimulator={() => handleOpenSimulator('product_tour')} />

        {/* 4. Campaign Workflow Section (Outreach & Screening + Simulator Trigger) */}
        <WorkflowSection
          onOpenScreeningForm={handleOpenScreeningForm}
          onOpenSimulator={() => handleOpenSimulator('workflow')}
        />

        {/* 5. Three Decision Points Before a CV Goes Out */}
        <DecisionPointsSection
          candidates={evidenceCandidates}
          selectedCandidateId={selectedCandidateId}
          onSelectCandidate={setSelectedCandidateId}
          onSetDecision={handleSetRecruiterDecision}
        />

        {/* 6. Candidate Engagement Journey with Animated Play Walkthrough */}
        <CandidateJourneySection />

        {/* 7. The Platform Behind the Workflow (Job Hub + 6 Modules) */}
        <PlatformSection />

        {/* 7. Built for Agencies & Enterprise Hiring Teams (Buyer Lens Control) */}
        <AudienceSection buyerFocus={buyerFocus} onChangeFocus={setBuyerFocus} />

        {/* 8. Agency Outcome Metrics & Buyer Testimonials (Synced with Buyer Lens) */}
        <ProofSection buyerFocus={buyerFocus} onResetFocus={() => setBuyerFocus('all')} />

        {/* 9. Common Questions FAQ */}
        <FaqSection />

        {/* 10. Book a 20-Min Demo & Custom Quote (Synced with Buyer Lens) */}
        <DemoSection
          buyerFocus={buyerFocus}
          onSyncBuyerFocus={setBuyerFocus}
          lastSubmission={lastDemo}
          onSubmitDemo={handleDemoSubmit}
        />
      </main>

      <Footer />

      {/* Interactive Modals */}
      <AgentDetailModal agent={selectedAgent} onClose={() => setSelectedAgent(null)} />
      <ScreeningFormModal
        isOpen={screeningModalOpen}
        onClose={() => setScreeningModalOpen(false)}
        onSubmitCandidate={handleAddEvidenceCandidate}
      />
      <ScreeningSimulatorModal
        isOpen={simulatorOpen}
        onClose={() => setSimulatorOpen(false)}
        onPushToDecisionCard={handleAddEvidenceCandidate}
      />
    </div>
  );
}
