"use client";
import Reveal from "@/components/ui/Reveal";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/catalog";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faqs" className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 md:grid-cols-[1fr_2fr] md:px-10 md:py-28">
      <div><Reveal as="p" className="label">FAQs</Reveal><Reveal as="h2" className="display mt-4 text-[36px] md:text-[52px]">Useful things to know before you order.</Reveal></div>
      <div className="border-t hair">
        {FAQS.map((f, i) => (
          <div key={f.q} className="border-b hair">
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium">
              {f.q}<Plus size={18} className={`shrink-0 transition-transform ${open === i ? "rotate-45" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><Reveal as="p" className="max-w-[60ch] pb-6 text-[#5A5A5A]">{f.a}</Reveal></motion.div>}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}