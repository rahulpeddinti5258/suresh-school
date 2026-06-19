/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone,
  PhoneCall,
  MapPin,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  GraduationCap,
  Award,
  Shield,
  Users,
  Mail,
  Instagram,
  Facebook,
  ArrowUpRight,
  X
} from "lucide-react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Reveal } from "./components/Reveal";
import { StatCounter } from "./components/StatCounter";
import { FloatingActions } from "./components/FloatingActions";
import {
  ACADEMIC_PROGRAMS,
  ACHIEVEMENT_POSTERS,
  CLASS_OPTIONS,
  NAV_ITEMS,
  PHONE_NUMBER,
  SECTION_IDS,
  STATS,
  WHATSAPP_NUMBER
} from "./data/content";

const GallerySection = lazy(() =>
  import("./components/GallerySection").then((m) => ({ default: m.GallerySection }))
);
const TestimonialsSection = lazy(() =>
  import("./components/TestimonialsSection").then((m) => ({ default: m.TestimonialsSection }))
);
const CampusVisit = lazy(() =>
  import("./components/CampusVisit").then((m) => ({ default: m.CampusVisit }))
);
const ParentTestimonials = lazy(() =>
  import("./components/ParentTestimonials").then((m) => ({ default: m.ParentTestimonials }))
);

