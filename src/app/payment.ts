// Condições de pagamento da loja. Altere aqui quando mudarem:
// a página inicial e as páginas de produto usam estes valores.
export const MAX_INSTALLMENTS = 18;
export const INTEREST_FREE_INSTALLMENTS = 6;
export const CASH_DISCOUNT_PERCENT = 10;

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatBRL(value: number) {
  return brl.format(value);
}

/** Converte um preço como "R$ 2.000" ou "R$ 1.299,90" em número. */
export function parsePrice(price: string): number | null {
  const digits = price.replace(/[^\d,]/g, "").replace(",", ".");
  const value = Number.parseFloat(digits);
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function getPaymentConditions(price: string) {
  const total = parsePrice(price);
  if (total === null) return null;

  return {
    cashPrice: formatBRL(total * (1 - CASH_DISCOUNT_PERCENT / 100)),
    installmentValue: formatBRL(total / INTEREST_FREE_INSTALLMENTS),
  };
}
