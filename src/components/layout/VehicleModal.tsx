"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft } from "lucide-react";
import { VEHICLES } from "@/data/catalog";
import { useGarage } from "@/context/GarageContext";

const STEPS = ["Brand", "Model", "Variant", "Year"] as const;

export default function VehicleModal() {
  const { modalOpen, closeModal, addCar } = useGarage();
  const [step, setStep] = useState(0);
  const [brand, setBrand] = useState("");
  const [slug, setSlug] = useState("");
  const [variant, setVariant] = useState("");
  const vehicle = VEHICLES.find(v => v.slug === slug);
  const brands = Array.from(new Set(VEHICLES.map(v => v.brand)));

  useEffect(() => { if (modalOpen) { setStep(0); setBrand(""); setSlug(""); setVariant(""); } }, [modalOpen]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && closeModal();
    if (modalOpen) window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [modalOpen, closeModal]);

  let options: { label: string; onPick: () => void }[] = [];
  if (step === 0) options = brands.map(b => ({ label: b, onPick: () => { setBrand(b); setStep(1); } }));
  if (step === 1) options = VEHICLES.filter(v => v.brand === brand).map(v => ({ label: v.model, onPick: () => { setSlug(v.slug); setStep(2); } }));
  if (step === 2 && vehicle) options = vehicle.variants.map(v => ({ label: v, onPick: () => { setVariant(v); setStep(3); } }));
  if (step === 3 && vehicle) options = vehicle.years.slice().reverse().map(y => ({ label: String(y), onPick: () => { addCar({ slug, variant, year: y }); closeModal(); } }));

  return (
    <AnimatePresence>
      {modalOpen && (
        <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal}>
          <motion.div role="dialog" aria-modal="true" aria-label="Select your vehicle" onClick={e => e.stopPropagation()}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: .3 }}
            className="w-full max-w-xl rounded-t-3xl bg-[#F7F6F3] p-6 md:rounded-3xl md:p-8">
            <div className="flex items-center justify-between">
              <p className="label">Step {step + 1} of 4 &middot; {STEPS[step]}</p>
              <button onClick={closeModal} aria-label="Close" className="rounded-full p-1"><X size={18} /></button>
            </div>
            <h2 className="display mt-3 text-3xl">{["Which brand?", "Which model?", "Which variant?", "Which year?"][step]}</h2>
            <div className="mt-2 flex gap-1" aria-hidden>{STEPS.map((_, i) => <span key={i} className={`h-0.5 flex-1 ${i <= step ? "bg-[#111]" : "bg-[#E2E0DA]"}`} />)}</div>
            <div className="mt-6 grid max-h-[46vh] grid-cols-2 gap-2 overflow-y-auto">
              {options.map(o => <button key={o.label} onClick={o.onPick} className="rounded-xl border hair bg-white px-4 py-4 text-left text-sm font-semibold transition-colors hover:border-[#111]">{o.label}</button>)}
            </div>
            {step > 0 && <button onClick={() => setStep(step - 1)} className="mt-5 flex items-center gap-1 text-sm font-medium text-[#5A5A5A]"><ChevronLeft size={15} />Back</button>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}