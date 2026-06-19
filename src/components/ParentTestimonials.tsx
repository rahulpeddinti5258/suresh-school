import { memo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

interface Testimonial {
  name: string;
  role: string;
  initials: string;
  stars: number;
  quote: string;
  highlight: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Srinivas Rao",
    role: "Parent — IIT-JEE Batch, Class 8",
    initials: "SR",
    stars: 5,
    highlight: "Best investment for my son's future",
    quote:
      "From the moment we visited the campus, we knew this was the right place. The integrated IIT coaching from Class 6 has given our son a level of confidence and analytical thinking that is truly remarkable. The faculty genuinely care about each student's progress.",
  },
  {
    name: "Lakshmi Devi",
    role: "Parent — NEET Batch, Class 9",
    initials: "LD",
    stars: 5,
    highlight: "Hostel feels like a second home",
    quote:
      "Our daughter stays in the girls' hostel and we were initially worried. But the warmth of the wardens, the structured study hours, and the safe environment have put all our concerns to rest. She has grown so much academically and personally.",
  },
  {
    name: "Dr. Venkat Reddy",
    role: "Parent — Olympiad Batch, Class 7",
    initials: "VR",
    stars: 5,
    highlight: "My child won a National Olympiad medal",
    quote:
      "I wanted a school that challenges gifted children. Suresh IIT Concept's Olympiad program does exactly that. My son's logical reasoning and problem-solving skills have improved dramatically. He recently won a bronze medal at the National Science Olympiad.",
  },
  {
    name: "Padmavathi Naidu",
    role: "Parent — Class 10 Topper",
    initials: "PN",
    stars: 5,
    highlight: "Top scorer in AP State Board",
    quote:
      "I enrolled my daughter in Class 6 without much expectation — just hoping for good fundamentals. She ended up being one of the top scorers in the entire district at her Class 10 boards. The teachers here are exceptionally dedicated and approachable.",
  },
  {
    name: "Rajesh Kumar",
    role: "Parent — Primary Section",
    initials: "RK",
    stars: 5,
    highlight: "Activity-based learning is outstanding",
    quote:
      "We enrolled our younger child in the primary section and the activity-based teaching is wonderful. Even at a young age, children are building strong conceptual foundations through play and creativity. The school truly walks the talk of holistic education.",
  },
  {
    name: "Anitha Gowri",
    role: "Parent — Boys Hostel, Class 9",
    initials: "AG",
    stars: 5,
    highlight: "Discipline without harshness",
    quote:
      "What sets this school apart is the balance — strict enough to instill discipline, yet warm enough that children thrive emotionally. My son was shy when he joined, but the mentorship and peer environment have made him a confident, focused young man.",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? "text-[#c9a84c] fill-[#c9a84c]" : "text-gray-300"}`}
        />
      ))}
    </div>
  );
}

function ParentTestimonialsComponent() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };
  const prev = () => go((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => go((current + 1) % TESTIMONIALS.length);

  const variants = {
    enter:  (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit:   (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  };

  return (
    <section id="parent-testimonials" className="py-24 lg:py-32 bg-[#0a1628] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(201,168,76,0.10)_0%,transparent_55%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
            Parent Voices
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
            What Families Say
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
          <p className="text-gray-400 text-base leading-relaxed">
            Real experiences from the parents who trust us with their children's futures.
          </p>
        </Reveal>

        {/* Featured slider */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <div className="overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="glass rounded-3xl p-8 sm:p-12"
              >
                <Quote className="w-10 h-10 text-[#c9a84c]/40 mb-6" />

                <p className="font-display text-xl sm:text-2xl text-[#c9a84c] font-semibold italic mb-6 leading-snug">
                  "{TESTIMONIALS[current].highlight}"
                </p>

                <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8">
                  {TESTIMONIALS[current].quote}
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#c9a84c]/20 border-2 border-[#c9a84c]/40 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-sm font-bold text-[#c9a84c]">
                      {TESTIMONIALS[current].initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{TESTIMONIALS[current].name}</p>
                    <p className="text-xs text-gray-400">{TESTIMONIALS[current].role}</p>
                  </div>
                  <div className="ml-auto">
                    <Stars count={TESTIMONIALS[current].stars} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="glass p-3 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className={`h-1.5 rounded-full transition-all duration-400 cursor-pointer ${
                    i === current ? "w-8 bg-[#c9a84c]" : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="glass p-3 rounded-full text-white hover:bg-white/15 transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mini cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <button
                onClick={() => go(i)}
                className={`w-full text-left glass rounded-2xl p-5 transition-all duration-300 cursor-pointer hover:bg-white/10 ${
                  i === current ? "ring-1 ring-[#c9a84c]/60 bg-white/8" : ""
                }`}
              >
                <Stars count={t.stars} />
                <p className="text-gray-300 text-sm leading-relaxed mt-3 mb-4 line-clamp-3">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#c9a84c]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-[10px] font-bold text-[#c9a84c]">{t.initials}</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{t.name}</p>
                    <p className="text-[10px] text-gray-500">{t.role}</p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export const ParentTestimonials = memo(ParentTestimonialsComponent);
