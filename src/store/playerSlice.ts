import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { DeezerTrack } from "../types/deezer";

/**
 * Stato del player: gestisce la traccia corrente e lo stato di riproduzione
 * Usato per popolare il componente Player in basso e sincronizzare UI
 */
interface PlayerState {
  currentTrack: DeezerTrack | null; // Traccia attualmente selezionata
  isPlaying: boolean; // Stato play/pause (non controlla audio reale)
}

const initialState: PlayerState = {
  currentTrack: null,
  isPlaying: false,
};

/**
 * Slice Redux per il player musicale
 * Actions:
 * - setCurrentTrack: Imposta la traccia corrente quando l'utente clicca una card
 * - togglePlayPause: Alterna stato play/pause (solo UI, audio non implementato)
 * - clearTrack: Rimuove la traccia corrente
 */
const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    // Imposta una nuova traccia e la avvia automaticamente
    setCurrentTrack: (state, action: PayloadAction<DeezerTrack>) => {
      state.currentTrack = action.payload;
      state.isPlaying = true; // Auto-play quando si seleziona una traccia
    },

    // Toggle dello stato play/pause
    togglePlayPause: (state) => {
      state.isPlaying = !state.isPlaying;
    },

    // Rimuove la traccia corrente e ferma la riproduzione
    clearTrack: (state) => {
      state.currentTrack = null;
      state.isPlaying = false;
    },
  },
});

export const { setCurrentTrack, togglePlayPause, clearTrack } =
  playerSlice.actions;
export default playerSlice.reducer;
