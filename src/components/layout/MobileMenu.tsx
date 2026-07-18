import React from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MapPin, X, ArrowRight, Award } from "lucide-react";
import { Logo } from "../ui/Logo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { name: string; path: string }[];
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  links,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[320px] bg-primary text-white z-50 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div>
              {/* Header inside drawer */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-8">
                <Link to="/" onClick={onClose} className="h-8">
                  <Logo variant="white" showText={true} />
                </Link>
                <button
                  onClick={onClose}
                  className="p-2 -mr-2 text-white/80 hover:text-white cursor-pointer focus:outline-none"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-5">
                {links.map((link, i) => (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={link.path}
                  >
                    <NavLink
                      to={link.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between text-base font-medium tracking-wide pb-1 transition-colors ${
                          isActive 
                            ? "text-secondary font-semibold" 
                            : "text-white/80 hover:text-secondary"
                        }`
                      }
                    >
                      <span>{link.name}</span>
                      <ArrowRight className="w-4 h-4 text-white/20" />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
            </div>

            {/* Bottom Contact and Legal Details */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-5">
              <div className="flex flex-col gap-3 text-xs text-white/70">
                <a href="tel:+491761234567" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 text-secondary" />
                  <span className="font-mono">+49 176 1234567</span>
                </a>
                <a href="mailto:info@bridge-immigration.com" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail className="w-4 h-4 text-secondary" />
                  <span>info@bridge-immigration.com</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>Kurfürstendamm 21, 10719 Berlin, Germany</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Link to="/contact?consultation=true" onClick={onClose} className="w-full">
                  <button className="w-full py-3 text-sm font-semibold tracking-wide bg-secondary text-primary hover:bg-secondary-hover rounded-sm cursor-pointer transition-colors flex items-center justify-center gap-2">
                    <Award className="w-4 h-4" />
                    Free Consultation
                  </button>
                </Link>
                <p className="text-[10px] text-white/40 text-center uppercase tracking-widest mt-2">
                  © 2026 Bridge Immigration
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
