import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus, Question } from "@phosphor-icons/react";
import { FAQ_ITEMS } from "../data/content";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const reduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 relative rounded-[24px] md:rounded-[32px] bg-[#6838F5] text-white px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-16 lg:px-12 overflow-hidden"
    >
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] bg-[#141418] text-[#B8F226] px-3.5 py-1.5 rounded-full mb-3.5 sm:mb-4">
          Sering Ditanyakan
        </span>

        <h2 className="font-display font-bold text-[26px] sm:text-3xl md:text-5xl tracking-tight leading-[1.12] md:leading-[1.1] text-white">
          Masih Ada yang Bikin Penasaran?
        </h2>
      </div>

      {/* 2-Column FAQ Card Grid modeled on referensi.jpg */}
      <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 md:gap-5 items-start">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="relative bg-white text-[#141418] rounded-[24px] md:rounded-[20px] p-5 md:p-6 shadow-[0_14px_30px_-14px_rgba(20,20,24,0.25)]"
            >
              {/* Signature Top-Right Question Badge */}
              <motion.span
                aria-hidden="true"
                animate={reduceMotion ? undefined : { rotate: isOpen ? 18 : 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="absolute -top-2.5 -right-2.5 w-8 h-8 rounded-full bg-[#141418] text-[#B8F226] inline-flex items-center justify-center shadow-md"
              >
                <Question size={17} weight="bold" />
              </motion.span>

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
                className="w-full text-left flex items-start justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6838F5] rounded-xl"
              >
                <span className="font-display font-bold text-base md:text-lg leading-snug text-[#141418] pr-2">
                  {item.question}
                </span>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#F8F8FB] text-[#141418] shrink-0 mt-0.5">
                  {isOpen ? (
                    <Minus size={15} weight="bold" />
                  ) : (
                    <Plus size={15} weight="bold" />
                  )}
                </span>
              </button>

              {!isOpen && (
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="md:hidden mt-3 text-xs font-bold text-[#6838F5] cursor-pointer"
                >
                  + Lihat jawaban
                </button>
              )}

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3.5 text-sm md:text-[15px] text-[#4A4A5A] leading-relaxed">
                      {item.answer}
                    </p>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="md:hidden mt-3 text-xs font-bold text-[#6838F5] cursor-pointer"
                    >
                      - Tutup
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
