import { Film, Menu, ShoppingCart } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { selectCartCount, useCartStore } from "@/store/cart-store";

const navigationItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Movies",
    href: "/movies",
  },
  {
    label: "Mi biblioteca",
    href: "/library",
  },
];

function CartButton() {
  const count = useCartStore(selectCartCount);

  return (
    <Button asChild variant="ghost" size="icon" className="relative">
      <Link to="/cart" aria-label="Carrito">
        <ShoppingCart />
        {count > 0 && (
          <Badge className="absolute -right-1 -top-1 h-5 min-w-5 justify-center rounded-full px-1 text-xs">
            {count}
          </Badge>
        )}
      </Link>
    </Button>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <Film className="h-5 w-5 text-blue-600" />

          <span className="text-lg">
            CineSpoilerS
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navigationItems.map((item) => (
            <Button
              key={item.href}
              asChild
              variant="ghost"
            >
              <NavLink to={item.href}>
                {item.label}
              </NavLink>
            </Button>
          ))}

          <CartButton />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <CartButton />

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
              >
                <Menu />
              </Button>
            </SheetTrigger>

            <SheetContent side="right">
              <div className="mt-8 flex flex-col gap-2">
                {navigationItems.map((item) => (
                  <Button
                    key={item.href}
                    asChild
                    variant="ghost"
                    className="justify-start"
                  >
                    <NavLink to={item.href}>
                      {item.label}
                    </NavLink>
                  </Button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
