import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
export default function WhyOEM() {
  return (
    <section id="about" className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-32">
      <div className="grid border-t hair md:grid-cols-[1fr_2fr]">
        <Reveal as="p" className="label pt-6">Why OEM-Grade Fitment</Reveal>
        <div className="md:border-l hair md:pl-12">
          <Reveal as="p" className="display pt-6 text-[30px] md:text-[48px]">Your car has evolved, but generic aftermarket parts rattle, fade, and compromise factory fit.</Reveal>
          <Reveal as="p" className="mt-6 max-w-[56ch] text-base text-[#5A5A5A]">Every part here is engineered to the dimensions and mounting points of a specific model. The result is panel gaps that stay tight and finishes that age with the paint.</Reveal>
        </div>
      </div>
      <div className="grid border-y hair md:grid-cols-[1fr_2fr]">
        <Reveal as="p" className="label pt-6">Fitment numbers</Reveal>
        <div className="grid md:grid-cols-2 md:border-l hair">
          {[["500+", "Precision-Engineered SKUs across Exterior, Interior, Aero & Lighting"], ["100%", "Vehicle-Specific Fitment & Warranty-Safe Mounting"]].map(([n, t], i) => (
            <div key={n} className={`p-8 md:p-12 ${i === 0 ? "border-b hair md:border-b-0 md:border-r" : ""}`}>
              <Reveal as="p" className="display text-[72px] md:text-[96px]">{n}</Reveal><Reveal as="p" className="mt-4 max-w-[30ch] text-sm text-[#5A5A5A]">{t}</Reveal>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-8 border-b hair py-12 md:grid-cols-[1fr_2fr] md:py-16">
        <div><Reveal as="p" className="label">Lead Fitment Specialist</Reveal><Reveal as="p" className="mt-4 text-lg font-semibold">Arjun Reddy</Reveal><Reveal as="p" className="text-sm text-[#5A5A5A]">Head of Fitment Engineering</Reveal></div>
        <div className="md:border-l hair md:pl-12">
          <Reveal as="blockquote" className="max-w-[48ch] text-xl leading-snug md:text-2xl">“If a part needs a drill, a trim cut or a workaround to fit, it does not leave our bench. You should never have to wonder whether it will sit right.”</Reveal>
          <CtaButton href="/fitment" className="mt-8">Book Fitment Consultation</CtaButton>
        </div>
      </div>
    </section>
  );
}