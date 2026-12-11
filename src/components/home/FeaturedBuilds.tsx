"use client";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import { useState } from "react";
import { accessoryBySlug, inr, vehicleBySlug } from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import ProductArt from "@/components/art/ProductArt";

const CASES = ["forged-18-alloy", "carbon-roof-spoiler", "touring-bucket-seat", "tpe-floor-liners"];
const ANGLES = ["Front", "Three-quarter", "Detail"];

function Case({ slug, i }: { slug: string; i: number }) {
  const a = accessoryBySlug(slug)!;
  const [angle, setAngle] = useState(0);
  const { add } = useCart();
  const compat = a.fits.map(f => vehicleBySlug(f)?.model).filter(Boolean).join(", ");
  return (
    <article className="grid border-b hair md:grid-cols-2">
      <div className="p-6 md:border-r hair md:p-12">
        <Reveal as="p" className="label">{`Case 0${i + 1}/04`}</Reveal>
        <Reveal as="h3" className="display mt-4 text-[32px] md:text-[44px]">{a.name}</Reveal>
        <Reveal as="p" className="mt-4 text-sm text-[#5A5A5A]">{`${a.category} · ${a.tags.join(" / ")}`}</Reveal>
        <Reveal as="p" className="mt-6 max-w-[52ch] text-base text-[#5A5A5A]">{a.blurb}</Reveal>
        <dl className="mt-8 space-y-4 border-t hair pt-6 text-sm">
          <div className="grid grid-cols-[120px_1fr]"><dt className="label pt-0.5">Compatible</dt><dd>{compat}</dd></div>
          <div className="grid grid-cols-[120px_1fr]"><dt className="label pt-0.5">Fitment result:</dt><dd className="text-[#5A5A5A]">{a.fitmentNote}</dd></div>
        </dl>
        <Reveal as="p" className="mt-8 text-2xl font-semibold">{inr(a.price)}</Reveal>
        <div className="mt-5 flex flex-wrap gap-3">
          <CtaButton onClick={() => add(a.slug, a.install[0])}>Add to Build</CtaButton>
          <CtaButton variant="outline" href={`/accessories/${a.slug}`}>Inspect Part</CtaButton>
        </div>
      </div>
      <div className="flex flex-col bg-white p-6 md:p-12">
        <div className="group relative flex-1 overflow-hidden rounded-2xl bg-[#F7F6F3]">
          <ProductArt type={a.art} angle={angle} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div className="mt-4 flex gap-2" role="group" aria-label="Viewing angle">
          {ANGLES.map((n, k) => <button key={n} onClick={() => setAngle(k)} aria-pressed={angle === k} className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${angle === k ? "border-[#111] bg-[#111] text-white" : "hair"}`}>{n}</button>)}
        </div>
      </div>
    </article>
  );
}

export default function FeaturedBuilds() {
  return (
    <section id="builds" className="border-t hair">
      <div className="mx-auto max-w-[1320px]">
        <div className="px-5 py-20 md:px-10 md:py-28">
          <Reveal as="p" className="label">Signature parts</Reveal>
          <Reveal as="h2" className="display mt-4 max-w-[18ch] text-[40px] md:text-[72px]">When your car is finally dressed right.</Reveal>
          <Reveal as="p" className="mt-6 max-w-[52ch] text-base text-[#5A5A5A]">Four parts that show what factory-grade fitment looks like on the road.</Reveal>
        </div>
        <div className="border-t hair">{CASES.map((s, i) => <Case key={s} slug={s} i={i} />)}</div>
      </div>
    </section>
  );
}