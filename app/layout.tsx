import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter, Cinzel } from "next/font/google";
import "./globals.css";
import { Navigation } from "./components/Navigation";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumière Noir | Fine Dining Art Gallery",
  description: "Where culinary excellence meets avant-garde artistry. Experience gastronomy as a visual masterpiece.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${cinzel.variable} antialiased`}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}
