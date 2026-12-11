"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const EXT = ["jpg", "jpeg", "png", "webp", "avif"];
const DURATION = 150; // seconds per full loop. Higher = slower
const CAT = (c: string) => `/accessories?category=${encodeURIComponent(c)}`;

const ITEMS = [
  { id: "alloy-wheels", tag: "Wheels & Alloys", title: "Forged Multi-Spoke Alloy", href: "/accessories/forged-18-alloy" },
  { id: "carbon-spoiler", tag: "Exterior Aero", title: "Carbon Roof Spoiler", href: "/accessories/carbon-roof-spoiler" },
  { id: "bucket-seats", tag: "Interior & Seating", title: "Bolstered Touring Seat", href: "/accessories/touring-bucket-seat" },
  { id: "cabin-led", tag: "LED Lighting", title: "Ambient Cabin Lighting", href: CAT("LED & Auxiliary Lighting") },
  { id: "floor-liners", tag: "Protection", title: "3D All-Weather Floor Liners", href: "/accessories/tpe-floor-liners" },
  { id: "fog-lamps", tag: "LED Lighting", title: "Matrix LED Fog Lamps", href: "/accessories/led-fog-lamp-kit" },
  { id: "black-grille", tag: "Exterior Aero", title: "Gloss Black Honeycomb Grille", href: "/accessories/black-grille" },
  { id: "roof-rails", tag: "Expedition", title: "Aluminium Roof Rails", href: "/accessories/roof-rails" },
];

function Photo({ id, alt }: { id: string; alt: string }) {
  // undefined = checking, null = no file found, string = working file
  const [src, setSrc] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    let dead = false;
    const base = `/images/catalog/${id}`;
    const tryAt = (i: number) => {
      if (i >= EXT.length) { if (!dead) setSrc(null); return; }
      const img = new window.Image();
      img.onload = () => { if (!dead) setSrc(`${base}.${EXT[i]}`); };
      img.onerror = () => tryAt(i + 1);
      img.src = `${base}.${EXT[i]}`;
    };
    tryAt(0);
    return () => { dead = true; };
  }, [id]);
  if (!src) return null; // the slate gradient behind it shows instead
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} draggable={false}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
  );
}

export default function PhotoMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.transform = "translateX(0px)"; return; }
    let raf = 0, last = performance.now(), pos = 0;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const cw = window.innerWidth >= 768 ? 320 : 240;
      const setW = ITEMS.length * cw; // width of one full set of resting-size cards (no gaps)
      if (!paused.current) pos = (pos + (setW / DURATION) * dt) % setW;
      el.style.transform = `translateX(${pos - setW}px)`; // moves left to right
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const cards = (copy: 0 | 1) => ITEMS.map(it => (
    <Link key={`${copy}-${it.id}`} href={it.href} aria-hidden={copy === 1} tabIndex={copy === 1 ? -1 : 0}
      className="group relative block h-[340px] w-[240px] shrink-0 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#283140_0%,#12161E_100%)] transition-[width] duration-500 ease-out md:h-[440px] md:w-[320px] md:hover:w-[460px]">
      <Photo id={it.id} alt={`${it.tag}: ${it.title}`} />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 pt-16">
        <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[.1em] text-white/70">{it.tag}</p>
        <p className="mt-1 text-base font-semibold text-white">{it.title}</p>
      </div>
    </Link>
  ));

  return (
    <section aria-label="Accessory showcase" className="overflow-hidden"
      onMouseEnter={() => { paused.current = true; }} onMouseLeave={() => { paused.current = false; }}>
      <div ref={trackRef} className="flex w-max">
        <div className="flex">{cards(0)}</div>
        <div className="flex" aria-hidden>{cards(1)}</div>
      </div>
    </section>
  );
}