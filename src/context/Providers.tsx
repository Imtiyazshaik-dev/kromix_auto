"use client";
import { ReactNode } from "react";
import { GarageProvider } from "./GarageContext";
import { CartProvider } from "./CartContext";
export default function Providers({ children }: { children: ReactNode }) {
  return <GarageProvider><CartProvider>{children}</CartProvider></GarageProvider>;
}