import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { DeezerTrack } from "../types/deezer";

/**
 * Stato dei preferiti: gestisce la lista dei brani salvati dall'utente
 * I preferiti vengono identificati tramite ID univoco per evitare duplicati
 */
interface FavoritesState {
  tracks: DeezerTrack[]; // Array di tracce preferite
}

const initialState: FavoritesState = {
  tracks: [],
};

/**
 * Slice Redux per la gestione dei brani preferiti
 * Actions:
 * - addFavorite: Aggiunge una traccia ai preferiti se non già presente
 * - removeFavorite: Rimuove una traccia dai preferiti tramite ID
 * - clearFavorites: Svuota l'intera lista preferiti
 */
const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    // Aggiunge una traccia ai preferiti (evita duplicati controllando l'ID)
    addFavorite: (state, action: PayloadAction<DeezerTrack>) => {
      const exists = state.tracks.find(
        (track) => track.id === action.payload.id
      );
      if (!exists) {
        state.tracks.push(action.payload);
      }
    },

    // Rimuove una traccia dai preferiti tramite ID
    removeFavorite: (state, action: PayloadAction<number>) => {
      state.tracks = state.tracks.filter(
        (track) => track.id !== action.payload
      );
    },

    // Svuota completamente la lista dei preferiti
    clearFavorites: (state) => {
      state.tracks = [];
    },
  },
});

export const { addFavorite, removeFavorite, clearFavorites } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
