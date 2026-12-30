import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boutique hotels in Mount Abu | Eostre Hospitality",
  description: "Compare The Plum and Jodhpur House in Mount Abu and check availability.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Figtree:wght@400;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
