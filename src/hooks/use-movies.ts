import { keepPreviousData, useQuery } from "@tanstack/react-query";

import {
  getGenres,
  getMovieDetail,
  getMoviesByGenre,
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  searchMovies,
} from "@/services/movies-service";
import { useFiltersStore } from "@/store/filters-store";

export const movieKeys = {
  all: ["movies"] as const,
  popular: (page: number) => [...movieKeys.all, "popular", page] as const,
  topRated: (page: number) => [...movieKeys.all, "top-rated", page] as const,
  nowPlaying: (page: number) => [...movieKeys.all, "now-playing", page] as const,
  search: (query: string, page: number) =>
    [...movieKeys.all, "search", query, page] as const,
  byGenre: (genreId: number, page: number) =>
    [...movieKeys.all, "genre", genreId, page] as const,
  detail: (id: number) => [...movieKeys.all, "detail", id] as const,
  genres: () => [...movieKeys.all, "genres"] as const,
};

export function usePopularMovies(page = 1) {
  return useQuery({
    queryKey: movieKeys.popular(page),
    queryFn: () => getPopularMovies(page),
    placeholderData: keepPreviousData,
  });
}

export function useTopRatedMovies(page = 1) {
  return useQuery({
    queryKey: movieKeys.topRated(page),
    queryFn: () => getTopRatedMovies(page),
    placeholderData: keepPreviousData,
  });
}

export function useNowPlayingMovies(page = 1) {
  return useQuery({
    queryKey: movieKeys.nowPlaying(page),
    queryFn: () => getNowPlayingMovies(page),
    placeholderData: keepPreviousData,
  });
}

export function useSearchMovies(query: string, page = 1) {
  const trimmed = query.trim();
  return useQuery({
    queryKey: movieKeys.search(trimmed, page),
    queryFn: () => searchMovies(trimmed, page),
    enabled: trimmed.length > 0,
    placeholderData: keepPreviousData,
  });
}

export function useMovieDetail(movieId: number) {
  return useQuery({
    queryKey: movieKeys.detail(movieId),
    queryFn: () => getMovieDetail(movieId),
    enabled: Number.isFinite(movieId) && movieId > 0,
  });
}

export function useGenres() {
  return useQuery({
    queryKey: movieKeys.genres(),
    queryFn: getGenres,
    staleTime: 1000 * 60 * 60, // Los generos casi no cambian: 1h.
  });
}

// Hook consolidado del listado: resuelve la fuente segun los filtros activos
// (busqueda > genero > categoria). Comparte estado con el filters-store.
export function useMoviesList() {
  const category = useFiltersStore((state) => state.category);
  const genreId = useFiltersStore((state) => state.genreId);
  const search = useFiltersStore((state) => state.search);
  const page = useFiltersStore((state) => state.page);

  const trimmed = search.trim();

  const queryKey = trimmed
    ? movieKeys.search(trimmed, page)
    : genreId
      ? movieKeys.byGenre(genreId, page)
      : category === "top_rated"
        ? movieKeys.topRated(page)
        : category === "now_playing"
          ? movieKeys.nowPlaying(page)
          : movieKeys.popular(page);

  return useQuery({
    queryKey,
    queryFn: () => {
      if (trimmed) return searchMovies(trimmed, page);
      if (genreId) return getMoviesByGenre(genreId, page);
      if (category === "top_rated") return getTopRatedMovies(page);
      if (category === "now_playing") return getNowPlayingMovies(page);
      return getPopularMovies(page);
    },
    placeholderData: keepPreviousData,
  });
}
