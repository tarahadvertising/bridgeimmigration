import React from "react";
import { Link } from "react-router-dom";
import { Compass, Calendar, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

export const CTA: React.FC = () => {
  return (
    <section className="relative py-24 bg-primary text-white overflow-hidden">
      {/* Editorial geometric vectors */}
      <div className="absolute inset-0 opacity-15 pointer-events-none select-none flex items-center justify-center">
        <svg viewBox="0 0 1000 1000" className="w-[600px] h-[600px] stroke-white stroke-[0.5] fill-none">
          <circle cx="500" cy="500" r="400" />
          <line x1="100" y1="100" x2="900" y2="900" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-secondary font-display font-semibold tracking-[0.25em] text-xs uppercase mb-4 block">
          Begin Your Journey
        </span>
        
        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white mb-6">
          Ready to Secure Your Future in <span className="text-secondary">Europe</span>?
        </h2>
        
        <p className="text-sm md:text-base text-white/70 font-light max-w-2xl mx-auto leading-relaxed mb-10">
          Book a free 15-minute eligibility audit with our senior immigration officers today. We will review your profile, select the highest-wage country pathways, and outline an end-to-end relocation strategy.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/contact?consultation=true" className="w-full sm:w-auto">
            <Button 
              variant="secondary" 
              size="lg" 
              className="w-full sm:w-auto"
              icon={<Calendar className="w-4 h-4" />}
              iconPosition="left"
            >
              Book Free Consultation
            </Button>
          </Link>
          <Link to="/jobs" className="w-full sm:w-auto">
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Browse Active Jobs
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
