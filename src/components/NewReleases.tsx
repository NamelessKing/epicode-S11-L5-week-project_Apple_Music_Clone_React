import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BsHeart, BsHeartFill } from "react-icons/bs";
import { fetchMultipleDeezerQueries } from "../services/deezerApi";
import type { DeezerTrack } from "../types/deezer";
import type { RootState } from "../store";
import { setCurrentTrack } from "../store/playerSlice";
import { addFavorite, removeFavorite } from "../store/favoritesSlice";
import "./NewReleases.css";

/**
 * NewReleases: Sezione "Nuove uscite" con dati da API Deezer
 * Card con album cover, titolo canzone, nome artista
 */

const NewReleases = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.tracks);
  const [tracks, setTracks] = useState<DeezerTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleTrackClick = (track: DeezerTrack) => {
    dispatch(setCurrentTrack(track));
  };

  const handleFavoriteClick = (e: React.MouseEvent, track: DeezerTrack) => {
    e.stopPropagation();
    const isFavorite = favorites.some((fav) => fav.id === track.id);
    if (isFavorite) {
      dispatch(removeFavorite(track.id));
    } else {
      dispatch(addFavorite(track));
    }
  };

  const isFavorite = (trackId: number) => {
    return favorites.some((fav) => fav.id === trackId);
  };

  useEffect(() => {
    const loadTracks = async () => {
      try {
        setLoading(true);
        // Cerca canzoni di Linkin Park
        const queries = ["linkin park"];
        const results = await fetchMultipleDeezerQueries(queries);

        // Prendiamo 10 brani (3 colonne x 2 righe mobile = 6, 5 colonne x 2 righe desktop = 10)
        const allTracks = results.flatMap((result) => result.data.slice(0, 10));
        setTracks(allTracks);
        setError(null);
      } catch (err) {
        console.error("Errore nel caricamento delle tracce:", err);
        setError("Impossibile caricare le nuove uscite");
      } finally {
        setLoading(false);
      }
    };

    loadTracks();
  }, []);

  if (loading) {
    return (
      <section className="new-releases-section">
        <h2 className="section-title">Nuove uscite</h2>
        <div className="loading-message">Caricamento...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="new-releases-section">
        <h2 className="section-title">Nuove uscite</h2>
        <div className="error-message">{error}</div>
      </section>
    );
  }

  return (
    <section className="new-releases-section">
      <h2 className="section-title">Nuove uscite</h2>

      <div className="releases-grid">
        {tracks.slice(0, 10).map((track) => (
          <div key={track.id} className="release-card">
            <div
              className="release-image-container"
              onClick={() => handleTrackClick(track)}
            >
              <img
                src={track.album.cover_medium}
                alt={`${track.title} - ${track.artist.name}`}
                className="release-image"
              />
            </div>
            <div className="release-info">
              <div className="release-text">
                <p className="release-title">{track.title}</p>
                <p className="release-artist">{track.artist.name}</p>
              </div>
              <button
                className="favorite-btn"
                onClick={(e) => handleFavoriteClick(e, track)}
                aria-label={
                  isFavorite(track.id)
                    ? "Rimuovi dai preferiti"
                    : "Aggiungi ai preferiti"
                }
              >
                {isFavorite(track.id) ? (
                  <BsHeartFill className="heart-icon filled" />
                ) : (
                  <BsHeart className="heart-icon" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewReleases;
