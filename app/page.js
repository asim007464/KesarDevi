"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-brand-cream text-brand-teal">
      {/* ═══ 1. HERO SECTION ═══
          100vh · centered horizontally
          Desktop: vertically centered · Mobile: ~40% from top
          Text block: max-w 680px, left-aligned
          CTA: auto desktop, 80% centered mobile */}
      <section className="h-screen relative">
        <div className="absolute inset-0 flex justify-center items-start md:items-center pt-[40vh] md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-[1200px] w-full px-[20px] md:px-[80px]"
          >
            <div className="max-w-[680px]">
              <h1 className="font-serif text-[36px] md:text-[68px] leading-[1.15] mb-[24px]">
                Made slowly.
              </h1>
              <p className="font-sans text-[16px] md:text-[18px] leading-[1.6] mb-[32px] opacity-85">
                In devotion to what is simple and true.
              </p>
              <div className="flex md:block">
                <Link
                  href="/oil"
                  className="inline-block bg-brand-teal text-brand-cream py-[14px] px-[20px] md:px-[28px] rounded-[5px] text-[14px] uppercase tracking-[0.16em] hover:opacity-90 transition-opacity font-sans w-[80%] md:w-auto text-center"
                >
                  Discover The Oil
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ 2. MANIFESTO / INTEGRITY STATEMENT ═══
          Centered · max-w 640px · py 160–180px desktop, 80px mobile
          No images · No buttons · Thin divider below */}
      <section className="py-[80px] md:py-[160px]">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px]">
          <div className="max-w-[640px] mx-auto text-center">
            <p className="font-serif text-[22px] md:text-[32px] leading-[1.45]">
              Cold-pressed almond oil.
              <br />
              Made slowly.
              <br />
              In small batches.
              <br />
              With nothing added
              <br />
              and nothing taken away.
            </p>
          </div>
          <div className="max-w-[640px] mx-auto mt-[48px] border-b border-brand-teal/12" />
        </div>
      </section>

      {/* ═══ 3. THE OIL TEASER ═══
          Centered image (480–520px desktop, 80% mobile)
          48px image→text · 32px text→button
          No price · No variant selector · Single bottle */}
      <section className="py-[80px] md:py-[120px]">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px]">
          <div className="flex flex-col items-center">
            <div className="w-[80%] max-w-[520px] aspect-4/5 bg-brand-teal/4 mb-[48px] overflow-hidden">
              <img
                src="/oil-100ml.svg"
                alt="Kasar Devi Almond Oil — 100 ml"
                className="w-full h-full object-cover mix-blend-multiply"
              />
            </div>
            <h2 className="font-serif text-[24px] md:text-[40px] leading-[1.2] mb-[8px] text-center">
              Kasar Devi Almond Oil
            </h2>
            <p className="font-sans text-[16px] md:text-[18px] leading-[1.6] mb-[32px] opacity-75 text-center">
              Four sizes. One integrity.
            </p>
            <Link
              href="/oil"
              className="font-sans text-[14px] text-brand-teal border-b border-transparent hover:border-brand-teal pb-[2px] transition-all"
            >
              View The Oil →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 4. THE METHOD (4-STEP TEASER) ═══
          Desktop: 4 equal columns, 24px gutter
          Mobile: single column, 48–64px spacing
          Each: number (Inter, small, low opacity) + title (serif) + factual line (sans)
          CTA: text link */}
      <section className="py-[80px] md:py-[120px]">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-[48px] md:gap-[24px]">
            {[
              {
                num: "01",
                title: "Sourced from Kashmir",
                line: "Wild and cultivated almonds from the Kashmir valley.",
              },
              {
                num: "02",
                title: "Cold-pressed in small batches",
                line: "Extracted at low temperature using stainless steel processors.",
              },
              {
                num: "03",
                title: "Naturally settled & filtered",
                line: "Settled by gravity and passed through muslin cloth.",
              },
              {
                num: "04",
                title: "Bottled with care",
                line: "Sealed to preserve purity. Nothing added.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="border-t border-brand-teal/12 pt-[24px]"
              >
                <span className="block font-sans text-[12px] tracking-[0.18em] uppercase opacity-40 mb-[12px]">
                  {step.num}
                </span>
                <h3 className="font-serif text-[20px] md:text-[22px] leading-[1.3] mb-[8px]">
                  {step.title}
                </h3>
                <p className="font-sans text-[14px] leading-[1.6] opacity-65">
                  {step.line}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-[48px]">
            <Link
              href="/method"
              className="font-sans text-[14px] text-brand-teal border-b border-transparent hover:border-brand-teal pb-[2px] transition-all"
            >
              Explore The Method →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 5. JOURNAL INVITATION ═══
          Single sentence + minimal CTA
          Subtle divider above */}
      <section className="py-[80px] md:py-[120px]">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px]">
          <div className="border-t border-brand-teal/12 mb-[48px]" />
          <div className="max-w-[760px]">
            <p className="font-sans text-[16px] md:text-[18px] leading-[1.6] mb-[32px] opacity-85">
              Notes on purity, ritual, Kashmir, and the quiet art of making.
            </p>
            <Link
              href="/journal"
              className="font-sans text-[14px] text-brand-teal border-b border-transparent hover:border-brand-teal pb-[2px] transition-all"
            >
              Enter The Journal →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 6. QUIET CLOSING CTA ═══
          Centered · One short serif line + one CTA
          No urgency · No discounts · No newsletter */}
      <section className="py-[96px] md:py-[120px]">
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px]">
          <div className="max-w-[640px] mx-auto text-center">
            <p className="font-serif text-[24px] md:text-[36px] leading-[1.35] mb-[32px]">
              If it resonates,
              <br />
              welcome.
            </p>
            <Link
              href="/oil"
              className="inline-block bg-brand-teal text-brand-cream py-[14px] px-[20px] md:px-[28px] rounded-[5px] text-[14px] uppercase tracking-[0.16em] hover:opacity-90 transition-opacity font-sans"
            >
              Shop The Oil
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
