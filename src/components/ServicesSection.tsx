import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CheckCircle,
  DeviceMobile,
  Handshake,
  ShieldCheck,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { SERVICE_PACKAGES } from "../data/content";
import { buildWhatsAppUrl } from "../config/site";

export function ServicesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="paket" className="scroll-mt-20 py-2 sm:py-4 md:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left Sticky Overview Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-4xl lg:text-[42px] leading-[1.12] md:leading-[1.1] tracking-tight text-[#141418]">
            Solusi Website, CRM, hingga ERP Sesuai Bisnismu
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#4A4A5A] leading-relaxed">
            Mulai dari website promosi yang langsung terhubung ke WhatsApp sampai sistem
            CRM dan ERP untuk operasional usaha. Estimasi menyesuaikan fitur yang kamu
            butuhkan, yuk diskusi dulu gratis!
          </p>

          <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 bg-white border border-[#141418]/10 px-3.5 py-2 rounded-full text-xs font-semibold text-[#141418]">
              <ShieldCheck size={16} weight="duotone" className="text-[#6838F5]" />
              Terima Beres
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white border border-[#141418]/10 px-3.5 py-2 rounded-full text-xs font-semibold text-[#141418]">
              <Handshake size={16} weight="duotone" className="text-[#FF56A8]" />
              Fleksibel Sesuai Kebutuhan
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white border border-[#141418]/10 px-3.5 py-2 rounded-full text-xs font-semibold text-[#141418]">
              <DeviceMobile size={16} weight="duotone" className="text-[#FF8A1E]" />
              Ramah Layar HP
            </span>
          </div>
        </div>

        {/* Right Balanced 2x2 Grid on Desktop / Horizontal Snap Carousel on Mobile */}
        <div className="lg:col-span-8">
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 sm:-mx-6 sm:px-6 gap-3.5 pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
            {SERVICE_PACKAGES.map((pkg, index) => {
            const isViolet = pkg.accent === "violet";
            const isLime = pkg.accent === "lime";
            const isDark = pkg.accent === "dark";

            const cardColors = isViolet
              ? "bg-[#6838F5] text-white border-[#6838F5]"
              : isLime
                ? "bg-[#B8F226] text-[#141418] border-[#B8F226]"
                : isDark
                  ? "bg-[#141418] text-white border-[#141418]"
                  : "bg-white text-[#141418] border-[#141418]/10";

            const mutedText =
              isViolet || isDark ? "text-white/80" : "text-[#4A4A5A]";

            const badgeClasses = isViolet
              ? "bg-[#B8F226] text-[#141418]"
              : isLime
                ? "bg-[#141418] text-white"
                : isDark
                  ? "bg-white/14 text-[#B8F226]"
                  : "bg-[#F8F8FB] text-[#6838F5] border border-[#141418]/8";

            const ctaClasses = isViolet
              ? "bg-white hover:bg-[#F2F2F7] text-[#141418]"
              : isDark
                ? "bg-[#B8F226] hover:bg-[#C6FA43] text-[#141418] font-bold"
                : "bg-[#141418] hover:bg-[#26262E] text-white";

            const checkColor =
              isViolet || isDark
                ? "text-[#B8F226]"
                : isLime
                  ? "text-[#141418]"
                  : "text-[#6838F5]";

            const waIconColor = isViolet
              ? "text-[#6838F5]"
              : isDark
                ? "text-[#141418]"
                : "text-[#B8F226]";

            return (
              <motion.article
                key={pkg.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`w-[84vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none rounded-[22px] sm:rounded-[24px] border p-5 sm:p-6 md:p-7 shadow-[0_14px_34px_-18px_rgba(20,20,24,0.16)] flex flex-col justify-between transition-transform duration-300 md:hover:-translate-y-1 ${cardColors}`}
              >
                <div>
                  <span
                    className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 ${badgeClasses}`}
                  >
                    {pkg.note}
                  </span>

                  <h3 className="font-display font-bold text-2xl leading-tight">
                    {pkg.name}
                  </h3>

                  <p className={`mt-2 text-sm leading-relaxed ${mutedText}`}>
                    {pkg.subtitle}
                  </p>

                  <div className="mt-4 sm:mt-5 pb-4 sm:pb-5 border-b border-current/12">
                    <span className="text-[11px] font-semibold uppercase tracking-wider opacity-75 block">
                      Cocok Untuk
                    </span>
                    <span className="font-display font-bold text-base sm:text-lg leading-snug mt-0.5 block">
                      {pkg.idealFor}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm leading-snug">
                        <CheckCircle
                          size={18}
                          weight="fill"
                          className={`shrink-0 mt-0.5 ${checkColor}`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(pkg.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 font-semibold text-sm px-5 py-3.5 rounded-full whitespace-nowrap transition-transform active:scale-[0.98] ${ctaClasses}`}
                >
                  <WhatsappLogo size={18} weight="fill" className={waIconColor} />
                  <span>Tanya Layanan Ini</span>
                  <ArrowRight size={16} weight="bold" />
                </a>
              </motion.article>
            );
          })}
          </div>

          <p className="md:hidden mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#4A4A5A]">
            <span>Geser untuk lihat 4 layanan (termasuk CRM &amp; ERP)</span>
            <ArrowRight size={13} weight="bold" />
          </p>
        </div>
      </div>
    </section>
  );
}
