"use client";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { ACCESSORIES, BUNDLES, Vehicle, ZONE_LABEL, Zone, accessoryBySlug, inr } from "@/data/catalog";
import { useGarage } from "@/context/GarageContext";
import { useCart } from "@/context/CartContext";
import CarProfile from "@/components/art/CarProfile";
import ProductCard from "@/components/ui/ProductCard";

export default function ModelView({ vehicle }: { vehicle: Vehicle }) {
  const [zone, setZone] = useState<Zone>("wheels");
  const { addCar, openModal } = useGarage();
  const { add } = useCart();
  const zones = Object.keys(ZONE_LABEL) as Zone[];
  const parts = ACCESSORIES.filter(a => a.fits.includes(vehicle.slug));
  const zoneParts = parts.filter(a => a.zone === zone);
  const bundles = BUNDLES.map(b => ({ ...b, items: b.slugs.map(accessoryBySlug).filter(a => a && a.fits.includes(vehicle.slug)) as NonNullable<ReturnType<typeof accessoryBySlug>>[] })).filter(b => b.items.length > 0);

  return (
    <>
      <section className="px-3 pt-3 md:px-6 md:pt-4">
        <div className="relative overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_50%_45%,#283140_0%,#1A202B_60%,#12161E_100%)] px-4 py-16 md:py-24">
          <Reveal as="p" className="label !text-white/60">{vehicle.brand}</Reveal>
          <Reveal as="h1" className="display mt-2 text-[44px] text-white md:text-[88px]">{vehicle.model}</Reveal>
          <div className="relative mx-auto mt-6 w-full max-w-[1100px]" style={{ aspectRatio: "1000 / 420" }}>
            <CarProfile vehicle={vehicle} className="h-full w-full" />
            {zones.map(z => (
              <button key={z} onClick={() => setZone(z)} aria-label={ZONE_LABEL[z]} aria-pressed={zone === z} style={{ top: `${vehicle.hotspots[z].y}%`, left: `${vehicle.hotspots[z].x}%` }}
                className={`absolute grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 backdrop-blur-md md:h-10 md:w-10 ${zone === z ? "bg-white text-[#111]" : "bg-white/20 text-white"}`}><Plus size={16} /></button>
            ))}
          </div>
          <div className="mx-auto mt-6 flex max-w-[1100px] flex-wrap gap-2">
            {zones.map(z => <button key={z} onClick={() => setZone(z)} className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${zone === z ? "border-white bg-white text-[#111]" : "border-white/30 text-white"}`}>{ZONE_LABEL[z]}</button>)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-8 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:px-10 md:py-24">
        <Reveal as="h2" className="display text-[36px] md:text-[64px]">{vehicle.tagline}</Reveal>
        <div><Reveal as="p" className="text-[#5A5A5A]">{`Variants: ${vehicle.variants.join(", ")}`}</Reveal>
          <CtaButton className="mt-6" onClick={() => { addCar({ slug: vehicle.slug, variant: vehicle.variants[0], year: vehicle.years[vehicle.years.length - 1] }); }}>Add to My Garage</CtaButton>
          <CtaButton variant="outline" className="ml-3 mt-6" onClick={openModal}>Choose variant</CtaButton></div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 pb-16 md:px-10">
        <Reveal as="p" className="label">{`${ZONE_LABEL[zone]} for ${vehicle.model}`}</Reveal>
        <div className="mt-6 grid border-l border-t hair sm:grid-cols-2 lg:grid-cols-4">
          {zoneParts.map(a => <ProductCard key={a.slug} a={a} />)}
        </div>
        {zoneParts.length === 0 && <Reveal as="p" className="mt-6 text-sm text-[#5A5A5A]">{`No parts in this zone for the ${vehicle.model} yet.`}</Reveal>}
      </section>

      <section className="border-t hair">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-10">
          <Reveal as="h2" className="display text-[36px] md:text-[56px]">Curated bundles</Reveal>
          <div className="mt-10 grid border-t hair md:grid-cols-3">
            {bundles.map((b, i) => {
              const total = b.items.reduce((s, a) => s + a.price, 0);
              return (
                <div key={b.name} className={`flex flex-col py-8 md:px-8 md:first:pl-0 ${i > 0 ? "md:border-l hair" : ""}`}>
                  <Reveal as="p" className="label">{`${b.items.length} parts`}</Reveal>
                  <Reveal as="h3" className="mt-3 text-2xl font-semibold tracking-[-0.02em]">{b.name}</Reveal>
                  <Reveal as="p" className="mt-2 text-sm text-[#5A5A5A]">{b.note}</Reveal>
                  <ul className="mt-5 space-y-1 text-sm">{b.items.map(a => <li key={a.slug}><Link href={`/accessories/${a.slug}`} className="hover:underline">{a.name}</Link></li>)}</ul>
                  <Reveal as="p" className="mt-6 text-xl font-semibold">{inr(total)}</Reveal>
                  <CtaButton className="mt-4 self-start" onClick={() => b.items.forEach(a => add(a.slug, a.install[0]))}>Add bundle</CtaButton>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}