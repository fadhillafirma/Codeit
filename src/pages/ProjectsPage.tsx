import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Globe,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  PORTFOLIO_PROJECTS,
  PortfolioFilterGroup,
  PortfolioProject,
} from "../data/content";
import { buildWhatsAppUrl, SITE_CONFIG } from "../config/site";

type FilterValue = "all" | PortfolioFilterGroup;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "lembaga", label: "Website Lembaga" },
  { value: "profil", label: "Profil & Komunitas" },
  { value: "webgis", label: "Konservasi & WebGIS" },
];

function ProjectCard({
  project,
  index,
  isPriority = false,
}: {
  project: PortfolioProject;
  index: number;
  isPriority?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group bg-white border border-[#141418]/8 p-4 sm:p-5 md:p-6 flex flex-col justify-between gap-5 shadow-[0_12px_30px_-18px_rgba(20,20,24,0.12)]"
    >
      <div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buka website ${project.title}`}
          className="block overflow-hidden bg-[#F8F8FB] border border-[#141418]/12 shadow-[0_10px_24px_-14px_rgba(20,20,24,0.14)]"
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
              width={1200}
              height={750}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              loading={isPriority ? "eager" : "lazy"}
              fetchPriority={isPriority ? "high" : "auto"}
              decoding={isPriority ? "sync" : "async"}
            />
          </div>
        </a>

        <div className="mt-5">
          <span className="inline-block text-xs font-bold bg-[#EFEAFF] text-[#6838F5] px-3 py-1 mb-3">
            {project.category}
          </span>

          <h2 className="font-display font-bold text-xl sm:text-2xl leading-tight text-[#141418]">
            {project.title}
          </h2>

          <p className="mt-2.5 text-sm sm:text-[15px] text-[#4A4A5A] leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F8F8FB] text-[#141418] border border-[#141418]/10 px-3 py-1.5"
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
        className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm px-6 py-3.5 whitespace-nowrap transition-transform active:scale-[0.98]"
      >
        <span>Kunjungi Website</span>
        <ArrowUpRight size={17} weight="bold" className="text-[#B8F226] shrink-0" />
      </a>
    </motion.article>
  );
}

function FeaturedProjectCard({
  project,
  isPriority = false,
}: {
  project: PortfolioProject;
  isPriority?: boolean;
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const reduceMotion = useReducedMotion();

  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ label: "Tampilan", image: project.image, alt: project.imageAlt }];

  const currentSlide = slides[activeSlide] ?? slides[0];

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white border border-[#141418]/8 p-4 sm:p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center shadow-[0_12px_30px_-18px_rgba(20,20,24,0.12)]"
    >
      <div className="lg:col-span-7 flex flex-col gap-3">
        <div className="overflow-hidden bg-[#F8F8FB] border border-[#141418]/12 shadow-[0_12px_30px_-14px_rgba(20,20,24,0.16)]">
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
                className="inline-flex items-center gap-1 bg-[#F8F8FB] p-1 border border-[#141418]/8"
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
                      className={`relative px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive ? "text-white" : "text-[#4A4A5A] hover:text-[#141418]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`fth-tab-${project.id}`}
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 bg-[#141418]"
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
              width={1200}
              height={750}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              loading={isPriority ? "eager" : "lazy"}
              fetchPriority={isPriority ? "high" : "auto"}
              decoding={isPriority ? "sync" : "async"}
            />
          </a>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col items-start">
        <span className="inline-block text-xs font-bold bg-[#EFEAFF] text-[#6838F5] px-3 py-1 mb-3.5">
          {project.category}
        </span>

        <h2 className="font-display font-bold text-2xl sm:text-[26px] md:text-3xl leading-tight text-[#141418]">
          {project.title}
        </h2>

        <p className="mt-3 text-sm sm:text-[15px] text-[#4A4A5A] leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.highlights.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F8F8FB] text-[#141418] border border-[#141418]/10 px-3 py-1.5"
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
          className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm px-6 py-3.5 whitespace-nowrap transition-transform active:scale-[0.98]"
        >
          <span>Kunjungi Website</span>
          <ArrowUpRight size={17} weight="bold" className="text-[#B8F226] shrink-0" />
        </a>
      </div>
    </motion.article>
  );
}

interface ProjectsPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const reduceMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.filterGroup === activeFilter);

  const regularProjects = filteredProjects.filter((p) => !p.featured);
  const featuredProjects = filteredProjects.filter((p) => p.featured);

  const sampleDesignWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}! Saya sudah lihat halaman Project & Portofolio Codeit. Boleh minta lihat contoh konsep desain untuk usaha saya?`
  );

  const startProjectWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}! Saya mau mulai bikin website / sistem bisnis untuk usaha saya biar segera online.`
  );

  return (
    <div className="pt-3 sm:pt-4 space-y-6 sm:space-y-8">
      {/* Minimalist White Page Header Banner */}
      <section className="bg-white border border-[#141418]/8 p-5 sm:p-8 md:p-10 lg:p-12 shadow-[0_12px_36px_-22px_rgba(20,20,24,0.12)]">
        <div>
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold bg-[#F8F8FB] hover:bg-[#EFEFF5] text-[#141418] border border-[#141418]/10 px-4 py-2 transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} weight="bold" />
            <span>Kembali ke Beranda</span>
          </button>

          <h1 className="mt-5 font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.1] text-[#141418] max-w-2xl">
            Project &amp; Portofolio {SITE_CONFIG.brandName}
          </h1>

          <p className="mt-3 text-sm sm:text-base md:text-lg text-[#4A4A5A] leading-relaxed max-w-[54ch]">
            Kumpulan website, portal lembaga, hingga sistem peta WebGIS yang sudah tayang
            online, responsif di HP, dan siap dipakai pengunjung.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori project"
            className="mt-6 flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = tab.value === activeFilter;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "text-[#B8F226]"
                      : "bg-[#F8F8FB] hover:bg-[#EFEFF5] text-[#4A4A5A] hover:text-[#141418] border border-[#141418]/8"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-tab"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#141418]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filtered Portfolio Cards */}
      <section aria-label="Daftar proyek portofolio" className="space-y-4 sm:space-y-5">
        {regularProjects.length > 0 && (
          <div
            className={`grid grid-cols-1 gap-4 sm:gap-5 ${
              regularProjects.length > 1 ? "lg:grid-cols-2" : ""
            }`}
          >
            {regularProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isPriority={index === 0}
              />
            ))}
          </div>
        )}

        {featuredProjects.map((project, index) => (
          <FeaturedProjectCard
            key={project.id}
            project={project}
            isPriority={regularProjects.length === 0 && index === 0}
          />
        ))}

        {/* 2 Companion CTA Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-1">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="bg-[#B8F226] text-[#141418] p-5 sm:p-6 md:p-7 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#141418] text-white px-3 py-1 mb-4">
                <Sparkle size={13} weight="fill" className="text-[#B8F226]" />
                <span>Demo &amp; Konsep</span>
              </span>

              <h2 className="font-display font-bold text-xl sm:text-2xl leading-snug">
                Contoh Konsep untuk UMKM &amp; Jasa
              </h2>

              <p className="mt-2.5 text-sm sm:text-[15px] text-[#141418]/85 leading-relaxed">
                Mau lihat gambaran tampilan landing page, katalog WhatsApp, atau sistem
                CRM/ERP yang disesuaikan dengan jenis usahamu? Chat saja untuk lihat contohnya.
              </p>
            </div>

            <a
              href={sampleDesignWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm px-5 py-3.5 whitespace-nowrap transition-transform active:scale-[0.98]"
            >
              <WhatsappLogo size={18} weight="fill" className="text-[#B8F226] shrink-0" />
              <span>Tanya Contoh Desain</span>
              <ArrowRight size={16} weight="bold" className="shrink-0" />
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="bg-[#141418] text-white p-5 sm:p-6 md:p-7 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-xs font-bold bg-white/12 text-[#B8F226] px-3 py-1 mb-4">
                Giliran Bisnismu
              </span>

              <h2 className="font-display font-bold text-xl sm:text-2xl leading-snug text-white">
                Proyek Selanjutnya: Website Bisnismu
              </h2>

              <p className="mt-2.5 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                Ceritakan usaha atau lembagamu sekarang. Kami bantu buatkan website yang
                nyaman dibaca di HP dan siap menerima chat langsung ke WhatsApp.
              </p>
            </div>

            <a
              href={startProjectWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 bg-[#B8F226] hover:bg-[#C6FA43] text-[#141418] font-bold text-sm px-5 py-3.5 whitespace-nowrap transition-transform active:scale-[0.98]"
            >
              <WhatsappLogo size={18} weight="fill" className="shrink-0" />
              <span>Mulai Proyekmu</span>
              <ArrowRight size={16} weight="bold" className="shrink-0" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
