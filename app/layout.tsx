import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zil Sondagar | Full Stack Developer",
  description: "Recruiter-friendly portfolio of Zil Sondagar, showcasing high-performance web applications, modern full stack architectures, and custom AI integrations.",
  keywords: ["Zil Sondagar", "Full Stack Developer", "Next.js", "TypeScript", "React", "PostgreSQL", "Prisma", "Gemini AI", "Surat Developer"],
  authors: [{ name: "Zil Sondagar" }],
  creator: "Zil Sondagar",
  openGraph: {
    title: "Zil Sondagar | Full Stack Developer Portfolio",
    description: "Recruiter-friendly portfolio of Zil Sondagar, showcasing high-performance web applications, modern full stack architectures, and custom AI integrations.",
    type: "website",
    locale: "en_US",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background-dark text-zinc-100 selection:bg-brand-purple/30 selection:text-white">
        <BackgroundGrid />
        <Navbar />
        <main className="flex-grow pt-24 md:pt-32">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
