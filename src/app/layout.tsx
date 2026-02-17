import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk, Syncopate, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundWaves from "@/components/BackgroundWaves";
import CustomCursor from "@/components/CustomCursor";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-modern",
  subsets: ["latin"],
});

const syncopate = Syncopate({
  weight: ["400", "700"],
  variable: "--font-syncopate",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SnapPro AV | Home Technology & Smart Integration",
  description: "SnapPro AV specializing in Custom Electronic Design & Installation, Smart Home, Audio Visual, and Luxury Technology Solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${syncopate.variable} ${outfit.variable} antialiased bg-black text-white font-modern`}
      >
        <CustomCursor />
        <BackgroundWaves />
        <Navbar />
        <SmoothScrollProvider>
          <main className="min-h-screen">
            {children}
          </main>
        </SmoothScrollProvider>
        <Footer />
      </body>
    </html>
  );
}
