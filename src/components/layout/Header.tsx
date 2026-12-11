"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Plus, X, ArrowRight } from "lucide-react";
import { useGarage } from "@/context/GarageContext";
import { useCart } from "@/context/CartContext";
import CtaButton from "@/components/ui/CtaButton";

export default function Header() {
  const { activeVehicle, active, hydrated, openModal } = useGarage();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const modelHref = `/models/${activeVehicle?.slug ?? "grand-vitara"}`;
  const links = [
    { href: modelHref, label: "Models" }, { href: "/accessories", label: "Accessories" },
    { href: "/#builds", label: "Lookbook" }, { href: "/fitment", label: "Fitment" }, { href: "/#faqs", label: "FAQs" },
  ];
  const carLabel = hydrated && activeVehicle ? `${activeVehicle.model}` : "Select Car";

  return (
    <header className="sticky top-0 z-40 border-b hair bg-[#F7F6F3]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="text-[15px] font-bold tracking-[-0.03em]">KROMIX MOTO</Link>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {links.map(l => <Link key={l.label} href={l.href} className="text-sm text-[#5A5A5A] transition-colors hover:text-[#111]">{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/garage" className="hidden border hair bg-white px-4 py-2 text-sm font-medium md:block" aria-label="My Garage">
            My Garage{hydrated && active ? <span className="ml-2 text-[#5A5A5A]">{carLabel}</span> : null}
          </Link>
          <button onClick={openModal} className="flex items-center gap-1 border hair bg-white px-3 py-2 text-xs font-semibold md:hidden">
            {hydrated && activeVehicle ? carLabel : <><Plus size={14} />Car</>}
          </button>
          <button onClick={() => setOpen(true)} className="cta cta-dark" aria-label={`Build cart, ${count} items`}>
            <ShoppingBag size={15} className="md:hidden" /><span className="hidden md:inline">Build Cart ({count})</span><span className="md:hidden">{count}</span>
            <span className="cta-box" aria-hidden><ArrowRight size={16} strokeWidth={2} /></span>
          </button>
          <button onClick={() => setMenu(true)} className="px-3 py-2 text-sm font-semibold md:hidden">Menu</button>
        </div>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: .4, ease: [.2, .7, .2, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-[#F7F6F3] px-5 pb-8" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="flex h-16 items-center justify-between">
              <span className="text-[15px] font-bold tracking-[-0.03em]">KROMIX MOTO</span>
              <button onClick={() => setMenu(false)} className="flex items-center gap-1 text-sm font-semibold"><X size={16} />Close</button>
            </div>
            <nav className="mt-6 flex flex-1 flex-col border-t hair">
              {[...links, { href: "/garage", label: "My Garage" }].map(l => (
                <Link key={l.label} href={l.href} onClick={() => setMenu(false)} className="display border-b hair py-4 text-[34px]">{l.label}</Link>
              ))}
            </nav>
            <div className="rounded-2xl border hair bg-white p-4">
              <p className="label">Active vehicle</p>
              <p className="mt-1 text-base font-semibold">{hydrated && activeVehicle && active ? `${activeVehicle.brand} ${activeVehicle.model} ${active.variant}, ${active.year}` : "No vehicle selected"}</p>
            </div>
            <CtaButton full className="mt-3" onClick={() => { setMenu(false); openModal(); }}>Select Vehicle</CtaButton>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}