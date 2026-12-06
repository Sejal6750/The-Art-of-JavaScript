export function Footer() {
  return (
    <footer id="about" className="bg-dark-green text-bone">
      <div className="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <span className="font-mono text-label-sm uppercase text-muted-neutral tracking-widest">
            About ColorLab
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-bone text-balance">
            Small Experiments. Big Possibilities.
          </h2>
          <p className="font-body text-body-lg text-muted-neutral max-w-prose text-pretty">
            Learning JavaScript begins with curiosity—understanding how a single event listener, conditional branch, or arithmetic expression brings static pages to life through practical, tactile interaction.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-gutter-sm border-t lg:border-t-0 border-forest-border pt-gutter-lg lg:pt-0">
          <span className="font-headline text-title-md text-bone">ColorLab</span>
          <p className="font-body text-body-md text-muted-neutral lg:text-right">
            Designed for Cognifyz Technologies Web Development Internship.
          </p>
        </div>
      </div>
    </footer>
  );
}
