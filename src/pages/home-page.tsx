import { Link } from "react-router-dom";

import HeroSection from "@/components/home/hero-section";
import PageContainer from "@/components/layout/page-container";
import MoviesGrid from "@/components/movies/movies-grid";
import { usePopularMovies } from "@/hooks/use-movies";

const HomePage = () => {
  const { data, isLoading, isError } = usePopularMovies(1);

  const featured = data?.movies.slice(0, 8) ?? [];

  return (
    <>
      <PageContainer>
        <HeroSection />
      </PageContainer>

      <PageContainer>
        <section className="py-4 pb-16">
          <header className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold">Películas populares</h2>
              <p className="mt-2 text-muted-foreground">
                Los estrenos más vistos ahora mismo.
              </p>
            </div>

            <Link
              to="/movies"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Ver todas
            </Link>
          </header>

          {isError ? (
            <p className="text-sm text-destructive">
              No se pudieron cargar las películas. Revisa tu conexión o la API key.
            </p>
          ) : (
            <MoviesGrid movies={featured} isLoading={isLoading} skeletonCount={8} />
          )}
        </section>
      </PageContainer>
    </>
  );
};

export default HomePage;
