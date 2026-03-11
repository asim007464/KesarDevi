import OilPurchaseBlock from "@/components/OilPurchaseBlock";
import OilIntegrityBlock from "@/components/OilIntegrityBlock";
import OilFAQBlock from "@/components/OilFAQBlock";
import OilClosingBlock from "@/components/OilClosingBlock";

export const metadata = {
  title: "Kasar Devi Almond Oil | Cold-Pressed from Kashmir",
  description:
    "Cold-pressed almond oil made in small batches from Kashmiri almonds. Filtered naturally. No additives. No refinement.",
};

export default function OilPage() {
  return (
    <div className="bg-brand-cream min-h-screen pt-[64px] md:pt-[80px]">
      <OilPurchaseBlock />
      <OilIntegrityBlock />
      <OilFAQBlock />
      <OilClosingBlock />
    </div>
  );
}
