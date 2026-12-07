import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { StepsSection } from "./components/StepsSection";
import { WhatsAppShowcaseSection } from "./components/WhatsAppShowcaseSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { ServicesSection } from "./components/ServicesSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { FaqSection } from "./components/FaqSection";
import { ClosingCtaFooter } from "./components/ClosingCtaFooter";
import { FloatingWhatsAppButton } from "./components/FloatingWhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F8FB] text-[#141418] overflow-x-clip">
      <ScrollProgressBar />
      <Navbar />

      <main className="max-w-[1600px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 space-y-7 sm:space-y-9 md:space-y-12">
        <HeroSection />
        <StepsSection />
        <WhatsAppShowcaseSection />
        <PortfolioSection />
        <ServicesSection />
        <WhyUsSection />
        <ComparisonSection />
        <FaqSection />
      </main>

      <ClosingCtaFooter />
      <FloatingWhatsAppButton />
    </div>
  );
}
