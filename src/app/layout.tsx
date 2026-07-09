import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fest Echo — Sri Lanka's Joyful Events Calendar",
  description:
    "Discover the most exciting music, cultural, food, and sports events across Sri Lanka. Tap any date to explore what's happening near you.",
  keywords: [
    "Sri Lanka events",
    "Colombo events",
    "Kandy events",
    "Sri Lanka festivals",
    "entertainment calendar",
    "things to do in Sri Lanka",
  ],
  openGraph: {
    title: "Fest Echo — Sri Lanka's Joyful Events Calendar",
    description:
      "Discover music, cultural, food, and sports events across Sri Lanka.",
    type: "website",
    locale: "en_LK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
