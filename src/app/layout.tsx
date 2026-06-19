import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Cardin's Heating & Cooling | HVAC Services in West Monroe, LA",
  description:
    "Cardin's Heating & Cooling provides honest HVAC repair, replacement, installation, and maintenance for homes and businesses across Northeast Louisiana. Call (318) 372-2621 for a free quote.",
  keywords: [
    "HVAC West Monroe",
    "heating and cooling Louisiana",
    "AC repair Monroe LA",
    "HVAC maintenance Northeast Louisiana",
    "Cardin's Heating and Cooling",
  ],
  openGraph: {
    title: "Cardin's Heating & Cooling | West Monroe, LA",
    description:
      "Reliable heating and cooling services in West Monroe, LA. Free quotes. Residential and commercial HVAC.",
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
    <html lang="en" className={`${dmSans.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-white font-sans text-navy-dark antialiased">
        {children}
      </body>
    </html>
  );
}
