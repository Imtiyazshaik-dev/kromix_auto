import Reveal from "@/components/ui/Reveal";
const STEPS = [
  ["01.", "Select Your Vehicle", "Lock in exact make, model, trim, and year compatibility."],
  ["02.", "Filter by Zone", "Use interactive vehicle hotspots or category filters to match OEM-grade parts."],
  ["03.", "Doorstep or Workshop Fitment", "Choose DIY home delivery or schedule an authorized installation bay."],
];
export default function Process() {
  return (
    <section id="process" className="border-y hair">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-10 md:py-28">
        <Reveal as="p" className="label">Our process</Reveal>
        <Reveal as="h2" className="display mt-4 max-w-[16ch] text-[40px] md:text-[64px]">How a part gets onto your car.</Reveal>
        <div className="mt-14 grid border-t hair md:grid-cols-3">
          {STEPS.map(([n, t, d], i) => (
            <div key={n} className={`py-10 md:px-8 md:first:pl-0 ${i > 0 ? "md:border-l hair" : ""} ${i < 2 ? "border-b hair md:border-b-0" : ""}`}>
              <Reveal as="p" className="label">{n}</Reveal><Reveal as="h3" className="mt-6 text-2xl font-semibold tracking-[-0.02em]">{t}</Reveal><Reveal as="p" className="mt-3 max-w-[34ch] text-sm text-[#5A5A5A]">{d}</Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}