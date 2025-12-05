import { Navbar } from "react-bootstrap";
import musicLogo from "../assets/logos/music.svg";
import "./Header.css";

/**
 * Header mobile: barra superiore fissa con logo Apple Music, menu hamburger e pulsante Accedi
 * Layout: [Hamburger] [Logo Apple Music (centrato)] [Accedi]
 * Background nero (#1C1C1E) come Apple Music originale
 */
const Header = () => {
  return (
    <Navbar fixed="top" className="apple-music-header">
      <div className="header-container container-fluid">
        {/* Menu hamburger (sinistra) */}
        <button className="header-hamburger" aria-label="Apri menu">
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

export default Header;
