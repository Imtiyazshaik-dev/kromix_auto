import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/context/Providers";
import Shell from "@/components/layout/Shell";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "KROMIX MOTO | OEM-grade car accessories, fitted to your car",
  description: "Vehicle-specific, warranty-safe accessories for Maruti Suzuki, Land Rover, Hyundai, Tata and more. DIY or workshop fitment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body><Providers><Shell>{children}</Shell></Providers></body>
    </html>
  );
}