import { memo, useState } from "react";
import { motion } from "motion/react";
import { MapPin, CalendarDays, Users, BookOpen, CheckCircle2, MessageSquare, PhoneCall } from "lucide-react";
import { Reveal } from "./Reveal";
import { CLASS_OPTIONS, WHATSAPP_NUMBER, PHONE_NUMBER } from "../data/content";

const HIGHLIGHTS = [
  { icon: MapPin,       text: "Walk through our IIT & Kids campus" },
  { icon: Users,        text: "Meet faculty and hostel wardens" },
  { icon: BookOpen,     text: "Sit in on a live class session" },
  { icon: CalendarDays, text: "Flexible visit slots, Mon–Sat" },
];

function CampusVisitComponent() {
  const [form, setForm] = useState({
    parentName: "",
    phone: "",
    studentName: "",
    currentClass: "Class 5",
    admissionClass: "Class 6",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.parentName.trim() || !form.phone.trim()) return;
    setSubmitting(true);

    try {
      const existing = JSON.parse(localStorage.getItem("sic_visits") || "[]");
      existing.push({ ...form, submittedAt: new Date().toISOString() });
      localStorage.setItem("sic_visits", JSON.stringify(existing));
    } catch (_) {}

    const text = encodeURIComponent(
      `*Campus Visit Request*\n\nParent: ${form.parentName}\nPhone: ${form.phone}\nStudent: ${form.studentName}\nCurrent Class: ${form.currentClass}\nSeeking Admission to: ${form.admissionClass}\nMessage: ${form.message || "—"}`
    );

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
    }, 900);
  };

  const field =
    "w-full bg-white/70 border border-[#c9a84c]/30 focus:border-[#c9a84c] rounded-xl px-4 py-3 text-sm text-[#0a1628] placeholder-gray-400 focus:outline-none transition-colors shadow-sm";

  return (
    <section id="campus-visit" className="py-24 lg:py-32 bg-[#faf7f2] relative overflow-hidden">
      {/* Decorative gold blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#0a1628]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[#c9a84c] text-xs font-bold tracking-[0.25em] uppercase">
            Schedule a Visit
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-[#0a1628] leading-tight">
            Experience the Campus
            <br />
            <span className="italic text-[#c9a84c] font-normal">First-Hand</span>
          </h2>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto" />
          <p className="text-gray-600 text-base leading-relaxed max-w-2xl mx-auto">
            Visit our campus and see why thousands of families trust Suresh IIT Concept. Explore
            hostels, classrooms, labs, and speak directly with our faculty and students.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left — highlights */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/campus-garden.png"
                alt="Campus garden"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display text-2xl text-white font-semibold leading-tight">
                  See the campus that shapes future IITians
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HIGHLIGHTS.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-start gap-3 glass-light rounded-2xl px-5 py-4 shadow-sm"
                >
                  <span className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-[#c9a84c]/15 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#c9a84c]" />
                  </span>
                  <p className="text-sm text-gray-700 leading-snug">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal className="lg:col-span-7" direction="left" delay={0.15}>
            <div className="bg-white rounded-3xl shadow-xl border border-[#c9a84c]/15 p-8 md:p-10">
              <h3 className="font-display text-2xl font-bold text-[#0a1628] mb-1">
                Book Your Campus Visit
              </h3>
              <p className="text-sm text-gray-500 mb-8">
                Fill in the form and our admissions team will confirm your visit slot via WhatsApp.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-500 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-[#0a1628]">Visit Request Sent!</h4>
                  <p className="text-sm text-gray-500 max-w-xs mx-auto">
                    Our admissions team will contact you on WhatsApp to confirm your slot.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-sm text-[#c9a84c] hover:underline cursor-pointer"
                  >
                    Submit another request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="visit-parent-name" className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                        Parent Name
                      </label>
                      <input
                        id="visit-parent-name"
                        type="text"
                        value={form.parentName}
                        onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                        placeholder="Your full name"
                        required
                        className={field}
                      />
                    </div>
                    <div>
                      <label htmlFor="visit-phone" className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                        Phone Number
                      </label>
                      <input
                        id="visit-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 00000 00000"
                        required
                        className={field}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="visit-student-name" className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                      Student Name
                    </label>
                    <input
                      id="visit-student-name"
                      type="text"
                      value={form.studentName}
                      onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                      placeholder="Student's full name"
                      required
                      className={field}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="visit-current-class" className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                        Current Class
                      </label>
                      <select
                        id="visit-current-class"
                        value={form.currentClass}
                        onChange={(e) => setForm({ ...form, currentClass: e.target.value })}
                        className={`${field} cursor-pointer`}
                      >
                        {CLASS_OPTIONS.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="visit-admission-class" className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                        Interested Admission Class
                      </label>
                      <select
                        id="visit-admission-class"
                        value={form.admissionClass}
                        onChange={(e) => setForm({ ...form, admissionClass: e.target.value })}
                        className={`${field} cursor-pointer`}
                      >
                        {CLASS_OPTIONS.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="visit-message" className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      id="visit-message"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Preferred visit date, specific questions..."
                      rows={3}
                      className={`${field} resize-none`}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: submitting ? 1 : 1.01 }}
                    whileTap={{ scale: submitting ? 1 : 0.98 }}
                    className="w-full bg-[#c9a84c] hover:bg-[#d4b65a] disabled:opacity-50 disabled:cursor-not-allowed text-[#0a1628] font-bold py-4 rounded-xl uppercase tracking-widest transition-colors cursor-pointer shadow-lg shadow-[#c9a84c]/25 flex items-center justify-center gap-2 text-sm"
                  >
                    {submitting ? "Sending…" : (
                      <>
                        <CalendarDays className="w-4 h-4" />
                        Book Campus Visit
                        <MessageSquare className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-white/10" />
                    <span className="text-xs text-gray-500">or</span>
                    <div className="flex-1 h-px bg-white/10" />
                  </div>
                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="w-full border border-[#c9a84c]/40 hover:border-[#c9a84c] text-[#c9a84c] font-bold py-3.5 rounded-xl uppercase tracking-widest transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Call to Book Directly
                  </a>
                  <p className="text-center text-xs text-gray-400">
                    Your request is sent directly to our admissions team on WhatsApp.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export const CampusVisit = memo(CampusVisitComponent);
