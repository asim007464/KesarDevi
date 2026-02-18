"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const variants = [
  { id: "30ml", size: "30 ml", price: 350, image: "/oil-30ml.png" },
  { id: "100ml", size: "100 ml", price: 800, image: "/oil-100ml.png" },
  { id: "200ml", size: "200 ml", price: 1500, image: "/oil-200ml.png" },
  { id: "400ml", size: "400 ml", price: 2800, image: "/oil-400ml.png" },
];

export default function OilPurchaseBlock() {
  const [selectedVariant, setSelectedVariant] = useState(variants[1]);
  const [quantity, setQuantity] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const whatsappMessage = `Hello, I would like to order Kasar Devi Almond Oil — ${selectedVariant.size}.`;
  const whatsappUrl = `https://wa.me/919425930700?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="py-[80px] md:py-[120px] bg-brand-cream">
      <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px]">
        {/* Desktop: 2-column (55% / 45%) · Mobile: stacked */}
        <div className="flex flex-col md:flex-row gap-[48px] md:gap-[80px] md:items-center">
          {/* ── Left Column: Product Image ── */}
          <div className="w-full md:w-[55%] flex justify-center">
            <div className="w-[80%] md:w-full max-w-[520px] aspect-4/5 bg-brand-teal/4 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedVariant.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={selectedVariant.image}
                  alt={`Kasar Devi Almond Oil — ${selectedVariant.size}`}
                  className="w-full h-full object-cover mix-blend-multiply opacity-90"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* ── Right Column: Product Details ── */}
          <div className="w-full md:w-[45%] text-brand-teal">
            {/* Title: Serif, H2 scale */}
            <h1 className="font-serif text-[28px] md:text-[44px] leading-[1.15] mb-[16px]">
              Kasar Devi Almond Oil
            </h1>

            {/* Description: Sans, body scale */}
            <p className="font-sans text-[16px] leading-[1.6] mb-[24px] opacity-85">
              Cold-pressed in small batches from almonds sourced in Kashmir.
            </p>

            {/* Price: No MRP, no GST, no strike-through */}
            <div className="text-[24px] font-sans mb-[32px]">
              &#8377;{selectedVariant.price}
            </div>

            {/* Variant Selector: 2-per-row mobile, inline desktop */}
            <div className="mb-[32px]">
              <div className="grid grid-cols-2 md:flex md:flex-wrap gap-[12px] md:gap-[16px]">
                {variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-[16px] py-[12px] text-[14px] border rounded-[4px] font-sans transition-all duration-200 ${
                      selectedVariant.id === v.id
                        ? "bg-brand-teal/8 text-brand-teal border-brand-teal/35"
                        : "border-brand-teal/15 text-brand-teal hover:bg-brand-teal/4"
                    }`}
                  >
                    {v.size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart: full width, solid Caribbean Current */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-brand-teal text-brand-cream py-[14px] md:py-[16px] text-[14px] uppercase tracking-[0.16em] rounded-[5px] hover:opacity-90 transition-opacity duration-200 mb-[24px] font-sans"
            >
              Add to Cart
            </button>

            {/* WhatsApp link */}
            <div>
              <p className="font-sans text-[14px] opacity-55 mb-[4px]">
                Prefer to order directly?
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-sans text-[14px] text-brand-teal border-b border-transparent hover:border-brand-teal pb-px transition-all"
              >
                Chat on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ CART DRAWER ═══ */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-brand-teal/8 z-60 backdrop-blur-sm"
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-full md:w-[400px] bg-brand-cream z-70 text-brand-teal flex flex-col"
            >
              {/* Drawer content with padding */}
              <div className="flex flex-col h-full p-[24px] md:p-[40px]">
                {/* Header */}
                <div className="flex justify-between items-center mb-[48px]">
                  <h2 className="font-serif text-[24px]">Your Cart</h2>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="text-brand-teal opacity-50 hover:opacity-100 transition-opacity"
                    aria-label="Close cart"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Cart item */}
                <div className="flex gap-[16px] pb-[32px] border-b border-brand-teal/8">
                  <div className="w-[64px] h-[80px] bg-brand-teal/4 shrink-0 overflow-hidden">
                    <img
                      src={selectedVariant.image}
                      alt="Cart item"
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-[17px] mb-[2px]">
                      Almond Oil
                    </h3>
                    <p className="font-sans text-[13px] opacity-55 mb-[8px]">
                      {selectedVariant.size}
                    </p>
                    {/* Quantity */}
                    <div className="flex items-center gap-[10px]">
                      <button
                        onClick={() =>
                          setQuantity(Math.max(1, quantity - 1))
                        }
                        className="w-[28px] h-[28px] border border-brand-teal/15 rounded-[3px] text-[13px] font-sans flex items-center justify-center hover:bg-brand-teal/4 transition-colors"
                      >
                        −
                      </button>
                      <span className="font-sans text-[13px] w-[20px] text-center tabular-nums">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-[28px] h-[28px] border border-brand-teal/15 rounded-[3px] text-[13px] font-sans flex items-center justify-center hover:bg-brand-teal/4 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="font-sans text-[15px] shrink-0 tabular-nums">
                    &#8377;{selectedVariant.price * quantity}
                  </div>
                </div>

                {/* Cart footer */}
                <div className="mt-auto">
                  <div className="flex justify-between text-[17px] font-sans mb-[24px]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      &#8377;{selectedVariant.price * quantity}
                    </span>
                  </div>
                  <button className="w-full bg-brand-teal text-brand-cream py-[14px] md:py-[16px] text-[14px] uppercase tracking-[0.16em] rounded-[5px] mb-[16px] font-sans hover:opacity-90 transition-opacity">
                    Checkout
                  </button>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-[8px] font-sans text-[12px] opacity-45 hover:opacity-70 uppercase tracking-widest text-center transition-opacity"
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
