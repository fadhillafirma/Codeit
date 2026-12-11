import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, WhatsappLogo, X } from "@phosphor-icons/react";
import { buildWhatsAppUrl, SITE_CONFIG } from "../config/site";

const QUICK_TOPICS = [
  {
    label: "Tanya Layanan & Estimasi",
    message: `Halo ${SITE_CONFIG.brandName}! Boleh info detail pembuatan website atau sistem digital?`,
  },
  {
    label: "Konsultasi Sistem CRM / ERP",
    message: `Halo ${SITE_CONFIG.brandName}! Saya ingin konsultasi pembuatan sistem CRM atau ERP custom untuk operasional usaha saya.`,
  },
  {
    label: "Tanya Estimasi Waktu Jadi",
    message: `Halo ${SITE_CONFIG.brandName}! Kalau mulai diskusi minggu ini, kira-kira berapa lama pengerjaan website atau sistemnya?`,
  },
];

export function FloatingWhatsAppButton() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 sm:gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Menu cepat chat WhatsApp"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="w-[min(290px,calc(100vw-2rem))] rounded-[22px] sm:rounded-[24px] bg-white border border-[#141418]/12 shadow-[0_20px_50px_-12px_rgba(20,20,24,0.28)] p-4 text-[#141418]"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#141418]/8">
              <div className="flex items-center gap-2">
                <img
                  src="/logo.png"
                  alt="Logo CodeIt konsultasi pembuatan website via WhatsApp"
                  height={24}
                  className="h-6 w-auto object-contain"
                />
                <span className="font-display font-bold text-sm">
                  Mulai Chat Cepat
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup popup chat"
                className="w-7 h-7 rounded-full bg-[#F8F8FB] hover:bg-[#EFEFF5] inline-flex items-center justify-center text-[#141418] cursor-pointer"
              >
                <X size={14} weight="bold" />
              </button>
            </div>

            <p className="mt-3 text-xs text-[#4A4A5A]">
              Pilih topik di bawah, pesan otomatis langsung terbuka di WhatsApp:
            </p>

            <div className="mt-3 flex flex-col gap-2">
              {QUICK_TOPICS.map((topic) => (
                <a
                  key={topic.label}
                  href={buildWhatsAppUrl(topic.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-2xl bg-[#F8F8FB] hover:bg-[#B8F226] px-3.5 py-2.5 text-xs font-semibold text-[#141418] transition-colors"
                >
                  <span>{topic.label}</span>
                  <ArrowUpRight size={15} weight="bold" className="shrink-0" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Buka menu tanya cepat via WhatsApp"
        className="inline-flex items-center gap-2 sm:gap-2.5 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-xs sm:text-sm px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full shadow-[0_14px_30px_-8px_rgba(20,20,24,0.4)] border border-white/15 cursor-pointer transition-transform active:scale-95"
      >
        <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#B8F226] text-[#141418] inline-flex items-center justify-center">
          <WhatsappLogo size={16} weight="fill" />
        </span>
        <span className="pr-1">Tanya Cepat</span>
      </button>
    </div>
  );
}
