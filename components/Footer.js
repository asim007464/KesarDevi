import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-footer-bg pt-[80px] md:pt-[120px] pb-[48px] md:pb-[80px]">
      <div className="max-w-[1100px] mx-auto px-[20px] md:px-[80px] text-center">
        {/* ── 1. Brand Statement (Serif, centered) ── */}
        <p className="font-serif text-[18px] md:text-[24px] leading-[1.4] text-brand-teal mb-[48px] md:mb-[64px]">
          In quiet devotion to purity and patience.
        </p>

        {/* ── 2. Navigation Links (Stacked vertically, centered) ── */}
        <nav className="flex flex-col items-center gap-[16px] md:gap-[20px] mb-[40px] md:mb-[48px]">
          {[
            { href: "/method", label: "The Method" },
            { href: "/oil", label: "The Oil" },
            { href: "/journal", label: "Journal" },
            { href: "/contact", label: "Contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-[14px] md:text-[15px] text-brand-teal opacity-70 hover:opacity-100 transition-opacity duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ── 3. Contact Info ── */}
        <div className="flex flex-col items-center gap-[8px] mb-[64px] md:mb-[80px]">
          <a
            href="mailto:pure@kasardevi.in"
            className="font-sans text-[13px] md:text-[14px] text-brand-teal opacity-55 hover:opacity-80 transition-opacity"
          >
            pure@kasardevi.in
          </a>
          <a
            href="https://wa.me/919425930700"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[13px] md:text-[14px] text-brand-teal opacity-55 hover:opacity-80 transition-opacity"
          >
            Chat on WhatsApp →
          </a>
          <a
            href="https://instagram.com/kasardevi"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[13px] md:text-[14px] text-brand-teal opacity-55 hover:opacity-80 transition-opacity"
          >
            Instagram →
          </a>
        </div>

        {/* ── 4. Legal Line ── */}
        <p className="font-sans text-[12px] md:text-[13px] text-brand-teal opacity-40 tracking-[0.04em]">
          &copy; 2026 Kasar Devi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
