"use client";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { WORKSHOPS, SLOTS } from "@/data/catalog";
import { useGarage } from "@/context/GarageContext";
import { useCart } from "@/context/CartContext";

export default function FitmentPage() {
  const { activeVehicle } = useGarage();
  const { lines } = useCart();
  const [q, setQ] = useState("");
  const [shop, setShop] = useState<string | null>(null);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [done, setDone] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setToday(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }, []);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return WORKSHOPS.filter(w => !t || w.city.toLowerCase().includes(t) || w.pincode.startsWith(t)).sort((a, b) => Number(!!activeVehicle && b.brands.includes(activeVehicle.brand)) - Number(!!activeVehicle && a.brands.includes(activeVehicle.brand)));
  }, [q, activeVehicle]);
  const chosen = WORKSHOPS.find(w => w.id === shop);
  const workshopItems = lines.filter(l => l.install === "Workshop").length;

  return (
    <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-10 md:py-20">
      <Reveal as="p" className="label">Fitment</Reveal>
      <Reveal as="h1" className="display mt-3 max-w-[14ch] text-[40px] md:text-[72px]">Book an installation bay.</Reveal>
      <Reveal as="p" className="mt-5 max-w-[54ch] text-[#5A5A5A]">{workshopItems > 0 ? `${workshopItems} part${workshopItems > 1 ? "s" : ""} in your build ${workshopItems > 1 ? "need" : "needs"} workshop fitment.` : "Pick a bay and a time. We will confirm the parts and duration with you."}</Reveal>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <label className="block"><span className="label">City or pincode</span><input value={q} onChange={e => setQ(e.target.value)} placeholder="Hyderabad or 500081" className="mt-2 w-full rounded-xl border hair bg-white px-4 py-3 text-sm" /></label>
          <ul className="mt-6 border-t hair">
            {list.map(w => (
              <li key={w.id} className="border-b hair">
                <button onClick={() => { setShop(w.id); setDone(false); }} aria-pressed={shop === w.id} className={`flex w-full items-start justify-between gap-4 py-5 text-left ${shop === w.id ? "bg-white px-4" : ""}`}>
                  <span><span className="block text-base font-semibold">{w.name}</span><span className="text-sm text-[#5A5A5A]">{w.address}, {w.city} {w.pincode}</span><span className="mt-1 block text-xs text-[#5A5A5A]">Brands: {w.brands.join(", ")}</span></span>
                  <span className="label shrink-0">{w.bays} bays</span>
                </button>
              </li>
            ))}
          </ul>
          {list.length === 0 && <Reveal as="p" className="py-8 text-sm text-[#5A5A5A]">No bays found for that search. Try a nearby city.</Reveal>}
        </div>
        <aside className="h-fit rounded-2xl border hair bg-white p-6 lg:sticky lg:top-24">
          <Reveal as="p" className="label">Your slot</Reveal>
          {done && chosen ? (
            <div className="mt-4"><Reveal as="p" className="text-xl font-semibold">Slot requested</Reveal><Reveal as="p" className="mt-2 text-sm text-[#5A5A5A]">{`${chosen.name}, ${date} at ${slot}. We will confirm by message within a few hours.`}</Reveal><Link href="/accessories" className="btn btn-line mt-6 w-full">Keep browsing</Link></div>
          ) : (
            <>
              <Reveal as="p" className="mt-3 text-sm">{chosen ? chosen.name : "Choose a workshop first"}</Reveal>
              <label className="mt-5 block"><span className="label">Date</span><input type="date" min={today || undefined} value={date} onChange={e => setDate(e.target.value)} className="mt-2 w-full rounded-xl border hair px-3 py-2.5 text-sm" /></label>
              <div className="mt-5"><Reveal as="p" className="label">Time</Reveal><div className="mt-2 grid grid-cols-3 gap-2">{SLOTS.map(s => <button key={s} onClick={() => setSlot(s)} aria-pressed={slot === s} className={`rounded-full border px-2 py-2 text-xs font-semibold ${slot === s ? "border-[#111] bg-[#111] text-white" : "hair"}`}>{s}</button>)}</div></div>
              <CtaButton full className="mt-6" disabled={!chosen || !date || !slot} onClick={() => setDone(true)}>Request slot</CtaButton>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}