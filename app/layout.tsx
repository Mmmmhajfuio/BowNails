import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// TODO: Άλλαξέ το με το πραγματικό domain σου μόλις το αγοράσεις/συνδέσεις
// (ή πρόσθεσε NEXT_PUBLIC_SITE_URL στα environment variables του hosting).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bownails.gr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bow Nails — Nail Studio",
    template: "%s · Bow Nails",
  },
  description:
    "Bow Nails nail studio — κλείσε ραντεβού online, δες τη δουλειά μας στο gallery και τις κριτικές πελατών μας.",
  icons: {
    icon: "/logo.jpg",
  },
  openGraph: {
    title: "Bow Nails — Nail Studio",
    description:
      "Κλείσε ραντεβού online στο Bow Nails. Manicure, σχέδια νυχιών και πολλά άλλα.",
    url: SITE_URL,
    siteName: "Bow Nails",
    images: [
      {
        url: "/logo.jpg",
        width: 800,
        height: 800,
        alt: "Bow Nails",
      },
    ],
    locale: "el_GR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Bow Nails — Nail Studio",
    description: "Κλείσε ραντεβού online στο Bow Nails.",
    images: ["/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="el"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
          <SiteHeader />
          {children}
        </TooltipProvider>
      </body>
    </html>
  );
}