function SectionFallback() {
  return <div className="py-24 animate-pulse bg-gray-100/5" />;
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showStickyAdmission, setShowStickyAdmission] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    studentName: "",
    phone: "",
    classInterested: "Class 6",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [posterIndex, setPosterIndex] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 60);
      setShowStickyAdmission(window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0.1 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = useCallback((id: string) => {
    setIsMobileMenuOpen((wasOpen) => {
      const delay = wasOpen ? 320 : 0;
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }, delay);
      return false;
    });
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setIsSubmitting(true);

    const submission = { ...formData, submittedAt: new Date().toISOString() };
    try {
      const existing = JSON.parse(localStorage.getItem("sic_enquiries") || "[]");
      existing.push(submission);
      localStorage.setItem("sic_enquiries", JSON.stringify(existing));
    } catch (_) {}

    const waText = encodeURIComponent(
      `*New Admission Enquiry*\n\nParent Name: ${formData.name}\nStudent Name: ${formData.studentName}\nClass: ${formData.classInterested}\nPhone: ${formData.phone}\nMessage: ${formData.message || "—"}`
    );

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`, "_blank");
    }, 1000);
  };

  return (
    <>
      <LoadingScreen />

      <div className="bg-[#faf7f2] min-h-screen text-gray-800">
        <Navigation
          activeSection={activeSection}
          isMobileMenuOpen={isMobileMenuOpen}
          isScrolled={isScrolled}
          onToggleMenu={() => setIsMobileMenuOpen((v) => !v)}
          onScrollTo={handleScrollTo}
        />

        <main>
          <Hero onScrollTo={handleScrollTo} />

          {/* Admissions Announcement Banner */}
          <section className="bg-[#0a1628] border-y border-[#c9a84c]/30 py-5 px-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(201,168,76,0.10)_0%,transparent_60%)] pointer-events-none" />
            <div className="max-w-7xl mx-auto relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Left: headline */}
              <div className="flex items-center gap-3 text-center sm:text-left">
                <span className="relative flex h-3 w-3 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                </span>
                <div>
                  <p className="font-display text-base sm:text-lg font-bold text-white tracking-wide">
                    Admissions Open for{" "}
                    <span className="text-[#c9a84c]">2026–27</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Limited seats available — apply before they fill up
                  </p>
                </div>
              </div>

              {/* Centre: seat pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {["Nursery", "Class 6", "IIT Foundation", "NEET Foundation"].map((seat) => (
                  <span
                    key={seat}
                    className="bg-[#c9a84c]/15 border border-[#c9a84c]/35 text-[#c9a84c] text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider whitespace-nowrap"
                  >
                    {seat}
                  </span>
                ))}
              </div>

              {/* Right: CTAs */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex items-center gap-1.5 border border-[#c9a84c]/50 hover:border-[#c9a84c] text-[#c9a84c] font-bold text-xs px-4 py-2.5 rounded-full uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  Call Now
                </a>
                <button
                  onClick={() => handleScrollTo("contact")}
                  className="flex items-center gap-1.5 bg-[#c9a84c] hover:bg-[#d4b65a] text-[#0a1628] font-bold text-xs px-5 py-2.5 rounded-full uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-[#c9a84c]/20 whitespace-nowrap"
                >
                  Apply Now →
                </button>
              </div>
            </div>
          </section>

          <Suspense fallback={<SectionFallback />}>
            <CampusVisit />
          </Suspense>

          {/* Marquee */}
          <section
            className="bg-[#c9a84c] text-[#0a1628] py-3.5 overflow-hidden border-y border-[#0a1628]/10"
            aria-label="School highlights"
          >
            <div className="flex whitespace-nowrap select-none font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
              {[0, 1].map((i) => (
                <div key={i} className="flex animate-marquee shrink-0 gap-12 min-w-full justify-around" aria-hidden={i === 1}>
                  <span>
                    IIT-JEE Integrated ✦ NEET Coaching ✦ Olympiad Batches ✦ Nursery to Class 10 ✦
                    English Medium ✦ Residential Hostel ✦ AP State Board ✦
                  </span>
                  <span>
                    IIT-JEE Integrated ✦ NEET Coaching ✦ Olympiad Batches ✦ Nursery to Class 10 ✦
                    English Medium ✦ Residential Hostel ✦ AP State Board ✦
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* About */}
          <section id="about" className="py-24 lg:py-32 bg-[#faf7f2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <Reveal className="lg:col-span-6 space-y-6">
                  <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
                    Our Legacy
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#0a1628] leading-tight">
                    A Tradition of
                    <br />
                    <span className="italic text-[#c9a84c] font-normal">Educational Excellence</span>
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                    Suresh IIT Concept School has been at the forefront of quality education in
                    Parvathipuram and Vizianagaram. We blend AP State Board curriculum with
                    world-class competitive preparation.
                  </p>
                  <p className="text-gray-600 leading-relaxed text-base">
                    Our vision is to nurture future leaders in science, engineering, and medicine
                    through rigorous academics and holistic development.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    {[
                      { icon: GraduationCap, title: "Expert Faculty", desc: "Subject specialists trained in state and IIT-level preparation." },
                      { icon: Award, title: "Proven Results", desc: "Outstanding board scores and Olympiad recognitions year after year." },
                      { icon: Users, title: "English Medium", desc: "Immersive learning that builds global communication skills." },
                      { icon: Shield, title: "State Recognized", desc: "Fully recognized under Andhra Pradesh State Board." }
                    ].map(({ icon: Icon, title, desc }) => (
                      <div
                        key={title}
                        className="glass-light rounded-2xl p-5 hover:shadow-lg transition-shadow duration-300 group"
                      >
                        <Icon className="w-5 h-5 text-[#c9a84c] mb-3 group-hover:scale-110 transition-transform" />
                        <h3 className="font-semibold text-[#0a1628] mb-1">{title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal className="lg:col-span-6" direction="left" delay={0.2}>
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-br from-[#c9a84c]/20 to-transparent rounded-3xl blur-2xl" />
                    <img
                      src="/campus-entrance.png"
                      alt="Suresh IIT Concept School campus entrance"
                      loading="lazy"
                      decoding="async"
                      className="relative rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover"
                    />
                    <div className="absolute -bottom-6 -left-6 glass-light rounded-2xl p-5 shadow-xl">
                      <p className="font-display text-3xl font-bold text-[#c9a84c]">15+</p>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Years of Excellence</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* Programs */}
          <section id="programs" className="py-24 lg:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
                  Academic Pathways
                </span>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#0a1628]">
                  Our Programs
                </h2>
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
                <p className="text-gray-600 text-base leading-relaxed">
                  Systematic, progressive curricula from foundational classes to competitive
                  preparation excellence.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {ACADEMIC_PROGRAMS.map((prog, index) => (
                  <Reveal key={prog.title} delay={index * 0.08}>
                    <div className="group relative h-full glass-light rounded-2xl p-7 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                      <div className={`absolute inset-0 bg-gradient-to-br ${prog.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      <div className="relative z-10">
                        <div className="text-3xl mb-4">{prog.emoji}</div>
                        <h3 className="font-display text-xl font-bold text-[#0a1628] mb-3">
                          {prog.title}
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-6">{prog.desc}</p>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200/60">
                          <span className="text-[10px] font-bold tracking-widest uppercase text-[#c9a84c] bg-[#c9a84c]/10 px-3 py-1.5 rounded-full">
                            {prog.range}
                          </span>
                          <button
                            onClick={() => handleScrollTo("contact")}
                            className="text-[#0a1628] hover:text-[#c9a84c] text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            Enquire <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Achievements / Stats */}
          <section id="achievements" className="py-24 lg:py-32 bg-[#0a1628] relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
                  Our Track Record
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
                  Achievements That Speak
                </h2>
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
              </Reveal>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 mb-16">
                {STATS.map((stat) => (
                  <StatCounter key={stat.label} end={stat.end} suffix={stat.suffix} label={stat.label} />
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {ACHIEVEMENT_POSTERS.map((poster, i) => (
                  <Reveal key={poster.title} delay={i * 0.08}>
                    <button
                      onClick={() => setPosterIndex(i)}
                      className="group relative w-full overflow-hidden rounded-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] block"
                      aria-label={`View ${poster.title}`}
                    >
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={poster.image}
                          alt={poster.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/90 via-[#0a1628]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end">
                        <div className="p-5 w-full text-left">
                          <span className="text-[10px] text-[#c9a84c] uppercase tracking-widest font-semibold">{poster.year}</span>
                          <p className="font-display text-sm text-white font-semibold mt-1 leading-snug">{poster.title}</p>
                          <span className="mt-3 inline-block glass px-4 py-1.5 rounded-full text-white text-xs font-medium">Click to Enlarge</span>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>

              {/* Poster lightbox */}
              <AnimatePresence>
                {posterIndex !== null && (
                  <motion.div
                    className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    role="dialog"
                    aria-modal="true"
                  >
                    <motion.div className="absolute inset-0 bg-black/92 backdrop-blur-sm" onClick={() => setPosterIndex(null)} />
                    <motion.div
                      className="relative z-10 max-w-2xl w-full"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      transition={{ type: "spring", damping: 25 }}
                    >
                      <button
                        onClick={() => setPosterIndex(null)}
                        className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
                        aria-label="Close"
                      >
                        <X className="w-8 h-8" />
                      </button>
                      <img
                        src={ACHIEVEMENT_POSTERS[posterIndex].image}
                        alt={ACHIEVEMENT_POSTERS[posterIndex].title}
                        className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
                      />
                      <div className="flex items-center justify-between mt-4">
                        <div>
                          <p className="font-display text-lg text-white">{ACHIEVEMENT_POSTERS[posterIndex].title}</p>
                          <p className="text-[#c9a84c] text-xs uppercase tracking-widest mt-1">{ACHIEVEMENT_POSTERS[posterIndex].year}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setPosterIndex((p) => p === null ? null : (p - 1 + ACHIEVEMENT_POSTERS.length) % ACHIEVEMENT_POSTERS.length)}
                            className="glass p-3 rounded-full text-white hover:bg-white/20 transition-colors"
                            aria-label="Previous"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => setPosterIndex((p) => p === null ? null : (p + 1) % ACHIEVEMENT_POSTERS.length)}
                            className="glass p-3 rounded-full text-white hover:bg-white/20 transition-colors"
                            aria-label="Next"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          <Suspense fallback={<SectionFallback />}>
            <TestimonialsSection />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <ParentTestimonials />
          </Suspense>

          <Suspense fallback={<SectionFallback />}>
            <GallerySection />
          </Suspense>

          {/* Hostel */}
          <section id="hostel" className="py-24 lg:py-32 bg-[#faf7f2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <Reveal className="space-y-6">
                  <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
                    Residential Life
                  </span>
                  <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0a1628] leading-tight">
                    Your Home
                    <br />
                    <span className="italic text-[#c9a84c] font-normal">Away From Home</span>
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Premium residential lodging for boys and girls with balanced focus hours,
                    secure supervision, and nurturing mentorship.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {["Boys Hostel", "Girls Hostel", "Mess Facility", "24/7 Security"].map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold glass-light text-[#0a1628]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#c9a84c]" />
                        {badge}
                      </span>
                    ))}
                  </div>

                  <img
                    src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80"
                    alt="Residential hostel facility"
                    loading="lazy"
                    decoding="async"
                    className="rounded-2xl shadow-xl w-full aspect-video object-cover mt-4"
                  />
                </Reveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { emoji: "🛏️", title: "Comfortable Rooms", desc: "Well-ventilated sharing facilities with individual wardrobes and daily cleanliness.", accent: "border-[#c9a84c]" },
                    { emoji: "🍲", title: "Nutritious Meals", desc: "Hygienic kitchen serving rich South Indian cuisine calibrated for student stamina.", accent: "border-[#0a1628]" },
                    { emoji: "📚", title: "Study Hours", desc: "Evening tuition and daily doubt-clearance sessions with subject mentors.", accent: "border-[#0a1628]" },
                    { emoji: "👮", title: "24/7 Supervision", desc: "Resident wardens, security personnel, and campus surveillance round-the-clock.", accent: "border-[#c9a84c]" }
                  ].map((card, i) => (
                    <Reveal key={card.title} delay={i * 0.08}>
                      <div className={`glass-light rounded-2xl p-6 border-t-2 ${card.accent} h-full hover:shadow-lg transition-shadow`}>
                        <div className="text-2xl mb-3">{card.emoji}</div>
                        <h4 className="font-semibold text-[#0a1628] mb-2">{card.title}</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">{card.desc}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="py-24 lg:py-32 bg-[#0a1628] relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(201,168,76,0.08)_0%,transparent_60%)]" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <Reveal className="text-center space-y-4 mb-12">
                <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
                  Admissions 2026
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
                  Begin Your Journey
                </h2>
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
                <p className="text-gray-400 max-w-xl mx-auto">
                  Secure your child&apos;s future. Submit an enquiry and our admissions team will
                  contact you during school hours.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                {[
                  { icon: MapPin, title: "Location", text: "Narsipuram, Venkammapeta, Parvathipuram, AP 535522" },
                  { icon: Phone, title: "Call Desk", text: PHONE_NUMBER, href: `tel:${PHONE_NUMBER}` },
                  { icon: Clock, title: "Office Hours", text: "Mon–Sat, 8:00 AM – 5:00 PM" }
                ].map(({ icon: Icon, title, text, href }) => (
                  <Reveal key={title}>
                    <div className="glass rounded-2xl p-6 h-full">
                      <Icon className="w-5 h-5 text-[#c9a84c] mb-3" />
                      <h4 className="text-sm font-semibold text-[#c9a84c] mb-2">{title}</h4>
                      {href ? (
                        <a href={href} className="text-sm text-gray-300 hover:text-white transition-colors">
                          {text}
                        </a>
                      ) : (
                        <p className="text-sm text-gray-300 leading-relaxed">{text}</p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal>
                <div className="glass rounded-3xl p-8 md:p-10">
                  <h3 className="font-display text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-[#c9a84c]" />
                    Quick Enquiry Form
                  </h3>

                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8 space-y-4"
                    >
                      <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 mx-auto flex items-center justify-center">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h4 className="text-lg font-bold text-emerald-300">Enquiry Submitted!</h4>
                      <p className="text-sm text-gray-400">
                        Our admissions team will call you back shortly.
                      </p>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="text-sm text-[#c9a84c] hover:underline cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-parent-name" className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                            Parent Name
                          </label>
                          <input
                            id="contact-parent-name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your full name"
                            required
                            className="w-full bg-white/5 border border-white/10 focus:border-[#c9a84c] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-student-name" className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                            Student Name
                          </label>
                          <input
                            id="contact-student-name"
                            type="text"
                            value={formData.studentName}
                            onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                            placeholder="Student's full name"
                            required
                            className="w-full bg-white/5 border border-white/10 focus:border-[#c9a84c] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-phone" className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                            Phone Number
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 94905 44744"
                            required
                            className="w-full bg-white/5 border border-white/10 focus:border-[#c9a84c] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-class" className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                            Class Interested In
                          </label>
                          <select
                            id="contact-class"
                            value={formData.classInterested}
                            onChange={(e) => setFormData({ ...formData, classInterested: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 focus:border-[#c9a84c] rounded-xl px-4 py-3 text-sm text-white focus:outline-none cursor-pointer"
                          >
                            {CLASS_OPTIONS.map((c) => (
                              <option key={c} value={c} className="bg-[#0a1628]">
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-message" className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
                          Message (Optional)
                        </label>
                        <textarea
                          id="contact-message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Any specific questions or requirements..."
                          rows={3}
                          className="w-full bg-white/5 border border-white/10 focus:border-[#c9a84c] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors resize-none"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#c9a84c] hover:bg-[#d4b65a] disabled:opacity-50 disabled:cursor-not-allowed text-[#0a1628] font-bold py-4 rounded-xl uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? "Submitting..." : (
                          <>
                            Submit Enquiry via WhatsApp
                            <MessageSquare className="w-4 h-4" />
                          </>
                        )}
                      </button>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-white/10" />
                        <span className="text-xs text-gray-500">or</span>
                        <div className="flex-1 h-px bg-white/10" />
                      </div>
                      <a
                        href={`tel:${PHONE_NUMBER}`}
                        className="w-full border border-[#c9a84c]/40 hover:border-[#c9a84c] text-[#c9a84c] font-bold py-3.5 rounded-xl uppercase tracking-wider transition-colors flex items-center justify-center gap-2 text-sm"
                      >
                        <PhoneCall className="w-4 h-4" />
                        Call Admissions Directly
                      </a>
                      <p className="text-center text-xs text-gray-500">
                        Your enquiry will be sent directly to our admissions team on WhatsApp.
                      </p>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-[#060e1a] text-white border-t border-[#c9a84c]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12">
              <div className="md:col-span-5 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#c9a84c] flex items-center justify-center text-[#0a1628] font-display font-bold text-lg">
                    S
                  </div>
                  <span className="font-display text-xl font-semibold text-[#c9a84c]">
                    Suresh IIT Concept School
                  </span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
                  State-recognized English medium residential school with integrated IIT-JEE, NEET,
                  and Olympiad coaching from Class 6.
                </p>
                <div className="flex gap-3">
                  {[
                    { Icon: Instagram, href: `https://wa.me/${WHATSAPP_NUMBER}`, label: "Follow us on Instagram" },
                    { Icon: Facebook,  href: `https://wa.me/${WHATSAPP_NUMBER}`, label: "Follow us on Facebook" },
                    { Icon: Mail,      href: `https://wa.me/${WHATSAPP_NUMBER}`, label: "Contact us via WhatsApp" },
                  ].map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-[#c9a84c] hover:border-[#c9a84c]/30 transition-colors"
                      aria-label={label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3 space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-[#c9a84c] font-display">
                  Navigation
                </h4>
                <ul className="space-y-2.5">
                  {NAV_ITEMS.map((link) => (
                    <li key={link.id}>
                      <button
                        onClick={() => handleScrollTo(link.id)}
                        className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 group cursor-pointer"
                      >
                        <ArrowUpRight className="w-3 h-3 text-[#c9a84c]/50 group-hover:text-[#c9a84c] transition-colors" />
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4 space-y-4">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-[#c9a84c] font-display">
                  Programs
                </h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>IIT-JEE Integrated (Class 6–10)</li>
                  <li>NEET Foundation Prep (Class 6–10)</li>
                  <li>Olympiad Preparation (Class 6–10)</li>
                  <li>AP State Board Nursery to Class 10</li>
                  <li>Residential Hostels (Boys & Girls)</li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <p className="text-xs text-gray-500">
                © {new Date().getFullYear()} Suresh IIT Concept School. All rights reserved.
              </p>
              <p className="text-xs text-gray-600">
                Parvathipuram, Venkammapeta, Vizianagaram, Andhra Pradesh
              </p>
            </div>
          </div>
        </footer>

        <FloatingActions
          showStickyAdmission={showStickyAdmission}
          onScrollToContact={() => handleScrollTo("contact")}
        />
      </div>
    </>
  );
}
