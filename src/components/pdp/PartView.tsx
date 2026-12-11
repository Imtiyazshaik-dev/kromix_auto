"use client";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import { useState } from "react";
import Link from "next/link";
import { Check, AlertTriangle } from "lucide-react";
import { Accessory, inr, vehicleBySlug } from "@/data/catalog";
import { useGarage } from "@/context/GarageContext";
import { useCart } from "@/context/CartContext";
import ProductArt from "@/components/art/ProductArt";

export default function PartView({ a }: { a: Accessory }) {
  const { activeVehicle, hydrated, openModal } = useGarage();
  const { add, setInstall } = useCart();
  const [angle, setAngle] = useState(0);
  const [mode, setMode] = useState<"DIY" | "Workshop">(a.install[0]);
  const fits = hydrated && activeVehicle ? a.fits.includes(activeVehicle.slug) : null;
  const specs = [["OEM SKU", a.sku], ["Material", a.material], ["Warranty", a.warranty], ["Category", a.category], ["Fits models", a.fits.map(f => vehicleBySlug(f)?.model).join(", ")]];

  return (
    <div className="mx-auto max-w-[1320px] px-5 py-10 md:px-10 md:py-16">
      <Link href="/accessories" className="label hover:underline">&larr; All accessories</Link>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-2xl border hair"><ProductArt type={a.art} angle={angle} className="aspect-[4/3] w-full" /></div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[0, 1, 2].map(i => <button key={i} onClick={() => setAngle(i)} aria-label={`View angle ${i + 1}`} aria-pressed={angle === i} className={`overflow-hidden rounded-xl border ${angle === i ? "border-[#111]" : "hair"}`}><ProductArt type={a.art} angle={i} className="aspect-[4/3] w-full" /></button>)}
          </div>
        </div>
        <div>
          <Reveal as="p" className="label">{a.category}</Reveal>
          <Reveal as="h1" className="display mt-3 text-[34px] md:text-[52px]">{a.name}</Reveal>
          <Reveal as="p" className="mt-4 text-[#5A5A5A]">{a.blurb}</Reveal>
          <Reveal as="p" className="mt-6 text-3xl font-semibold">{inr(a.price)}</Reveal>

          {fits === true && <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"><Check size={16} />Fits Your {activeVehicle!.brand} {activeVehicle!.model}</div>}
          {fits === false && <div className="mt-6 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900"><AlertTriangle size={16} />Not listed for your {activeVehicle!.model}</div>}
          {fits === null && hydrated && <button onClick={openModal} className="mt-6 w-full rounded-xl border hair bg-white px-4 py-3 text-left text-sm font-semibold">Select your car to confirm fitment</button>}

          <fieldset className="mt-8">
            <legend className="label">Delivery</legend>
            <div className="mt-3 grid gap-3">
              {([["DIY", "Home Delivery Only (DIY)", "Ships with guide and fasteners."], ["Workshop", "Deliver + Partner Workshop Fitment", "Installed and signed off at an Kromix Bay."]] as const).map(([k, t, d]) => {
                const ok = a.install.includes(k);
                return (
                  <label key={k} className={`flex cursor-pointer items-start gap-3 rounded-xl border bg-white p-4 ${mode === k ? "border-[#111]" : "hair"} ${ok ? "" : "opacity-40"}`}>
                    <input type="radio" name="mode" disabled={!ok} checked={mode === k} onChange={() => setMode(k)} className="mt-1" />
                    <span><span className="block text-sm font-semibold">{t}</span><span className="text-xs text-[#5A5A5A]">{ok ? d : "Not available for this part"}</span></span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <CtaButton full className="mt-6" onClick={() => { add(a.slug, mode); setInstall(a.slug, mode); }}>Add to Build</CtaButton>

          <table className="mt-10 w-full border-t hair text-sm">
            <tbody>{specs.map(([k, v]) => <tr key={k} className="border-b hair"><th scope="row" className="label w-36 py-3 text-left align-top font-normal">{k}</th><td className="py-3">{v}</td></tr>)}</tbody>
          </table>
          <p className="mt-6 text-sm text-[#5A5A5A]"><span className="font-semibold text-[#111]">Fitment result:</span> {a.fitmentNote}</p>
        </div>
      </div>
    </div>
  );
}