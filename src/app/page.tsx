import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import ServicesGrid from "@/components/ServicesGrid";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import ReferralProgram from "@/components/ReferralProgram";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-neon/30 selection:text-white">
      <Navigation />
      <HeroSection />
      <StatsBar />
      <ServicesGrid />
      <HowItWorks />
      <Testimonials />
      <ReferralProgram />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
