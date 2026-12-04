import { redirect } from "next/navigation";
import { activePalettes } from "@/lib/content";

export default function HomePage() {
  redirect(activePalettes[0]?.route ?? "/monsoon");
}
