import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import ROIEstimatorSection from '@/components/sections/ROIEstimatorSection';
import SocialProofSection from '@/components/sections/SocialProofSection';
import LeadCaptureSection from '@/components/sections/LeadCaptureSection';
import PricingSection from '@/components/sections/PricingSection';
import BlogPreviewSection from '@/components/sections/BlogPreviewSection';
import InteractiveAIDemoSection from '@/components/sections/InteractiveAIDemoSection';
import AIChatbotAssistant from '@/components/common/Chatbot';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <FeaturesSection />
        <ROIEstimatorSection />
        <SocialProofSection />
        <InteractiveAIDemoSection />
        <PricingSection />
        <BlogPreviewSection />
        <LeadCaptureSection />
      </main>
      <Footer />
      <AIChatbotAssistant />
    </div>
  );
}
