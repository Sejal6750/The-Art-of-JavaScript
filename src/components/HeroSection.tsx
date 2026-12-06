export function HeroSection() {
  return (
    <section id="home" className="bg-bottle-green text-bone border-b border-forest-border">
      <div className="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <span className="font-mono text-label-sm uppercase text-muted-neutral tracking-widest">
            Cognifyz Technologies • Level 1 Task 2
          </span>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-bone text-balance">
            Code. Create. Interact.
          </h1>

          <h2 className="font-headline italic text-headline-lg-mobile md:text-headline-lg text-muted-neutral text-balance">
            Explore the Art of JavaScript.
          </h2>

          <p className="font-body text-body-lg text-bone/90 max-w-prose text-pretty">
            Discover how simple lines of code transform into interactive digital experiences. Experiment, calculate and explore.
          </p>

          <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
            <a
              href="#experiments"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-vermilion text-ink-black font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-vermilion-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bone"
            >
              <span>Explore Experiments</span>
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_downward
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-dark-green border border-forest-border rounded-DEFAULT p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-forest-border pb-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-muted-neutral">
                Composition No. 01
              </span>
              <span className="font-mono text-label-sm text-bone">{'{ JS }'}</span>
            </div>

            <svg
              viewBox="0 0 360 320"
              className="w-full h-auto"
              role="img"
              aria-label="Abstract geometric composition with architectural arches, bone circles, and a vermilion focal sphere representing JavaScript interaction"
            >
              <rect
                x="16"
                y="16"
                width="328"
                height="288"
                fill="#0F372B"
                stroke="#284E41"
                strokeWidth="1"
              />
              <line x1="16" y1="160" x2="344" y2="160" stroke="#284E41" strokeWidth="1" />
              <line x1="180" y1="16" x2="180" y2="304" stroke="#284E41" strokeWidth="1" />
              <path
                d="M 76 264 A 104 104 0 0 1 284 264 Z"
                fill="none"
                stroke="#B7AA99"
                strokeWidth="1.5"
              />
              <circle cx="180" cy="148" r="76" fill="none" stroke="#EFE7DA" strokeWidth="1.5" />
              <circle cx="226" cy="112" r="34" fill="#E8392B" />
              <circle cx="130" cy="196" r="18" fill="#EFE7DA" />
              <text
                x="42"
                y="64"
                fill="#EFE7DA"
                fontFamily="Playfair, serif"
                fontSize="28"
                fontStyle="italic"
              >
                {'{'}
              </text>
              <text
                x="304"
                y="274"
                fill="#EFE7DA"
                fontFamily="Playfair, serif"
                fontSize="28"
                fontStyle="italic"
              >
                {'}'}
              </text>
            </svg>

            <div className="flex items-center justify-between pt-gutter-xs border-t border-forest-border">
              <span className="font-mono text-label-sm text-muted-neutral">
                DOM • Events • Logic
              </span>
              <span className="font-mono text-label-sm text-bone">3 Live Modules</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
