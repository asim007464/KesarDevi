"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

// Hardcoded FAQs — replace with Sanity query later
const FAQS = [
  {
    question: "Shipping",
    answer:
      "We ship across India. Orders are typically dispatched within 2–3 business days. Delivery usually takes 5–7 working days depending on your location. We use careful packaging to ensure your bottle arrives intact.",
  },
  {
    question: "Storage",
    answer:
      "Store in a cool, dry place away from direct sunlight. Keep the bottle tightly closed. No refrigeration required. The oil will keep best when stored at room temperature.",
  },
  {
    question: "Shelf Life",
    answer:
      "Unopened, the oil has a shelf life of 12 months from the date of bottling. Once opened, use within 6 months for best quality. The date is printed on each bottle.",
  },
  {
    question: "Returns",
    answer:
      "If you receive a damaged or defective product, please contact us within 7 days. We will arrange a replacement or refund. Due to the nature of the product, we cannot accept returns of opened bottles.",
  },
  {
    question: "Suitable for consumption",
    answer:
      "Yes. Kasar Devi almond oil is food-grade, unrefined, and unaltered. It is produced under food safety standards and suitable for internal consumption. Use as you would any cold-pressed edible oil.",
  },
];

export default function OilFAQBlock() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-[80px] md:py-[120px] bg-brand-cream text-brand-teal">
      <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px]">
        <div className="max-w-[680px] md:max-w-[760px] mx-auto">
          <h2 className="font-serif text-[26px] md:text-[40px] leading-[1.2] mb-[48px]">
            Shipping &amp; Care
          </h2>

          <div className="border-t border-brand-teal/12">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="border-b border-brand-teal/12"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between gap-[16px] py-[24px] text-left font-sans text-[16px] md:text-[17px] text-brand-teal hover:opacity-80 transition-opacity"
                  aria-expanded={openIndex === i}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 opacity-50 transition-transform duration-200 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    openIndex === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="font-sans text-[15px] md:text-[16px] leading-[1.7] opacity-85 pb-[24px] pr-[32px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
