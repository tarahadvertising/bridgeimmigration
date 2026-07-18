import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, Globe } from "lucide-react";
import { Logo } from "../ui/Logo";
import { Button } from "../ui/Button";
import { MobileMenu } from "./MobileMenu";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Countries", path: "/countries" },
    { name: "Services", path: "/services" },
    { name: "Jobs", path: "/jobs" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  const headerBgClass = isScrolled
    ? "bg-white border-b border-border shadow-sm py-3"
    : "bg-white border-b border-border/50 py-5";

  const linkColorClass = isScrolled
    ? "text-primary hover:text-secondary"
    : "text-muted hover:text-secondary";

  const activeLinkClass = "text-secondary font-semibold";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${headerBgClass} scroll-smooth`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link to="/" className="h-10 sm:h-12 flex items-center">
              <Logo />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 ">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-medium tracking-wide transition-colors duration-300 ${linkColorClass} ${isActive ? activeLinkClass : ""
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-5 ">
              <a
                href="tel:+491761234567"
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${linkColorClass}`}
              >
                <Phone className="w-4 h-4 text-secondary animate-pulse" />
                <span className="font-mono">+49 176 1234567</span>
              </a>
              <Link to="/contact?consultation=true">
                <Button variant="secondary" size="sm">
                  Free Consultation
                </Button>
              </Link>
            </div>
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden gap-4">
              <Link
                to="/contact?consultation=true"
                className="sm:inline-block hidden"
              >
                <Button
                  variant="secondary"
                  size="sm"
                  className="px-4 py-2 text-xs"
                >
                  Consultation
                </Button>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-sm focus:outline-none cursor-pointer text-primary hover:text-secondary"
                aria-label="Toggle main menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-out Mobile Menu Panel */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        links={navLinks}
      />
    </>
  );
};
