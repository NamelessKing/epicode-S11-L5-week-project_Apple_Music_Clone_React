import {
  FaRandom,
  FaStepBackward,
  FaPlay,
  FaPause,
  FaStepForward,
  FaRedoAlt,
} from "react-icons/fa";
import { IoMdVolumeHigh } from "react-icons/io";
import { BsPersonCircle } from "react-icons/bs";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { togglePlayPause } from "../store/playerSlice";
import appleLogo from "../assets/logos/apple.svg";
import "./HeaderDesktop.css";

/**
 * HeaderDesktop: player principale in alto per versione desktop
 * Visibile solo su desktop (min-width: 992px)
 * Layout: [Controlli player grigi] [Logo Apple Music centrato] [Volume + Accedi rosso]
 */
const HeaderDesktop = () => {
  const dispatch = useDispatch();
  const { currentTrack, isPlaying } = useSelector(
    (state: RootState) => state.player
  );

  const handlePlayPause = () => {
    dispatch(togglePlayPause());
  };

  return (
    <header className="header-desktop">
      <div className="header-desktop-container">
        {/* Controlli player (sinistra) */}
        <div className="player-controls">
          <button className="control-btn" aria-label="Shuffle">
            <FaRandom />
          </button>
          <button className="control-btn" aria-label="Previous">
            <FaStepBackward />
          </button>
          <button
            className="control-btn control-play"
            aria-label="Play/Pause"
            onClick={handlePlayPause}
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>
          <button className="control-btn" aria-label="Next">
            <FaStepForward />
          </button>
          <button className="control-btn" aria-label="Repeat">
            <FaRedoAlt />
          </button>
        </div>

        {/* Logo Apple o Track Info (centro) */}
        <div className="header-desktop-logo">
          {currentTrack ? (
            <div className="desktop-track-info">
              <img
                src={currentTrack.album.cover_small}
                alt={currentTrack.title}
                className="desktop-track-cover"
              />
              <div className="desktop-track-text">
                <p className="desktop-track-title">{currentTrack.title}</p>
                <p className="desktop-track-artist">
                  {currentTrack.artist.name}
                </p>
              </div>
            </div>
          ) : (
            <img src={appleLogo} alt="Apple" className="desktop-logo-img" />
          )}
        </div>

        {/* Volume e Accedi (destra) */}
        <div className="header-desktop-right">
          <div className="volume-control">
            <IoMdVolumeHigh className="volume-icon" />
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="50"
              aria-label="Volume"
              className="volume-slider"
            />
          </div>
          <button className="desktop-accedi-btn">
            <BsPersonCircle className="accedi-icon" />
            Accedi
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderDesktop;
