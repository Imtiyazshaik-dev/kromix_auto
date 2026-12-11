import { Suspense } from "react";
import CatalogView from "@/components/ui/CatalogView";
export default function AccessoriesPage() { return <Suspense fallback={null}><CatalogView /></Suspense>; }