import { useCallback, useEffect, useState } from "react";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { StepsSection } from "./components/StepsSection";
import { WhatsAppShowcaseSection } from "./components/WhatsAppShowcaseSection";
import { PortfolioTeaserSection } from "./components/PortfolioTeaserSection";
import { ServicesSection } from "./components/ServicesSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { ComparisonSection } from "./components/ComparisonSection";
import { FaqSection } from "./components/FaqSection";
import { ClosingCtaFooter } from "./components/ClosingCtaFooter";
import { FloatingWhatsAppButton } from "./components/FloatingWhatsAppButton";
import { ProjectsPage } from "./pages/ProjectsPage";

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, "");
  return cleaned === "/projects" ? "/projects" : "/";
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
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
    const isProjects = currentPath === "/projects";
    document.title = isProjects
      ? "Portofolio & Project CodeIt — Jasa Pembuatan Website Modern"
      : "CodeIt — Jasa Pembuatan Website Modern & Siap Pakai";

    const canonicalUrl = isProjects
      ? "https://codeit.biz.id/projects"
      : "https://codeit.biz.id/";
    const canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (canonicalLink) {
      canonicalLink.href = canonicalUrl;
    }
  }, [currentPath]);

  const navigate = useCallback((path: string, hash?: string) => {
    const targetPath = normalizePath(path);
    const targetUrl = hash ? `${targetPath}#${hash}` : targetPath;

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, "", targetUrl);
    }

    setCurrentPath(targetPath);

    if (targetPath === "/projects") {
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
      {currentPath === "/projects" && (
        <Navbar currentPath={currentPath} onNavigate={navigate} />
      )}

      {currentPath === "/projects" ? (
        <main className="w-full px-3 sm:px-4 md:px-5 lg:px-6 space-y-5 sm:space-y-6 md:space-y-8">
          <ProjectsPage onNavigate={navigate} />
        </main>
      ) : (
        <>
          <HeroSection />
          <main className="w-full px-3 sm:px-4 md:px-5 lg:px-6 pt-3 sm:pt-4 md:pt-5 space-y-5 sm:space-y-6 md:space-y-8">
            <StepsSection />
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
