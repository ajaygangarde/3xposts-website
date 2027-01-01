import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

interface NavLinkItem {
  label: string;
  href: string;
  sectionIds: string[];
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#top', sectionIds: ['top'] },
  { label: 'Solutions', href: '#solutions', sectionIds: ['solutions', 'product-tour'] },
  { label: 'Workflow', href: '#workflow', sectionIds: ['workflow', 'intelligence', 'journey'] },
  { label: 'Platform', href: '#platform', sectionIds: ['platform', 'teams', 'proof'] },
  { label: 'FAQ', href: '#faq', sectionIds: ['faq', 'demo'] },
];

const OBSERVED_SECTION_IDS = [
  'top',
  'solutions',
  'product-tour',
  'workflow',
  'intelligence',
  'journey',
  'platform',
  'teams',
  'proof',
  'faq',
  'demo',
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('top');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);

      const scrollOffset = window.scrollY + 140;
      let current = 'top';
      for (const id of OBSERVED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }
      setActiveSectionId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-cobalt-deep/92 backdrop-blur-md border-b border-white/12 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a href="#top" className="flex items-center shrink-0" aria-label="3XPosts.ai Home">
          <Logo className="h-7 md:h-8 w-auto block" />
        </a>

        {/* Zone 2: Navigation Links with Active Section Indicator */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-label-lg text-on-cobalt-hero/80"
        >
          {NAV_LINKS.map((link) => {
            const isActive = link.sectionIds.includes(activeSectionId);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-on-cobalt-hero ${
                  isActive ? 'text-on-cobalt-hero' : ''
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-mint-accent transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#demo"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full text-label-lg transition-colors whitespace-nowrap shrink-0 ${
              isScrolled
                ? 'bg-light-surface-container-lowest text-cobalt-deep hover:bg-light-surface-container-low'
                : 'border border-on-cobalt-hero/35 bg-light-surface-container-lowest/10 text-on-cobalt-hero hover:bg-light-surface-container-lowest hover:text-cobalt-deep'
            }`}
          >
            Book a Demo
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-on-cobalt-hero/30 bg-light-surface-container-lowest/10 text-on-cobalt-hero hover:bg-light-surface-container-lowest/20 transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-4 right-4 rounded-xl bg-cobalt-deep border border-white/15 shadow-2xl p-5 flex flex-col gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = link.sectionIds.includes(activeSectionId);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2.5 px-3 rounded-lg text-label-lg transition-colors flex items-center justify-between ${
                  isActive
                    ? 'bg-white/12 text-on-cobalt-hero'
                    : 'text-on-cobalt-hero/85 hover:text-on-cobalt-hero hover:bg-white/10'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="text-xs font-mono text-mint-accent">Active</span>}
              </a>
            );
          })}
          <a
            href="#demo"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-light-surface-container-lowest text-cobalt-deep font-title text-label-lg"
          >
            Book a Demo
          </a>
        </div>
      )}
    </header>
  );
};
