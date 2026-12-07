import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Globe,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { PORTFOLIO_PROJECTS, PortfolioProject } from "../data/content";
import { buildWhatsAppUrl, SITE_CONFIG } from "../config/site";

function FeaturedProjectCard({ project }: { project: PortfolioProject }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const reduceMotion = useReducedMotion();

  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ label: "Tampilan", image: project.image, alt: project.imageAlt }];

  const currentSlide = slides[activeSlide] ?? slides[0];

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-[22px] sm:rounded-[24px] bg-[#F8F8FB] border border-[#141418]/8 p-4 sm:p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
    >
      {/* Left: Switchable Preview Frame */}
      <div className="lg:col-span-7 flex flex-col gap-3">
        <div className="rounded-[18px] sm:rounded-[20px] overflow-hidden bg-white border border-[#141418]/12 shadow-[0_12px_30px_-14px_rgba(20,20,24,0.16)]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-white border-b border-[#141418]/8">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 min-w-0 hover:text-[#6838F5] transition-colors"
            >
              <Globe size={15} weight="duotone" className="text-[#6838F5] shrink-0" />
              <span className="text-xs font-semibold text-[#4A4A5A] truncate">
                {project.displayUrl}
              </span>
            </a>

            {slides.length > 1 && (
              <div
                role="tablist"
                aria-label={`Pilih tampilan ${project.title}`}
                className="inline-flex items-center gap-1 bg-[#F8F8FB] p-1 rounded-full border border-[#141418]/8"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.label}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSlide(idx)}
                      className={`relative px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive ? "text-white" : "text-[#4A4A5A] hover:text-[#141418]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`fth-tab-${project.id}`}
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#141418]"
                        />
                      )}
                      <span className="relative z-10">{slide.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka website ${project.title}`}
            className="block aspect-[16/10] overflow-hidden bg-[#EFEFF5]"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.alt}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              loading="lazy"
            />
          </a>
        </div>
      </div>

      {/* Right: Story & Live Link */}
      <div className="lg:col-span-5 flex flex-col items-start">
        <span className="inline-block text-xs font-bold bg-[#EFEAFF] text-[#6838F5] px-3 py-1 rounded-full mb-3.5">
          {project.category}
        </span>

        <h3 className="font-display font-bold text-2xl sm:text-[26px] md:text-3xl leading-tight text-[#141418]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] text-[#4A4A5A] leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.highlights.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white text-[#141418] border border-[#141418]/10 px-3 py-1.5 rounded-full"
            >
              <CheckCircle size={14} weight="fill" className="text-[#6838F5] shrink-0" />
              <span>{item}</span>
            </span>
          ))}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm px-6 py-3.5 rounded-full whitespace-nowrap transition-transform active:scale-[0.98]"
        >
          <span>Kunjungi Website</span>
          <ArrowUpRight size={17} weight="bold" className="text-[#B8F226] shrink-0" />
        </a>
      </div>
    </motion.article>
  );
}

