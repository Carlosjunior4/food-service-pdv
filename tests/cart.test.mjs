import test from "node:test";
import assert from "node:assert/strict";
import { totalCents, formatPrice, groupItems, matchesSearch } from "../src/app/cart.ts";

test("empty basket", () => assert.equal(totalCents([]), 0));
test("mixed prices and repeated items", () => {
  const small = { priceCents: 1200 };
  assert.equal(totalCents([small, { priceCents: 1800 }, small]), 4200);
});
test("formats centavos", () => assert.match(formatPrice(105), /^R\$\s1,05$/));

test("keeps first appearance order and groups repeated items without changing the basket", () => {
  const fries = { name: "Batata", priceCents: 1800 };
  const drink = { name: "Limonada", priceCents: 1200 };
  const cart = [fries, drink, fries];
  assert.deepEqual(groupItems(cart), [{ product: fries, quantity: 2 }, { product: drink, quantity: 1 }]);
  assert.equal(totalCents(cart), 4800);
});

test("finds products, customers and order numbers regardless of accents", () => {
  assert.ok(matchesSearch("rustica BAT", "Batata rústica"));
  assert.ok(matchesSearch("joao 1048", "#1048", "João Silva"));
  assert.ok(matchesSearch("  ", "Limonada"));
  assert.equal(matchesSearch("café", "Batata"), false);
});

test("accepts pasted separators without matching unrelated orders", () => {
  assert.ok(matchesSearch("batata-rustica", "Batata rústica"));
  assert.ok(matchesSearch("Joao, #1048", "João Silva", "#1048"));
  assert.equal(matchesSearch("Joao, #1047", "João Silva", "#1048"), false);
  assert.equal(matchesSearch("---", "Limonada"), false);
});
