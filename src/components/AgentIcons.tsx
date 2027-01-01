import React from 'react';

export const ScreeningAgentIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <rect x="10" y="14" width="32" height="24" rx="6" fill="#EFF3FF" stroke="#003BAE" strokeWidth="2" />
    <path d="M18 26h16M18 31h10" stroke="#003BAE" strokeWidth="2" strokeLinecap="round" />
    <rect x="26" y="28" width="28" height="22" rx="6" fill="#FFFFFF" stroke="#68CB9A" strokeWidth="2" />
    <path d="M35 39v-4M40 42v-10M45 40v-6" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const SourcingAgentIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <rect x="12" y="14" width="28" height="34" rx="6" fill="#EFF3FF" stroke="#003BAE" strokeWidth="2" />
    <circle cx="26" cy="26" r="5" fill="#FFFFFF" stroke="#003BAE" strokeWidth="2" />
    <path d="M18 39c1.8-3.5 4.8-5 8-5s6.2 1.5 8 5" stroke="#003BAE" strokeWidth="2" strokeLinecap="round" />
    <circle cx="43" cy="40" r="10" fill="#FFFFFF" stroke="#68CB9A" strokeWidth="2.2" />
    <path d="M50 47l5 5" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const PipelineAgentIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <rect x="10" y="16" width="12" height="32" rx="4" fill="#EFF3FF" stroke="#003BAE" strokeWidth="2" />
    <rect x="26" y="12" width="12" height="36" rx="4" fill="#FFFFFF" stroke="#003BAE" strokeWidth="2" />
    <rect x="42" y="20" width="12" height="28" rx="4" fill="#DCFCE7" stroke="#15803D" strokeWidth="2" />
    <circle cx="32" cy="24" r="2.5" fill="#003BAE" />
    <circle cx="48" cy="30" r="2.5" fill="#15803D" />
  </svg>
);

export const DigestAgentIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <rect x="12" y="16" width="40" height="32" rx="8" fill="#EFF3FF" stroke="#003BAE" strokeWidth="2" />
    <path
      d="M32 22l2.4 5.6L40 30l-5.6 2.4L32 38l-2.4-5.6L24 30l5.6-2.4L32 22z"
      fill="#68CB9A"
      stroke="#15803D"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M22 42h20" stroke="#003BAE" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
