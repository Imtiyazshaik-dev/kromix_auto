"use client";
import CtaButton from "@/components/ui/CtaButton";
import Reveal from "@/components/ui/Reveal";
import { useGarage } from "@/context/GarageContext";
export default function ClosingCTA() {
  const { openModal } = useGarage();
  return (
    <section className="bg-[#111] text-white">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
        <Reveal as="h2" className="display max-w-[16ch] text-[44px] md:text-[88px]">Ready to fit out the car you own?</Reveal>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <CtaButton variant="light" onClick={openModal}>Select Vehicle</CtaButton>
          <span className="text-sm text-white/60">Free fitment check &middot; No account needed &middot; Warranty-safe</span>
        </div>
      </div>
    </section>
  );
}