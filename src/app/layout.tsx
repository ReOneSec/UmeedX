import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UmeedX — Indian Agricultural Commodities for Export",
  description:
    "Product specifications, HS codes, packaging details, and export inquiry desk for Aromatic Ginger, Jute, Makhana, Haldi, Coconut Flesh, and Sesame Seeds sourced from India.",
};

export const viewport: Viewport = {
  themeColor: "#1e1b14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="bg-parchment text-olive-950 font-sans antialiased selection:bg-olive-200 selection:text-olive-950">
        {children}
      </body>
    </html>
  );
}
