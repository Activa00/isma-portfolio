import Header from "./components/Header";
import Hero from "./components/Hero";
import Trust from "./components/Trust";
import CaseStudy from "./components/CaseStudy";
import ResultsData from "./components/ResultsData";
import CaseStudyTwo from "./components/CaseStudyTwo";
import Traction from "./components/Traction";
import Citations from "./components/Citations";
import Services from "./components/Services";
import Process from "./components/Process";
import KpiBand from "./components/KpiBand";
import About from "./components/About";
import ProofOfWork from "./components/ProofOfWork";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";
import { useInView } from "./hooks/useInView";

export default function App() {
  useInView();
  return (
    <div className="min-h-screen bg-ink-950 text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-onaccent"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Trust />
        <CaseStudy />
        <ResultsData />
        <CaseStudyTwo />
        <Traction />
        <Citations />
        <Services />
        <Process />
        <KpiBand />
        <About />
        <ProofOfWork />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}