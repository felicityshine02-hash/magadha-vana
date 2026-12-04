import type { Metadata } from "next";
import { ShopPage } from "@/components/ShopPage";
import { defaultTheme } from "@/lib/content";

export const metadata: Metadata = {
  title: "Shop farm-grown products — Magadha Vana",
  description:
    "Shop cacao trail mixes, wild forest honey, Malabar pepper and farm pantry staples grown, made and packed at Magadha Vana in Hebri, Udupi.",
};

export default function ShopRoute() {
  return <ShopPage theme={defaultTheme} />;
}
