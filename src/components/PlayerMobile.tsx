import { useSelector, useDispatch } from "react-redux";
import { BsMusicNoteBeamed } from "react-icons/bs";
import { FaPlay, FaPause } from "react-icons/fa";
import { MdSkipNext } from "react-icons/md";
import { RootState } from "../store";
import { togglePlayPause } from "../store/playerSlice";
import "./PlayerMobile.css";

/**
 * PlayerMobile: player fisso in basso per mobile
 * Visibile solo su mobile (max-width: 991px)
 * Layout: [Album art mini] [Track info] [Play/Pause + Next]
 */
const PlayerMobile = () => {
  const dispatch = useDispatch();
  const { currentTrack, isPlaying } = useSelector(
    (state: RootState) => state.player
  );

  const handlePlayPause = () => {
    dispatch(togglePlayPause());
  };

  return (
    <div className="player-mobile">
      <div className="player-mobile-content">
        {/* Icona musicale o album cover */}
        <div className="player-icon">
          {currentTrack ? (
            <img
              src={currentTrack.album.cover_small}
              alt={currentTrack.title}
              className="player-cover"
            />
          ) : (
            <BsMusicNoteBeamed className="music-icon" />
          )}
        </div>

        {/* Track info */}
        <div className="player-track-info">
          <p className="track-title-mobile">
            {currentTrack?.title || "Nessuna traccia"}
          </p>
          <p className="track-artist-mobile">
            {currentTrack?.artist.name || "Seleziona un brano"}
          </p>
        </div>

        {/* Controlli */}
        <div className="player-controls-mobile">
          <button
            className="mobile-control-btn play-btn"
            aria-label="Play/Pause"
            onClick={handlePlayPause}
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>
          <button className="mobile-control-btn next-btn" aria-label="Next">
            <MdSkipNext />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerMobile;
