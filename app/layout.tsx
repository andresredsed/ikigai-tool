import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ikigai · Encuentra tu razón de ser",
  description: "Una herramienta de reflexión personal para definir tu ikigai en 15 minutos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="ui antialiased min-h-screen">{children}</body>
    </html>
  );
}
