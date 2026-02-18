import Link from "next/link";

export default function OilIntegrityBlock() {
  return (
    <section className="py-[80px] md:py-[120px] bg-brand-cream text-brand-teal">
      <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px]">
        <div className="max-w-[680px] md:max-w-[760px] mx-auto text-center">
          {/* Heading: Serif, larger than body, calm weight */}
          <h2 className="font-serif text-[26px] md:text-[40px] leading-[1.2] mb-[24px]">
            Made without interference.
          </h2>

          {/* Main paragraph: body size, comfortable line height */}
          <p className="font-sans text-[16px] md:text-[17px] leading-[1.7] opacity-85 mb-[32px]">
            Pressed using a modern stainless steel cold processor and filtered
            naturally through muslin cloth. Allowed to settle by gravity before
            bottling — without refining, fragrance, or additives.
          </p>

          {/* Spacing divider: 32–40px, no visible line */}
          <div className="h-[32px] md:h-[40px]" />

          {/* Edible clarification: slightly smaller or lower opacity, deliberate not disclaimer */}
          <p className="font-sans text-[14px] uppercase tracking-[0.14em] opacity-80 mb-[8px]">
            Food-grade. Unrefined. Unaltered.
          </p>
          <p className="font-sans text-[14px] leading-[1.6] opacity-65 max-w-[480px] mx-auto">
            Produced under food safety standards and suitable for internal
            consumption.
          </p>

          {/* Link: same font as body, underline on hover only, 24px above */}
          <div className="mt-[24px]">
            <Link
              href="/method"
              className="inline-block font-sans text-[15px] text-brand-teal border-b border-transparent hover:border-brand-teal pb-[2px] transition-all"
            >
              Explore the full method →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
