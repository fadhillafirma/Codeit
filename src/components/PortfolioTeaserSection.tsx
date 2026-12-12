import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Globe } from "@phosphor-icons/react";
import { PORTFOLIO_PROJECTS } from "../data/content";

interface PortfolioTeaserSectionProps {
  onOpenProjects: () => void;
}

export function PortfolioTeaserSection({ onOpenProjects }: PortfolioTeaserSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="portofolio"
      className="scroll-mt-20 rounded-[24px] md:rounded-[32px] bg-white border border-[#141418]/8 p-5 sm:p-7 md:p-8 lg:p-10 shadow-[0_14px_40px_-20px_rgba(20,20,24,0.1)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left Copy & Button to /projects */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-4xl tracking-tight leading-[1.12] text-[#141418]">
            Intip Project yang Sudah Tayang
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#4A4A5A] leading-relaxed">
            Lihat karya website yang sudah online dan rasakan langsung tampilannya sebelum
            kita mulai proyekmu.
          </p>

          <button
            type="button"
            onClick={onOpenProjects}
            className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm px-6 py-3.5 whitespace-nowrap transition-transform active:scale-[0.98] cursor-pointer"
          >
            <span>Lihat Halaman Project</span>
            <ArrowRight size={16} weight="bold" className="text-[#B8F226] shrink-0" />
          </button>
        </motion.div>

        {/* Right Compact 3-Item Strip */}
        <div className="lg:col-span-7">
          <div className="flex overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory no-scrollbar -mx-2 px-2 gap-3 py-1 md:grid md:grid-cols-3 md:overflow-visible md:mx-0 md:px-0 md:py-0">
            {PORTFOLIO_PROJECTS.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={onOpenProjects}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group w-[68vw] max-w-[230px] shrink-0 snap-start md:w-auto md:max-w-none text-left rounded-[18px] bg-[#F8F8FB] hover:bg-[#EFEAFF] border border-[#141418]/8 p-2.5 transition-colors cursor-pointer"
              >
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-white border border-[#141418]/10">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1200}
                    height={750}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mt-2.5 px-1">
                  <p className="font-display font-bold text-xs sm:text-sm text-[#141418] leading-snug line-clamp-1">
                    {project.title}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#4A4A5A] truncate max-w-full">
                    <Globe size={12} weight="duotone" className="text-[#6838F5] shrink-0" />
                    <span className="truncate">{project.displayUrl}</span>
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
