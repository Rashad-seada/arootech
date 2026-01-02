
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import SallaBridge from './components/SallaBridge';
import ProcessLab from './components/ProcessLab';
import Pricing from './components/Pricing';
import ContactForm from './components/ContactForm';
import ContactPill from './components/ContactPill';
import Footer from './components/Footer';
import NoiseOverlay from './components/NoiseOverlay';

function App() {
  return (
    <div className="min-h-screen bg-space-blue text-white overflow-x-hidden relative font-sans">
      <NoiseOverlay />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <BentoGrid />
        <SallaBridge />
        <ProcessLab />
        <Pricing />
        <ContactForm />
      </main>

      <Footer />
      <ContactPill />

      {/* Global decorative background elements if needed */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Noise texture overlay or similar could go here */}
      </div>
    </div>
  );
}

export default App;
