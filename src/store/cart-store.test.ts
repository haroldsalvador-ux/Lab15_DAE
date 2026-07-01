import { beforeEach, describe, expect, it } from "vitest";

import {
  selectCartCount,
  selectCartTotal,
  useCartStore,
} from "@/store/cart-store";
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

describe("cart-store", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("agrega ítems al carrito", () => {
    useCartStore.getState().addItem(matrix);
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it("no duplica el mismo ítem", () => {
    const { addItem } = useCartStore.getState();
    addItem(matrix);
    addItem(matrix);
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it("elimina un ítem por id", () => {
    const { addItem, removeItem } = useCartStore.getState();
    addItem(matrix);
    addItem(fightClub);
    removeItem(matrix.id);
    expect(useCartStore.getState().items).toEqual([fightClub]);
  });

  it("isInCart refleja el estado", () => {
    useCartStore.getState().addItem(matrix);
    expect(useCartStore.getState().isInCart(matrix.id)).toBe(true);
    expect(useCartStore.getState().isInCart(fightClub.id)).toBe(false);
  });

  it("clear vacía el carrito", () => {
    useCartStore.getState().addItem(matrix);
    useCartStore.getState().clear();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("los selectores calculan cantidad y total", () => {
    const { addItem } = useCartStore.getState();
    addItem(matrix);
    addItem(fightClub);
    const state = useCartStore.getState();
    expect(selectCartCount(state)).toBe(2);
    expect(selectCartTotal(state)).toBe(20.98);
  });
});
