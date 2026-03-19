import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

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
    template: "%s | Rick Finder",
    default: "Rick Finder",
  },
  description:
    "Explore characters from the Rick and Morty universe. Search, filter, and discover your favorites.",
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
      <body className="min-h-full flex flex-col bg-space text-foreground">
        <NavBar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-portal-dark/30 py-6 text-center text-xs text-foreground/30">
          Data from{" "}
          <a
            href="https://rickandmortyapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-portal/50 hover:text-portal transition-colors"
          >
            rickandmortyapi.com
          </a>
        </footer>
      </body>
    </html>
  );
}
