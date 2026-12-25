import test from "node:test";
import assert from "node:assert/strict";
import { totalCents, formatPrice } from "../src/app/cart.ts";

test("empty basket", () => assert.equal(totalCents([]), 0));
test("mixed prices and repeated items", () => {
  const small = { priceCents: 1200 };
  assert.equal(totalCents([small, { priceCents: 1800 }, small]), 4200);
});
test("formats centavos", () => assert.match(formatPrice(105), /^R\$\s1,05$/));
