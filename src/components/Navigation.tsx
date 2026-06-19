import { memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "../data/content";

interface NavigationProps {
  activeSection: string;
  isMobileMenuOpen: boolean;
  isScrolled: boolean;
  onToggleMenu: () => void;
  onScrollTo: (id: string) => void;
}

function NavigationComponent({
  activeSection,
  isMobileMenuOpen,
  isScrolled,
  onToggleMenu,
  onScrollTo
}: NavigationProps) {
  return (
    <header
      className={`fixed top-0 left-0 w-full z-[60] transition-all duration-500 ${
        isScrolled
          ? "glass-dark shadow-lg shadow-black/20 py-0"
          : "bg-transparent py-1"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => onScrollTo("home")}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Go to home"
          >
            <div className="w-11 h-11 rounded-full bg-[#c9a84c] flex items-center justify-center text-[#0a1628] font-display font-bold text-xl shadow-lg shadow-[#c9a84c]/20 group-hover:scale-105 transition-transform">
              S
            </div>
            <div className="text-left hidden sm:block">
              <span className="block text-sm md:text-base font-display font-semibold text-white tracking-wider">
                Suresh IIT Concept
              </span>
              <span className="block text-[11px] text-gray-400 tracking-wide">
                International Residential School
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onScrollTo(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium tracking-wide transition-all cursor-pointer relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] focus-visible:ring-offset-1 focus-visible:ring-offset-transparent ${
                  activeSection === item.id
                    ? "text-[#c9a84c]"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#c9a84c] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="hidden lg:block">
            <button
              onClick={() => onScrollTo("contact")}
              className="bg-[#c9a84c] text-[#0a1628] font-semibold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-[#c9a84c]/25 tracking-wide uppercase transition-all hover:bg-[#d4b65a] hover:shadow-[#c9a84c]/40 active:scale-95 cursor-pointer"
            >
              Apply Now
            </button>
          </div>

          <button
            onClick={onToggleMenu}
            className="lg:hidden p-2.5 text-white rounded-full bg-black/40 backdrop-blur-sm border border-white/20 hover:bg-black/60 transition-colors"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass-dark border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onScrollTo(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    activeSection === item.id
                      ? "bg-[#c9a84c]/15 text-[#c9a84c]"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => onScrollTo("contact")}
                className="w-full mt-4 bg-[#c9a84c] text-[#0a1628] font-bold py-3 rounded-full uppercase tracking-wider cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2"
              >
                Apply Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export const Navigation = memo(NavigationComponent);
