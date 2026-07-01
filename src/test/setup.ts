import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Limpia el DOM despues de cada test.
afterEach(() => {
  cleanup();
  localStorage.clear();
});

// jsdom no implementa estas APIs; las mockeamos para evitar errores.
vi.stubGlobal("scrollTo", vi.fn());

if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}
