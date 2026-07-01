import type { Movie } from "@/types/movie";

import { Skeleton } from "@/components/ui/skeleton";

import MovieCard from "./movie-card";

interface Props {
  movies?: Movie[];
  isLoading?: boolean;
  skeletonCount?: number;
}

const MoviesGrid = ({
  movies = [],
  isLoading = false,
  skeletonCount = 8,
}: Props) => {
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
      {isLoading
        ? Array.from({ length: skeletonCount }).map((_, index) => (
            <div key={index} className="space-y-3">
              <Skeleton className="aspect-2/3 w-full rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          ))
        : movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
    </div>
  );
};

export default MoviesGrid;
