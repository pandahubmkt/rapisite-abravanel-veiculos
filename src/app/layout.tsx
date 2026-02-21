import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abravanel Veículos | Veículos Semi Novos de Qualidade",
  description: "Encontre os melhores veículos semi novos revisados com garantia. Melhor atendimento e melhor avaliação na troca. Visite-nos!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
