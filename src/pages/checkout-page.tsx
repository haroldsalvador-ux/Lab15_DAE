import { useState } from "react";
import { CreditCard, Loader2, Lock, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import PageContainer from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  detectBrand,
  formatCardNumber,
  formatExpiry,
  onlyDigits,
  type PaymentErrors,
  type PaymentForm,
  validatePayment,
} from "@/lib/payment";
import { selectCartTotal, useCartStore } from "@/store/cart-store";
import { useLibraryStore } from "@/store/library-store";

const brandLabel: Record<string, string> = {
  visa: "VISA",
  mastercard: "Mastercard",
  amex: "Amex",
  unknown: "",
};

const initialForm: PaymentForm = {
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  email: "",
};

export function CheckoutPage() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const total = useCartStore(selectCartTotal);
  const purchase = useLibraryStore((state) => state.purchase);

  const [form, setForm] = useState<PaymentForm>(initialForm);
  const [errors, setErrors] = useState<PaymentErrors>({});
  const [processing, setProcessing] = useState(false);

  // Carrito vacio: no hay nada que pagar.
  if (items.length === 0) {
    return (
      <PageContainer>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <ShoppingCart className="mb-4 h-12 w-12 text-muted-foreground" />
          <h1 className="text-2xl font-bold">No hay nada que pagar</h1>
          <p className="mt-2 text-muted-foreground">
            Agrega películas a tu carrito antes de ir al pago.
          </p>
          <Button asChild className="mt-6">
            <Link to="/movies">Explorar películas</Link>
          </Button>
        </div>
      </PageContainer>
    );
  }

  const update =
    (field: keyof PaymentForm, formatter?: (value: string) => string) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const raw = event.target.value;
      const value = formatter ? formatter(raw) : raw;
      setForm((prev) => ({ ...prev, [field]: value }));
      // Limpia el error del campo mientras el usuario corrige.
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const brand = detectBrand(form.cardNumber);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const validationErrors = validatePayment(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Simula el procesamiento del pago con una pasarela.
    setProcessing(true);
    const purchasedItems = [...items];

    setTimeout(() => {
      const order = purchase(purchasedItems);
      clear();
      setProcessing(false);
      navigate("/checkout/success", { state: { orderId: order.id } });
    }, 1800);
  };

  return (
    <PageContainer>
      <div className="py-10">
        <h1 className="text-3xl font-bold">Pago</h1>
        <p className="mt-2 text-muted-foreground">
          Completa tus datos para finalizar la compra.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="rounded-xl border p-6">
              <div className="mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Datos de la tarjeta</h2>
                {brand !== "unknown" && (
                  <span className="ml-auto rounded bg-muted px-2 py-1 text-xs font-semibold">
                    {brandLabel[brand]}
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <Field label="Correo electrónico" error={errors.email}>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="tucorreo@ejemplo.com"
                    disabled={processing}
                  />
                </Field>

                <Field label="Titular de la tarjeta" error={errors.cardName}>
                  <Input
                    value={form.cardName}
                    onChange={update("cardName")}
                    placeholder="NOMBRE APELLIDO"
                    disabled={processing}
                  />
                </Field>

                <Field label="Número de tarjeta" error={errors.cardNumber}>
                  <Input
                    inputMode="numeric"
                    value={form.cardNumber}
                    onChange={update("cardNumber", formatCardNumber)}
                    placeholder="4242 4242 4242 4242"
                    disabled={processing}
                  />
                </Field>

                <div className="grid grid-cols-2 gap-4">
                  <Field label="Expiración" error={errors.expiry}>
                    <Input
                      inputMode="numeric"
                      value={form.expiry}
                      onChange={update("expiry", formatExpiry)}
                      placeholder="MM/YY"
                      disabled={processing}
                    />
                  </Field>

                  <Field label="CVV" error={errors.cvv}>
                    <Input
                      inputMode="numeric"
                      value={form.cvv}
                      onChange={update("cvv", (v) => onlyDigits(v).slice(0, 4))}
                      placeholder="123"
                      disabled={processing}
                    />
                  </Field>
                </div>
              </div>
            </div>

            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" />
              Pago simulado con fines educativos. No se procesa ningún cobro real.
            </p>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={processing}
            >
              {processing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Procesando pago...
                </>
              ) : (
                `Pagar $${total.toFixed(2)}`
              )}
            </Button>
          </form>

          {/* Resumen */}
          <aside className="h-fit rounded-xl border p-6">
            <h2 className="text-lg font-semibold">Tu pedido</h2>

            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <div className="h-16 w-11 shrink-0 overflow-hidden rounded bg-muted">
                    {item.posterUrl && (
                      <img
                        src={item.posterUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <span className="min-w-0 flex-1 truncate text-sm">
                    {item.title}
                  </span>
                  <span className="text-sm font-medium">
                    ${item.price.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>

            <Separator className="my-4" />

            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </aside>
        </div>
      </div>
    </PageContainer>
  );
}

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, error, children }: FieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
