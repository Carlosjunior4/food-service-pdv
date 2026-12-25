# Food Service · Restaurant point of sale

A Brazilian restaurant dashboard built with Next.js, React and TypeScript. The interactive register sits alongside sample orders, inventory levels and weekly sales. The interface uses Brazilian Portuguese and formats amounts in BRL.

[Interactive browser simulation](https://raw.githack.com/Carlosjunior4/food-service-pdv/portfolio-review/docs/index.html) · [CI runs](https://github.com/Carlosjunior4/food-service-pdv/actions/workflows/ci.yml) · [Tests](tests/cart.test.mjs) · [Open in StackBlitz](https://stackblitz.com/github/Carlosjunior4/food-service-pdv/tree/portfolio-review)

## Try the register

1. Select the R$ 18 and R$ 12 products. The basket should show R$ 30,00.
2. Add the R$ 12 item again, then remove one copy. The other copy stays in the basket.
3. Choose **Simular venda**. A status message announces the total and the basket resets.

The checkout is a local simulation. Dashboard metrics use fixtures and refreshing clears the basket. No payment or customer data leaves the page through checkout.

## Run locally

Use Node.js 22.14+ and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm test`, `npm run lint` and `npm run build -- --webpack` to reproduce CI.

## Code tour

- [Register and dashboard](src/app/page.tsx) keep one entry per selected item so duplicates can be removed independently.
- [Cart arithmetic](src/app/cart.ts) sums integer centavos. Currency formatting happens only at the display boundary.
- [Responsive styles](src/app/globals.css) adapt the panels for tablet and mobile widths.
