import { memo, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Trophy, GraduationCap, Award, FlaskConical, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { ACHIEVEMENT_POSTERS } from "../data/content";

const CATEGORIES = [
  { label: "IIT Selections",     icon: Trophy,        color: "text-amber-500",  bg: "bg-amber-500/10"  },
  { label: "NIT Selections",     icon: GraduationCap, color: "text-blue-500",   bg: "bg-blue-500/10"   },
  { label: "IIIT Selections",    icon: Award,         color: "text-violet-500", bg: "bg-violet-500/10" },
  { label: "NEET Selections",    icon: FlaskConical,  color: "text-emerald-500",bg: "bg-emerald-500/10"},
  { label: "Olympiad",           icon: Star,          color: "text-rose-500",   bg: "bg-rose-500/10"   },
];

function ResultsShowcaseComponent() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const next  = useCallback(() => setLightbox((p) => p === null ? null : (p + 1) % ACHIEVEMENT_POSTERS.length), []);
  const prev  = useCallback(() => setLightbox((p) => p === null ? null : (p - 1 + ACHIEVEMENT_POSTERS.length) % ACHIEVEMENT_POSTERS.length), []);

  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handler);
    };
  }, [lightbox, close, next, prev]);

  return (
    <section id="results" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(201,168,76,0.07)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-6 space-y-4">
          <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
            Proven Results
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#0a1628] leading-tight">
            Where Our Students
            <br />
            <span className="italic text-[#c9a84c] font-normal">Study Today</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
          <p className="text-gray-600 text-base leading-relaxed">
            Year after year, Suresh IIT Concept students secure seats in India's most prestigious
            institutions. These are their real results.
          </p>
        </Reveal>

        {/* Category badges */}
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {CATEGORIES.map(({ label, icon: Icon, color, bg }) => (
              <div
                key={label}
                className={`flex items-center gap-2 px-4 py-2 rounded-full ${bg} border border-current/10`}
              >
                <Icon className={`w-4 h-4 ${color}`} />
                <span className={`text-xs font-semibold ${color}`}>{label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Timeline poster grid */}
        <div className="relative">
          {/* Vertical line — desktop only */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#c9a84c]/30 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {ACHIEVEMENT_POSTERS.map((poster, i) => {
              const isLeft = i % 2 === 0;
              return (
                <Reveal key={poster.title} delay={i * 0.07}>
                  <div className={`flex flex-col lg:flex-row items-center gap-8 ${isLeft ? "" : "lg:flex-row-reverse"}`}>

                    {/* Year pill — desktop */}
                    <div className="hidden lg:flex flex-col items-center gap-2 flex-shrink-0 w-32">
                      <div className="w-4 h-4 rounded-full bg-[#c9a84c] ring-4 ring-[#c9a84c]/20" />
                      <span className="font-display text-lg font-bold text-[#c9a84c]">{poster.year}</span>
                    </div>

                    {/* Card */}
                    <button
                      onClick={() => setLightbox(i)}
                      className="group relative w-full lg:max-w-[calc(50%-4rem)] overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-500 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
                      aria-label={`View ${poster.title}`}
                    >
                      {/* Mobile year badge */}
                      <div className="lg:hidden absolute top-4 left-4 z-10 bg-[#c9a84c] text-[#0a1628] text-xs font-bold px-3 py-1 rounded-full">
                        {poster.year}
                      </div>

                      <img
                        src={poster.image}
                        alt={poster.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/85 via-[#0a1628]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end">
                        <div className="p-6 w-full text-left">
                          <p className="font-display text-lg text-white font-semibold leading-snug">
                            {poster.title}
                          </p>
                          <span className="mt-3 inline-block border border-[#c9a84c]/60 text-[#c9a84c] px-4 py-1.5 rounded-full text-xs font-medium">
                            Click to enlarge
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* Spacer on opposite side — desktop */}
                    <div className="hidden lg:block flex-1" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Trust note */}
        <Reveal>
          <div className="mt-20 text-center glass-light rounded-3xl px-8 py-10 max-w-3xl mx-auto border border-[#c9a84c]/20">
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#0a1628] mb-3">
              140+ IIT · 95+ NEET · 220+ Olympiad
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              These numbers represent real students from Parvathipuram who walked through our gates and
              made it to India's premier institutions. Your child's story starts here.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
          >
            <motion.div className="absolute inset-0 bg-black/92 backdrop-blur-sm" onClick={close} />
            <motion.div
              className="relative z-10 max-w-2xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
            >
              <button
                onClick={close}
                className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={ACHIEVEMENT_POSTERS[lightbox].image}
                alt={ACHIEVEMENT_POSTERS[lightbox].title}
                className="w-full max-h-[78vh] object-contain rounded-xl shadow-2xl"
              />
              <div className="flex items-center justify-between mt-4">
                <div>
                  <p className="font-display text-lg text-white">{ACHIEVEMENT_POSTERS[lightbox].title}</p>
                  <p className="text-[#c9a84c] text-xs uppercase tracking-widest mt-0.5">{ACHIEVEMENT_POSTERS[lightbox].year}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={prev} className="glass p-3 rounded-full text-white hover:bg-white/20 transition-colors" aria-label="Previous">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button onClick={next} className="glass p-3 rounded-full text-white hover:bg-white/20 transition-colors" aria-label="Next">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export const ResultsShowcase = memo(ResultsShowcaseComponent);
