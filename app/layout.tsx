import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SEO AI Pro — AI-powered SEO workspace",
  description: "Research keywords, audit websites, track rankings, and turn SEO data into clear actions with SEO AI Pro.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
