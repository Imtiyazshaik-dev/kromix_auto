"use client";
import { useEffect, useState } from "react";
import { BRANDS } from "@/data/catalog";
import { useGarage } from "@/context/GarageContext";

const EXT = ["svg", "png", "webp", "jpg", "jpeg"];
const slug = (b: string) => b.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function Logo({ name }: { name: string }) {
  // undefined = still checking, null = no file found, string = working file
  const [src, setSrc] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let dead = false;
    const base = `/images/brands/${slug(name)}`;
    const tryAt = (i: number) => {
      if (i >= EXT.length) { if (!dead) setSrc(null); return; }
      const img = new window.Image();
      img.onload = () => { if (!dead) setSrc(`${base}.${EXT[i]}`); };
      img.onerror = () => tryAt(i + 1);
      img.src = `${base}.${EXT[i]}`;
    };
    tryAt(0);
    return () => { dead = true; };
  }, [name]);

  if (src === undefined) return <span className="block h-14 w-36 md:h-20 md:w-48" aria-hidden />;
  if (src === null) {
    // no file found: neutral glyph, never text
    return (
      <svg viewBox="0 0 40 40" className="h-9 w-9 text-[#111] opacity-25" role="img" aria-label={name}>
        <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 23 L20 13 L28 23" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={name} draggable={false} className="h-14 w-36 object-contain md:h-20 md:w-48" />
  );
}

export default function BrandStrip() {
  const { brandFilter, setBrandFilter } = useGarage();

  const pick = (name: string) => {
    setBrandFilter(brandFilter === name ? null : name);
    (document.getElementById("compatible-parts") ?? document.getElementById("parts"))?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const cells = (copy: 0 | 1) => BRANDS.map(b => {
    const on = brandFilter === b;
    return (
      <button key={`${copy}-${b}`} onClick={() => pick(b)} aria-pressed={on} aria-hidden={copy === 1} tabIndex={copy === 1 ? -1 : 0}
        className="group relative flex h-28 w-[200px] shrink-0 items-center justify-center after:absolute after:right-0 after:top-1/2 after:h-20 after:w-px after:-translate-y-1/2 after:bg-[#E2E0DA] md:w-[260px]">
        <Logo name={b} />
        {on && <span className="absolute bottom-3 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#111]" />}
      </button>
    );
  });

  return (
    <section aria-label="Supported brands" className="relative overflow-hidden">
      <div className="marquee-track flex w-max items-center">
        <div className="flex items-center">{cells(0)}</div>
        <div className="flex items-center">{cells(1)}</div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F7F6F3] to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F7F6F3] to-transparent md:w-32" />
    </section>
  );
}