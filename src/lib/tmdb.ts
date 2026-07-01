import type {
  TmdbCredits,
  TmdbMovie,
  TmdbMovieDetail,
} from "@/types/tmdb";
import type { CastMember, Movie, MovieDetail } from "@/types/movie";

const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL;

// Construye la URL completa de una imagen de TMDB para un tamano dado.
export function tmdbImageUrl(
  path: string | null,
  size: "w200" | "w300" | "w500" | "w780" | "w1280" | "original" = "w500",
): string | null {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
}

// Deriva un precio de venta estable a partir del id de la pelicula.
// Rango aproximado: 7.99 - 19.99 (moneda simulada).
export function priceFromMovie(id: number): number {
  const base = 8 + (id % 12);
  return Number((base - 0.01).toFixed(2));
}

function releaseYear(releaseDate: string): string {
  return releaseDate ? releaseDate.slice(0, 4) : "—";
}

// Mapea una pelicula cruda de TMDB al modelo de dominio.
export function mapMovie(raw: TmdbMovie): Movie {
  return {
    id: raw.id,
    title: raw.title,
    posterUrl: tmdbImageUrl(raw.poster_path, "w500"),
    backdropUrl: tmdbImageUrl(raw.backdrop_path, "w1280"),
    synopsis: raw.overview,
    rating: Number(raw.vote_average.toFixed(1)),
    voteCount: raw.vote_count,
    releaseDate: raw.release_date,
    releaseYear: releaseYear(raw.release_date),
    genreIds: raw.genre_ids ?? [],
    price: priceFromMovie(raw.id),
  };
}

function mapCast(credits: TmdbCredits | undefined): CastMember[] {
  if (!credits) return [];
  return credits.cast
    .slice(0, 12)
    .map((member) => ({
      id: member.id,
      name: member.name,
      character: member.character,
      photoUrl: tmdbImageUrl(member.profile_path, "w200"),
    }));
}

// Mapea el detalle crudo de TMDB al modelo de dominio.
export function mapMovieDetail(raw: TmdbMovieDetail): MovieDetail {
  return {
    id: raw.id,
    title: raw.title,
    posterUrl: tmdbImageUrl(raw.poster_path, "w500"),
    backdropUrl: tmdbImageUrl(raw.backdrop_path, "w1280"),
    synopsis: raw.overview,
    rating: Number(raw.vote_average.toFixed(1)),
    voteCount: raw.vote_count,
    releaseDate: raw.release_date,
    releaseYear: releaseYear(raw.release_date),
    genreIds: (raw.genres ?? []).map((g) => g.id),
    price: priceFromMovie(raw.id),
    genres: raw.genres ?? [],
    runtime: raw.runtime,
    tagline: raw.tagline,
    status: raw.status,
    cast: mapCast(raw.credits),
  };
}
