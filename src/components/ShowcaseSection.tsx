import { useState } from 'react';
import { SHOWCASE_MODULES } from '../data/experiments';

export function ShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeModule = SHOWCASE_MODULES[activeIndex];

  return (
    <section id="experiments" className="bg-bone text-bottle-green border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-stone-border pb-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm uppercase text-vermilion-deep tracking-widest">
              Internship Showcase • 3 Modules
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-bottle-green text-balance">
              The Experiments
            </h2>
          </div>
          <p className="font-body text-body-md text-ink-muted max-w-md text-pretty">
            Select a module to inspect its JavaScript mechanics, or jump directly to its interactive stage below.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch"
          role="tablist"
          aria-label="JavaScript Experiments Showcase"
        >
          {SHOWCASE_MODULES.map((mod, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="showcase-preview-panel"
                onClick={() => setActiveIndex(idx)}
                className={`h-full text-left bg-ivory rounded-DEFAULT p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ease-state-change cursor-pointer ${
                  isSelected
                    ? 'border-2 border-vermilion focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bottle-green'
                    : 'border border-stone-border hover:border-bottle-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion'
                }`}
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    className={`font-mono text-label-sm uppercase ${
                      isSelected ? 'text-vermilion-deep' : 'text-ink-muted'
                    }`}
                  >
                    {mod.label}
                  </span>
                  <h3 className="font-headline text-title-md text-bottle-green">
                    {mod.cardTitle}
                  </h3>
                  <p className="font-body text-body-md text-ink-muted text-pretty">
                    {mod.cardSummary}
                  </p>
                </div>
                <span className="font-mono text-label-sm uppercase text-bottle-green inline-flex items-center gap-gutter-xs">
                  <span>Inspect Module</span>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="showcase-preview-panel"
          role="tabpanel"
          className="bg-dark-green text-bone border border-forest-border rounded-DEFAULT p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center"
        >
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm uppercase text-muted-neutral">
              {activeModule.kicker}
            </span>
            <h3 className="font-headline text-headline-lg-mobile text-bone">
              {activeModule.title}
            </h3>
            <p className="font-body text-body-md text-muted-neutral text-pretty">
              {activeModule.desc}
            </p>
            <div className="pt-gutter-xs">
              <a
                href={activeModule.href}
                className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-vermilion text-ink-black font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-vermilion-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bone"
              >
                <span>Open Stage</span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_downward
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-bottle-green border border-forest-border rounded-sm p-gutter-md md:p-gutter-lg overflow-x-auto">
            <pre className="font-mono text-label-sm text-bone leading-relaxed">
              <code>{activeModule.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
