import { Hero } from "./components/Hero";
import { WhyChoose } from "./components/WhyChoose";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { HowItWorks } from "./components/HowItWorks";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { ServiceModal } from "./components/ServiceModal";

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Hero />
      <WhyChoose />
      <Services />
      <Portfolio />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
}
