import { type FormEvent, useRef, useState } from 'react';

function formatNumber(n: number): string {
  return Number.isInteger(n) ? String(n) : String(parseFloat(n.toFixed(8)));
}

const DEFAULT_EQUATION =
  'Enter two numbers (including decimals or negatives) to compute their sum.';

export function ExperimentCalculator() {
  const [firstValue, setFirstValue] = useState('');
  const [secondValue, setSecondValue] = useState('');
  const [equation, setEquation] = useState(DEFAULT_EQUATION);
  const [sumOutput, setSumOutput] = useState('—');

  const firstInputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw1 = firstValue.trim();
    const raw2 = secondValue.trim();

    if (raw1 === '' || raw2 === '') {
      setEquation('Please enter both numbers to calculate the sum.');
      setSumOutput('—');
      return;
    }

    const a = parseFloat(raw1);
    const b = parseFloat(raw2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setEquation('Please enter valid numeric values.');
      setSumOutput('—');
      return;
    }

    const sum = a + b;
    setEquation(`${formatNumber(a)} + ${formatNumber(b)} =`);
    setSumOutput(formatNumber(sum));
  }

  function handleReset() {
    setFirstValue('');
    setSecondValue('');
    setEquation(DEFAULT_EQUATION);
    setSumOutput('—');
    firstInputRef.current?.focus();
  }

  return (
    <section id="calculator" className="bg-bone text-bottle-green border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-mono text-label-sm uppercase text-vermilion-deep tracking-widest">
            Experiment 03 — Basic Addition Calculator
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-bottle-green text-balance">
            Numbers Into Possibilities
          </h2>
          <p className="font-body text-body-lg text-ink-muted max-w-prose text-pretty">
            A simple calculator that makes addition effortless.
          </p>
        </div>

        <div className="lg:col-span-7">
          <article className="bg-ivory border border-stone-border rounded-DEFAULT p-gutter-xl md:p-section-sm shadow-sm flex flex-col gap-gutter-xl">
            <form
              id="calculator-form"
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg"
              noValidate
            >
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-ink-muted">
                  First Number
                </span>
                <input
                  ref={firstInputRef}
                  id="calc-num-1"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={firstValue}
                  onChange={(e) => setFirstValue(e.target.value)}
                  placeholder="Enter first number"
                  className="w-full px-gutter-md py-gutter-md rounded-sm border border-stone-border bg-white text-bottle-green font-mono text-body-lg placeholder:text-ink-muted/60 focus:border-vermilion focus:outline-none focus:ring-1 focus:ring-vermilion"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-ink-muted">
                  Second Number
                </span>
                <input
                  id="calc-num-2"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={secondValue}
                  onChange={(e) => setSecondValue(e.target.value)}
                  placeholder="Enter second number"
                  className="w-full px-gutter-md py-gutter-md rounded-sm border border-stone-border bg-white text-bottle-green font-mono text-body-lg placeholder:text-ink-muted/60 focus:border-vermilion focus:outline-none focus:ring-1 focus:ring-vermilion"
                />
              </label>

              <div className="md:col-span-2 flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  id="calc-submit-btn"
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-vermilion text-ink-black font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-vermilion-deep hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bottle-green cursor-pointer"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    calculate
                  </span>
                  <span>Calculate Sum</span>
                </button>

                <button
                  id="calc-reset-btn"
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm border border-bottle-green bg-transparent text-bottle-green font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-bottle-green hover:text-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion cursor-pointer"
                >
                  <span>Reset</span>
                </button>
              </div>
            </form>

            <div
              id="calc-result-card"
              aria-live="polite"
              className="bg-bottle-green text-bone rounded-DEFAULT p-gutter-lg border border-forest-border flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm uppercase text-muted-neutral">
                  Computed Result
                </span>
                <p id="calc-equation" className="font-body text-body-md text-bone/90">
                  {equation}
                </p>
              </div>
              <div
                id="calc-sum-output"
                className="font-mono text-mono-lg text-bone tabular-nums"
              >
                {sumOutput}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
