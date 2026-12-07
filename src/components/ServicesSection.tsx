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
            Pilih Paket Sesuai Kebutuhan Bisnismu
          </h2>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#4A4A5A] leading-relaxed">
            Harga jelas di depan tanpa biaya kejutan. Bingung pilih yang mana? Chat saja
            dulu, kami bantu rekomendasikan paket yang paling pas.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 bg-white border border-[#141418]/10 px-3.5 py-2 rounded-full text-xs font-semibold text-[#141418]">
              <ShieldCheck size={16} weight="duotone" className="text-[#6838F5]" />
              Terima Beres
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white border border-[#141418]/10 px-3.5 py-2 rounded-full text-xs font-semibold text-[#141418]">
              <Handshake size={16} weight="duotone" className="text-[#FF56A8]" />
              Gratis Konsultasi
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white border border-[#141418]/10 px-3.5 py-2 rounded-full text-xs font-semibold text-[#141418]">
              <DeviceMobile size={16} weight="duotone" className="text-[#FF8A1E]" />
              Ramah Layar HP
            </span>
          </div>
        </div>

        {/* Right Asymmetric 3-Card Grid (2 top + 1 full-width bottom, zero empty cells) */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICE_PACKAGES.map((pkg, index) => {
            const isViolet = pkg.accent === "violet";
            const isLime = pkg.accent === "lime";
            const isWide = index === 2;

            const cardColors = isViolet
              ? "bg-[#6838F5] text-white border-[#6838F5]"
              : isLime
                ? "bg-[#B8F226] text-[#141418] border-[#B8F226]"
                : "bg-white text-[#141418] border-[#141418]/10";

            const mutedText = isViolet ? "text-white/85" : "text-[#4A4A5A]";
            const ctaClasses = isViolet
              ? "bg-white hover:bg-[#F2F2F7] text-[#141418]"
              : "bg-[#141418] hover:bg-[#26262E] text-white";

            return (
              <motion.article
                key={pkg.id}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`rounded-[22px] sm:rounded-[24px] border p-5 sm:p-6 md:p-7 shadow-[0_14px_34px_-18px_rgba(20,20,24,0.16)] flex flex-col justify-between transition-transform duration-300 md:hover:-translate-y-1 ${cardColors} ${
                  isWide ? "md:col-span-2" : ""
                }`}
              >
                <div className={isWide ? "grid grid-cols-1 md:grid-cols-12 gap-6 items-start" : ""}>
                  <div className={isWide ? "md:col-span-5" : ""}>
                    <span
                      className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 ${
                        isViolet
                          ? "bg-[#B8F226] text-[#141418]"
                          : isLime
                            ? "bg-[#141418] text-white"
                            : "bg-[#F8F8FB] text-[#6838F5] border border-[#141418]/8"
                      }`}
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
                      <span className="text-xs font-semibold uppercase tracking-wider opacity-80 block">
                        Mulai dari
                      </span>
                      <span className="font-display font-bold text-[28px] sm:text-3xl md:text-4xl tracking-tight">
                        {pkg.price}
                      </span>
                    </div>
                  </div>

                  <div className={isWide ? "md:col-span-7 flex flex-col justify-between h-full" : "mt-5"}>
                    <ul className="space-y-2.5">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm leading-snug">
                          <CheckCircle
                            size={18}
                            weight="fill"
                            className={`shrink-0 mt-0.5 ${
                              isViolet
                                ? "text-[#B8F226]"
                                : isLime
                                  ? "text-[#141418]"
                                  : "text-[#6838F5]"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={buildWhatsAppUrl(pkg.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-6 inline-flex items-center justify-center gap-2 font-semibold text-sm px-5 py-3.5 rounded-full whitespace-nowrap transition-transform active:scale-[0.98] ${ctaClasses} ${
                        isWide ? "w-full md:w-auto md:self-start" : "w-full"
                      }`}
                    >
                      <WhatsappLogo
                        size={18}
                        weight="fill"
                        className={isViolet ? "text-[#6838F5]" : "text-[#B8F226]"}
                      />
                      <span>Pesan Paket Ini</span>
                      <ArrowRight size={16} weight="bold" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
