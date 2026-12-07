import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { List, WhatsappLogo, X } from "@phosphor-icons/react";
import { buildWhatsAppUrl, SITE_CONFIG } from "../config/site";

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

const NAV_ITEMS = [
  { label: "Cara Kerja", path: "/", hash: "cara-kerja" },
  { label: "Project", path: "/projects" },
  { label: "Layanan", path: "/", hash: "paket" },
  { label: "FAQ", path: "/", hash: "faq" },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const generalWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}! Saya mau konsultasi pembuatan website yang terintegrasi chat WhatsApp untuk bisnis saya.`
  );

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path, hash);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F8FB]/90 backdrop-blur-md border-b border-[#141418]/6">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-6 md:px-8 lg:px-10 h-[64px] md:h-[72px] flex items-center justify-between gap-3">
        {/* Left Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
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
          {NAV_ITEMS.map((item) => {
            const isActive = item.path === "/projects" && currentPath === "/projects";
            const href = item.hash ? `/#${item.hash}` : item.path;
            return (
              <a
                key={item.label}
                href={href}
                onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                className={`text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#6838F5] font-bold"
                    : "text-[#4A4A5A] hover:text-[#141418]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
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
            {NAV_ITEMS.map((item) => {
              const isActive = item.path === "/projects" && currentPath === "/projects";
              const href = item.hash ? `/#${item.hash}` : item.path;
              return (
                <a
                  key={item.label}
                  href={href}
                  onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                  className={`px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-[#EFEAFF] text-[#6838F5]"
                      : "text-[#141418] hover:bg-[#F8F8FB]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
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
