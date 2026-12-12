import "./codeit-hero.css";
import { buildWhatsAppUrl, SITE_CONFIG } from "../config/site";
import { DeviceShowcase, Sparkle } from "./DeviceShowcase";

const NAV_LINKS = [
  { label: "Layanan", target: "paket" },
  { label: "Portofolio", target: "portofolio" },
  { label: "Harga", target: "paket" },
  { label: "Proses", target: "cara-kerja" },
];

const WHATSAPP_URL = buildWhatsAppUrl(
  "Halo CodeIt! Saya mau konsultasi pembuatan website atau sistem untuk bisnis saya."
);

function handleSectionLink(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth" });
}

export function HeroSection() {
  return (
    <section id="codeit-hero" className="codeit-hero-scope">
      {/* Background ornaments */}
      <Sparkle className="ch-deco-star-lime" fill="#BDF522" strokeWidth={3} />
      <Sparkle className="ch-deco-star-pink" fill="#FA51A2" strokeWidth={3} />
      <div className="ch-deco-ring" aria-hidden="true" />
      <div className="ch-deco-disc" aria-hidden="true" />

      <header className="ch-nav">
        <a
          href="#codeit-hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="ch-brand"
        >
          <img
            src="/logo.png"
            alt="Logo CodeIt — Jasa Pembuatan Website Modern"
            className="ch-logo-img"
          />
          <span className="ch-brand-name">{SITE_CONFIG.brandName}</span>
        </a>

        <nav aria-label="Navigasi utama" className="ch-nav-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={`#${link.target}`}
              onClick={(e) => handleSectionLink(e, link.target)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ch-nav-cta"
        >
          Konsultasi Gratis
        </a>
      </header>

      <div className="ch-copy">
        <h1 className="ch-h1">
          <span className="sr-only">CodeIt — Jasa Pembuatan </span>
          Website modern untuk bisnis <span className="ch-h1-accent">beda kelas</span>
        </h1>
        <p className="ch-sub">
          Website profesional untuk UMKM, kantor, dan wedding organizer, langsung
          terhubung ke WhatsApp. Kami urus dari nol sampai online.
        </p>

        <div className="ch-actions">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ch-btn-wa"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 7.8 19.6z" />
              <path d="M9 9.5c.3 2.2 2.3 4.3 4.5 4.8l1.2-1.2 1.8.8-.4 1.7c-3.8.3-7.5-3.4-7.3-7.2l1.7-.4.8 1.8z" />
            </svg>
            Konsultasi Gratis via WhatsApp
          </a>
          <a
            href="#portofolio"
            onClick={(e) => handleSectionLink(e, "portofolio")}
            className="ch-link-portfolio"
          >
            Lihat portofolio →
          </a>
        </div>

        <ul className="ch-facts">
          {SITE_CONFIG.startingPrice && (
            <li>Harga mulai {SITE_CONFIG.startingPrice}</li>
          )}
          <li className="is-pink">Landing page selesai dalam 3–4 hari</li>
          <li className="is-orange">Berbasis di Padang</li>
        </ul>
      </div>

      <DeviceShowcase />

      <div className="ch-meadow" aria-hidden="true" />
    </section>
  );
}
