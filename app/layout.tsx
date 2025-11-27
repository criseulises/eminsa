import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "EMINSA - Transformando tu energía desde 1973",
  description:
    "Fabricación de transformadores, servicios eléctricos y representación de marcas internacionales. Más de 50 años de experiencia en soluciones eléctricas.",
  keywords: [
    "transformadores",
    "EMINSA",
    "energía eléctrica",
    "servicios eléctricos",
    "MTN",
    "RST",
    "EIC",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
