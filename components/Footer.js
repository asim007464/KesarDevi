import Link from "next/link";
import { Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-white text-brand-forest border-t border-brand-forest/5 py-24 px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16">
        <div className="space-y-6">
          <h4 className="font-serif text-3xl tracking-tighter uppercase font-medium">
            Kasar Devi
          </h4>
          <p className="text-sm leading-relaxed opacity-60 max-w-xs font-light">
            Handcrafted in silence. Filtered by gravity. Sourced from the heart
            of Kashmir.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-[10px] uppercase tracking-[0.3em] font-bold opacity-70">
          <Link href="/shipping" className="hover:opacity-40">
            Shipping & Returns
          </Link>
          <Link href="/privacy" className="hover:opacity-40">
            Privacy Policy
          </Link>
          <Link href="/contact" className="hover:opacity-40">
            Contact Us
          </Link>
        </div>

        <div className="md:text-right flex flex-col md:items-end justify-between">
          <div className="flex gap-6 opacity-40">
            <Instagram size={20} strokeWidth={1.2} />
            <Mail size={20} strokeWidth={1.2} />
          </div>
          <p className="text-[9px] uppercase tracking-[0.5em] opacity-30 mt-8">
            © 2026 Kasar Devi Handcrafted
          </p>
        </div>
      </div>
    </footer>
  );
}
