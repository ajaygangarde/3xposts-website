import React from 'react';
import { AGENTS, AgentId, AgentInfo } from '../data/recruiterData';
import {
  DigestAgentIcon,
  PipelineAgentIcon,
  ScreeningAgentIcon,
  SourcingAgentIcon,
} from './AgentIcons';

interface OutcomeCardsSectionProps {
  onSelectAgent: (agent: AgentInfo) => void;
}

const ICON_MAP: Record<AgentId, React.FC<{ className?: string }>> = {
  screening: ScreeningAgentIcon,
  sourcing: SourcingAgentIcon,
  pipeline: PipelineAgentIcon,
  digest: DigestAgentIcon,
};

export const OutcomeCardsSection: React.FC<OutcomeCardsSectionProps> = ({ onSelectAgent }) => {
  return (
    <section id="solutions" className="relative z-20 -mt-20 lg:-mt-28 px-6 lg:px-10 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {AGENTS.map((agent) => {
            const Icon = ICON_MAP[agent.id];
            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => onSelectAgent(agent)}
                className="group text-center rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/80 p-7 shadow-lg hover:shadow-xl flex flex-col items-center justify-start gap-5 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <div
                  className="w-16 h-16 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  <Icon className="w-10 h-10" />
                </div>
                <div className="space-y-2.5">
                  <h2 className="font-headline text-title-lg text-light-on-surface text-balance group-hover:text-light-primary transition-colors">
                    {agent.name}
                  </h2>
                  <p className="text-body-md text-light-on-surface-variant text-pretty">
                    {agent.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
