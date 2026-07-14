import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rockwellprop.com"),
  title: {
    template: "%s | Rockwell Partners",
    default: "Rockwell Partners | US Real Estate & Airbnb Operations Support",
  },
  description:
    "We provide direct operational support, transaction coordination, and guest communication for Zillow agents and short-term rental hosts.",
  keywords: [
    "Zillow operations coordinator",
    "Airbnb host support team",
    "Real estate transaction management",
    "CRM pipeline cleaning",
    "Airbnb turnover assistant",
    "Short term rental pricing optimizer",
    "US real estate operations",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rockwell Partners | Operations & Communication Support",
    description:
      "We handle lead response, CRM cleanup, guest messaging, and cleaner scheduling for US agents and hosts.",
    url: "https://rockwellprop.com",
    siteName: "Rockwell Partners",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rockwell Partners operations dashboard",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rockwell Partners | Operations Support",
    description:
      "Operational support, CRM pipeline cleaning, and guest messaging for Zillow agents and Airbnb hosts.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-rockwell-alabaster text-rockwell-charcoal">
        <Header />
        <main className="flex-grow flex flex-col pt-24">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
