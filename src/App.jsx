import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import HowItWorks from './components/HowItWorks';
import CrisisSimulator from './components/CrisisSimulator';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Overview />
        <HowItWorks />
        <CrisisSimulator />
      </main>
      <Footer />
    </>
  );
}
