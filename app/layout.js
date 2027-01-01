import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://a6newsinfra.com"
).replace(/\/+$/, "");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "A6News Infra — Infrastructure, Highways, Railways & Development News",
  description:
    "Trusted real-time updates on National Highways, Expressways, Railways, Airports, Ports, Capital Projects, and Infrastructure Development.",
  openGraph: {
    siteName: "A6News Infra",
    type: "website",
    locale: "te_IN",
    url: siteUrl,
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "A6News Infra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900 min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
