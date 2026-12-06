export interface PigmentColor {
  name: string;
  hex: string;
  buttonClass: string;
  swatchClass: string;
}

export const PIGMENT_PALETTE: PigmentColor[] = [
  {
    name: 'Vermilion',
    hex: '#E8392B',
    buttonClass: 'bg-vermilion text-ink-black',
    swatchClass: 'bg-vermilion',
  },
  {
    name: 'Bottle Green',
    hex: '#0F372B',
    buttonClass: 'bg-bottle-green text-bone',
    swatchClass: 'bg-bottle-green',
  },
  {
    name: 'Terracotta',
    hex: '#C85A32',
    buttonClass: 'bg-[#C85A32] text-ink-black',
    swatchClass: 'bg-[#C85A32]',
  },
  {
    name: 'Dark Espresso',
    hex: '#343027',
    buttonClass: 'bg-[#343027] text-bone',
    swatchClass: 'bg-[#343027]',
  },
  {
    name: 'Deep Crimson',
    hex: '#930003',
    buttonClass: 'bg-[#930003] text-white',
    swatchClass: 'bg-[#930003]',
  },
  {
    name: 'Sage Olive',
    hex: '#406658',
    buttonClass: 'bg-[#406658] text-white',
    swatchClass: 'bg-[#406658]',
  },
  {
    name: 'Ochre Gold',
    hex: '#B8860B',
    buttonClass: 'bg-[#B8860B] text-ink-black',
    swatchClass: 'bg-[#B8860B]',
  },
];

export interface ShowcaseModule {
  id: number;
  label: string;
  cardTitle: string;
  cardSummary: string;
  kicker: string;
  title: string;
  desc: string;
  href: string;
  code: string;
}

export const SHOWCASE_MODULES: ShowcaseModule[] = [
  {
    id: 0,
    label: 'Experiment 01',
    cardTitle: 'Color Changing Button',
    cardSummary: 'Cycles curated pigments and updates DOM styles on click.',
    kicker: 'Experiment 01 • DOM & Events',
    title: 'A World of Changing Colors',
    desc: 'Listens for click events, advances through an editorial pigment array, and updates both button fill and accessible text contrast.',
    href: '#experiment-01',
    code: `colorBtn.addEventListener('click', () => {
  const active = palette[++index % palette.length];
  colorBtn.style.backgroundColor = active.hex;
  colorLabel.textContent = \`\${active.name} — \${active.hex}\`;
});`,
  },
  {
    id: 1,
    label: 'Experiment 02',
    cardTitle: 'Time-Based Greeting',
    cardSummary: 'Reads local system hours to trigger contextual alerts.',
    kicker: 'Experiment 02 • Date & Conditionals',
    title: 'Every Moment Deserves a Greeting',
    desc: 'Reads the visitor’s local hour via Date.getHours(), maps it to morning, afternoon, evening, or night, and triggers a live contextual alert.',
    href: '#experiment-02',
    code: `const hour = new Date().getHours();
const greeting =
  hour >= 5 && hour < 12 ? 'Good Morning!' :
  hour >= 12 && hour < 17 ? 'Good Afternoon!' :
  hour >= 17 && hour < 21 ? 'Good Evening!' : 'Good Night!';
showGreetingAlert(greeting);`,
  },
  {
    id: 2,
    label: 'Experiment 03',
    cardTitle: 'Addition Calculator',
    cardSummary: 'Parses decimal and negative inputs for instant arithmetic.',
    kicker: 'Experiment 03 • Forms & Arithmetic',
    title: 'Numbers Into Possibilities',
    desc: 'Validates numeric form inputs with parseFloat(), supports decimal and negative values, and formats the computed sum.',
    href: '#calculator',
    code: `calcForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const sum = parseFloat(num1.value) + parseFloat(num2.value);
  output.textContent = Number.isInteger(sum) ? sum : sum.toFixed(4);
});`,
  },
];

export interface GreetingRange {
  id: 'morning' | 'afternoon' | 'evening' | 'night';
  rangeLabel: string;
  greeting: string;
}

export const GREETING_RANGES: GreetingRange[] = [
  { id: 'morning', rangeLabel: '5 AM – 11:59 AM', greeting: 'Good Morning!' },
  { id: 'afternoon', rangeLabel: '12 PM – 4:59 PM', greeting: 'Good Afternoon!' },
  { id: 'evening', rangeLabel: '5 PM – 8:59 PM', greeting: 'Good Evening!' },
  { id: 'night', rangeLabel: '9 PM – 4:59 AM', greeting: 'Good Night!' },
];

export function getGreetingForHour(hour: number): GreetingRange {
  if (hour >= 5 && hour < 12) {
    return GREETING_RANGES[0];
  }
  if (hour >= 12 && hour < 17) {
    return GREETING_RANGES[1];
  }
  if (hour >= 17 && hour < 21) {
    return GREETING_RANGES[2];
  }
  return GREETING_RANGES[3];
}
