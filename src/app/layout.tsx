import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vanity Luxe | Luxury Diamond Jewelry | Times Square NYC",
  description: "Experience exquisite diamond jewelry at Vanity Luxe, located in the heart of Times Square, NYC. Discover our curated collection of engagement rings, necklaces, and custom designs.",
  keywords: ["luxury jewelry", "diamonds", "engagement rings", "Times Square", "NYC", "custom jewelry", "fine jewelry"],
  openGraph: {
    title: "Vanity Luxe | Luxury Diamond Jewelry",
    description: "Experience exquisite diamond jewelry at Vanity Luxe, located in Times Square, NYC.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
