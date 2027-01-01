import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { AgentId, AgentInfo } from '../data/recruiterData';
import {
  DigestAgentIcon,
  PipelineAgentIcon,
  ScreeningAgentIcon,
  SourcingAgentIcon,
} from './AgentIcons';

interface AgentDetailModalProps {
  agent: AgentInfo | null;
  onClose: () => void;
}

const ICON_MAP: Record<AgentId, React.FC<{ className?: string }>> = {
  screening: ScreeningAgentIcon,
  sourcing: SourcingAgentIcon,
  pipeline: PipelineAgentIcon,
  digest: DigestAgentIcon,
};

export const AgentDetailModal: React.FC<AgentDetailModalProps> = ({ agent, onClose }) => {
  useEffect(() => {
    if (!agent) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [agent, onClose]);

  if (!agent) return null;

  const Icon = ICON_MAP[agent.id];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cobalt-deep/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="agent-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-lg bg-light-surface-container-low border border-light-outline-variant/70 flex items-center justify-center shrink-0">
                <Icon className="w-9 h-9" />
              </div>
              <div>
                <h3
                  id="agent-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {agent.name}
                </h3>
                <p className="text-body-sm text-light-on-surface-variant">{agent.tagline}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors shrink-0"
              aria-label="Close agent details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-body-md text-light-on-surface text-pretty">{agent.description}</p>

          {/* Quiet Metadata Strip */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 border-y border-light-outline-variant/70 text-body-sm text-light-on-surface-variant">
            <span>
              <strong className="text-light-on-surface font-semibold">Channels:</strong>{' '}
              {agent.primaryChannel}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="text-light-on-surface font-semibold">Turnaround:</strong>{' '}
              {agent.turnaround}
            </span>
          </div>

          {/* Capabilities */}
          <div className="space-y-3">
            <p className="font-mono text-mono-sm uppercase tracking-wider text-light-primary">
              What this agent handles
            </p>
            <ul className="space-y-2.5">
              {agent.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-body-sm text-light-on-surface">
                  <Check className="w-4 h-4 text-success mt-0.5 shrink-0" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample Output */}
          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/80 p-4 space-y-1">
            <p className="font-mono text-mono-sm text-light-primary">{agent.sampleOutputLabel}</p>
            <p className="text-body-sm text-light-on-surface">{agent.sampleOutputDetail}</p>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <a
              href="#intelligence"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-light-outline-variant text-label-sm text-light-on-surface hover:bg-light-surface-container-low transition-colors"
            >
              Inspect Evidence Card
            </a>
            <a
              href="#demo"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-cobalt-hero text-on-cobalt-hero text-label-sm hover:bg-cobalt-deep transition-colors"
            >
              <span>See Live Demo</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
