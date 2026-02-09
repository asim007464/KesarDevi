"use client";
import { motion } from "framer-motion";
import { Droplets, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main>
      {/* 1. HERO - GREEN BACKGROUND WITH MOUNTAIN IMAGE */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden px-6 bg-brand-forest">
        {/* Mountain Image Layer */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }} // Blended with the green
          transition={{ duration: 3, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000"
            alt="Himalayan Mist"
            className="w-full h-full object-cover grayscale brightness-50"
          />
        </motion.div>

        {/* Text Content - Switched to White for contrast on Green */}
        <div className="relative z-10 text-center text-brand-white">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-white/60 uppercase tracking-[0.6em] text-[10px] font-bold mb-8 block"
          >
            Sourced in Kashmir • Handcrafted with Intent
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="text-7xl md:text-[11rem] font-serif leading-[0.85] tracking-tighter"
          >
            The Temple <br /> Within
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-10 italic font-serif text-xl md:text-2xl opacity-70"
          >
            "A ritual for the skin, a devotion for the soul."
          </motion.p>
        </div>
      </section>

      {/* 2. STORY - WHITE SECTION */}
      <section className="py-40 bg-brand-white text-brand-forest px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <div className="aspect-[4/5] bg-brand-forest/5 relative overflow-hidden shadow-2xl border border-brand-forest/10">
            <img
              src="https://images.pexels.com/photos/11984292/pexels-photo-11984292.jpeg"
              className="w-full h-full object-cover opacity-90 transition-transform duration-1000 hover:scale-105"
              alt="Raw Almonds"
            />
          </div>
          <div className="space-y-10">
            <h2 className="text-5xl md:text-7xl font-serif leading-tight">
              Filtered by <br />{" "}
              <span className="italic font-light opacity-60">Gravity.</span>
            </h2>
            <p className="text-xl font-light leading-relaxed opacity-70 max-w-md">
              Our process is slow. We source directly from independent Kashmiri
              orchards, cold-press at home, and filter through muslin cloth.
              Nothing added. Nothing removed.
            </p>
            <button className="flex items-center gap-4 text-[11px] uppercase tracking-[0.4em] font-bold border-b border-brand-forest/30 pb-2 hover:border-brand-forest transition-all">
              Our Journey <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. VALUES - GREEN SECTION AGAIN */}
      <section className="py-40 bg-brand-forest text-brand-white px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-20 text-center font-serif">
          <div className="space-y-6">
            <div className="flex justify-center opacity-40">
              <Droplets size={40} strokeWidth={1} />
            </div>
            <h4 className="text-3xl uppercase tracking-tighter">
              Cold-Pressed
            </h4>
            <p className="text-sm opacity-60 leading-relaxed font-light italic">
              Maintaining the sacred vitality of the nut.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex justify-center opacity-40">
              <div className="w-16 h-[1px] bg-brand-white my-6"></div>
            </div>
            <h4 className="text-3xl uppercase tracking-tighter">Small Batch</h4>
            <p className="text-sm opacity-60 leading-relaxed font-light italic">
              Handcrafted with intent, never outsourced.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex justify-center opacity-40">
              <div className="w-12 h-12 border border-brand-white rounded-full flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-brand-white rounded-full animate-pulse"></span>
              </div>
            </div>
            <h4 className="text-3xl uppercase tracking-tighter">Pure Origin</h4>
            <p className="text-sm opacity-60 leading-relaxed font-light italic">
              Straight from the heart of independent Kashmir.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
