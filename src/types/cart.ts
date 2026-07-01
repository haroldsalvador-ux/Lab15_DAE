import type { Movie } from "@/types/movie";

// Snapshot ligero de una pelicula usado en el carrito y la biblioteca.
// Se guarda una copia (no una referencia a la API) para que las compras
// persistan aunque la data remota cambie.
export type PurchasableMovie = Pick<
  Movie,
  "id" | "title" | "posterUrl" | "price" | "releaseYear"
>;

export interface PurchaseOrder {
  id: string;
  items: PurchasableMovie[];
  total: number;
  purchasedAt: string;
}

export function toPurchasable(movie: Movie): PurchasableMovie {
  return {
    id: movie.id,
    title: movie.title,
    posterUrl: movie.posterUrl,
    price: movie.price,
    releaseYear: movie.releaseYear,
  };
}
