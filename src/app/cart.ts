const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPrice(cents: number) {
  return currency.format(cents / 100);
}

export function totalCents(items: ReadonlyArray<{ priceCents: number }>) {
  return items.reduce((sum, item) => sum + item.priceCents, 0);
}

export function groupItems<T extends { name: string; priceCents: number }>(cart: readonly T[]) {
  const lines = new Map<string, { product: T; quantity: number }>();
  for (const product of cart) {
    const line = lines.get(product.name);
    if (line) line.quantity++;
    else lines.set(product.name, { product, quantity: 1 });
  }
  return Array.from(lines.values());
}

function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function matchesSearch(query: string, ...fields: string[]) {
  const text = normalize(fields.join(" "));
  if (!query.trim()) return true;
  const words = normalize(query).split(/[\s,-]+/).filter(Boolean);
  return words.length > 0 && words.every(word => text.includes(word));
}
