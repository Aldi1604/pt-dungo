import type { Metadata } from "next";

import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PT Dungo",
    template: "%s | PT Dungo",
  },

  description:
    "Perusahaan kontraktor profesional untuk pembangunan, renovasi, dan proyek konstruksi modern di Indonesia.",

  keywords: [
    "kontraktor",
    "jasa konstruksi",
    "pembangunan gedung",
    "renovasi",
    "PT Dungo",
  ],

  metadataBase: new URL(
    "https://ptdungo.my.id",
  ),

  openGraph: {
    title: "PT Dungo",
    description:
      "Perusahaan kontraktor profesional dengan standar modern.",

    url: "https://ptdungo.my.id",

    siteName: "PT Dungo",

    locale: "id_ID",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "PT Dungo Reksa",

    description: "Perusahaan Kontraktor profesional dengan standar modern.",

    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}