import { create } from "zustand";

export type MovieCategory = "popular" | "top_rated" | "now_playing";

interface FiltersState {
  category: MovieCategory;
  genreId: number | null;
  search: string;
  page: number;
  setCategory: (category: MovieCategory) => void;
  setGenre: (genreId: number | null) => void;
  setSearch: (search: string) => void;
  setPage: (page: number) => void;
  reset: () => void;
}

const initialState = {
  category: "popular" as MovieCategory,
  genreId: null,
  search: "",
  page: 1,
};

export const useFiltersStore = create<FiltersState>()((set) => ({
  ...initialState,

  // Cambiar categoria limpia genero/busqueda y vuelve a la pagina 1.
  setCategory: (category) =>
    set({ category, genreId: null, search: "", page: 1 }),

  // Filtrar por genero es excluyente con la busqueda.
  setGenre: (genreId) => set({ genreId, search: "", page: 1 }),

  // Buscar es excluyente con el filtro por genero.
  setSearch: (search) => set({ search, genreId: null, page: 1 }),

  setPage: (page) => set({ page }),

  reset: () => set(initialState),
}));
