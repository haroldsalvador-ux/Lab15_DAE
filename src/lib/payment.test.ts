import { describe, expect, it } from "vitest";

import {
  detectBrand,
  formatCardNumber,
  formatExpiry,
  luhnCheck,
  onlyDigits,
  validatePayment,
  type PaymentForm,
} from "@/lib/payment";

describe("onlyDigits", () => {
  it("elimina todo lo que no sea dígito", () => {
    expect(onlyDigits("4242-4242 abc")).toBe("42424242");
  });
});

describe("formatCardNumber", () => {
  it("agrupa en bloques de 4 y limita a 16 dígitos", () => {
    expect(formatCardNumber("4242424242424242")).toBe("4242 4242 4242 4242");
    expect(formatCardNumber("42424242424242429999")).toBe(
      "4242 4242 4242 4242",
    );
  });
});

describe("formatExpiry", () => {
  it("formatea como MM/YY", () => {
    expect(formatExpiry("1228")).toBe("12/28");
    expect(formatExpiry("1")).toBe("1");
  });
});

describe("luhnCheck", () => {
  it("acepta un número de tarjeta válido", () => {
    expect(luhnCheck("4242 4242 4242 4242")).toBe(true);
  });

  it("rechaza un número que no pasa Luhn", () => {
    expect(luhnCheck("1234 5678 9012 3456")).toBe(false);
  });

  it("rechaza números demasiado cortos", () => {
    expect(luhnCheck("4242")).toBe(false);
  });
});

describe("detectBrand", () => {
  it("detecta Visa, Mastercard y Amex", () => {
    expect(detectBrand("4242424242424242")).toBe("visa");
    expect(detectBrand("5555555555554444")).toBe("mastercard");
    expect(detectBrand("378282246310005")).toBe("amex");
    expect(detectBrand("9999")).toBe("unknown");
  });
});

describe("validatePayment", () => {
  const validForm: PaymentForm = {
    cardName: "Harold Salvador",
    cardNumber: "4242 4242 4242 4242",
    expiry: "12/30",
    cvv: "123",
    email: "harold@test.com",
  };

  it("no devuelve errores para un formulario válido", () => {
    expect(validatePayment(validForm)).toEqual({});
  });

  it("detecta el nombre del titular faltante", () => {
    const errors = validatePayment({ ...validForm, cardName: "A" });
    expect(errors.cardName).toBeDefined();
  });

  it("detecta una tarjeta que no pasa Luhn", () => {
    const errors = validatePayment({
      ...validForm,
      cardNumber: "1234 5678 9012 3456",
    });
    expect(errors.cardNumber).toBeDefined();
  });

  it("detecta una fecha de expiración vencida", () => {
    const errors = validatePayment({ ...validForm, expiry: "01/20" });
    expect(errors.expiry).toBeDefined();
  });

  it("detecta un CVV inválido", () => {
    const errors = validatePayment({ ...validForm, cvv: "1" });
    expect(errors.cvv).toBeDefined();
  });

  it("detecta un correo inválido", () => {
    const errors = validatePayment({ ...validForm, email: "correo-malo" });
    expect(errors.email).toBeDefined();
  });
});
