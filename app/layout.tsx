import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANIMEFORGE AI — Your Story. Your Vision. Your Anime.",
  description: "Create, direct, and share original anime universes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
