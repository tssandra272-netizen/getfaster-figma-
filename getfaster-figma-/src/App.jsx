import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PlatformOverview from "./components/PlatformOverview";
import ProcessSection from "./components/ProcessSection";
import WhyGetfaster from "./components/WhyGetfaster";
import GroceryEcosystem from "./components/GroceryEcosystem";
import FAQSection from "./components/FAQSection";


function App() {
  return (
    <BrowserRouter>
      <main className="w-full min-h-screen">
        <div className="relative">
          <Navbar />
          <HeroSection />
          <PlatformOverview />
          <ProcessSection />
          <WhyGetfaster />
          <GroceryEcosystem />
          <FAQSection />


        </div>
      </main>
    </BrowserRouter>
  );
}

export default App;