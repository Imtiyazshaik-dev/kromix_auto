import Reveal from "@/components/ui/Reveal";
import Link from "next/link";
import { REVIEWS } from "@/data/catalog";

const PILLARS = [
  ["Wheels & Alloys", "Forged and flow-formed sets with TPMS and hub rings sorted."],
  ["Exterior Aero & Styling", "Spoilers, grilles and rails that follow the factory lines."],
  ["Interior & Seating", "Seats, liners and shades cut to your cabin."],
  ["LED & Auxiliary Lighting", "Fog lamps, light bars and surround cameras, plug and play."],
  ["Protection & Car Care", "Covers, flaps and ceramic care for every season."],
  ["Workshop Fitment", "Authorised bays for torque, calibration and sign-off."],
];

export default function Offer() {
  return (
    <>
      <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-28">
        <Reveal as="p" className="label">Verified owners</Reveal>
        <div className="mt-10 grid border-t hair md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure key={r.name} className={`flex flex-col justify-between py-8 md:px-8 md:first:pl-0 ${i > 0 ? "md:border-l hair" : ""}`}>
              <Reveal as="blockquote" className="text-lg leading-snug">{`“${r.quote}”`}</Reveal>
              <figcaption className="mt-8 text-sm"><span className="font-semibold">{r.name}</span>, {r.city}<br /><span className="text-[#5A5A5A]">{r.vehicle}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section id="services" className="border-t hair">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-28">
          <Reveal as="h2" className="display text-[40px] md:text-[64px]">What we offer</Reveal>
          <div className="mt-14 grid border-l border-t hair sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map(([t, d]) => (
              <Link key={t} href={t === "Workshop Fitment" ? "/fitment" : `/accessories?category=${encodeURIComponent(t)}`} className="group border-b border-r hair p-8 transition-colors hover:bg-white md:p-10">
                <Reveal as="h3" className="text-xl font-semibold tracking-[-0.02em]">{t}</Reveal><Reveal as="p" className="mt-3 max-w-[30ch] text-sm text-[#5A5A5A]">{d}</Reveal>
                <span className="mt-8 inline-block text-xs font-semibold underline-offset-4 group-hover:underline">Browse</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}