import {
  BsHouseDoorFill,
  BsMusicNoteList,
  BsBroadcast,
  BsSearch,
  BsX,
} from "react-icons/bs";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { setCurrentTrack } from "../store/playerSlice";
import musicLogo from "../assets/logos/music.svg";
import "./SidebarMobile.css";

/**
 * SidebarMobile: menu laterale mobile che appare cliccando hamburger
 * Overlay full-screen con animazione slide da sinistra
 * Stesso contenuto della Sidebar desktop
 */
interface SidebarMobileProps {
  isOpen: boolean;
  onClose: () => void;
}

const SidebarMobile = ({ isOpen, onClose }: SidebarMobileProps) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.tracks);

  const handleFavoriteClick = (track: (typeof favorites)[0]) => {
    dispatch(setCurrentTrack(track));
    onClose();
  };

  return (
    <>
      {/* Overlay scuro - click per chiudere */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      {/* Sidebar mobile */}
      <aside className={`sidebar-mobile ${isOpen ? "open" : ""}`}>
        <div className="sidebar-mobile-content">
          {/* Header con logo e pulsante chiudi */}
          <div className="sidebar-mobile-header">
            <img
              src={musicLogo}
              alt="Apple Music"
              className="sidebar-mobile-logo"
            />
            <button
              className="sidebar-close-btn"
              onClick={onClose}
              aria-label="Chiudi menu"
            >
              <BsX />
            </button>
          </div>

          {/* Search bar */}
          <div className="sidebar-mobile-search">
            <BsSearch className="search-icon-mobile" />
            <input type="text" placeholder="Cerca" />
          </div>

          {/* Menu navigation */}
          <nav className="sidebar-mobile-nav">
            <a href="#" className="sidebar-mobile-nav-item">
              <BsHouseDoorFill className="nav-icon-mobile" />
              Home
            </a>
            <a href="#" className="sidebar-mobile-nav-item active">
              <BsMusicNoteList className="nav-icon-mobile" />
              Novità
            </a>
            <a href="#" className="sidebar-mobile-nav-item">
              <BsBroadcast className="nav-icon-mobile" />
              Radio
            </a>
          </nav>

          {/* Sezione Preferiti */}
          <div className="sidebar-mobile-favorites">
            <h3 className="favorites-title-mobile">I tuoi preferiti</h3>
            <div className="favorites-list-mobile">
              {favorites.length === 0 ? (
                <p className="empty-favorites-mobile">Nessun brano preferito</p>
              ) : (
                favorites.map((track) => (
                  <div
                    key={track.id}
                    className="favorite-item-mobile"
                    onClick={() => handleFavoriteClick(track)}
                  >
                    <img
                      src={track.album.cover_small}
                      alt={track.title}
                      className="favorite-cover-mobile"
                    />
                    <div className="favorite-info-mobile">
                      <p className="favorite-title-mobile">{track.title}</p>
                      <p className="favorite-artist-mobile">
                        {track.artist.name}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SidebarMobile;
