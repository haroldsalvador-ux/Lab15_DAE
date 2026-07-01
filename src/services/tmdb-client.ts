import axios from "axios";

const baseURL = import.meta.env.VITE_TMDB_BASE_URL;
const apiKey = import.meta.env.VITE_TMDB_API_KEY;

// Cliente axios dedicado a la API de TMDB.
// Se autentica con el api_key (v3) enviado como query param en cada request.
export const tmdbClient = axios.create({
  baseURL,
  params: {
    api_key: apiKey,
    language: "es-ES",
  },
});
