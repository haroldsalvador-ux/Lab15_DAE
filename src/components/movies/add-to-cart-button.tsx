import { Check, Plus, ShoppingCart } from "lucide-react";

import type { Movie } from "@/types/movie";
import { toPurchasable } from "@/types/cart";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart-store";
import { useLibraryStore } from "@/store/library-store";

interface Props {
  movie: Movie;
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function AddToCartButton({ movie, size = "sm", className }: Props) {
  const inCart = useCartStore((state) => state.isInCart(movie.id));
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const owned = useLibraryStore((state) => state.isOwned(movie.id));

  if (owned) {
    return (
      <Button size={size} variant="secondary" disabled className={className}>
        <Check className="h-4 w-4" />
        En tu biblioteca
      </Button>
    );
  }

  const handleClick = (event: React.MouseEvent) => {
    // La tarjeta suele estar envuelta en un Link: evitamos navegar.
    event.preventDefault();
    event.stopPropagation();

    if (inCart) {
      removeItem(movie.id);
    } else {
      addItem(toPurchasable(movie));
    }
  };

  return (
    <Button
      size={size}
      variant={inCart ? "secondary" : "default"}
      onClick={handleClick}
      className={className}
    >
      {inCart ? (
        <>
          <Check className="h-4 w-4" />
          En el carrito
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4" />
          Agregar
          <Plus className="h-4 w-4" />
        </>
      )}
    </Button>
  );
}
