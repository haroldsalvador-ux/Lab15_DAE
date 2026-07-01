import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  selectCartTotal,
  useCartStore,
} from "@/store/cart-store";

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);
  const total = useCartStore(selectCartTotal);

  if (items.length === 0) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <ShoppingCart className="mb-4 h-12 w-12 text-muted-foreground" />
          <h1 className="text-2xl font-bold">Tu carrito está vacío</h1>
          <p className="mt-2 text-muted-foreground">
            Explora el catálogo y agrega películas para comprar.
          </p>
          <Button asChild className="mt-6">
            <Link to="/movies">Explorar películas</Link>
          </Button>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="py-10">
        <h1 className="text-3xl font-bold">Carrito</h1>
        <p className="mt-2 text-muted-foreground">
          {items.length} {items.length === 1 ? "película" : "películas"} en tu carrito.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <ul className="space-y-4">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-4 rounded-xl border p-3"
              >
                <div className="h-24 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                  {item.posterUrl && (
                    <img
                      src={item.posterUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.releaseYear}
                  </p>
                </div>

                <span className="font-semibold">${item.price.toFixed(2)}</span>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Quitar ${item.title}`}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-xl border p-6">
            <h2 className="text-lg font-semibold">Resumen</h2>

            <div className="mt-4 flex justify-between text-sm text-muted-foreground">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Separator className="my-4" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Button asChild className="mt-6 w-full">
              <Link to="/checkout">Proceder al pago</Link>
            </Button>

            <Button
              variant="ghost"
              className="mt-2 w-full"
              onClick={clear}
            >
              Vaciar carrito
            </Button>
          </aside>
        </div>

        <div className="mt-8">
          <Button asChild variant="link" className="px-0">
            <Link to="/movies">
              <ArrowLeft className="h-4 w-4" />
              Seguir explorando
            </Link>
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
