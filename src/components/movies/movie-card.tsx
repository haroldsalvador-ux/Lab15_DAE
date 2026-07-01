import { Film, Star } from "lucide-react";
import { Link } from "react-router-dom";

import type { Movie } from "@/types/movie";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AddToCartButton } from "@/components/movies/add-to-cart-button";

interface Props {
  movie: Movie;
}

const MovieCard = ({ movie }: Props) => {
  return (
    <article>
      <Link to={`/movies/${movie.id}`} className="group block">
        <Card className="overflow-hidden pt-0 transition-shadow hover:shadow-lg">
          <div className="relative aspect-2/3 w-full overflow-hidden bg-muted">
            {movie.posterUrl ? (
              <img
                src={movie.posterUrl}
                alt={movie.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <Film className="h-10 w-10" />
              </div>
            )}

            <Badge
              variant="secondary"
              className="absolute right-2 top-2 gap-1 bg-black/70 text-white"
            >
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              {movie.rating.toFixed(1)}
            </Badge>
          </div>

          <CardHeader>
            <CardTitle className="line-clamp-1">
              {movie.title}
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="mb-3 text-sm text-muted-foreground">
              {movie.releaseYear}
            </p>

            <p className="line-clamp-2 text-sm text-muted-foreground">
              {movie.synopsis || "Sin sinopsis disponible."}
            </p>
          </CardContent>

          <CardFooter className="mt-auto flex items-center justify-between gap-2">
            <span className="text-lg font-semibold">
              ${movie.price.toFixed(2)}
            </span>

            <AddToCartButton movie={movie} />
          </CardFooter>
        </Card>
      </Link>
    </article>
  );
};

export default MovieCard;
