import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Seda & Olivo — Cocina Fusión Japonesa-Mediterránea",
  description:
    "Restaurante de cocina fusión donde la técnica japonesa se encuentra con el alma mediterránea. Reserva tu mesa para una experiencia gastronómica inmersiva.",
  keywords: [
    "restaurante fusión",
    "cocina japonesa",
    "mediterráneo",
    "reservas",
    "Madrid",
    "tapas fusión",
    "gastronomía",
  ],
  openGraph: {
    title: "Seda & Olivo — Cocina Fusión Japonesa-Mediterránea",
    description:
      "Donde el Sol se encuentra con el Dragón. Tapas fusión, cócteles signature y ambiente inmersivo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
