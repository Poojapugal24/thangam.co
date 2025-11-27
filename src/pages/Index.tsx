import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import GrandOpening from "@/components/GrandOpening";
import ServicesSection from "@/components/ServicesSection";
import FeaturedPartner from "@/components/FeaturedPartner";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GrandOpening />
        <ServicesSection />
        <FeaturedPartner />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
