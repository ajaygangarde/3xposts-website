import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-cobalt-deep text-on-cobalt-deep">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-3">
          <a href="#top" className="inline-flex items-center" aria-label="3XPosts.ai Home">
            <Logo className="h-7 w-auto block" />
          </a>
          <p className="text-body-sm text-on-cobalt-deep/70 max-w-sm">
            Recruiter Intelligence Platform for staffing agencies and enterprise talent teams.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-8 gap-y-3 text-label-sm text-on-cobalt-deep/80"
        >
          <a href="#top" className="hover:text-on-cobalt-deep transition-colors">
            Home
          </a>
          <a href="#solutions" className="hover:text-on-cobalt-deep transition-colors">
            Solutions
          </a>
          <a href="#workflow" className="hover:text-on-cobalt-deep transition-colors">
            Workflow
          </a>
          <a href="#intelligence" className="hover:text-on-cobalt-deep transition-colors">
            Decision Points
          </a>
          <a href="#platform" className="hover:text-on-cobalt-deep transition-colors">
            Platform
          </a>
          <a href="#faq" className="hover:text-on-cobalt-deep transition-colors">
            FAQ
          </a>
          <a href="#demo" className="hover:text-on-cobalt-deep transition-colors">
            Book a Demo
          </a>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-body-sm text-on-cobalt-deep/60">
          <p>© {new Date().getFullYear()} 3XPosts.ai. All rights reserved.</p>
          <p>admin@3xposts.ai</p>
        </div>
      </div>
    </footer>
  );
};
