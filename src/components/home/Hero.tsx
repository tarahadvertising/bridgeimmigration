import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Calendar, Users, Percent, Award, Compass } from "lucide-react";
import { Button } from "../ui/Button";
import { AnimatedCounter } from "../ui/AnimatedCounter";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden hero-gradient">
      {/* Decorative architectural background element (Swiss editorial style) */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none select-none flex items-center justify-center">
        <svg viewBox="0 0 1000 1000" className="w-[800px] h-[800px] stroke-primary stroke-[0.5] fill-none">
          <circle cx="500" cy="500" r="400" />
          <circle cx="500" cy="500" r="300" />
          <line x1="100" y1="500" x2="900" y2="500" />
          <line x1="500" y1="100" x2="500" y2="900" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-primary tracking-tight leading-[1.05] mb-6"
            >
              Your Gateway to <br />
              <span className="text-secondary">Europe</span> Starts Here.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-muted text-base sm:text-lg md:text-xl font-light leading-relaxed mb-8 max-w-2xl"
            >
              Professional Schengen Work Permits, residency paths, and full legal immigration consultancy across all Schengen member states. Your trusted partner for securing future opportunities in Europe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12"
            >
              <Link to="/jobs">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Apply For Jobs
                </Button>
              </Link>
              <Link to="/contact?consultation=true">
                <Button
                  variant="outline"
                  size="lg"
                  icon={<Calendar className="w-4 h-4" />}
                  iconPosition="left"
                >
                  Book Consultation
                </Button>
              </Link>
            </motion.div>

            {/* Structured counters panel */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border w-full text-primary"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-display font-bold text-primary flex items-center">
                  <AnimatedCounter end={1000} suffix="+" />
                </p>
                <p className="text-[11px] text-muted uppercase tracking-wider mt-1">Successful Permits</p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-display font-bold text-primary flex items-center">
                  <AnimatedCounter end={98} suffix="%" />
                </p>
                <p className="text-[11px] text-muted uppercase tracking-wider mt-1">Approval Success</p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-display font-bold text-primary flex items-center">
                  <AnimatedCounter end={10} suffix="+" />
                </p>
                <p className="text-[11px] text-muted uppercase tracking-wider mt-1">Years Experience</p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-display font-bold text-primary flex items-center">
                  <AnimatedCounter end={29} />
                </p>
                <p className="text-[11px] text-muted uppercase tracking-wider mt-1">Schengen Nations</p>
              </div>
            </motion.div>
          </div>

          {/* Right Side Illustration Panel */}
          <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative w-full max-w-[420px] aspect-[4/5] rounded-sm overflow-hidden shadow-2xl border border-border"
            >
              {/* Overlay architectural skyline image */}
              <img
                src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=600"
                alt="European Landmark Architecture representing Schengen Area"
                className="w-full h-full object-cover grayscale opacity-90 contrast-[1.05]"
                referrerPolicy="no-referrer"
              />

              {/* Overlay brand shield overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-3 mb-2 text-secondary">
                  <Award className="w-5 h-5" />
                  <span className="font-display font-semibold tracking-wider text-xs uppercase">Elite Corporate Class</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-white tracking-tight leading-snug mb-2">
                  Unlocking Schengen Mobilities
                </h3>
                <p className="text-xs text-white/70 font-light leading-relaxed">
                  Bridge Immigration structures every file in coordination with leading European lawyers, achieving an industry-leading 98% authorization approval index.
                </p>
              </div>

              {/* Floating micro statistics tag */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute top-6 right-6 px-4 py-3 bg-white border border-border shadow-lg rounded-sm flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-primary">
                  <Percent className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <p className="text-xs font-bold text-primary leading-none">98.2% Checked</p>
                  <p className="text-[10px] text-muted leading-none mt-1">Verification Rate</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
