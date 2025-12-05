/**
 * Tipi TypeScript per le risposte dell'API Deezer
 * Basati sulla struttura reale dell'endpoint Strive School proxy
 */

// Rappresenta un artista Deezer con tutte le sue immagini di copertina
export interface DeezerArtist {
  id: number;
  name: string;
  link: string;
  picture: string;
  picture_small: string;
  picture_medium: string;
  picture_big: string;
  picture_xl: string;
  tracklist: string;
  type: "artist";
}

// Rappresenta un album Deezer con le sue cover in varie dimensioni
export interface DeezerAlbum {
  id: number;
  title: string;
  cover: string;
  cover_small: string;
  cover_medium: string;
  cover_big: string;
  cover_xl: string;
  md5_image: string;
  tracklist: string;
  type: "album";
}

// Rappresenta una singola traccia musicale con metadati completi
export interface DeezerTrack {
  id: number;
  readable: boolean;
  title: string;
  title_short: string;
  title_version?: string; // Opzionale perché non sempre presente
  link: string;
  duration: number; // Durata in secondi
  rank: number; // Popolarità del brano
  explicit_lyrics: boolean;
  explicit_content_lyrics: number;
  explicit_content_cover: number;
  preview: string; // URL del preview audio (30 secondi)
  md5_image: string;
  artist: DeezerArtist;
  album: DeezerAlbum;
  type: "track";
}

// Risposta completa dell'API di ricerca Deezer
export interface DeezerSearchResponse {
  data: DeezerTrack[];
  total?: number; // Numero totale di risultati (se presente)
  next?: string; // URL per la paginazione (se presente)
}
