import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { List, WhatsappLogo, X } from "@phosphor-icons/react";
import { buildWhatsAppUrl, SITE_CONFIG } from "../config/site";

const NAV_LINKS = [
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Layanan", href: "#paket" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const generalWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}! Saya mau konsultasi pembuatan website yang terintegrasi chat WhatsApp untuk bisnis saya.`
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F8FB]/90 backdrop-blur-md border-b border-[#141418]/6">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 h-[64px] md:h-[72px] flex items-center justify-between gap-3">
        {/* Left Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6838F5] rounded-xl pr-1"
        >
          <img
            src="/logo.png"
            alt={`${SITE_CONFIG.brandName} logo`}
            height={36}
            className="h-8 sm:h-9 w-auto object-contain"
          />
          <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#141418]">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Center Navigation Links (Desktop) */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#4A4A5A] hover:text-[#141418] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Primary CTA & Mobile Menu Toggle */}
        <div className="flex items-center justify-end gap-2 sm:gap-2.5">
          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#141418] hover:bg-[#26262E] text-white text-xs sm:text-sm font-semibold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full whitespace-nowrap transition-transform active:scale-[0.98] shadow-sm"
          >
            <WhatsappLogo size={17} weight="fill" className="text-[#B8F226] shrink-0" />
            <span className="sm:hidden">Chat WA</span>
            <span className="hidden sm:inline">Chat WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-[#141418]/10 text-[#141418] active:scale-95 transition-transform"
          >
            {mobileOpen ? <X size={19} weight="bold" /> : <List size={19} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Navigasi seluler"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-[#141418]/8 bg-white px-4 py-4 flex flex-col gap-2 shadow-lg"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl text-base font-semibold text-[#141418] hover:bg-[#F8F8FB] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#141418] text-white text-sm font-semibold px-5 py-3.5 rounded-full"
            >
              <WhatsappLogo size={18} weight="fill" className="text-[#B8F226] shrink-0" />
              <span>Chat WhatsApp Sekarang</span>
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