export function PortfolioSection() {
  const reduceMotion = useReducedMotion();

  const regularProjects = PORTFOLIO_PROJECTS.filter((p) => !p.featured);
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured);

  const sampleDesignWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}! Saya sudah lihat portofolio website yang sudah tayang. Boleh minta lihat contoh konsep desain untuk usaha saya?`
  );

  const startProjectWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}! Saya mau mulai bikin website untuk bisnis saya biar segera online dan terima chat WhatsApp.`
  );

  return (
    <section
      id="portofolio"
      className="scroll-mt-20 rounded-[24px] md:rounded-[32px] bg-white border border-[#141418]/8 px-4 py-9 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-12 shadow-[0_14px_40px_-20px_rgba(20,20,24,0.1)]"
    >
      {/* Header without eyebrow */}
      <div className="max-w-2xl">
        <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-5xl tracking-tight leading-[1.12] md:leading-[1.1] text-[#141418]">
          Hasil Karya yang Sudah Online
        </h2>
        <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#4A4A5A] leading-relaxed">
          Lihat contoh nyata website yang sudah tayang, rapi dibuka di HP, dan siap
          dipakai melayani pengunjung.
        </p>
      </div>

      {/* Portfolio Grid: 2 Regular Cards + Featured Spotlight + 2 Companion Cards */}
      <div className="mt-7 sm:mt-10 space-y-4 sm:space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {regularProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-[22px] sm:rounded-[24px] bg-[#F8F8FB] border border-[#141418]/8 p-4 sm:p-5 md:p-6 flex flex-col justify-between gap-5"
            >
              <div>
                {/* Browser Preview Frame */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Buka website ${project.title}`}
                  className="block rounded-[18px] overflow-hidden bg-white border border-[#141418]/12 shadow-[0_12px_30px_-14px_rgba(20,20,24,0.16)]"
                >
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-white border-b border-[#141418]/8">
                    <div className="flex items-center gap-2 min-w-0">
                      <Globe size={15} weight="duotone" className="text-[#6838F5] shrink-0" />
                      <span className="text-xs font-semibold text-[#4A4A5A] truncate">
                        {project.displayUrl}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6838F5] shrink-0">
                      <span>Live</span>
                      <ArrowUpRight size={13} weight="bold" />
                    </span>
                  </div>

                  <div className="aspect-[16/10] overflow-hidden bg-[#EFEFF5]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </a>

                {/* Details */}
                <div className="mt-5">
                  <span className="inline-block text-xs font-bold bg-[#EFEAFF] text-[#6838F5] px-3 py-1 rounded-full mb-3">
                    {project.category}
                  </span>

                  <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight text-[#141418]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#4A4A5A] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white text-[#141418] border border-[#141418]/10 px-3 py-1.5 rounded-full"
                      >
                        <CheckCircle size={14} weight="fill" className="text-[#6838F5] shrink-0" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm px-6 py-3.5 rounded-full whitespace-nowrap transition-transform active:scale-[0.98]"
              >
                <span>Kunjungi Website</span>
                <ArrowUpRight size={17} weight="bold" className="text-[#B8F226] shrink-0" />
              </a>
            </motion.article>
          ))}
        </div>

        {/* Featured Spotlight (Festival Tanam Hulu & Peta WebGIS) */}
        {featuredProjects.map((project) => (
          <FeaturedProjectCard key={project.id} project={project} />
        ))}

        {/* Row 3: 2 Honest Companion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Card Left: Acid Lime */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="rounded-[22px] sm:rounded-[24px] bg-[#B8F226] text-[#141418] p-5 sm:p-6 md:p-7 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#141418] text-white px-3 py-1 rounded-full mb-4">
                <Sparkle size={13} weight="fill" className="text-[#B8F226]" />
                <span>Demo &amp; Konsep</span>
              </span>

              <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug">
                Contoh Konsep untuk UMKM &amp; Jasa
              </h3>

              <p className="mt-2.5 text-sm sm:text-[15px] text-[#141418]/85 leading-relaxed">
                Mau lihat gambaran tampilan landing page atau katalog WhatsApp yang
                disesuaikan dengan jenis usahamu? Chat saja untuk lihat contoh konsepnya.
              </p>
            </div>

            <a
              href={sampleDesignWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm px-5 py-3.5 rounded-full whitespace-nowrap transition-transform active:scale-[0.98]"
            >
              <WhatsappLogo size={18} weight="fill" className="text-[#B8F226] shrink-0" />
              <span>Tanya Contoh Desain</span>
              <ArrowRight size={16} weight="bold" className="shrink-0" />
            </a>
          </motion.div>

          {/* Card Right: Charcoal Dark */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-[22px] sm:rounded-[24px] bg-[#141418] text-white p-5 sm:p-6 md:p-7 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-xs font-bold bg-white/12 text-[#B8F226] px-3 py-1 rounded-full mb-4">
                Giliran Bisnismu
              </span>

              <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug text-white">
                Proyek Selanjutnya: Website Bisnismu
              </h3>

              <p className="mt-2.5 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                Ceritakan usaha atau lembagamu sekarang. Kami bantu buatkan website yang
                nyaman dibaca di HP dan siap menerima chat langsung ke WhatsApp.
              </p>
            </div>

            <a
              href={startProjectWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 bg-[#B8F226] hover:bg-[#C6FA43] text-[#141418] font-bold text-sm px-5 py-3.5 rounded-full whitespace-nowrap transition-transform active:scale-[0.98]"
            >
              <WhatsappLogo size={18} weight="fill" className="shrink-0" />
              <span>Mulai Proyekmu</span>
              <ArrowRight size={16} weight="bold" className="shrink-0" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
