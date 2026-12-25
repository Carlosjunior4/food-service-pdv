const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPrice(cents: number) {
  return currency.format(cents / 100);
}

export function totalCents(items: ReadonlyArray<{ priceCents: number }>) {
  return items.reduce((sum, item) => sum + item.priceCents, 0);
}
