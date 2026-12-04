
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import GroceryEcosystem from "../components/GroceryEcosystem";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import PlatformOverview from "../components/PlatformOverview";
import ProcessSection from "../components/ProcessSection";
import WhyGetfaster from "../components/WhyGetfaster";

function Home() {
  return (
    <>
      <Navbar />

      <HeroSection />

      <PlatformOverview />

      <ProcessSection />

      <WhyGetfaster />

      <GroceryEcosystem />

      <FAQSection />

      <Footer />
    </>
  );
}

export default Home;
