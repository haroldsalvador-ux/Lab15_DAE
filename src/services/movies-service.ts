import { tmdbClient } from "@/services/tmdb-client";
import { mapMovie, mapMovieDetail } from "@/lib/tmdb";
import type { Genre, Movie, MovieDetail } from "@/types/movie";
import type {
  TmdbGenreList,
  TmdbMovie,
  TmdbMovieDetail,
  TmdbPaginatedResponse,
} from "@/types/tmdb";

export interface PaginatedMovies {
  page: number;
  totalPages: number;
  totalResults: number;
  movies: Movie[];
}

function toPaginated(
  data: TmdbPaginatedResponse<TmdbMovie>,
): PaginatedMovies {
  return {
    page: data.page,
    // TMDB limita la paginacion a 500 paginas.
    totalPages: Math.min(data.total_pages, 500),
    totalResults: data.total_results,
    movies: data.results.map(mapMovie),
  };
}

export async function getPopularMovies(page = 1): Promise<PaginatedMovies> {
  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovie>>(
    "/movie/popular",
    { params: { page } },
  );
  return toPaginated(data);
}

export async function getTopRatedMovies(page = 1): Promise<PaginatedMovies> {
  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovie>>(
    "/movie/top_rated",
    { params: { page } },
  );
  return toPaginated(data);
}

export async function getNowPlayingMovies(page = 1): Promise<PaginatedMovies> {
  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovie>>(
    "/movie/now_playing",
    { params: { page } },
  );
  return toPaginated(data);
}

export async function searchMovies(
  query: string,
  page = 1,
): Promise<PaginatedMovies> {
  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovie>>(
    "/search/movie",
    { params: { query, page, include_adult: false } },
  );
  return toPaginated(data);
}

export async function getMoviesByGenre(
  genreId: number,
  page = 1,
): Promise<PaginatedMovies> {
  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovie>>(
    "/discover/movie",
    { params: { with_genres: genreId, page, sort_by: "popularity.desc" } },
  );
  return toPaginated(data);
}

export async function getMovieDetail(movieId: number): Promise<MovieDetail> {
  const { data } = await tmdbClient.get<TmdbMovieDetail>(
    `/movie/${movieId}`,
    { params: { append_to_response: "credits" } },
  );
  return mapMovieDetail(data);
}

export async function getGenres(): Promise<Genre[]> {
  const { data } = await tmdbClient.get<TmdbGenreList>("/genre/movie/list");
  return data.genres;
}
