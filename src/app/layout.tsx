import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-display" });

export const metadata: Metadata = {
  title: "Raphael Club — Premium Travel & Lifestyle Deals",
  description: "Save 35-40% on flights, hotels, Airbnb, concerts, car rentals and more. Serving the US, Canada, and Europe.",
  keywords: "discount travel, cheap flights, hotel deals, Airbnb discount, event tickets, Raphael Club",
  openGraph: {
    title: "Raphael Club — Premium Travel & Lifestyle Deals",
    description: "Save 35-40% on flights, hotels, Airbnb, concerts, car rentals and more.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebas.variable} scroll-smooth`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
