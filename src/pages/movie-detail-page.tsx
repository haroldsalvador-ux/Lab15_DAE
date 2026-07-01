import { ArrowLeft, Clock, Film, Star } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { AddToCartButton } from "@/components/movies/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useMovieDetail } from "@/hooks/use-movies";
import { toPurchasable } from "@/types/cart";
import { useCartStore } from "@/store/cart-store";
import { useLibraryStore } from "@/store/library-store";

function formatRuntime(minutes: number | null): string | null {
  if (!minutes) return null;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

export function MovieDetailPage() {
  const { movieId } = useParams();
  const id = Number(movieId);
  const navigate = useNavigate();

  const { data: movie, isLoading, isError } = useMovieDetail(id);

  const addItem = useCartStore((state) => state.addItem);
  const owned = useLibraryStore((state) =>
    movie ? state.isOwned(movie.id) : false,
  );

  if (isLoading) {
    return (
      <PageContainer>
        <div className="py-10">
          <div className="grid gap-8 md:grid-cols-[300px_1fr]">
            <Skeleton className="aspect-2/3 w-full rounded-xl" />
            <div className="space-y-4">
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        </div>
      </PageContainer>
    );
  }

  if (isError || !movie) {
    return (
      <PageContainer>
        <div className="py-24 text-center">
          <h1 className="text-2xl font-bold">Película no encontrada</h1>
          <p className="mt-2 text-muted-foreground">
            No pudimos cargar los detalles de esta película.
          </p>
          <Button asChild className="mt-6">
            <Link to="/movies">Volver al catálogo</Link>
          </Button>
        </div>
      </PageContainer>
    );
  }

  const runtime = formatRuntime(movie.runtime);

  const handleBuyNow = () => {
    if (!owned) {
      addItem(toPurchasable(movie));
    }
    navigate("/checkout");
  };

  return (
    <>
      {/* Backdrop */}
      <div className="relative h-[280px] w-full overflow-hidden bg-muted md:h-[380px]">
        {movie.backdropUrl && (
          <img
            src={movie.backdropUrl}
            alt=""
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10" />
      </div>

      <PageContainer>
        <div className="relative -mt-32 pb-16">
          <Button asChild variant="ghost" size="sm" className="mb-4">
            <Link to="/movies">
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
          </Button>

          <div className="grid gap-8 md:grid-cols-[300px_1fr]">
            <div className="mx-auto w-full max-w-[300px]">
              <div className="aspect-2/3 w-full overflow-hidden rounded-xl bg-muted shadow-xl">
                {movie.posterUrl ? (
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Film className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
              </div>
            </div>

            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="mt-2 text-lg italic text-muted-foreground">
                  {movie.tagline}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-1 font-medium">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  {movie.rating.toFixed(1)}
                  <span className="text-muted-foreground">
                    ({movie.voteCount.toLocaleString()})
                  </span>
                </span>

                <span className="text-muted-foreground">
                  {movie.releaseYear}
                </span>

                {runtime && (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {runtime}
                  </span>
                )}
              </div>

              {movie.genres.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <Badge key={genre.id} variant="secondary">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
              )}

              <div className="mt-6">
                <h2 className="text-lg font-semibold">Sinopsis</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {movie.synopsis || "Sin sinopsis disponible."}
                </p>
              </div>

              {/* Compra */}
              <div className="mt-8 flex flex-wrap items-center gap-4 rounded-xl border p-4">
                <div>
                  <p className="text-sm text-muted-foreground">Precio</p>
                  <p className="text-2xl font-bold">
                    ${movie.price.toFixed(2)}
                  </p>
                </div>

                <div className="ml-auto flex items-center gap-2">
                  <AddToCartButton movie={movie} size="default" />

                  {!owned && (
                    <Button size="default" variant="default" onClick={handleBuyNow}>
                      Comprar ahora
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Reparto */}
          {movie.cast.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 text-2xl font-bold">Reparto</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {movie.cast.map((member) => (
                  <div key={member.id} className="text-center">
                    <div className="mx-auto aspect-square w-full overflow-hidden rounded-full bg-muted">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                          <Film className="h-6 w-6" />
                        </div>
                      )}
                    </div>
                    <p className="mt-2 truncate text-sm font-medium">
                      {member.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {member.character}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </PageContainer>
    </>
  );
}
