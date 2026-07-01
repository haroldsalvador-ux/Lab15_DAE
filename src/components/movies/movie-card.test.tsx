import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it } from "vitest";

import MovieCard from "@/components/movies/movie-card";
import { useCartStore } from "@/store/cart-store";
import { useLibraryStore } from "@/store/library-store";
import type { Movie } from "@/types/movie";

const movie: Movie = {
  id: 603,
  title: "Matrix",
  posterUrl: "https://image.tmdb.org/t/p/w500/poster.jpg",
  backdropUrl: null,
  synopsis: "Un hacker descubre la verdad.",
  rating: 8.2,
  voteCount: 25000,
  releaseDate: "1999-03-31",
  releaseYear: "1999",
  genreIds: [28, 878],
  price: 10.99,
};

function renderCard() {
  return render(
    <MemoryRouter>
      <MovieCard movie={movie} />
    </MemoryRouter>,
  );
}

describe("MovieCard", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
    useLibraryStore.setState({ orders: [] });
  });

  it("muestra título, año, rating y precio", () => {
    renderCard();
    expect(screen.getByText("Matrix")).toBeInTheDocument();
    expect(screen.getByText("1999")).toBeInTheDocument();
    expect(screen.getByText("8.2")).toBeInTheDocument();
    expect(screen.getByText("$10.99")).toBeInTheDocument();
  });

  it("enlaza al detalle de la película", () => {
    renderCard();
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/movies/603");
  });

  it("agrega la película al carrito al hacer clic en Agregar", async () => {
    const user = userEvent.setup();
    renderCard();

    expect(useCartStore.getState().isInCart(movie.id)).toBe(false);

    await user.click(screen.getByRole("button", { name: /agregar/i }));

    expect(useCartStore.getState().isInCart(movie.id)).toBe(true);
    expect(screen.getByText(/en el carrito/i)).toBeInTheDocument();
  });

  it("muestra 'En tu biblioteca' si ya fue comprada", () => {
    useLibraryStore.getState().purchase([
      {
        id: movie.id,
        title: movie.title,
        posterUrl: movie.posterUrl,
        price: movie.price,
        releaseYear: movie.releaseYear,
      },
    ]);

    renderCard();
    expect(screen.getByText(/en tu biblioteca/i)).toBeInTheDocument();
  });
});
