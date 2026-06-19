import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { FinancingSection } from "@/components/home/FinancingSection";
import { ServiceAreaSection } from "@/components/home/ServiceAreaSection";
import { FAQSection } from "@/components/home/FAQSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { ContactSection } from "@/components/home/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <FinancingSection />
        <ServiceAreaSection />
        <FAQSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
