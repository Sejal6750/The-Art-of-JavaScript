import { useEffect, useState } from 'react';
import { GREETING_RANGES, getGreetingForHour, type GreetingRange } from '../data/experiments';

interface AlertState {
  greeting: string;
  rangeLabel: string;
  timeFormatted: string;
}

export function ExperimentGreeting() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [latestGreeting, setLatestGreeting] = useState<string | null>(null);
  const [alertModal, setAlertModal] = useState<AlertState | null>(null);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!alertModal) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setAlertModal(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [alertModal]);

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const secDeg = seconds * 6;
  const minDeg = minutes * 6 + seconds * 0.1;
  const hrDeg = (hours % 12) * 30 + minutes * 0.5;

  const formattedTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const activeRange: GreetingRange = getGreetingForHour(hours);

  function handleTriggerGreeting() {
    const current = new Date();
    const matched = getGreetingForHour(current.getHours());
    const currentTime = current.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setLatestGreeting(matched.greeting);
    setAlertModal({
      greeting: matched.greeting,
      rangeLabel: matched.rangeLabel,
      timeFormatted: currentTime,
    });
  }

  return (
    <section id="experiment-02" className="bg-bottle-green text-bone border-b border-forest-border">
      <div className="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 order-2 lg:order-1">
          <article className="bg-dark-green border border-forest-border rounded-DEFAULT p-gutter-xl md:p-section-sm flex flex-col items-center text-center gap-gutter-lg">
            <div className="relative flex items-center justify-center">
              <svg
                viewBox="0 0 220 220"
                className="w-48 h-48 md:w-56 md:h-56"
                role="img"
                aria-label="Editorial analog clock displaying current local time"
              >
                <circle cx="110" cy="110" r="102" fill="#0F372B" stroke="#B7AA99" strokeWidth="1.5" />
                <circle
                  cx="110"
                  cy="110"
                  r="88"
                  fill="none"
                  stroke="#284E41"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
                <line x1="110" y1="16" x2="110" y2="28" stroke="#EFE7DA" strokeWidth="2" />
                <line x1="204" y1="110" x2="192" y2="110" stroke="#EFE7DA" strokeWidth="2" />
                <line x1="110" y1="204" x2="110" y2="192" stroke="#EFE7DA" strokeWidth="2" />
                <line x1="16" y1="110" x2="28" y2="110" stroke="#EFE7DA" strokeWidth="2" />
                <line
                  x1="110"
                  y1="110"
                  x2="110"
                  y2="58"
                  stroke="#EFE7DA"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  transform={`rotate(${hrDeg} 110 110)`}
                />
                <line
                  x1="110"
                  y1="110"
                  x2="110"
                  y2="38"
                  stroke="#B7AA99"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  transform={`rotate(${minDeg} 110 110)`}
                />
                <line
                  x1="110"
                  y1="118"
                  x2="110"
                  y2="32"
                  stroke="#E8392B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  transform={`rotate(${secDeg} 110 110)`}
                />
                <circle cx="110" cy="110" r="5" fill="#E8392B" />
              </svg>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm uppercase text-muted-neutral">Local Time</span>
              <p
                id="live-clock-readout"
                className="font-mono text-mono-lg text-bone tabular-nums"
              >
                {formattedTime}
              </p>
            </div>

            <footer className="pt-gutter-xs flex flex-col items-center gap-gutter-sm">
              <button
                id="greeting-btn"
                type="button"
                onClick={handleTriggerGreeting}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-vermilion text-ink-black font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-vermilion-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bone cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  schedule
                </span>
                <span>Get My Greeting</span>
              </button>
              <p
                id="greeting-preview"
                aria-live="polite"
                className="font-mono text-label-sm text-muted-neutral"
              >
                {latestGreeting
                  ? `Latest greeting: ${latestGreeting}`
                  : 'Triggers a live JavaScript alert based on your local hour.'}
              </p>
            </footer>
          </article>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-md">
          <span className="font-mono text-label-sm uppercase text-muted-neutral tracking-widest">
            Experiment 02 — Time-Based Greeting
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-bone text-balance">
            Every Moment Deserves a Greeting
          </h2>
          <p className="font-body text-body-lg text-bone/90 max-w-prose text-pretty">
            Let the time of day decide how we welcome you.
          </p>
          <div className="pt-gutter-md border-t border-forest-border grid grid-cols-2 gap-gutter-md font-mono text-label-sm text-muted-neutral">
            {GREETING_RANGES.map((range) => {
              const isCurrent = range.id === activeRange.id;
              return (
                <div
                  key={range.id}
                  className={isCurrent ? 'text-bone font-semibold' : 'text-muted-neutral'}
                >
                  {range.rangeLabel}: {range.greeting}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {alertModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-black/70 px-page-margin"
          onClick={() => setAlertModal(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="greeting-modal-title"
            aria-describedby="greeting-modal-desc"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-dark-green border border-forest-border rounded-DEFAULT p-gutter-xl flex flex-col gap-gutter-lg text-bone shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-forest-border pb-gutter-sm">
              <span className="font-mono text-label-sm uppercase text-muted-neutral">
                Time-Based Greeting Alert
              </span>
              <span className="font-mono text-label-sm text-bone tabular-nums">
                {alertModal.timeFormatted}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h3
                id="greeting-modal-title"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-bone"
              >
                {alertModal.greeting}
              </h3>
              <p id="greeting-modal-desc" className="font-body text-body-md text-muted-neutral">
                Matched local hour window: {alertModal.rangeLabel}
              </p>
            </div>

            <div className="flex justify-end pt-gutter-xs">
              <button
                type="button"
                autoFocus
                onClick={() => setAlertModal(null)}
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-sm rounded-sm bg-vermilion text-ink-black font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-vermilion-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bone cursor-pointer"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
