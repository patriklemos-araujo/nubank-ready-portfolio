import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import CertificationsSection from "@/components/CertificationsSection";
import Footer from "@/components/Footer";

const PageContent = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <SkillsSection />
    <ExperienceSection />
    <CertificationsSection />
    <Footer />
  </div>
);

const Index = () => (
  <LanguageProvider>
    <PageContent />
  </LanguageProvider>
);

export default Index;
