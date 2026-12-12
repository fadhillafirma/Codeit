import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { WhatsAppShowcaseSection } from "./components/WhatsAppShowcaseSection";
import { PortfolioTeaserSection } from "./components/PortfolioTeaserSection";
import { ServicesSection } from "./components/ServicesSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { FaqSection } from "./components/FaqSection";
import { ClosingCtaFooter } from "./components/ClosingCtaFooter";
import { FloatingWhatsAppButton } from "./components/FloatingWhatsAppButton";

const StepsSection = lazy(() =>
  import("./components/StepsSection").then((m) => ({ default: m.StepsSection }))
);
const ProjectsPage = lazy(() =>
  import("./pages/ProjectsPage").then((m) => ({ default: m.ProjectsPage }))
);

type AppRoute = "/" | "/projects" | "not-found";

const ROUTE_META: Record<
  AppRoute,
  { title: string; description: string; canonical: string; robots: string }
> = {
  "/": {
    title: "CodeIt — Jasa Pembuatan Website Modern & Siap Pakai",
    description:
      "CodeIt membantu bisnis, klinik, dan UMKM punya website modern, cepat diakses di HP, dan langsung terhubung ke WhatsApp tanpa ribet.",
    canonical: "https://codeit.biz.id/",
    robots: "index, follow",
  },
  "/projects": {
    title: "Portofolio & Project CodeIt — Jasa Pembuatan Website Modern",
    description:
      "Lihat kumpulan website, portal lembaga, hingga sistem peta WebGIS karya CodeIt yang sudah tayang online, cepat, dan responsif di HP.",
    canonical: "https://codeit.biz.id/projects",
    robots: "index, follow",
  },
  "not-found": {
    title: "Halaman Tidak Ditemukan — CodeIt",
    description:
      "Halaman yang Anda cari tidak tersedia. Kembali ke beranda CodeIt atau jelajahi halaman portofolio kami.",
    canonical: "https://codeit.biz.id/",
    robots: "noindex, nofollow",
  },
};

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.content = content;
  }
}

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, "");
  if (cleaned === "" || cleaned === "/index.html") return "/";
  if (cleaned === "/projects") return "/projects";
  return "not-found";
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[currentPath];
    document.title = meta.title;

    const canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonicalLink) {
      canonicalLink.href = meta.canonical;
    }

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[name="robots"]', meta.robots);
    setMetaContent('meta[property="og:url"]', meta.canonical);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
  }, [currentPath]);

  const navigate = useCallback((path: string, hash?: string) => {
    const targetPath = normalizePath(path);
    const resolvedPath = targetPath === "not-found" ? "/" : targetPath;
    const targetUrl = hash ? `${resolvedPath}#${hash}` : resolvedPath;

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, "", targetUrl);
    }

    setCurrentPath(resolvedPath);

    if (resolvedPath === "/projects") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F8FB] text-[#141418] overflow-x-clip">
      <ScrollProgressBar />
      {currentPath !== "/" && (
        <Navbar currentPath={currentPath} onNavigate={navigate} />
      )}

      {currentPath === "/projects" ? (
        <main className="w-full px-3 sm:px-4 md:px-5 lg:px-6 space-y-5 sm:space-y-6 md:space-y-8">
          <Suspense
            fallback={
              <div className="min-h-[60vh] bg-white border border-[#141418]/8 p-8 mt-4" />
            }
          >
            <ProjectsPage onNavigate={navigate} />
          </Suspense>
        </main>
      ) : currentPath === "not-found" ? (
        <main className="w-full px-3 sm:px-4 md:px-5 lg:px-6 pt-6">
          <section className="max-w-2xl mx-auto bg-white border border-[#141418]/8 p-6 sm:p-10 text-center shadow-[0_12px_36px_-22px_rgba(20,20,24,0.12)]">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] bg-[#EFEAFF] text-[#6838F5] px-3 py-1">
              404
            </span>
            <h1 className="mt-4 font-display font-bold text-2xl sm:text-4xl text-[#141418]">
              Halaman Tidak Ditemukan
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#4A4A5A]">
              Alamat halaman yang Anda buka tidak tersedia. Silakan kembali ke beranda atau lihat portofolio proyek CodeIt.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="bg-[#141418] hover:bg-[#26262E] text-white font-semibold text-sm px-6 py-3 cursor-pointer"
              >
                Kembali ke Beranda
              </button>
              <button
                type="button"
                onClick={() => navigate("/projects")}
                className="bg-[#B8F226] hover:bg-[#C6FA43] text-[#141418] font-bold text-sm px-6 py-3 cursor-pointer"
              >
                Lihat Portofolio
              </button>
            </div>
          </section>
        </main>
      ) : (
        <>
          <HeroSection />
          <main className="w-full px-3 sm:px-4 md:px-5 lg:px-6 pt-3 sm:pt-4 md:pt-5 space-y-5 sm:space-y-6 md:space-y-8">
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="min-h-[420px] rounded-[24px] md:rounded-[32px] bg-[#6838F5]"
                />
              }
            >
              <StepsSection />
            </Suspense>
            <WhatsAppShowcaseSection />
            <PortfolioTeaserSection onOpenProjects={() => navigate("/projects")} />
            <ServicesSection />
            <WhyUsSection />
            <ComparisonSection />
            <FaqSection />
          </main>
        </>
      )}

      <ClosingCtaFooter onNavigate={navigate} />
      <FloatingWhatsAppButton />
    </div>
  );
}
