import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { PurchasableMovie, PurchaseOrder } from "@/types/cart";

interface LibraryState {
  orders: PurchaseOrder[];
  // Registra una compra: crea una orden y agrega las peliculas a la biblioteca.
  purchase: (items: PurchasableMovie[]) => PurchaseOrder;
  isOwned: (movieId: number) => boolean;
  ownedMovies: () => PurchasableMovie[];
}

function createOrderId(): string {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      orders: [],

      purchase: (items) => {
        const total = Number(
          items.reduce((sum, item) => sum + item.price, 0).toFixed(2),
        );
        const order: PurchaseOrder = {
          id: createOrderId(),
          items,
          total,
          purchasedAt: new Date().toISOString(),
        };
        set((state) => ({ orders: [order, ...state.orders] }));
        return order;
      },

      isOwned: (movieId) =>
        get().orders.some((order) =>
          order.items.some((item) => item.id === movieId),
        ),

      ownedMovies: () => {
        const map = new Map<number, PurchasableMovie>();
        for (const order of get().orders) {
          for (const item of order.items) {
            map.set(item.id, item);
          }
        }
        return Array.from(map.values());
      },
    }),
    {
      name: "cinespoilers-library",
    },
  ),
);

export const selectOwnedCount = (state: LibraryState) => {
  const ids = new Set<number>();
  for (const order of state.orders) {
    for (const item of order.items) ids.add(item.id);
  }
  return ids.size;
};
