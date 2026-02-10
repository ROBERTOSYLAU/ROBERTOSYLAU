import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "STELLA LUZ — SaaS",
  description: "Arquitetura com velocidade e clareza.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className="font-sans">{children}</body>
    </html>
  );
}
