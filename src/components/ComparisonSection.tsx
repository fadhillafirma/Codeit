import { motion, useReducedMotion } from "motion/react";
import { CheckCircle, XCircle } from "@phosphor-icons/react";
import { COMPARISON_LEFT, COMPARISON_RIGHT } from "../data/content";
import { SITE_CONFIG } from "../config/site";

export function ComparisonSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-2 sm:py-4 md:py-6">
      <div className="max-w-2xl mb-6 sm:mb-8">
        <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-4xl lg:text-[42px] leading-[1.12] md:leading-[1.1] tracking-tight text-[#141418]">
          Biar Gak Bingung, Ini Bedanya Bikin di Sini
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#4A4A5A] leading-relaxed">
          Daripada habis waktu coba-coba sendiri tapi hasilnya bikin ragu pembeli, serahkan
          ke tim yang sudah terbiasa merancang web konversi WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 items-stretch">
        {/* Left: Template / DIY */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="rounded-[22px] sm:rounded-[24px] bg-[#EFEFF5] border border-[#141418]/8 p-5 sm:p-6 md:p-8"
        >
          <h3 className="font-display font-bold text-lg sm:text-xl md:text-2xl text-[#4A4A5A] pb-4 sm:pb-5 border-b border-[#141418]/10">
            Urus Sendiri / Template Biasa
          </h3>

          <ul className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
            {COMPARISON_LEFT.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm md:text-base text-[#4A4A5A]">
                <XCircle size={20} weight="fill" className="text-[#8B8B9E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: Codeit */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="rounded-[22px] sm:rounded-[24px] bg-[#6838F5] text-white p-5 sm:p-6 md:p-8 shadow-[0_20px_50px_-20px_rgba(104,56,245,0.55)]"
        >
          <div className="flex items-center gap-3 pb-4 sm:pb-5 border-b border-white/16">
            <img
              src="/images/logo-nav.webp"
              alt="Logo CodeIt jasa pembuatan website terima beres"
              width={40}
              height={32}
              className="h-8 w-10 object-contain shrink-0"
            />
            <h3 className="font-display font-bold text-lg sm:text-xl md:text-2xl text-white">
              Terima Beres di {SITE_CONFIG.brandName}
            </h3>
          </div>

          <ul className="mt-5 sm:mt-6 space-y-3 sm:space-y-4">
            {COMPARISON_RIGHT.map((item, idx) => (
              <motion.li
                key={item}
                initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.35, delay: 0.05 * idx }}
                className="flex items-start gap-3 text-sm md:text-base text-white"
              >
                <CheckCircle size={20} weight="fill" className="text-[#B8F226] shrink-0 mt-0.5" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
