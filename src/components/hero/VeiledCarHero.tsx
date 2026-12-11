"use client";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, RotateCcw, X } from "lucide-react";
import { useGarage } from "@/context/GarageContext";
import { useCart } from "@/context/CartContext";
import { ACCESSORIES, ZONE_LABEL, Zone, inr } from "@/data/catalog";
import CarProfile from "@/components/art/CarProfile";

const ZONES: Zone[] = ["wheels", "spoiler", "lighting", "interior"];

export default function VeiledCarHero() {
  const { activeVehicle, hydrated, openModal, clearActive, setZoneFilter } = useGarage();
  const { add } = useCart();
  const [zone, setZone] = useState<Zone | null>(null);
  const unveiled = hydrated && !!activeVehicle;
  const matches = activeVehicle && zone ? ACCESSORIES.filter(a => a.zone === zone && a.fits.includes(activeVehicle.slug)).slice(0, 3) : [];

  const pick = (z: Zone) => { setZone(z === zone ? null : z); setZoneFilter(z); };
  const jump = () => document.getElementById("compatible-parts")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section className="relative">
      <div className="px-3 pt-3 md:px-6 md:pt-4">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_50%_45%,#283140_0%,#1A202B_60%,#12161E_100%)] md:aspect-auto md:h-[82vh]">
          <AnimatePresence mode="wait">
            {!unveiled ? (
              <motion.div key="veiled" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: .7 }}>
                <Image src="/images/veiled-car.jpg" alt="A car covered by a white silk veil in a studio" fill priority sizes="100vw" className="object-contain object-center md:object-cover [mask-image:linear-gradient(to_bottom,transparent,#000_24%,#000_76%,transparent)] md:[mask-image:radial-gradient(ellipse_at_center,#000_55%,transparent_96%)]" />
                <button onClick={openModal} className="absolute left-1/2 top-[53%] flex md:top-[48%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-white" aria-label="Select Vehicle">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-white/60 bg-white/20 backdrop-blur-md transition-transform hover:scale-110"><Plus size={24} /></span>
                  <span className="text-sm font-semibold drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">Select Vehicle</span>
                </button>
              </motion.div>
            ) : (
              <motion.div key="open" className="absolute inset-0 grid place-items-center" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .8, ease: [.2, .7, .2, 1] }}>
                <div className="relative w-[96%] max-w-[1180px] md:w-[88%]" style={{ aspectRatio: "1000 / 420" }}>
                  <CarProfile vehicle={activeVehicle!} className="h-full w-full" />
                  {ZONES.map(z => {
                    const h = activeVehicle!.hotspots[z];
                    return (
                      <button key={z} onClick={() => pick(z)} style={{ top: `${h.y}%`, left: `${h.x}%` }} aria-label={`Filter ${ZONE_LABEL[z]} parts`} aria-pressed={zone === z}
                        className="group absolute -translate-x-1/2 -translate-y-1/2">
                        <span className="absolute inset-0 animate-ping rounded-full bg-white/40 motion-reduce:hidden" />
                        <span className={`relative grid h-8 w-8 place-items-center rounded-full border border-white/70 backdrop-blur-md transition-colors md:h-10 md:w-10 ${zone === z ? "bg-white text-[#111]" : "bg-white/20 text-white"}`}><Plus size={16} className={zone === z ? "rotate-45 transition-transform" : "transition-transform"} /></span>
                        <span className="absolute left-1/2 top-full mt-1 hidden -translate-x-1/2 whitespace-nowrap font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-white/80 md:block">{ZONE_LABEL[z]}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {unveiled && (
            <>
              <div className="absolute left-5 top-5 text-white md:left-8 md:top-7"><Reveal as="p" className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-white/60">Active vehicle</Reveal><Reveal as="p" className="mt-1 text-lg font-semibold md:text-2xl">{`${activeVehicle!.brand} ${activeVehicle!.model}`}</Reveal></div>
              <button onClick={() => { clearActive(); setZone(null); }} className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20 md:right-7 md:top-6"><RotateCcw size={13} />Re-veil / Switch Car</button>
            </>
          )}

          <AnimatePresence>
            {zone && activeVehicle && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-4 shadow-xl md:inset-x-auto md:bottom-7 md:right-7 md:w-[340px]">
                <div className="flex items-center justify-between"><Reveal as="p" className="label">{`${ZONE_LABEL[zone]} · fits your ${activeVehicle.model}`}</Reveal><button onClick={() => setZone(null)} aria-label="Close"><X size={15} /></button></div>
                <ul className="mt-3 divide-y hair">
                  {matches.length === 0 && <li className="py-3 text-sm text-[#5A5A5A]">No parts in this zone yet for this model.</li>}
                  {matches.map(a => (
                    <li key={a.slug} className="flex items-center justify-between gap-3 py-2.5">
                      <Link href={`/accessories/${a.slug}`} className="text-sm font-medium leading-snug hover:underline">{a.name}</Link>
                      <button onClick={() => add(a.slug, a.install[0])} className="shrink-0 text-xs font-semibold underline">{inr(a.price)}</button>
                    </li>
                  ))}
                </ul>
                <CtaButton onClick={jump} full className="mt-3">Show all {ZONE_LABEL[zone]} parts</CtaButton>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#12161E] via-transparent to-transparent" />
        </div>
      </div>

      <div className="mx-auto grid max-w-[1320px] gap-8 px-5 py-14 md:grid-cols-[1.4fr_1fr] md:items-end md:px-10 md:py-20">
        <Reveal as="h1" className="display text-[44px] md:text-[84px]">Built for the car you actually drive.</Reveal>
        <div>
          <Reveal as="p" className="max-w-[44ch] text-base text-[#5A5A5A]">Genuine-grade accessories matched to your exact make, model, variant and year. Choose DIY delivery or a partner workshop bay.</Reveal>
          <CtaButton onClick={jump} className="mt-6">Explore Compatible Parts</CtaButton>
        </div>
      </div>
    </section>
  );
}