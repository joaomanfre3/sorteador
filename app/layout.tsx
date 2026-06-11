import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Sorteador / Roleta",
  description:
    "Adicione os nomes ou opções, gire a roleta e deixe a sorte decidir. Perfeito pra rifas, brincadeiras e decisões. Funciona offline.",
  applicationName: "Sorteador",
  openGraph: {
    title: "Sorteador / Roleta",
    description: "Gire a roleta e deixe a sorte escolher. Pra rifas e decisões.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#120f24",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
