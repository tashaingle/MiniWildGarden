import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteMotion } from "@/components/SiteMotion";
import { CookieNotice } from "@/components/CookieNotice";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { StructuredData } from "@/components/StructuredData";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.miniwildgarden.co.uk"),
  title: {
    default: "Wildlife gardening guides for UK gardens | Mini Wild Garden",
    template: "%s | Mini Wild Garden",
  },
  description: "Practical UK wildlife gardening guides for birds, bees, hedgehogs, frogs and butterflies, for gardens, balconies and small spaces of every size.",
  alternates: { canonical: "/" },
  authors: [{ name: "Natasha Card", url: "/about" }],
  creator: "Natasha Card",
  publisher: "Mini Wild Garden",
  category: "Wildlife gardening",
  keywords: [
    "wildlife gardening",
    "UK garden wildlife",
    "wildlife friendly garden",
    "garden pond",
    "pollinator garden",
    "hedgehog highway",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    title: "Mini Wild Garden",
    description: "Make space for the wild, one small corner at a time.",
    url: "/",
    siteName: "Mini Wild Garden",
    type: "website",
    locale: "en_GB",
    images: [{ url: "/images/peacock-buddleia.webp", width: 1920, height: 1080, alt: "A peacock butterfly feeding on purple buddleia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mini Wild Garden",
    description: "Make space for the wild, one small corner at a time.",
    images: ["/images/peacock-buddleia.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <head>
        {/* Google AdSense. A plain tag so AdSense's site check finds it in the HTML. */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1405426793776119"
          crossOrigin="anonymous"
        />
      </head>
      <body id="top">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <StructuredData />
        <GoogleAnalytics />
        <SiteMotion />
        <Header />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <CookieNotice />
        <Analytics />
      </body>
    </html>
  );
}
