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
    default: "Rockwell Partners | Real Estate & Airbnb Operations Support",
  },
  description:
    "High-impact operations, transaction, and guest communication support for US-based Zillow real estate agents and Airbnb hosts. Stop lead leakage and turnover confusion today.",
  keywords: [
    "Zillow agent support",
    "Airbnb operations support",
    "Real estate transaction coordinator",
    "CRM cleanup for agents",
    "Airbnb turnover coordination",
    "Guest communication service",
    "Lead leakage audit",
    "Real estate assistant",
    "Short term rental manager support",
  ],
  authors: [{ name: "Rockwell Partners" }],
  creator: "Rockwell Partners",
  publisher: "Rockwell Partners",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rockwell Partners | Real Estate & Airbnb Operations Support",
    description:
      "We handle lead follow-up, CRM cleanup, guest messaging, and turnover coordination so you can focus on scale.",
    url: "https://rockwellprop.com",
    siteName: "Rockwell Partners",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rockwell Partners - Operations Support",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rockwell Partners | Operations & Communication Support",
    description:
      "Scale your real estate sales or Airbnb hosting. We handle CRM cleanup, transaction coordination, guest messages, and cleaner scheduling.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      <body className="min-h-full flex flex-col bg-rockwell-cream text-rockwell-charcoal">
        <Header />
        <main className="flex-grow flex flex-col pt-24">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
