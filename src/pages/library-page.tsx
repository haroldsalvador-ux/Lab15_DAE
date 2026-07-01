import { useMemo } from "react";
import { Library } from "lucide-react";
import { Link } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useLibraryStore } from "@/store/library-store";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function LibraryPage() {
  const orders = useLibraryStore((state) => state.orders);

  // Derivar aqui (no en un selector) evita devolver un array nuevo en cada
  // snapshot de Zustand, lo que causaria un loop infinito de renders.
  const owned = useMemo(() => {
    const map = new Map<number, (typeof orders)[number]["items"][number]>();
    for (const order of orders) {
      for (const item of order.items) map.set(item.id, item);
    }
    return Array.from(map.values());
  }, [orders]);

  if (owned.length === 0) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <Library className="mb-4 h-12 w-12 text-muted-foreground" />
          <h1 className="text-2xl font-bold">Tu biblioteca está vacía</h1>
          <p className="mt-2 text-muted-foreground">
            Las películas que compres aparecerán aquí.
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
        <h1 className="text-3xl font-bold">Mi biblioteca</h1>
        <p className="mt-2 text-muted-foreground">
          {owned.length} {owned.length === 1 ? "película" : "películas"} en tu
          colección.
        </p>

        <section className="mt-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {owned.map((movie) => (
              <Link key={movie.id} to={`/movies/${movie.id}`} className="group">
                <div className="aspect-2/3 w-full overflow-hidden rounded-xl bg-muted">
                  {movie.posterUrl && (
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="mt-2 truncate font-medium">{movie.title}</p>
                <p className="text-sm text-muted-foreground">
                  {movie.releaseYear}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Historial de compras */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Historial de compras</h2>

          <div className="mt-6 space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-xl border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-sm font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(order.purchasedAt)}
                    </p>
                  </div>
                  <p className="text-lg font-bold">${order.total.toFixed(2)}</p>
                </div>

                <Separator className="my-3" />

                <ul className="space-y-1 text-sm text-muted-foreground">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between">
                      <span className="truncate">{item.title}</span>
                      <span>${item.price.toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
