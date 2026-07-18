import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Compass, CheckCircle2, Award, Scale } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { Button } from "../ui/Button";

export const About: React.FC = () => {
  const highlights = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-secondary" />,
      title: "Regulatory Legal Alignment",
      description: "Every file we submit is fully vetted by certified European immigration attorneys in its respective state, guaranteeing 100% compliance with local administrative laws."
    },
    {
      icon: <Scale className="w-5 h-5 text-secondary" />,
      title: "High Ethical Standards",
      description: "We work exclusively under regulated pricing, explicit escrow protocols, and clear visa-eligibility indicators, providing transparent progress tracking with zero surprise fees."
    },
    {
      icon: <Compass className="w-5 h-5 text-secondary" />,
      title: "Comprehensive Relocation Integration",
      description: "Immigration is more than a stamp. We secure fully registered housing, arrange comprehensive health coverage, and assist with physical local registrations upon arrival."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image / Quality Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative border border-border p-3 bg-surface rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&q=80&w=600" 
                alt="Bridge Immigration Partners consulting in modern office" 
                className="w-full object-cover aspect-[4/5] rounded-sm grayscale contrast-[1.02]"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Award Label */}
              <div className="absolute -bottom-6 -right-6 px-6 py-5 bg-primary text-white border border-primary-hover shadow-xl rounded-sm max-w-[220px]">
                <div className="flex items-center gap-2 mb-2 text-secondary">
                  <Award className="w-5 h-5" />
                  <span className="text-[10px] uppercase font-semibold tracking-wider font-display">Schengen Awards</span>
                </div>
                <p className="text-sm font-display font-bold text-white leading-tight">
                  Best Corporate Immigration Agency 2025
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <SectionTitle
              title="Securing Gateways to Europe with Precision and Integrity"
              tagline="About Bridge Immigration"
              subtitle="We bridge the complex divide between talented global specialists and strict European legal systems."
              alignment="left"
              className="mb-8"
            />

            <p className="text-sm text-muted font-light leading-relaxed mb-8">
              At Bridge Immigration, we do not believe in short-cuts or temporary configurations. We recognize that moving your family or business to the Schengen Area represents a significant life change. That is why we provide a structured, end-to-end framework, advising on selective national quotas, preparing pristine application drafts, and facilitating direct sponsorships with pre-vetted corporate employers.
            </p>

            {/* List of highlights */}
            <div className="flex flex-col gap-6 w-full mb-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center shrink-0 border border-primary/10">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-primary text-base mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link to="/about">
                <Button variant="primary">Learn Our Story</Button>
              </Link>
              <Link to="/contact">
                <Button variant="ghost">Meet Our Officers</Button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
