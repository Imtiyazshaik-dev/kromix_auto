import VeiledCarHero from "@/components/hero/VeiledCarHero";
import BrandStrip from "@/components/home/BrandStrip";
import PhotoMarquee from "@/components/home/PhotoMarquee";
import CompatibleParts from "@/components/home/CompatibleParts";
import WhyOEM from "@/components/home/WhyOEM";
import FeaturedBuilds from "@/components/home/FeaturedBuilds";
import Process from "@/components/home/Process";
import Offer from "@/components/home/Offer";
import FAQ from "@/components/home/FAQ";
import ClosingCTA from "@/components/home/ClosingCTA";

export default function Home() {
  return (<><VeiledCarHero /><BrandStrip /><PhotoMarquee /><CompatibleParts /><WhyOEM /><FeaturedBuilds /><Process /><Offer /><FAQ /><ClosingCTA /></>);
}