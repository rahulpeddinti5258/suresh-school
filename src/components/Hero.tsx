import { memo, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, MapPin, GraduationCap, ChevronDown } from "lucide-react";

const CAROUSEL_IMAGES = [
  { src: "/campus-aerial.png",        alt: "Aerial view of Suresh IIT Concept School campus" },
  { src: "/campus-entrance.png",      alt: "Campus entrance at golden hour" },
  { src: "/campus-garden.png",        alt: "Campus garden with lush greenery" },
  { src: "/campus-kids-corridor.png", alt: "Kids campus corridor with vibrant artwork" },
];

interface HeroProps {
  onScrollTo: (id: string) => void;
}

function HeroComponent({ onScrollTo }: HeroProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Carousel background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <motion.img
            key={current}
            src={CAROUSEL_IMAGES[current].src}
            alt={CAROUSEL_IMAGES[current].alt}
            className="absolute inset-0 w-full h-full object-cover scale-105 brightness-110"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            loading="eager"
          />
        </AnimatePresence>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,76,0.15)_0%,transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-[#c9a84c] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-8"
          >
            <Sparkles className="w-4 h-4" />
            Est. Excellence in Education
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] tracking-tight text-balance mb-8"
          >
            Where Ambition
            <br />
            <span className="gold-shimmer italic font-normal">Meets Excellence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-2xl mb-10 font-light"
          >
            Parvathipuram&apos;s premier English medium residential school — nurturing future
            leaders through integrated{" "}
            <span className="text-[#c9a84c] font-medium">IIT-JEE, NEET & Olympiad</span> pathways
            from Nursery to Class 10.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-wrap gap-4 text-sm text-gray-400 mb-12"
          >
            <span className="flex items-center gap-2 glass px-4 py-2 rounded-full">
              <MapPin className="w-4 h-4 text-[#c9a84c]" />
              Parvathipuram, AP
            </span>
            <span className="flex items-center gap-2 glass px-4 py-2 rounded-full">
              <GraduationCap className="w-4 h-4 text-[#c9a84c]" />
              Nursery – Class 10
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => onScrollTo("contact")}
              className="bg-[#c9a84c] text-[#0a1628] font-semibold px-10 py-4 rounded-full shadow-xl shadow-[#c9a84c]/30 tracking-wider uppercase transition-all hover:bg-[#d4b65a] hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              Apply for Admission
            </button>
            <button
              onClick={() => onScrollTo("programs")}
              className="glass text-white font-medium px-10 py-4 rounded-full tracking-wider uppercase transition-all hover:bg-white/15 hover:-translate-y-0.5 active:scale-95 cursor-pointer border border-white/20"
            >
              Explore Programs
            </button>
          </motion.div>
        </div>

        {/* Floating glass stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="hidden lg:grid grid-cols-4 gap-4 mt-20 max-w-4xl"
        >
          {[
            { value: "Nursery–10", label: "Academic Range" },
            { value: "IIT-JEE", label: "From Class 6" },
            { value: "NEET Prep", label: "Integrated" },
            { value: "Hostel", label: "Boys & Girls" }
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-5 text-center">
              <p className="font-display text-xl text-[#c9a84c] font-semibold">{stat.value}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Carousel dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex gap-2 mt-8"
        >
          {CAROUSEL_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                i === current ? "w-8 bg-[#c9a84c]" : "w-2 bg-white/30 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => onScrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-400 hover:text-[#c9a84c] transition-colors cursor-pointer"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Discover</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}

export const Hero = memo(HeroComponent);
