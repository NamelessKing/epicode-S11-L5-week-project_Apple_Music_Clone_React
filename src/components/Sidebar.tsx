import {
  BsHouseDoorFill,
  BsMusicNoteList,
  BsBroadcast,
  BsSearch,
} from "react-icons/bs";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { setCurrentTrack } from "../store/playerSlice";
import musicLogo from "../assets/logos/music.svg";
import "./Sidebar.css";

/**
 * Sidebar desktop: menu laterale fisso a sinistra
 * Visibile solo su desktop (min-width: 992px)
 * Contiene: Logo, Search, Menu voci (Home, Novità, Radio), Sezione Preferiti scrollabile
 */
const Sidebar = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.tracks);

  const handleFavoriteClick = (track: (typeof favorites)[0]) => {
    dispatch(setCurrentTrack(track));
  };

  return (
    <aside className="sidebar-desktop">
      <div className="sidebar-content">
        {/* Logo Apple Music */}
        <div className="sidebar-logo">
          <img src={musicLogo} alt="Apple Music" className="sidebar-logo-img" />
        </div>

        {/* Search bar */}
        <div className="sidebar-search">
          <BsSearch className="search-icon" />
          <input type="text" placeholder="Cerca" />
        </div>

        {/* Menu navigation */}
        <nav className="sidebar-nav">
          <a href="#" className="sidebar-nav-item">
            <BsHouseDoorFill className="nav-icon" />
            Home
          </a>
          <a href="#" className="sidebar-nav-item active">
            <BsMusicNoteList className="nav-icon" />
            Novità
          </a>
          <a href="#" className="sidebar-nav-item">
            <BsBroadcast className="nav-icon" />
            Radio
          </a>
        </nav>

        {/* Sezione Preferiti - scrollabile */}
        <div className="sidebar-favorites">
          <h3 className="favorites-title">I tuoi preferiti</h3>
          <div className="favorites-list">
            {favorites.length === 0 ? (
              <p className="empty-favorites">Nessun brano preferito</p>
            ) : (
              favorites.map((track) => (
                <div
                  key={track.id}
                  className="favorite-item"
                  onClick={() => handleFavoriteClick(track)}
                >
                  <img
                    src={track.album.cover_small}
                    alt={track.title}
                    className="favorite-cover"
                  />
                  <div className="favorite-info">
                    <p className="favorite-title">{track.title}</p>
                    <p className="favorite-artist">{track.artist.name}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
