import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PlatformOverview from "./components/PlatformOverview";


function App() {
  return (
    <BrowserRouter>
      <main className="w-full min-h-screen">
        <div className="relative">
          <Navbar />
          <HeroSection />
          <PlatformOverview />
          
        </div>
      </main>
    </BrowserRouter>
  );
}

export default App;