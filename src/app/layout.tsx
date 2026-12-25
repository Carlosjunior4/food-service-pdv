import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Food Service | PDV",
  description: "Demonstração de caixa, pedidos e estoque para restaurantes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
