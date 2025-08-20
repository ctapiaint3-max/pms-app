// src/app/layout.tsx
import { neon } from '@neondatabase/serverless';
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers"; // Importa el proveedor

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hotel PMS",
  description: "Property Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers> {/* Envuelve a los hijos */}
      </body>
    </html>
  );
}

// Remove the Page component from this file.
// Move it to src/app/page.tsx.
