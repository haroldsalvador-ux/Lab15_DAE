import { beforeEach, describe, expect, it } from "vitest";

import { useLibraryStore } from "@/store/library-store";
import type { PurchasableMovie } from "@/types/cart";

const matrix: PurchasableMovie = {
  id: 603,
  title: "Matrix",
  posterUrl: null,
  price: 10.99,
  releaseYear: "1999",
};

const fightClub: PurchasableMovie = {
  id: 550,
  title: "Fight Club",
  posterUrl: null,
  price: 9.99,
  releaseYear: "1999",
};

describe("library-store", () => {
  beforeEach(() => {
    useLibraryStore.setState({ orders: [] });
  });

  it("purchase crea una orden con el total correcto", () => {
    const order = useLibraryStore.getState().purchase([matrix, fightClub]);
    expect(order.items).toHaveLength(2);
    expect(order.total).toBe(20.98);
    expect(order.id).toMatch(/^ORD-/);
    expect(useLibraryStore.getState().orders).toHaveLength(1);
  });

  it("isOwned reconoce películas compradas", () => {
    useLibraryStore.getState().purchase([matrix]);
    expect(useLibraryStore.getState().isOwned(matrix.id)).toBe(true);
    expect(useLibraryStore.getState().isOwned(fightClub.id)).toBe(false);
  });

  it("ownedMovies deduplica entre órdenes", () => {
    const { purchase } = useLibraryStore.getState();
    purchase([matrix]);
    purchase([matrix, fightClub]);
    expect(useLibraryStore.getState().ownedMovies()).toHaveLength(2);
  });

  it("las órdenes se guardan de la más reciente a la más antigua", () => {
    const { purchase } = useLibraryStore.getState();
    const first = purchase([matrix]);
    const second = purchase([fightClub]);
    const orders = useLibraryStore.getState().orders;
    expect(orders[0].id).toBe(second.id);
    expect(orders[1].id).toBe(first.id);
  });
});
