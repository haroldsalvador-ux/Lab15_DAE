import { CheckCircle2 } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useLibraryStore } from "@/store/library-store";

interface SuccessState {
  orderId?: string;
}

export function CheckoutSuccessPage() {
  const location = useLocation();
  const state = location.state as SuccessState | null;
  const orderId = state?.orderId;

  const order = useLibraryStore((store) =>
    store.orders.find((o) => o.id === orderId),
  );

  // Acceso directo sin una compra previa: volver al inicio.
  if (!orderId || !order) {
    return <Navigate to="/" replace />;
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-lg py-16 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" />

        <h1 className="mt-6 text-3xl font-bold">¡Pago exitoso!</h1>
        <p className="mt-2 text-muted-foreground">
          Tu compra se procesó correctamente. Ya puedes disfrutar tus películas.
        </p>

        <div className="mt-8 rounded-xl border p-6 text-left">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Orden</span>
            <span className="font-mono font-medium">{order.id}</span>
          </div>

          <Separator className="my-4" />

          <ul className="space-y-2">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between text-sm">
                <span className="truncate">{item.title}</span>
                <span>${item.price.toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <Separator className="my-4" />

          <div className="flex justify-between font-bold">
            <span>Total pagado</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link to="/library">Ir a mi biblioteca</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/movies">Seguir explorando</Link>
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
