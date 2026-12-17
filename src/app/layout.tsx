import type { Metadata } from "next";
import localFont from "next/font/local";
import { Castoro } from "next/font/google";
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
  title: "YouTooGrow | YT Growth Agency",
  description:
    "We help creators, personal brands, and businesses scale their YouTube channels through research-driven content strategy, cinematic editing, and end-to-end channel management.",
  keywords: [
    "YouTube Growth Agency",
    "YouTube Shorts",
    "Content Strategy",
    "Video Editing",
    "Channel Management",
    "YouTooGrow",
  ],
  authors: [{ name: "YouTooGrow" }],
  openGraph: {
    title: "YouTooGrow — We Turn Content Into Growth",
    description:
      "Strategic content research, creative execution, and complete YouTube channel management.",
    type: "website",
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
      </body>
    </html>
  );
}
