import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "../ui/Logo";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Logo and Description */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-white/10">
          <Link to="/" className="h-10 sm:h-12 flex items-center">
            <Logo showText={true} />
          </Link>
          <p className="text-xs text-white/60 max-w-md font-light leading-relaxed">
            Bridge Immigration offers professional Schengen work permit
            representation, residency mappings, and direct employer sponsorship
            pipelines.
          </p>
        </div>

        {/* Legal and Copyright */}
        <div className="pt-8 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-xs text-white/50 font-light flex items-center justify-center gap-1.5 flex-wrap">
            Copyright © Bridge Immigration | Designed by{" "}
            <a
              href="https://tarah.ae/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary text-white/80 transition"
            >
              tarah.ae
            </a>{" "}
            | Built with{" "}
            <svg
              className="w-4 h-4 inline"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="2" fill="#61DAFB" />
              <ellipse
                cx="12"
                cy="12"
                rx="8"
                ry="3.5"
                stroke="#61DAFB"
                strokeWidth="1.5"
                fill="none"
              />
              <ellipse
                cx="12"
                cy="12"
                rx="9"
                ry="3.5"
                stroke="#61DAFB"
                strokeWidth="1.5"
                fill="none"
                transform="rotate(60 12 12)"
              />
              <ellipse
                cx="12"
                cy="12"
                rx="9"
                ry="3.5"
                stroke="#61DAFB"
                strokeWidth="1.5"
                fill="none"
                transform="rotate(120 12 12)"
              />
            </svg>
          </p>
        </div>
      </div>
    </footer>
  );
};
