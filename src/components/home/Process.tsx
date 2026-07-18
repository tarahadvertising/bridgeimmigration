import React from "react";
import { motion } from "motion/react";
import { 
  Compass, 
  SearchCode, 
  FileText, 
  Send, 
  Cpu, 
  CheckCircle2, 
  Plane, 
  Home 
} from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";

export const Process: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Strategic Consultation",
      description: "One-on-one profiles assessment to determine goals, budget limits, and geographic preferences.",
      icon: <Compass className="w-5 h-5 text-primary" />
    },
    {
      number: "02",
      title: "Eligibility Audit",
      description: "Points tally analysis (such as Red-White-Red Card standards or Chancenkarte parameters).",
      icon: <SearchCode className="w-5 h-5 text-primary" />
    },
    {
      number: "03",
      title: "Documentation Prep",
      description: "Legal translations, apostille notarizations, background checks, and health file compilation.",
      icon: <FileText className="w-5 h-5 text-primary" />
    },
    {
      number: "04",
      title: "Consular Submission",
      description: "Formal filing of pristine application forms with the respective foreign office or state ministry.",
      icon: <Send className="w-5 h-5 text-primary" />
    },
    {
      number: "05",
      title: "Government Processing",
      description: "Continuous administrative tracking and coordination with local immigration authorities.",
      icon: <Cpu className="w-5 h-5 text-primary" />
    },
    {
      number: "06",
      title: "Official Approval",
      description: "Issuance of the legal Schengen Work Permit and National D-Visa passport stamping.",
      icon: <CheckCircle2 className="w-5 h-5 text-primary" />
    },
    {
      number: "07",
      title: "Travel Coordination",
      description: "Flight booking, custom pre-departure briefings, and luggage/cargo logistics support.",
      icon: <Plane className="w-5 h-5 text-primary" />
    },
    {
      number: "08",
      title: "Arrival Settlement",
      description: "Airport pickup, housing registration, biometric card pick-up, and local bank setup.",
      icon: <Home className="w-5 h-5 text-primary" />
    }
  ];

  return (
    <section className="py-20 bg-surface border-t border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          title="Our Structured Relocation Timeline"
          tagline="How It Works"
          subtitle="A methodical, 8-step framework designed to eliminate friction and secure your legal European residency."
        />

        {/* Timeline Desktop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="relative p-6 bg-white border border-border rounded-sm group overflow-hidden"
            >
              {/* Number indicator */}
              <div className="absolute top-4 right-4 font-display font-bold text-3xl text-secondary/20 group-hover:text-secondary/40 transition-colors">
                {step.number}
              </div>

              {/* Icon */}
              <div className="w-10 h-10 bg-secondary flex items-center justify-center mb-6">
                {step.icon}
              </div>

              <h3 className="font-display font-bold text-primary text-base mb-2 group-hover:text-primary-hover transition-colors">
                {step.title}
              </h3>
              
              <p className="text-xs text-muted font-light leading-relaxed">
                {step.description}
              </p>

              {/* Connecting linear line for desktop layout */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg-secondary transition-colors" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
