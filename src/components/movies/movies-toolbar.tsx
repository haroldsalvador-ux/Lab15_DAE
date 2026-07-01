import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useGenres } from "@/hooks/use-movies";
import {
  type MovieCategory,
  useFiltersStore,
} from "@/store/filters-store";

const categories: { value: MovieCategory; label: string }[] = [
  { value: "popular", label: "Populares" },
  { value: "top_rated", label: "Mejor valoradas" },
  { value: "now_playing", label: "En cartelera" },
];

export function MoviesToolbar() {
  const category = useFiltersStore((state) => state.category);
  const genreId = useFiltersStore((state) => state.genreId);
  const storeSearch = useFiltersStore((state) => state.search);
  const setCategory = useFiltersStore((state) => state.setCategory);
  const setGenre = useFiltersStore((state) => state.setGenre);
  const setSearch = useFiltersStore((state) => state.setSearch);

  const [term, setTerm] = useState(storeSearch);
  const debounced = useDebouncedValue(term, 400);

  // Sincroniza el termino debounced hacia el store.
  useEffect(() => {
    if (debounced.trim() !== storeSearch) {
      setSearch(debounced);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const { data: genres } = useGenres();

  const searchActive = storeSearch.trim().length > 0;

  return (
    <div className="space-y-6">
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Buscar películas..."
          className="pl-9"
        />
        {term && (
          <button
            type="button"
            onClick={() => setTerm("")}
            aria-label="Limpiar búsqueda"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {!searchActive && (
        <>
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <Button
                key={item.value}
                size="sm"
                variant={
                  category === item.value && !genreId ? "default" : "outline"
                }
                onClick={() => setCategory(item.value)}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {genres && genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <Badge
                  key={genre.id}
                  variant={genreId === genre.id ? "default" : "outline"}
                  className="cursor-pointer select-none"
                  onClick={() =>
                    setGenre(genreId === genre.id ? null : genre.id)
                  }
                >
                  {genre.name}
                </Badge>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
