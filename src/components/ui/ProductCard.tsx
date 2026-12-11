"use client";
import Link from "next/link";
import { Check } from "lucide-react";
import { Accessory, inr } from "@/data/catalog";
import { useGarage } from "@/context/GarageContext";
import { useCart } from "@/context/CartContext";
import ProductArt from "@/components/art/ProductArt";

export default function ProductCard({ a }: { a: Accessory }) {
  const { activeVehicle, hydrated } = useGarage();
  const { add } = useCart();
  const fits = hydrated && activeVehicle ? a.fits.includes(activeVehicle.slug) : null;
  return (
    <article className="group flex flex-col border-b border-r hair bg-white">
      <Link href={`/accessories/${a.slug}`} className="block overflow-hidden"><ProductArt type={a.art} className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.03]" /></Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="label">{a.category}</p>
        <Link href={`/accessories/${a.slug}`} className="mt-2 text-[15px] font-semibold leading-snug hover:underline">{a.name}</Link>
        <p className="mt-1 text-sm text-[#5A5A5A]">{a.install.map(i => i === "DIY" ? "DIY" : "Workshop").join(" or ")} fitment</p>
        {fits !== null && <p className={`mt-3 flex items-center gap-1 text-xs font-semibold ${fits ? "text-emerald-700" : "text-[#5A5A5A]"}`}>{fits ? <><Check size={13} />Fits your {activeVehicle!.model}</> : `Not listed for ${activeVehicle!.model}`}</p>}
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-base font-semibold">{inr(a.price)}</span>
          <button onClick={() => add(a.slug, a.install[0])} className="btn btn-line !px-4 !py-2 text-xs">Add to Build</button>
        </div>
      </div>
    </article>
  );
}