import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ECO DRY CLEANING LTD - Professional Dry Cleaning Services in London",
  description:
    "Professional eco-friendly dry cleaning services in London. Serving Hammersmith, Fulham, and surrounding areas. Quality care for all your garments with environmentally conscious cleaning methods.",
  keywords:
    "dry cleaning, eco-friendly, London, Hammersmith, Fulham, professional cleaning, garment care, eco dry cleaning",
  authors: [{ name: "ECO DRY CLEANING LTD" }],
  creator: "ECO DRY CLEANING LTD",
  publisher: "ECO DRY CLEANING LTD",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://ecodrycleaner.uk"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ECO DRY CLEANING LTD - Professional Dry Cleaning Services",
    description:
      "Professional eco-friendly dry cleaning services in London. Quality care for all your garments.",
    url: "https://ecodrycleaner.uk",
    siteName: "ECO DRY CLEANING LTD",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ECO DRY CLEANING LTD - Professional Dry Cleaning Services",
    description:
      "Professional eco-friendly dry cleaning services in London. Quality care for all your garments.",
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="company" content="ECO DRY CLEANING LTD" />
        <meta name="company-number" content="09803665" />
        <meta
          name="address"
          content="Unit 2 Empire Mews, London, England, SW16 2BF"
        />
        <meta name="phone" content="020 8741 4113" />
        <meta name="website" content="https://ecodrycleaner.uk" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
