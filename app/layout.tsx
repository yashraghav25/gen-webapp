import type { Metadata } from "next";
import { Inter, Syne, Manrope } from "next/font/google";
import "./globals.css";
import ChatBot from "./components/chat/ChatBot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: 'swap',
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Genuity",
  description: "Generate Production-Grade Datasets from Simple Prompts",
  icons: {
    icon: '/genuity-favicon.png', // /public/genuity-favicon.png
    shortcut: '/genuity-favicon.png',
    apple: '/genuity-favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${manrope.variable}`}>
      <body className="antialiased font-sans">
        {children}
        <ChatBot />
      </body>
    </html>
  );
}
