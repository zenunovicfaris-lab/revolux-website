import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RevoluX | Premium PVC i ALU Stolarija Živinice",
  description:
    "Vrhunska PVC i ALU stolarija koja kombinuje dizajn, izolaciju i trajnost. Vaš partner za prozore i vrata u Živinicama.",
  keywords: [
    "PVC stolarija",
    "ALU stolarija",
    "prozori",
    "vrata",
    "Živinice",
    "Bosnia",
    "RevoluX",
    "toplotna izolacija",
  ],
  authors: [{ name: "RevoluX d.o.o." }],
  openGraph: {
    title: "RevoluX | Premium PVC i ALU Stolarija Živinice",
    description:
      "Vrhunska PVC i ALU stolarija koja kombinuje dizajn, izolaciju i trajnost.",
    type: "website",
    locale: "bs_BA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bs" className={outfit.variable}>
      <body className="font-outfit antialiased bg-white text-revolux-black">
        {children}
      </body>
    </html>
  );
}
