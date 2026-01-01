import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Infinity Platform",
  description: "Infinity is the hub. Nova for launches & drops. Live the moment for stories & highlights. Xforce for performance & tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <div className="grain-overlay" />
        <Cursor />
        {children}
      </body>
    </html>
  );
}

