import { Navbar } from "react-bootstrap";
import musicLogo from "../assets/logos/music.svg";
import "./HeaderMobile.css";

/**
 * HeaderMobile: barra superiore mobile con hamburger menu, logo e pulsante Accedi
 * Visibile solo su schermi mobile (max-width: 991px)
 * Layout: [Hamburger] [Logo Apple Music (centrato)] [Accedi]
 */
interface HeaderMobileProps {
  onMenuClick: () => void;
}

const HeaderMobile = ({ onMenuClick }: HeaderMobileProps) => {
  return (
    <Navbar fixed="top" className="header-mobile">
      <div className="header-mobile-container container-fluid">
        {/* Menu hamburger (sinistra) - apre SidebarMobile */}
        <button
          className="header-hamburger"
          aria-label="Apri menu"
          onClick={onMenuClick}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Logo Apple Music (centro assoluto) */}
        <a href="#" className="header-logo">
          <img src={musicLogo} alt="Apple Music" className="music-logo-img" />
        </a>

        {/* Pulsante Accedi (destra) */}
        <button className="header-accedi-btn">Accedi</button>
      </div>
    </Navbar>
  );
};

export default HeaderMobile;
