import { configureStore } from "@reduxjs/toolkit";
import playerReducer from "./playerSlice";
import favoritesReducer from "./favoritesSlice";

/**
 * Redux Store globale dell'applicazione Apple Music Clone
 * Combina due slice principali:
 * - player: gestisce traccia corrente e stato play/pause
 * - favorites: gestisce lista brani preferiti dell'utente
 */
export const store = configureStore({
  reducer: {
    player: playerReducer,
    favorites: favoritesReducer,
  },
});

// Tipi TypeScript per l'intero stato Redux e per il dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
