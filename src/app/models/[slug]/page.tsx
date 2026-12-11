import { notFound } from "next/navigation";
import { VEHICLES, vehicleBySlug } from "@/data/catalog";
import ModelView from "@/components/models/ModelView";

export const instant = false;

export function generateStaticParams() { return VEHICLES.map(v => ({ slug: v.slug })); }

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = vehicleBySlug(slug);
  if (!v) notFound();
  return <ModelView vehicle={v} />;
}