"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = [
    { href: "/method", label: "The Method" },
    { href: "/oil", label: "The Oil" },
    { href: "/journal", label: "Journal" },
  ];

  return (
    <>
      {/* ── Desktop + Mobile Top Bar ── */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-cream/95 backdrop-blur-md shadow-[0_1px_0_rgba(17,110,103,0.06)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-[20px] md:px-[80px] h-[64px] md:h-[80px] flex items-center justify-between">
          {/* Wordmark: Inter, 14-16px, tracking-wide, uppercase */}
          <Link
            href="/"
            className="font-sans text-[14px] md:text-[15px] tracking-[0.16em] uppercase text-brand-teal"
          >
            Kasar Devi
          </Link>

          {/* Desktop: right links (Inter 14-16px) */}
          <div className="hidden md:flex items-center gap-[32px] font-sans text-[14px] md:text-[15px] uppercase tracking-[0.14em] text-brand-teal">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="opacity-80 hover:opacity-100 transition-opacity duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile: Menu text */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden font-sans text-[13px] uppercase tracking-[0.14em] text-brand-teal"
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </nav>

      {/* ── Mobile Full-Screen Overlay ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-100 bg-brand-cream flex flex-col"
          >
            {/* Close aligned with navbar position */}
            <div className="px-[20px] h-[64px] flex items-center justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="font-sans text-[13px] uppercase tracking-[0.14em] text-brand-teal"
                aria-label="Close menu"
              >
                Close
              </button>
            </div>

            {/* Centered vertical links */}
            <nav className="flex-1 flex flex-col items-center justify-center gap-[40px] pb-[80px]">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-[28px] text-brand-teal"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
