import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arbaminch Navigation",
  description: "Navigate Arbaminch with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        <nav className="p-4 bg-white shadow-sm flex items-center gap-6 border-b border-gray-100 sticky top-0 z-50">
          <Link href="/" className="font-bold text-xl text-blue-600 mr-auto">
            ArbaminchNav
          </Link>
          <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
            Home
          </Link>
          <Link href="/map" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
            Map
          </Link>
          <Link href="/login" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
            Login
          </Link>
          <Link href="/admin" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
            Admin
          </Link>
        </nav>
        <div className="max-w-7xl mx-auto p-6 min-h-[calc(100vh-64px)]">
          {children}
        </div>
      </body>
    </html>
  );
}
