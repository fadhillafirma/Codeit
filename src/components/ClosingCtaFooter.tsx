import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, EnvelopeSimple, InstagramLogo, WhatsappLogo } from "@phosphor-icons/react";
import { buildWhatsAppUrl, SITE_CONFIG } from "../config/site";

interface ClosingCtaFooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function ClosingCtaFooter({ onNavigate }: ClosingCtaFooterProps) {
  const reduceMotion = useReducedMotion();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  const generalWaUrl = buildWhatsAppUrl(
    `Halo ${SITE_CONFIG.brandName}! Saya siap konsultasi pembuatan website untuk usaha saya.`
  );

  return (
    <footer className="mt-6 sm:mt-8 md:mt-10 bg-[#141418] text-white rounded-t-[24px] sm:rounded-t-[28px] md:rounded-t-[40px] overflow-hidden">
      <div className="w-full px-3 sm:px-4 md:px-5 lg:px-6 pt-8 sm:pt-10 md:pt-14">
        {/* Closing Dark CTA Banner */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[22px] sm:rounded-[24px] md:rounded-[32px] bg-[#1E1E26] border border-white/10 p-5 sm:p-7 md:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
        >
          <div className="lg:col-span-7">
            <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-5xl leading-[1.12] md:leading-[1.08] tracking-tight text-white">
              Siap Punya Website yang Bantu Jualanmu 24 Jam?
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-white/80 leading-relaxed max-w-[46ch]">
              Konsultasi gratis dulu bareng tim {SITE_CONFIG.brandName}. Ceritakan
              bisnismu, kami bantu buatkan website yang bikin chat WhatsApp terus
              mengalir.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#B8F226] hover:bg-[#C6FA43] text-[#141418] font-bold text-sm md:text-base px-6 py-3.5 sm:py-4 whitespace-nowrap transition-transform active:scale-[0.98]"
              >
                <WhatsappLogo size={20} weight="fill" />
                <span>Chat WhatsApp</span>
                <ArrowRight size={18} weight="bold" />
              </a>
              <span className="text-xs md:text-sm text-white/70 text-center sm:text-left">
                {SITE_CONFIG.workingHours}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <img
              src="/images/cta-rocket.webp"
              alt="Ilustrasi roket meluncur dari laptop dan ponsel dengan gelembung chat"
              width={840}
              height={627}
              className="w-full max-w-[380px] h-auto object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>

        {/* Footer Links Grid */}
        <div className="py-8 sm:py-10 md:py-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 border-b border-white/10">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-nav.webp"
                alt={`Logo ${SITE_CONFIG.brandName} — Jasa Pembuatan Website Modern`}
                width={40}
                height={32}
                className="h-8 w-10 object-contain shrink-0"
              />
              <span className="font-display font-bold text-xl text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-3 text-sm text-white/70 leading-relaxed">
              {SITE_CONFIG.tagline}. Dirancang khusus agar pemilik bisnis mudah punya
              website yang menghasilkan chat pembeli.
            </p>
          </div>

          <div>
            <p className="font-display font-bold text-sm text-white mb-3">Navigasi</p>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a
                  href="/#cara-kerja"
                  onClick={(e) => handleLinkClick(e, "/", "cara-kerja")}
                  className="hover:text-[#B8F226] transition-colors"
                >
                  Cara Kerja
                </a>
              </li>
              <li>
                <a
                  href="/projects"
                  onClick={(e) => handleLinkClick(e, "/projects")}
                  className="hover:text-[#B8F226] transition-colors"
                >
                  Project &amp; Portofolio
                </a>
              </li>
              <li>
                <a
                  href="/#konsultasi-wa"
                  onClick={(e) => handleLinkClick(e, "/", "konsultasi-wa")}
                  className="hover:text-[#B8F226] transition-colors"
                >
                  Konsultasi WA
                </a>
              </li>
              <li>
                <a
                  href="/#paket"
                  onClick={(e) => handleLinkClick(e, "/", "paket")}
                  className="hover:text-[#B8F226] transition-colors"
                >
                  Pilihan Layanan
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleLinkClick(e, "/", "faq")}
                  className="hover:text-[#B8F226] transition-colors"
                >
                  Tanya Jawab
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="font-display font-bold text-sm text-white mb-3">Kontak Langsung</p>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#B8F226] transition-colors"
                >
                  <WhatsappLogo size={16} weight="fill" className="text-[#B8F226]" />
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <EnvelopeSimple size={16} weight="bold" className="text-[#FF56A8] shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </li>
              <li className="flex items-center gap-2">
                <InstagramLogo size={16} weight="bold" className="text-[#FF8A1E] shrink-0" />
                <span>{SITE_CONFIG.instagram}</span>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className="font-display font-bold text-sm text-white mb-3">Jam Layanan</p>
            <p className="text-sm text-white/75 leading-relaxed">
              {SITE_CONFIG.workingHours}
            </p>
            <p className="mt-3 text-xs text-white/55">
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. Semua hak
              dilindungi.
            </p>
          </div>
        </div>
      </div>

      {/* Oversized Bottom Cropped Brand Wordmark (modeled on referensi.jpg) */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden select-none pointer-events-none pt-3 sm:pt-4"
      >
        <p className="font-display font-extrabold text-[24vw] sm:text-[21vw] md:text-[17vw] leading-[0.76] tracking-tighter text-white text-center lowercase translate-y-[10%]">
          {SITE_CONFIG.brandName.toLowerCase()}
        </p>
      </div>
    </footer>
  );
}
