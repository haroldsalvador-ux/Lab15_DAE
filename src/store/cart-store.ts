import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { PurchasableMovie } from "@/types/cart";

interface CartState {
  items: PurchasableMovie[];
  addItem: (movie: PurchasableMovie) => void;
  removeItem: (movieId: number) => void;
  clear: () => void;
  isInCart: (movieId: number) => boolean;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (movie) =>
        set((state) => {
          if (state.items.some((item) => item.id === movie.id)) {
            return state;
          }
          return { items: [...state.items, movie] };
        }),

      removeItem: (movieId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== movieId),
        })),

      clear: () => set({ items: [] }),

      isInCart: (movieId) =>
        get().items.some((item) => item.id === movieId),
    }),
    {
      name: "cinespoilers-cart",
    },
  ),
);

// Selectores derivados (evitan recalcular en cada render del store completo).
export const selectCartCount = (state: CartState) => state.items.length;

export const selectCartTotal = (state: CartState) =>
  Number(
    state.items.reduce((sum, item) => sum + item.price, 0).toFixed(2),
  );
