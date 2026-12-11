"use client";
import Reveal from "@/components/ui/Reveal";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ACCESSORIES, BRANDS, CATEGORIES, Install, VEHICLES } from "@/data/catalog";
import { useGarage } from "@/context/GarageContext";
import ProductCard from "./ProductCard";

export default function CatalogView() {
  const sp = useSearchParams();
  const { activeVehicle, hydrated, openModal } = useGarage();
  const [onlyMine, setOnlyMine] = useState(true);
  const [brand, setBrand] = useState("");
  const [cat, setCat] = useState(sp.get("category") ?? "");
  const [max, setMax] = useState(70000);
  const [inst, setInst] = useState<"" | Install>("");

  const list = useMemo(() => {
    const brandSlugs = brand ? VEHICLES.filter(v => v.brand === brand).map(v => v.slug) : null;
    return ACCESSORIES.filter(a =>
      (!onlyMine || !activeVehicle || a.fits.includes(activeVehicle.slug)) &&
      (!brandSlugs || a.fits.some(f => brandSlugs.includes(f))) &&
      (!cat || a.category === cat) && a.price <= max && (!inst || a.install.includes(inst)));
  }, [onlyMine, activeVehicle, brand, cat, max, inst]);

  const sel = "mt-2 w-full rounded-xl border hair bg-white px-3 py-2.5 text-sm";
  return (
    <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-10 md:py-20">
      <Reveal as="p" className="label">Catalog</Reveal>
      <Reveal as="h1" className="display mt-3 text-[40px] md:text-[72px]">Accessories</Reveal>
      <div className="mt-12 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start" aria-label="Filters">
          <div>
            <Reveal as="p" className="label">Active vehicle</Reveal>
            {hydrated && activeVehicle ? (
              <label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={onlyMine} onChange={e => setOnlyMine(e.target.checked)} />Only parts for my {activeVehicle.model}</label>
            ) : <button onClick={openModal} className="btn btn-line mt-2 w-full !py-2.5 text-xs">Select Vehicle</button>}
          </div>
          <label className="block"><span className="label">Brand</span><select className={sel} value={brand} onChange={e => setBrand(e.target.value)}><option value="">All brands</option>{BRANDS.filter(b => VEHICLES.some(v => v.brand === b)).map(b => <option key={b}>{b}</option>)}</select></label>
          <label className="block"><span className="label">Category</span><select className={sel} value={cat} onChange={e => setCat(e.target.value)}><option value="">All categories</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
          <label className="block"><span className="label">Up to ₹{max.toLocaleString("en-IN")}</span><input type="range" min={1000} max={70000} step={1000} value={max} onChange={e => setMax(+e.target.value)} className="mt-3 w-full accent-[#111]" /></label>
          <div><Reveal as="p" className="label">Installation</Reveal><div className="mt-2 flex gap-2">{([["", "Any"], ["DIY", "DIY"], ["Workshop", "Workshop"]] as const).map(([v, t]) => <button key={t} onClick={() => setInst(v)} aria-pressed={inst === v} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${inst === v ? "border-[#111] bg-[#111] text-white" : "hair bg-white"}`}>{t}</button>)}</div></div>
        </aside>
        <div>
          <Reveal as="p" className="text-sm text-[#5A5A5A]">{`${list.length} parts`}</Reveal>
          <div className="mt-4 grid border-l border-t hair sm:grid-cols-2 xl:grid-cols-3">{list.map(a => <ProductCard key={a.slug} a={a} />)}</div>
          {list.length === 0 && <Reveal as="p" className="py-12 text-sm text-[#5A5A5A]">Nothing matches. Raise the price limit or clear a filter.</Reveal>}
        </div>
      </div>
    </div>
  );
}