import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Center Bikes Elétricas | Sua cidade. Seu ritmo.",
  description:
    "Encontre sua scooter elétrica na Center Bikes. Mais liberdade, praticidade e um novo jeito de se mover pela cidade.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
