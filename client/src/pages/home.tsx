import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import AnnouncementSection from "@/components/announcement-section";
import ServicesSection from "@/components/services-section";
import PricingSection from "@/components/pricing-section";
import GallerySection from "@/components/gallery-section";
import ProcessSection from "@/components/process-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import FloatingLineButton from "@/components/floating-line-button";

export default function Home() {
  return (
    <div className="min-h-screen">
      <AnnouncementSection />
      <Navigation />
      <div style={{ paddingTop: 'var(--banner-height, 0px)' }}>
        <HeroSection />
        <ServicesSection />
        <PricingSection />
        <GallerySection />
        <ProcessSection />
        <ContactSection />
        <Footer />
      </div>
      <FloatingLineButton />
    </div>
  );
}
