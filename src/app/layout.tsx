import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Prism Fitness Club — Transform Your Body, Elevate Your Life",
  description:
    "Premium fitness club offering elite training programs, expert coaches, and a community built for results. Join Prism Fitness Club today.",
  keywords: [
    "fitness",
    "gym",
    "personal training",
    "HIIT",
    "strength training",
    "yoga",
    "prism fitness",
  ],
  openGraph: {
    title: "Prism Fitness Club",
    description: "Transform Your Body, Elevate Your Life",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-warm-white antialiased">{children}</body>
    </html>
  );
}
