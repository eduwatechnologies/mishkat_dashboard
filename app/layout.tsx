import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mishkat — Read, listen and live the Qur'an",
  description: "A calm, ad-free Qur'an companion for reading, listening, prayer and daily worship.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
