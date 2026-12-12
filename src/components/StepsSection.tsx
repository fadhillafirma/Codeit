import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { PROCESS_STEPS } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

export function StepsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".step-card");

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 42,
          rotate: (index: number) => (index % 2 === 0 ? -2.5 : 2.5),
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "back.out(1.35)",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      id="cara-kerja"
      ref={sectionRef}
      className="scroll-mt-20 relative rounded-[24px] md:rounded-[32px] bg-[#6838F5] text-white px-4 py-9 sm:px-6 sm:py-12 md:px-10 md:py-16 lg:px-12 overflow-hidden"
    >
      {/* Subtle decorative floating shapes matching colourpalette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 rounded-full bg-[#A200FF]/45 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-[#FF56A8]/30 blur-2xl"
      />

      {/* Centered Section Header */}
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-5xl tracking-tight leading-[1.12] md:leading-[1.1] text-white">
          Bikin Website Jadi Mudah. Cuma 3 Langkah.
        </h2>
        <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-white/90 leading-relaxed">
          Semua prosesnya santai tanpa istilah teknis yang bikin pusing. Kamu fokus ke
          bisnis, urusan web kami yang bereskan.
        </p>
      </div>

      {/* 3 Step Cards (Horizontal Snap Carousel on Mobile, 3-Col Grid on Desktop) */}
      <div className="relative z-10 mt-7 sm:mt-10 md:mt-12 flex overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 gap-3.5 py-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:mx-0 md:px-0 md:py-0">
        {PROCESS_STEPS.map((step, index) => (
          <article
            key={step.id}
            className="step-card w-[82vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none bg-white text-[#141418] rounded-[20px] p-4 sm:p-5 md:p-6 shadow-[0_18px_40px_-14px_rgba(20,20,24,0.22)] flex flex-col justify-between transition-transform duration-300 md:hover:-translate-y-1.5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
                <span className="inline-flex items-center justify-center w-8 h-8 bg-[#B8F226] text-[#141418] font-display font-bold text-sm">
                  {index + 1}
                </span>
                <span className="text-xs font-semibold text-[#4A4A5A] bg-[#F8F8FB] px-3 py-1 border border-[#141418]/6">
                  {step.tag}
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden bg-white border border-[#141418]/6 aspect-[16/10] sm:aspect-[4/3] mb-4 sm:mb-5">
                <img
                  src={step.image}
                  alt={step.imageAlt}
                  width={960}
                  height={717}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3 className="font-display font-bold text-xl leading-snug text-[#141418]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm md:text-[15px] text-[#4A4A5A] leading-relaxed">
                {step.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className="relative z-10 md:hidden mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-white/85">
        <span>Geser untuk lihat langkah berikutnya</span>
        <ArrowRight size={13} weight="bold" />
      </p>
    </section>
  );
}
