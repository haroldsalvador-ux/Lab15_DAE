import { SearchX } from "lucide-react";

import PageContainer from "@/components/layout/page-container";
import MoviesGrid from "@/components/movies/movies-grid";
import { MoviesToolbar } from "@/components/movies/movies-toolbar";
import { Pagination } from "@/components/movies/pagination";
import { useMoviesList } from "@/hooks/use-movies";
import { useFiltersStore } from "@/store/filters-store";

export function MoviesPage() {
  const { data, isLoading, isError, isFetching } = useMoviesList();
  const page = useFiltersStore((state) => state.page);
  const setPage = useFiltersStore((state) => state.setPage);

  const movies = data?.movies ?? [];
  const noResults = !isLoading && !isError && movies.length === 0;

  return (
    <PageContainer>
      <div className="py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Películas</h1>
          <p className="mt-2 text-muted-foreground">
            Explora el catálogo, filtra por categoría o género y busca tu
            próxima película.
          </p>
        </header>

        <MoviesToolbar />

        <div className="mt-8">
          {isError ? (
            <p className="py-16 text-center text-destructive">
              Ocurrió un error al cargar las películas. Intenta de nuevo.
            </p>
          ) : noResults ? (
            <div className="flex flex-col items-center py-16 text-center">
              <SearchX className="mb-4 h-10 w-10 text-muted-foreground" />
              <p className="font-medium">Sin resultados</p>
              <p className="mt-1 text-sm text-muted-foreground">
                No encontramos películas con esos filtros.
              </p>
            </div>
          ) : (
            <>
              <div className={isFetching ? "opacity-60 transition-opacity" : ""}>
                <MoviesGrid
                  movies={movies}
                  isLoading={isLoading}
                  skeletonCount={20}
                />
              </div>

              {data && (
                <Pagination
                  page={page}
                  totalPages={data.totalPages}
                  onPageChange={setPage}
                />
              )}
            </>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
