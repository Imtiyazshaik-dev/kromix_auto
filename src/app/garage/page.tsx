"use client";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { Trash2, Check } from "lucide-react";
import { useGarage } from "@/context/GarageContext";
import { vehicleBySlug } from "@/data/catalog";
import CarProfile from "@/components/art/CarProfile";

export default function GaragePage() {
  const { cars, active, setActive, removeCar, openModal, hydrated } = useGarage();
  return (
    <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-10 md:py-20">
      <Reveal as="p" className="label">My Garage</Reveal>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal as="h1" className="display mt-3 text-[40px] md:text-[72px]">Your cars.</Reveal>
        <CtaButton onClick={openModal}>Add a car</CtaButton>
      </div>
      {hydrated && cars.length === 0 && <Reveal as="p" className="mt-12 border-t hair pt-8 text-[#5A5A5A]">Your garage is empty. Add a car and the whole store filters to parts that fit it.</Reveal>}
      <div className="mt-12 grid border-l border-t hair md:grid-cols-2">
        {cars.map(c => {
          const v = vehicleBySlug(c.slug)!; const on = active?.id === c.id;
          return (
            <article key={c.id} className="border-b border-r hair bg-white p-6">
              <div className="rounded-xl bg-[radial-gradient(circle_at_50%_45%,#283140_0%,#12161E_100%)] p-4"><CarProfile vehicle={v} className="w-full" /></div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div><Reveal as="p" className="text-lg font-semibold">{`${v.brand} ${v.model}`}</Reveal><Reveal as="p" className="text-sm text-[#5A5A5A]">{`${c.variant}, ${c.year}`}</Reveal></div>
                {on && <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700"><Check size={13} />Active</span>}
              </div>
              <div className="mt-5 flex gap-3">
                {!on && <button onClick={() => setActive(c.id)} className="btn btn-dark !py-2 text-xs">Make active</button>}
                <Link href="/accessories" className="btn btn-line !py-2 text-xs">Shop parts</Link>
                <button onClick={() => removeCar(c.id)} aria-label={`Delete ${v.model}`} className="ml-auto rounded-full p-2 text-[#5A5A5A] hover:text-[#111]"><Trash2 size={16} /></button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}