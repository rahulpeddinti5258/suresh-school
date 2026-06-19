import { memo, useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/content";
import { Reveal } from "./Reveal";

function TestimonialsSectionComponent() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = useCallback((index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  }, [active]);

  const next = useCallback(() => {
    setDirection(1);
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(next, 6000);
    return () => window.clearInterval(timer);
  }, [next]);

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 })
  };

  const current = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.06)_0%,transparent_70%)]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="text-center mb-16 space-y-4">
          <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
            Voices of Our Community
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
            Parent & Student Testimonials
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
        </Reveal>

        <div className="relative">
          <Quote className="absolute -top-4 left-0 w-12 h-12 text-[#c9a84c]/20 hidden sm:block" />

          <div className="glass rounded-3xl p-8 md:p-12 min-h-[280px] flex flex-col justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <p className="font-display text-xl sm:text-2xl md:text-3xl text-white/90 leading-relaxed italic mb-8 text-balance">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c] font-semibold text-sm">
                    {current.initials}
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">{current.name}</p>
                    <p className="text-gray-400 text-sm">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="glass p-3 rounded-full text-white hover:bg-white/15 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === active ? "w-8 bg-[#c9a84c]" : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="glass p-3 rounded-full text-white hover:bg-white/15 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export const TestimonialsSection = memo(TestimonialsSectionComponent);
