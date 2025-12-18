import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import RealityStrip from "@/components/layout/RealityStrip";

// Load the font
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LifeOS",
  description: "Personal Productivity Operating System",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[var(--background)] text-[var(--foreground)] antialiased flex overflow-hidden`}>
        <RealityStrip />

        <main className="ml-[70px] flex-1 h-screen relative flex">
           {children}
        </main>
        
      </body>
    </html>
  );
}