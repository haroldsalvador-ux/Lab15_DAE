// Utilidades para el formulario de pago simulado.
// Nada de esto contacta a un procesador real: es una simulacion educativa.

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

// Formatea el numero de tarjeta en grupos de 4 (max 16 digitos).
export function formatCardNumber(value: string): string {
  const digits = onlyDigits(value).slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

// Formatea la fecha de expiracion como MM/YY.
export function formatExpiry(value: string): string {
  const digits = onlyDigits(value).slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

// Algoritmo de Luhn: valida el digito de control de la tarjeta.
export function luhnCheck(cardNumber: string): boolean {
  const digits = onlyDigits(cardNumber);
  if (digits.length < 13) return false;

  let sum = 0;
  let double = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }

  return sum % 10 === 0;
}

// Detecta la marca a partir de los primeros digitos.
export type CardBrand = "visa" | "mastercard" | "amex" | "unknown";

export function detectBrand(cardNumber: string): CardBrand {
  const digits = onlyDigits(cardNumber);
  if (/^4/.test(digits)) return "visa";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "mastercard";
  if (/^3[47]/.test(digits)) return "amex";
  return "unknown";
}

export interface PaymentForm {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  email: string;
}

export type PaymentErrors = Partial<Record<keyof PaymentForm, string>>;

function isValidExpiry(expiry: string): boolean {
  const digits = onlyDigits(expiry);
  if (digits.length !== 4) return false;

  const month = Number(digits.slice(0, 2));
  const year = 2000 + Number(digits.slice(2));
  if (month < 1 || month > 12) return false;

  const now = new Date();
  const expiryDate = new Date(year, month, 0, 23, 59, 59);
  return expiryDate >= now;
}

// Valida el formulario completo y devuelve un mapa de errores.
export function validatePayment(form: PaymentForm): PaymentErrors {
  const errors: PaymentErrors = {};

  if (form.cardName.trim().length < 3) {
    errors.cardName = "Ingresa el nombre del titular.";
  }

  const cardDigits = onlyDigits(form.cardNumber);
  if (cardDigits.length < 15) {
    errors.cardNumber = "El número de tarjeta está incompleto.";
  } else if (!luhnCheck(cardDigits)) {
    errors.cardNumber = "El número de tarjeta no es válido.";
  }

  if (!isValidExpiry(form.expiry)) {
    errors.expiry = "Fecha de expiración inválida o vencida.";
  }

  const cvvDigits = onlyDigits(form.cvv);
  if (cvvDigits.length < 3 || cvvDigits.length > 4) {
    errors.cvv = "CVV inválido.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Ingresa un correo válido.";
  }

  return errors;
}
