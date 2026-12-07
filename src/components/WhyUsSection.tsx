import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChatCircleDots, Lightning, Palette } from "@phosphor-icons/react";
import { WHY_CARDS } from "../data/content";

export function WhyUsSection() {
  const reduceMotion = useReducedMotion();

  const getIcon = (id: string) => {
    switch (id) {
      case "fun":
        return <Palette size={26} weight="duotone" />;
      case "wa":
        return <ChatCircleDots size={26} weight="duotone" />;
      default:
        return <Lightning size={26} weight="duotone" />;
    }
  };

  return (
    <section className="rounded-[24px] md:rounded-[32px] bg-white border border-[#141418]/8 px-4 py-9 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-12">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-5xl tracking-tight leading-[1.12] md:leading-[1.1] text-[#141418]">
          Kenapa Pemilik Usaha Suka Website Buatan Kami?
        </h2>
        <p className="mt-3 sm:mt-3.5 text-sm sm:text-base text-[#4A4A5A] leading-relaxed">
          Kami gabungkan visual yang bikin senang melihatnya dengan alur klik yang jelas
          untuk mendatangkan chat pembeli.
        </p>
      </div>

      <div className="mt-7 sm:mt-10 flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 gap-3.5 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:mx-0 md:px-0 md:pb-0">
        {WHY_CARDS.map((card, index) => {
          const themeClasses =
            card.theme === "pink"
              ? "bg-[#FF56A8] text-[#141418]"
              : card.theme === "violet"
                ? "bg-[#6838F5] text-white"
                : "bg-[#B8F226] text-[#141418]";

          const iconWrapClasses =
            card.theme === "violet"
              ? "bg-white/16 text-[#B8F226]"
              : "bg-white/85 text-[#141418]";

          const badgeClasses =
            card.theme === "violet"
              ? "bg-[#141418] text-[#B8F226]"
              : "bg-[#141418] text-white";

          return (
            <motion.article
              key={card.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              whileHover={reduceMotion ? undefined : { y: -6, transition: { type: "spring", stiffness: 280, damping: 20 } }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`w-[82vw] max-w-[310px] shrink-0 snap-start rounded-[22px] sm:rounded-[24px] p-5 sm:p-6 md:p-7 flex flex-col justify-between min-h-[250px] md:w-auto md:max-w-none md:min-h-[270px] ${themeClasses}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${iconWrapClasses}`}
                >
                  {getIcon(card.id)}
                </span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${badgeClasses}`}>
                  {card.badge}
                </span>
              </div>

              <div className="mt-5 md:mt-8">
                <h3 className="font-display font-bold text-lg sm:text-xl md:text-2xl leading-snug">
                  {card.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm md:text-[15px] leading-relaxed ${
                    card.theme === "violet" ? "text-white/90" : "text-[#141418]/85"
                  }`}
                >
                  {card.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      <p className="md:hidden mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#4A4A5A]">
        <span>Geser ke samping untuk lihat keunggulan lain</span>
        <ArrowRight size={13} weight="bold" />
      </p>
    </section>
  );
}
