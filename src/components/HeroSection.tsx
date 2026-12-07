import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Clock, Sparkle, WhatsappLogo } from "@phosphor-icons/react";
import { HERO_PACKAGES } from "../data/content";
import { buildWhatsAppUrl } from "../config/site";

export function HeroSection() {
  const [selectedId, setSelectedId] = useState<string>(HERO_PACKAGES[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const selectedPkg =
    HERO_PACKAGES.find((item) => item.id === selectedId) ?? HERO_PACKAGES[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mascotY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const mascotScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const sparkY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="pt-3 sm:pt-4 md:pt-5 pb-2 md:pb-4 lg:min-h-[min(760px,calc(100dvh-96px))] flex items-stretch"
    >
      <div className="relative w-full flex flex-col gap-3.5 lg:gap-0 lg:justify-between lg:rounded-[32px] lg:bg-[#FF5EAD] lg:overflow-hidden lg:shadow-[0_20px_60px_-20px_rgba(255,86,168,0.45)] lg:p-12">
        {/* Desktop background mascot & subtle gradient scrim */}
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { y: mascotY, scale: mascotScale }}
          className="hidden lg:flex pointer-events-none select-none lg:absolute lg:inset-y-0 lg:left-0 lg:w-[64%] lg:[mask-image:linear-gradient(to_right,black_0%,black_74%,transparent_100%)] items-center justify-center overflow-hidden"
        >
          <img
            src="/images/hero-mascot.jpg"
            alt=""
            className="w-full h-full object-cover object-[center_24%] opacity-95"
          />
        </motion.div>

        {/* Floating accent sparkles with differential scroll depth (Desktop) */}
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { y: sparkY }}
          className="hidden lg:flex pointer-events-none absolute top-8 left-8 items-center gap-2"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#B8F226] text-[#141418] shadow-sm">
            <Sparkle size={18} weight="fill" />
          </span>
        </motion.div>

        {/* Desktop bottom contrast scrim */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 lg:h-[68%] bg-gradient-to-t from-[#9E1159] via-[#C71E74]/85 to-transparent"
        />

        {/* Foreground Content Grid */}
        <div className="relative z-10 lg:mt-auto grid grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-10 items-end lg:pt-6">
          {/* Left Copy Block (Standalone Pink Poster on Mobile, Transparent Grid Column on Desktop) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[26px] bg-[#FF5EAD] overflow-hidden min-h-[390px] sm:min-h-[430px] p-5 sm:p-6 flex flex-col justify-between shadow-[0_18px_45px_-18px_rgba(255,86,168,0.45)] lg:static lg:rounded-none lg:bg-transparent lg:overflow-visible lg:min-h-0 lg:p-0 lg:shadow-none lg:col-span-6 lg:block text-white lg:pb-1"
          >
            {/* Mobile-only Full-Bleed Mascot Backdrop + Contrast Scrim */}
            <div
              aria-hidden="true"
              className="lg:hidden pointer-events-none select-none absolute inset-0"
            >
              <img
                src="/images/hero-mascot.jpg"
                alt=""
                className="w-full h-full object-cover object-[center_20%] opacity-95"
              />
              <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#9E1159] via-[#C71E74]/80 to-transparent" />
            </div>

            <span className="relative z-10 self-start inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] bg-[#141418] text-[#B8F226] px-3 sm:px-3.5 py-1.5 rounded-full lg:mb-4">
              Jasa Website, CRM &amp; ERP
            </span>

            <div className="relative z-10 mt-auto pt-28 sm:pt-36 lg:pt-0">
              <h1 className="font-display font-bold text-[28px] sm:text-4xl md:text-5xl lg:text-[52px] leading-[1.1] sm:leading-[1.08] tracking-tight text-white">
                Website Apapun yang Kamu Mau, Kami Bikin Jadi Beda Kelas.
              </h1>

              <p className="mt-2.5 sm:mt-4 text-sm sm:text-base md:text-lg text-white/95 leading-relaxed max-w-[46ch]">
                Mulai dari landing page, web profil, katalog, hingga sistem CRM, ERP, dan
                WebGIS custom. Ceritakan idemu, kami wujudkan sampai online.
              </p>
            </div>
          </motion.div>

          {/* Right Interactive Selector Card (Blastup-inspired) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 w-full max-w-[560px] mx-auto lg:mr-0 lg:ml-auto bg-white rounded-[24px] p-4 sm:p-5 md:p-6 shadow-[0_14px_35px_-16px_rgba(20,20,24,0.14)] lg:shadow-[0_24px_60px_-15px_rgba(20,20,24,0.28)] border border-[#141418]/8 text-[#141418]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3.5 sm:mb-4">
              <p className="font-display font-bold text-[15px] sm:text-base md:text-lg text-[#141418] leading-snug">
                Pilih website atau sistem yang kamu butuhkan
              </p>
              <span className="self-start sm:self-auto inline-flex items-center gap-1 text-xs font-semibold text-[#4A4A5A] bg-[#F8F8FB] px-2.5 py-1 rounded-full shrink-0">
                <Clock size={14} weight="bold" className="text-[#6838F5]" />
                {selectedPkg.duration}
              </span>
            </div>

            {/* 3x2 Grid of Interactive Package Tiles */}
            <div
              role="radiogroup"
              aria-label="Pilihan jenis website"
              className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5"
            >
              {HERO_PACKAGES.map((pkg) => {
                const isSelected = pkg.id === selectedPkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedId(pkg.id)}
                    className={`relative rounded-2xl px-2.5 py-2.5 sm:px-3.5 sm:py-3.5 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6838F5] ${
                      isSelected
                        ? "text-white"
                        : "bg-[#F8F8FB] hover:bg-[#EFEFF6] text-[#141418] border border-[#141418]/6"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-tile-active"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-2xl bg-[#141418]"
                      />
                    )}
                    <span className="relative z-10 flex flex-col gap-1">
                      <span className="flex flex-wrap items-center justify-between gap-1">
                        <span className="font-display font-bold text-[13px] sm:text-[15px] leading-tight">
                          {pkg.label}
                        </span>
                        {pkg.badge && (
                          <span
                            className={`text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                              isSelected
                                ? "bg-[#B8F226] text-[#141418]"
                                : "bg-[#FF8A1E]/20 text-[#9A4700]"
                            }`}
                          >
                            {pkg.badge}
                          </span>
                        )}
                      </span>
                      <span
                        className={`text-[11px] sm:text-xs font-semibold ${
                          isSelected ? "text-[#B8F226]" : "text-[#4A4A5A]"
                        }`}
                      >
                        {pkg.subLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Selected Package Explanation */}
            <div className="mt-4 rounded-2xl bg-[#F8F8FB] border border-[#141418]/6 px-4 py-3">
              <p className="text-xs md:text-sm text-[#4A4A5A] leading-relaxed">
                <strong className="text-[#141418]">{selectedPkg.label}:</strong>{" "}
                {selectedPkg.summary}
              </p>
            </div>

            {/* Dynamic WhatsApp CTA */}
            <a
              href={buildWhatsAppUrl(selectedPkg.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full inline-flex items-center justify-center gap-2.5 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm md:text-base py-3.5 px-6 rounded-full transition-transform active:scale-[0.98] whitespace-nowrap"
            >
              <WhatsappLogo size={20} weight="fill" className="text-[#B8F226] shrink-0" />
              <span>Tanya Layanan Ini</span>
              <ArrowRight size={18} weight="bold" className="shrink-0" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
