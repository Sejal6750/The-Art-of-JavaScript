import { useState } from 'react';
import { PIGMENT_PALETTE } from '../data/experiments';

export function ExperimentColorButton() {
  const [colorIndex, setColorIndex] = useState(0);
  const [clickCount, setClickCount] = useState(0);

  const activeColor = PIGMENT_PALETTE[colorIndex];

  function handleCycleColor() {
    setColorIndex((prev) => (prev + 1) % PIGMENT_PALETTE.length);
    setClickCount((prev) => prev + 1);
  }

  return (
    <section id="experiment-01" className="bg-bone text-bottle-green border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-mono text-label-sm uppercase text-vermilion-deep tracking-widest">
            Experiment 01 — Color Changing Button
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-bottle-green text-balance">
            A World of Changing Colors
          </h2>
          <p className="font-body text-body-lg text-ink-muted max-w-prose text-pretty">
            One click. A new color. Experience the magic of JavaScript.
          </p>
        </div>

        <div className="lg:col-span-7">
          <article className="bg-ivory border border-stone-border rounded-DEFAULT p-gutter-xl md:p-section-sm shadow-sm flex flex-col gap-gutter-xl">
            <header className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-stone-border pb-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <span
                  className={`inline-block w-8 h-8 rounded-full border border-bottle-green transition-colors duration-color-shift ease-color-shift ${activeColor.swatchClass}`}
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <span className="font-mono text-label-sm uppercase text-ink-muted">
                    Current Selected Color
                  </span>
                  <span
                    id="current-color-label"
                    className="font-mono text-title-md text-bottle-green"
                  >
                    {activeColor.name} — {activeColor.hex}
                  </span>
                </div>
              </div>
              <span
                id="color-click-count"
                className="font-mono text-label-sm text-ink-muted tabular-nums"
              >
                Clicks: {clickCount}
              </span>
            </header>

            <div className="py-gutter-lg flex flex-col items-start gap-gutter-md">
              <button
                id="color-change-btn"
                type="button"
                onClick={handleCycleColor}
                className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-color-shift ease-color-shift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bottle-green cursor-pointer ${activeColor.buttonClass}`}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  palette
                </span>
                <span>Change My Color</span>
              </button>
              <p className="font-body text-body-md text-ink-muted">
                Click the button above to cycle through curated editorial pigments in real time.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
