"use client";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import { ACCESSORIES, VEHICLES, ZONE_LABEL, Zone } from "@/data/catalog";
import { useGarage } from "@/context/GarageContext";
import ProductCard from "@/components/ui/ProductCard";

export default function CompatibleParts() {
  const { activeVehicle, brandFilter, setBrandFilter, zoneFilter, setZoneFilter, openModal, hydrated } = useGarage();
  const brandSlugs = brandFilter ? VEHICLES.filter(v => v.brand === brandFilter).map(v => v.slug) : null;
  const list = ACCESSORIES.filter(a =>
    (!activeVehicle || a.fits.includes(activeVehicle.slug)) &&
    (!brandSlugs || a.fits.some(f => brandSlugs.includes(f))) &&
    (!zoneFilter || a.zone === zoneFilter));
  const chips = (["wheels", "spoiler", "lighting", "interior"] as Zone[]);
  return (
    <section id="compatible-parts" className="mx-auto max-w-[1320px] scroll-mt-20 px-5 py-20 md:px-10 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Reveal as="p" className="label">Compatible parts</Reveal>
          <Reveal as="h2" className="display mt-4 text-[36px] md:text-[56px]">{hydrated && activeVehicle ? `Made for your ${activeVehicle.model}.` : "Pick a car to see what fits."}</Reveal>
        </div>
        {hydrated && !activeVehicle && <CtaButton onClick={openModal}>Select Vehicle</CtaButton>}
      </div>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filters">
        {chips.map(z => <button key={z} aria-pressed={zoneFilter === z} onClick={() => setZoneFilter(zoneFilter === z ? null : z)} className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${zoneFilter === z ? "border-[#111] bg-[#111] text-white" : "hair bg-white"}`}>{ZONE_LABEL[z]}</button>)}
        {brandFilter && <button onClick={() => setBrandFilter(null)} className="rounded-full border border-[#111] px-4 py-1.5 text-xs font-semibold">Brand: {brandFilter} &times;</button>}
      </div>
      <div className="mt-8 grid border-l border-t hair sm:grid-cols-2 lg:grid-cols-4">
        {list.map(a => <ProductCard key={a.slug} a={a} />)}
      </div>
      {list.length === 0 && <Reveal as="p" className="py-12 text-sm text-[#5A5A5A]">No parts match these filters yet. Clear a filter to see more.</Reveal>}
    </section>
  );
}