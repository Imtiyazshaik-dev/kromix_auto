import Link from "next/link";
export default function Footer() {
  const cols = [
    { h: "Shop", l: [["Accessories", "/accessories"], ["Models", "/models/grand-vitara"], ["My Garage", "/garage"]] },
    { h: "Fitment", l: [["Find a workshop", "/fitment"], ["DIY guides", "/accessories"], ["Warranty", "/#faqs"]] },
    { h: "Company", l: [["Lookbook", "/#builds"], ["FAQs", "/#faqs"], ["Contact", "mailto:hello@kromixmoto.in"]] },
  ];
  return (
    <footer className="border-t hair">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 md:grid-cols-4 md:px-10">
        <div><p className="text-[15px] font-bold tracking-[-0.03em]">KROMIX MOTO</p><p className="mt-3 max-w-[26ch] text-sm text-[#5A5A5A]">OEM-grade accessories, fitted to the car you drive. Based in Hyderabad, shipping across India.</p></div>
        {cols.map(c => (
          <div key={c.h}><p className="label">{c.h}</p><ul className="mt-4 space-y-2">{c.l.map(([t, h]) => <li key={t}><Link href={h} className="text-sm hover:underline">{t}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="border-t hair"><div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-2 px-5 py-6 text-xs text-[#5A5A5A] md:flex-row md:px-10">
        <span>&copy; 2026 Kromix Moto. All rights reserved.</span><span>Brand names belong to their owners and are used only to describe compatibility.</span>
      </div></div>
    </footer>
  );
}