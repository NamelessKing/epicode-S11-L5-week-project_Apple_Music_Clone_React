import { useState } from "react";
import HeaderMobile from "./components/HeaderMobile";
import HeaderDesktop from "./components/HeaderDesktop";
import Sidebar from "./components/Sidebar";
import SidebarMobile from "./components/SidebarMobile";
import PlayerMobile from "./components/PlayerMobile";
import HeroSection from "./components/HeroSection";
import RadioEpisodes from "./components/RadioEpisodes";
import NewReleases from "./components/NewReleases";
import ExploreMore from "./components/ExploreMore";
import Footer from "./components/Footer";
import "./App.css";

/**
 * App principale: replica Apple Music UI con layout responsive
 * Mobile: HeaderMobile + SidebarMobile (overlay) + PlayerMobile
 * Desktop: Sidebar + HeaderDesktop (player in alto)
 */
function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="app-container">
      {/* Mobile: Header con hamburger menu */}
      <HeaderMobile onMenuClick={handleMenuToggle} />

      {/* Mobile: Sidebar overlay (apre con hamburger) */}
      <SidebarMobile isOpen={isMobileMenuOpen} onClose={handleMenuClose} />

      {/* Desktop: Sidebar laterale fissa */}
      <Sidebar />

      {/* Desktop: Header che diventa player */}
      <HeaderDesktop />

      {/* Main content - responsive per mobile e desktop */}
      <main className="main-content">
        <HeroSection />
        <RadioEpisodes />
        <NewReleases />
        <ExploreMore />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile: Player fisso in basso */}
      <PlayerMobile />
    </div>
  );
}

export default App;
