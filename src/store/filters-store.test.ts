import { beforeEach, describe, expect, it } from "vitest";

import { useFiltersStore } from "@/store/filters-store";

describe("filters-store", () => {
  beforeEach(() => {
    useFiltersStore.getState().reset();
  });

  it("cambiar categoría limpia género/búsqueda y vuelve a la página 1", () => {
    const store = useFiltersStore.getState();
    store.setPage(5);
    store.setGenre(28);
    store.setCategory("top_rated");

    const state = useFiltersStore.getState();
    expect(state.category).toBe("top_rated");
    expect(state.genreId).toBeNull();
    expect(state.page).toBe(1);
  });

  it("búsqueda y género son mutuamente excluyentes", () => {
    const store = useFiltersStore.getState();

    store.setGenre(28);
    expect(useFiltersStore.getState().genreId).toBe(28);

    store.setSearch("matrix");
    expect(useFiltersStore.getState().genreId).toBeNull();
    expect(useFiltersStore.getState().search).toBe("matrix");

    store.setGenre(35);
    expect(useFiltersStore.getState().search).toBe("");
    expect(useFiltersStore.getState().genreId).toBe(35);
  });

  it("setPage no reinicia los demás filtros", () => {
    const store = useFiltersStore.getState();
    store.setGenre(28);
    store.setPage(3);
    const state = useFiltersStore.getState();
    expect(state.page).toBe(3);
    expect(state.genreId).toBe(28);
  });
});
