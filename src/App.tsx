import { ExperimentCalculator } from './components/ExperimentCalculator';
import { ExperimentColorButton } from './components/ExperimentColorButton';
import { ExperimentGreeting } from './components/ExperimentGreeting';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ShowcaseSection } from './components/ShowcaseSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ShowcaseSection />
        <ExperimentColorButton />
        <ExperimentGreeting />
        <ExperimentCalculator />
      </main>
      <Footer />
    </div>
  );
}
