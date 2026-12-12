import HeroSection from "../components/home/HeroSection";
import ServicesSection from "../components/home/ServicesSection";
import VenuesSection from "../components/home/VenuesSection";
import CateringSection from "../components/home/CateringSection";
import PhotographySection from "../components/home/PhotographySection";
import PackagesSection from "../components/home/PackagesSection";
import CallToActionSection from "../components/home/CallToActionSection";
import StepsSection from "../components/home/StepsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import AppSection from "../components/home/AppSection";
import FaqSection from "../components/home/FaqSection";
import Footer from "../components/home/Footer";

function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <ServicesSection />
        <VenuesSection />
        <CateringSection />
        <PhotographySection />
        <PackagesSection />
        <CallToActionSection />
        <StepsSection />
        <TestimonialsSection />
        <AppSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}

export default Home;
