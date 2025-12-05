import type { DeezerSearchResponse } from "../types/deezer";

// URL base dell'endpoint proxy Strive School per Deezer
const DEEZER_API_BASE = "https://striveschool-api.herokuapp.com/api/deezer";

/**
 * Recupera brani da Deezer tramite query di ricerca
 * @param query - Stringa di ricerca (es. "queen", "pop", "rock")
 * @returns Promise con la risposta tipizzata contenente array di tracce
 * @throws Error se la richiesta fallisce o la risposta non è valida
 */
export const fetchDeezerTracks = async (
  query: string
): Promise<DeezerSearchResponse> => {
  try {
    // Costruisce l'URL completo con parametro di ricerca
    const url = `${DEEZER_API_BASE}/search?q=${encodeURIComponent(query)}`;

    const response = await fetch(url);

    // Gestione errori HTTP (4xx, 5xx)
    if (!response.ok) {
      throw new Error(
        `Errore API Deezer: ${response.status} ${response.statusText}`
      );
    }

    // Parsing della risposta JSON
    const data: DeezerSearchResponse = await response.json();

    // Validazione minima: verifica presenza array data
    if (!data.data || !Array.isArray(data.data)) {
      throw new Error("Risposta API Deezer non valida: campo 'data' mancante");
    }

    return data;
  } catch (error) {
    // Re-throw con messaggio più chiaro per gestione in componenti
    if (error instanceof Error) {
      throw new Error(`Impossibile recuperare brani: ${error.message}`);
    }
    throw new Error("Errore sconosciuto durante la chiamata API Deezer");
  }
};

/**
 * Recupera brani da query multiple in parallelo (per "Nuove uscite" con generi diversi)
 * @param queries - Array di stringhe di ricerca (es. ["pop", "rock", "rap"])
 * @returns Promise con array di risposte (un elemento per query)
 */
export const fetchMultipleDeezerQueries = async (
  queries: string[]
): Promise<DeezerSearchResponse[]> => {
  try {
    // Esegue tutte le fetch in parallelo con Promise.all
    const promises = queries.map((query) => fetchDeezerTracks(query));
    return await Promise.all(promises);
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Errore durante fetch multipla: ${error.message}`);
    }
    throw new Error("Errore sconosciuto durante fetch multipla");
  }
};
