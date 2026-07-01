import { describe, expect, it } from "vitest";

import { mapMovie, priceFromMovie, tmdbImageUrl } from "@/lib/tmdb";
import type { TmdbMovie } from "@/types/tmdb";

const rawMovie: TmdbMovie = {
  id: 603,
  title: "Matrix",
  original_title: "The Matrix",
  overview: "Un hacker descubre la verdad.",
  poster_path: "/poster.jpg",
  backdrop_path: "/backdrop.jpg",
  release_date: "1999-03-31",
  vote_average: 8.234,
  vote_count: 25000,
  popularity: 100,
  genre_ids: [28, 878],
  adult: false,
  original_language: "en",
};

describe("tmdbImageUrl", () => {
  it("construye la URL con el tamaño indicado", () => {
    expect(tmdbImageUrl("/poster.jpg", "w500")).toBe(
      "https://image.tmdb.org/t/p/w500/poster.jpg",
    );
  });

  it("devuelve null cuando no hay path", () => {
    expect(tmdbImageUrl(null)).toBeNull();
  });
});

describe("priceFromMovie", () => {
  it("es determinista para el mismo id", () => {
    expect(priceFromMovie(603)).toBe(priceFromMovie(603));
  });

  it("está dentro del rango esperado", () => {
    const price = priceFromMovie(603);
    expect(price).toBeGreaterThanOrEqual(7.99);
    expect(price).toBeLessThanOrEqual(19.99);
  });
});

describe("mapMovie", () => {
  it("mapea la respuesta cruda al modelo de dominio", () => {
    const movie = mapMovie(rawMovie);

    expect(movie.id).toBe(603);
    expect(movie.title).toBe("Matrix");
    expect(movie.posterUrl).toBe(
      "https://image.tmdb.org/t/p/w500/poster.jpg",
    );
    expect(movie.rating).toBe(8.2); // redondeado a 1 decimal
    expect(movie.releaseYear).toBe("1999");
    expect(movie.genreIds).toEqual([28, 878]);
    expect(movie.price).toBe(priceFromMovie(603));
  });

  it("maneja poster y fecha ausentes", () => {
    const movie = mapMovie({
      ...rawMovie,
      poster_path: null,
      release_date: "",
    });
    expect(movie.posterUrl).toBeNull();
    expect(movie.releaseYear).toBe("—");
  });
});
