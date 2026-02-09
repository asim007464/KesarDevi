"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Products", path: "/products" },
    { name: "The Process", path: "/process" },
    { name: "Our Purpose", path: "/about" },
    { name: "Journal", path: "/blogs" },
  ];

  return (
    <>
      <nav
        className={`fixed w-full z-[60] transition-all duration-700 ${
          scrolled
            ? "bg-brand-white/95 backdrop-blur-md py-4 border-b border-brand-forest/10"
            : "bg-transparent py-8"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center transition-colors duration-500 ${
            scrolled || isOpen ? "text-brand-forest" : "text-brand-white"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl tracking-[0.4em] uppercase font-medium z-[70]"
          >
            Kasar Devi
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex gap-12 text-[10px] uppercase tracking-[0.3em] font-bold opacity-80">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="hover:opacity-100 transition-opacity"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons & Toggle */}
          <div className="flex gap-8 items-center z-[70]">
            <Link href="/cart" className="hover:opacity-60 transition-opacity">
              <ShoppingBag size={18} strokeWidth={1.2} />
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 -mr-2"
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <X size={24} strokeWidth={1.5} />
              ) : (
                <Menu size={24} strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 bg-brand-white z-[50] flex flex-col items-center justify-center lg:hidden"
          >
            <div className="flex flex-col items-center space-y-10">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Link
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-brand-forest font-serif text-4xl tracking-widest hover:italic transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Subtle Brand Whisper at bottom of menu */}
            <div className="absolute bottom-12 text-brand-forest/30 text-[9px] uppercase tracking-[0.5em]">
              Filtered by Gravity
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
