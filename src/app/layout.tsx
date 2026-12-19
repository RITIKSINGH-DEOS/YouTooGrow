import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { Castoro } from "next/font/google";
import {
  OG_IMAGE_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site-config";
import "./globals.css";

const hergonGrotesk = localFont({
  src: [
    { path: "./fonts/hergon-grotesk-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/hergon-grotesk-500.ttf", weight: "500", style: "normal" },
    { path: "./fonts/hergon-grotesk-600.ttf", weight: "600", style: "normal" },
    { path: "./fonts/hergon-grotesk-700.ttf", weight: "700", style: "normal" },
    { path: "./fonts/hergon-grotesk-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-hergon-grotesk",
  display: "swap",
});

const sequelSans = localFont({
  src: [
    { path: "./fonts/sequel-sans-body-300.ttf", weight: "300", style: "normal" },
    { path: "./fonts/sequel-sans-body-400.ttf", weight: "400", style: "normal" },
    { path: "./fonts/sequel-sans-body-400-italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/sequel-sans-body-500.ttf", weight: "500", style: "normal" },
    { path: "./fonts/sequel-sans-body-600.ttf", weight: "600", style: "normal" },
    { path: "./fonts/sequel-sans-body-700.ttf", weight: "700", style: "normal" },
    { path: "./fonts/sequel-sans-body-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-sequel-sans",
  display: "swap",
});

const castoro = Castoro({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-castoro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "YouTube Growth Agency",
    "YouTube Growth Agency in Lucknow",
    "Best YouTube Growth Agency in Lucknow",
    "YouTube Growing Services in Lucknow",
    "YouTube Marketing Agency Lucknow",
    "Business YouTube Growth",
    "YouTube Lead Generation",
    "YouTube Shorts",
    "Content Strategy",
    "Video Editing",
    "Channel Management",
    "YouTooGrow",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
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
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1280,
        height: 720,
        alt: "YouTooGrow — Done-For-You YouTube Business Growth Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE_PATH],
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
      className={`${sequelSans.variable} ${hergonGrotesk.variable} ${castoro.variable}`}
    >
      <body className="min-h-screen bg-[#080808] text-[#f7f4ef] font-sans antialiased selection:bg-[#ff2626] selection:text-white">
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-P69VFPCDFY"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-P69VFPCDFY');
          `}
        </Script>
      </body>
    </html>
  );
}
