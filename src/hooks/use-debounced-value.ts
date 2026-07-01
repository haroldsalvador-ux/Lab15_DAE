import { useEffect, useState } from "react";

// Devuelve el valor tras `delay` ms sin cambios. Util para no disparar
// una busqueda en cada pulsacion de tecla.
export function useDebouncedValue<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
