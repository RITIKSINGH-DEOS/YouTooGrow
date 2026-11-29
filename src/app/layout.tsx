import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-dm-sans",
  weight: "300 800",
  style: "normal",
  display: "swap",
});

const dmSerif = localFont({
  src: [
    {
      path: "./fonts/dm-serif-regular-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/dm-serif-italic-latin.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-dm-serif",
  display: "swap",
});

const syne = localFont({
  src: "./fonts/syne-latin.woff2",
  variable: "--font-syne",
  weight: "700 800",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YouTooGrow | Premium YouTube & Instagram Growth Agency",
  description:
    "We help creators, personal brands, and businesses grow their digital presence through research-driven content strategy, cinematic editing, and end-to-end channel management.",
  keywords: [
    "YouTube Growth Agency",
    "Instagram Growth Agency",
    "Content Strategy",
    "Video Editing",
    "Channel Management",
    "YouTooGrow",
  ],
  authors: [{ name: "YouTooGrow" }],
  openGraph: {
    title: "YouTooGrow — We Turn Content Into Growth",
    description:
      "Strategic content research, creative execution, and complete YouTube & Instagram channel management.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable} ${syne.variable}`}>
      <body className="min-h-screen bg-[#080808] text-[#f7f4ef] font-sans antialiased selection:bg-[#ff2626] selection:text-white">
        {children}
      </body>
    </html>
  );
}
