import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "My Portfolio | Full Stack Developer",
    template: "%s | My Portfolio",
  },
  description:
    "Professional portfolio showcasing full-stack development projects, technical skills, and experience in modern web technologies.",
  keywords: [
    "web developer",
    "full stack",
    "react",
    "next.js",
    "typescript",
    "portfolio",
  ],
  authors: [{ name: "Your Name" }],
  creator: "Your Name",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourportfolio.com",
    title: "My Portfolio | Full Stack Developer",
    description:
      "Professional portfolio showcasing full-stack development projects and expertise",
    siteName: "My Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Portfolio | Full Stack Developer",
    description:
      "Professional portfolio showcasing full-stack development projects and expertise",
    creator: "@yourusername",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
