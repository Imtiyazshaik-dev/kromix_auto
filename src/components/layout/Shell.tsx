"use client";
import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import VehicleModal from "./VehicleModal";

export default function Shell({ children }: { children: ReactNode }) {
  return (<><Header /><main id="content">{children}</main><Footer /><CartDrawer /><VehicleModal /></>);
}