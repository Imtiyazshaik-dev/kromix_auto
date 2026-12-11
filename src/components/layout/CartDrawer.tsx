"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { accessoryBySlug, inr } from "@/data/catalog";
import CtaButton from "@/components/ui/CtaButton";
import ProductArt from "@/components/art/ProductArt";

export default function CartDrawer() {
  const { open, setOpen, lines, remove, setQty, setInstall, clear } = useCart();
  const items = lines.map(l => ({ l, a: accessoryBySlug(l.slug)! })).filter(x => x.a);
  const total = items.reduce((s, x) => s + x.a.price * x.l.qty, 0);
  const workshop = items.some(x => x.l.install === "Workshop");
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[55] bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.aside onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Build cart"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: .4, ease: [.2, .7, .2, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white">
            <div className="flex h-16 items-center justify-between border-b hair px-6">
              <h2 className="text-base font-semibold">Build Cart</h2>
              <button onClick={() => setOpen(false)} aria-label="Close cart"><X size={18} /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 && <p className="py-16 text-center text-sm text-[#5A5A5A]">Your build is empty. Add parts from the catalog.</p>}
              {items.map(({ l, a }) => (
                <div key={a.slug} className="flex gap-4 border-b hair py-5">
                  <ProductArt type={a.art} className="h-20 w-24 shrink-0 rounded-lg" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold leading-snug">{a.name}</p>
                    <p className="mt-1 text-sm text-[#5A5A5A]">{inr(a.price)}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center rounded-full border hair">
                        <button className="p-1.5" aria-label="Decrease" onClick={() => setQty(a.slug, l.qty - 1)}><Minus size={13} /></button>
                        <span className="w-6 text-center text-xs font-semibold">{l.qty}</span>
                        <button className="p-1.5" aria-label="Increase" onClick={() => setQty(a.slug, l.qty + 1)}><Plus size={13} /></button>
                      </div>
                      <select value={l.install} onChange={e => setInstall(a.slug, e.target.value as "DIY" | "Workshop")} disabled={a.install.length === 1}
                        className="rounded-full border hair bg-white px-2 py-1 text-xs" aria-label="Installation type">
                        {a.install.map(i => <option key={i} value={i}>{i === "DIY" ? "Home delivery" : "Workshop fitment"}</option>)}
                      </select>
                      <button onClick={() => remove(a.slug)} className="ml-auto text-xs text-[#5A5A5A] underline">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t hair p-6">
              <div className="flex justify-between text-sm"><span className="text-[#5A5A5A]">Subtotal</span><span className="font-semibold">{inr(total)}</span></div>
              {workshop && <Link href="/fitment" onClick={() => setOpen(false)} className="btn btn-line mt-4 w-full">Book workshop slot</Link>}
              <CtaButton full className="mt-3" disabled={!items.length} onClick={() => { alert("Order request captured. This demo has no payment backend."); clear(); setOpen(false); }}>Place build request</CtaButton>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}