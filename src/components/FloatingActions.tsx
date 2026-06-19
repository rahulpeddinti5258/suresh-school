import { memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER, PHONE_NUMBER } from "../data/content";

interface FloatingActionsProps {
  showStickyAdmission: boolean;
  onScrollToContact: () => void;
}

function FloatingActionsComponent({ showStickyAdmission, onScrollToContact }: FloatingActionsProps) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello, I would like to enquire about admissions at Suresh IIT Concept School."
  )}`;

  return (
    <>
      {/* Direct call button */}
      <a
        href={`tel:${PHONE_NUMBER}`}
        className="fixed bottom-24 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#16a34a] text-white shadow-xl shadow-[#16a34a]/40 whatsapp-pulse hover:scale-110 transition-transform"
        aria-label="Call us directly"
      >
        <Phone className="w-6 h-6" />
      </a>

      {/* WhatsApp floating button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 whatsapp-pulse hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>

      {/* Sticky admission button */}
      <AnimatePresence>
        {showStickyAdmission && (
          <motion.button
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={onScrollToContact}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-[#c9a84c] text-[#0a1628] font-bold px-8 py-3.5 rounded-full shadow-2xl shadow-[#c9a84c]/40 uppercase tracking-wider text-sm hover:bg-[#d4b65a] transition-colors cursor-pointer sm:left-auto sm:translate-x-0 sm:right-24"
          >
            <Phone className="w-4 h-4" />
            Admissions Open 2026
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

export const FloatingActions = memo(FloatingActionsComponent);
