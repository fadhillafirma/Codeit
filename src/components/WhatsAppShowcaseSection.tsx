import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CheckCircle, WhatsappLogo } from "@phosphor-icons/react";
import { buildWhatsAppUrl, SITE_CONFIG } from "../config/site";

export function WhatsAppShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const ribbonX = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const ribbonRotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  const consultWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}! Saya masih bingung mau mulai dari paket yang mana untuk usaha saya. Boleh ngobrol sebentar via WhatsApp?`
  );

  return (
    <section
      id="konsultasi-wa"
      ref={sectionRef}
      className="scroll-mt-20 relative rounded-[24px] md:rounded-[32px] bg-white border border-[#141418]/8 px-5 py-10 sm:px-8 sm:py-14 md:px-12 md:py-20 overflow-hidden shadow-[0_14px_40px_-20px_rgba(20,20,24,0.12)]"
    >
      {/* Soft curved decorative ribbon in background (inspired by referensi.jpg) */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: ribbonX, rotate: ribbonRotate }}
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-55"
      >
        <svg
          viewBox="0 0 1200 420"
          fill="none"
          className="w-[115%] max-w-none h-auto text-[#EFEAFF]"
        >
          <path
            d="M-60 280C120 110 310 380 480 210C650 40 770 350 960 180C1080 72 1180 140 1270 90"
            stroke="currentColor"
            strokeWidth="54"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl mx-auto text-center"
      >
        <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] bg-[#B8F226] text-[#141418] px-3.5 py-1.5 rounded-full mb-4 sm:mb-5">
          Siap Bantu Bisnismu
        </span>

        <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-5xl leading-[1.12] md:leading-[1.1] tracking-tight text-[#141418]">
          Masih Bingung Mau Mulai dari Mana? Chat Kami Aja.
        </h2>

        <p className="mt-3.5 sm:mt-4 text-sm sm:text-base md:text-lg text-[#4A4A5A] leading-relaxed">
          Gak perlu ngerti coding atau ribet nyiapin materi lengkap dulu. Langsung
          ngobrol santai lewat WhatsApp, ceritakan usahamu, dan tim {SITE_CONFIG.brandName}{" "}
          bantu arahkan pilihan paling pas.
        </p>

        <div className="mt-6 sm:mt-8 flex justify-center">
          <a
            href={consultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm md:text-base px-7 py-3.5 sm:py-4 rounded-full whitespace-nowrap transition-transform active:scale-[0.98] shadow-[0_14px_30px_-10px_rgba(20,20,24,0.35)]"
          >
            <WhatsappLogo size={20} weight="fill" className="text-[#B8F226] shrink-0" />
            <span>Chat Us on WhatsApp</span>
            <ArrowRight size={18} weight="bold" className="shrink-0" />
          </a>
        </div>

        <p className="mt-4 sm:mt-5 flex items-start sm:items-center justify-center gap-2 text-left sm:text-center max-w-[320px] sm:max-w-none mx-auto text-xs md:text-sm font-medium text-[#4A4A5A]">
          <CheckCircle size={18} weight="fill" className="text-[#6838F5] shrink-0 mt-0.5 sm:mt-0" />
          <span>Gratis konsultasi dulu tanpa wajib langsung order. Balasan cepat &amp; ramah.</span>
        </p>
      </motion.div>
    </section>
  );
}
