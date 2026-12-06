import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Experiments', href: '#experiments' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'About', href: '#about' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-bottle-green border-b border-forest-border">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        <a
          href="#home"
          className="flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion"
        >
          <span className="font-headline text-title-md text-bone tracking-tight whitespace-nowrap">
            ColorLab
          </span>
          <span className="font-mono text-label-sm text-muted-neutral uppercase whitespace-nowrap">
            The Art of JavaScript
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-bone hover:text-vermilion transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-panel"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center p-gutter-sm rounded-sm border border-forest-border bg-dark-green text-bone transition-colors duration-state-change ease-state-change hover:border-vermilion focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion cursor-pointer"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile Navigation"
          className="md:hidden bg-dark-green border-t border-forest-border px-page-margin py-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-md">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-lg text-bone hover:text-vermilion py-gutter-xs"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
