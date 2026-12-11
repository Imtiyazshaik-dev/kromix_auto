import { notFound } from "next/navigation";
import { ACCESSORIES, accessoryBySlug } from "@/data/catalog";
import PartView from "@/components/pdp/PartView";

export const instant = false;

export function generateStaticParams() { return ACCESSORIES.map(a => ({ slug: a.slug })); }

export default async function PartPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = accessoryBySlug(slug);
  if (!a) notFound();
  return <PartView a={a} />;
}