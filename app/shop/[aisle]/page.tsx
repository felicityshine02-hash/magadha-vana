import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopPage } from "@/components/ShopPage";
import { defaultTheme, shopAisles, type ShopAisle } from "@/lib/content";

type ShopAisleRouteProps = {
  params: Promise<{ aisle: string }>;
};

export function generateStaticParams() {
  return shopAisles.map((aisle) => ({ aisle: aisle.id }));
}

function findAisle(id: string): ShopAisle | undefined {
  return shopAisles.find((aisle) => aisle.id === id);
}

export async function generateMetadata({
  params,
}: ShopAisleRouteProps): Promise<Metadata> {
  const { aisle } = await params;
  const entry = findAisle(aisle);

  if (!entry) {
    return { title: "Category not found — Magadha Vana" };
  }

  return {
    title: `${entry.title} — Shop Magadha Vana`,
    description: entry.subtitle,
  };
}

export default async function ShopAisleRoute({ params }: ShopAisleRouteProps) {
  const { aisle } = await params;
  const entry = findAisle(aisle);

  if (!entry) notFound();

  return <ShopPage theme={defaultTheme} aisleId={entry.id} />;
}
