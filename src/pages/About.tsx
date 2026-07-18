import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Scale, Users2, Landmark, ShieldAlert, Award, Compass, HeartHandshake } from "lucide-react";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Card } from "../components/ui/Card";

export const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      title: "Legal Rigor & Integrity",
      description: "We never take shortcuts. Every visa compile and job contract undergoes direct vetting by accredited European lawyers in the respective state of relocation.",
      icon: <Scale className="w-5 h-5 text-secondary" />
    },
    {
      title: "100% Client Sovereignty",
      description: "We calculate realistic eligibility scores before taking on clients. If your point metrics fall below state-approved boundaries, we tell you upfront and suggest corrections.",
      icon: <ShieldAlert className="w-5 h-5 text-secondary" />
    },
    {
      title: "Centralized Support",
      description: "Our offices handle structural filings, certified translations, biometrics scheduling, apostilles, medical clearances, and final residency mappings.",
      icon: <Compass className="w-5 h-5 text-secondary" />
    },
    {
      title: "Vetted Sponsorships",
      description: "We are partnered directly with certified, tax-compliant employers holding authorized government quotas to hire and sponsor international talent.",
      icon: <Landmark className="w-5 h-5 text-secondary" />
    }
  ];

  const milestones = [
    { year: "2016", title: "Foundation in Berlin", description: "Established as a boutique corporate immigration desk advising German firms on non-EU engineering acquisitions." },
    { year: "2019", title: "Schengen-wide Expansion", description: "Formed strategic partnerships with law chambers in Austria, Netherlands, and Poland to offer unified Single Permits." },
    { year: "2022", title: "Job Sponsorship Portal", description: "Launched our direct recruiter-to-employer pipeline, integrating work permit sponsorship directly with active jobs." },
    { year: "2025", title: "Schengen Agency Award", description: "Awarded 'Best Corporate Relocation Practice' in Europe for managing high compliance and achieving a 98% approval rate." }
  ];

  return (
    <div className="w-full pt-24">
      {/* Editorial Page Header */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
          <svg viewBox="0 0 1000 1000" className="w-full h-full stroke-white stroke-[0.3] fill-none">
            <line x1="0" y1="200" x2="1000" y2="200" />
            <line x1="0" y1="800" x2="1000" y2="800" />
            <circle cx="500" cy="500" r="300" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-secondary font-display font-semibold tracking-[0.25em] text-xs uppercase mb-3 block"
          >
            Who We Are
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight max-w-3xl mx-auto leading-tight"
          >
            Securing Legitimate Passages to Europe Since 2016
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-base text-white/70 font-light max-w-2xl mx-auto leading-relaxed mt-6"
          >
            An elite immigration advisory and placement agency, bridging talented global professionals with verified Schengen employers and sovereign legal structures.
          </motion.p>
        </div>
      </section>

      {/* Main Philosophy Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Column 1: Core message */}
            <div className="flex flex-col items-start">
              <span className="text-secondary font-display font-semibold tracking-wider text-xs uppercase mb-3">
                Our Vision
              </span>
              <h2 className="text-3xl font-display font-bold text-primary tracking-tight leading-tight mb-6">
                Redefining Relocation as a Rigorous, Professional Standard
              </h2>
              <p className="text-sm text-muted font-light leading-relaxed mb-6">
                For over a decade, European corporate environments and state agencies have introduced complex point indices, quotas, and compliance tests to manage migration. Navigating these requirements demands more than just paper filing; it requires deep administrative insight, rigorous document verification, and strong legal support.
              </p>
              <p className="text-sm text-muted font-light leading-relaxed mb-8">
                At Bridge Immigration, we do not promise 'instant visas' or magical paths. We analyze, optimize, and represent your relocation candidate profile with clinical legal precision. Whether you are an elite IT professional seeking an EU Blue Card in Frankfurt or a logistics specialist joining a transport conglomerate in Gdansk, we secure every step of your legal entry.
              </p>
              
              <div className="flex items-center gap-4 py-4 px-6 border-l-2 border-secondary bg-surface rounded-sm">
                <HeartHandshake className="w-8 h-8 text-secondary shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-primary">Certified Legal Partnerships</p>
                  <p className="text-[10px] text-muted font-light mt-0.5">We maintain active retainers with leading certified bar-registered lawyers across Europe.</p>
                </div>
              </div>
            </div>

            {/* Column 2: Graphic layout */}
            <div className="relative border border-border p-3 bg-surface rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600" 
                alt="Bridge Immigration European headquarter building" 
                className="w-full h-auto aspect-[16/10] object-cover rounded-sm grayscale contrast-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="p-4 bg-white border border-border text-center">
                  <p className="text-3xl font-display font-bold text-primary">98.2%</p>
                  <p className="text-[10px] text-muted uppercase tracking-wider mt-1">Approval Score</p>
                </div>
                <div className="p-4 bg-white border border-border text-center">
                  <p className="text-3xl font-display font-bold text-primary">12k+</p>
                  <p className="text-[10px] text-muted uppercase tracking-wider mt-1">Consulted Profiles</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Corporate Values Section */}
      <section className="py-20 bg-surface border-t border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="The Principles Driving Our Operations"
            tagline="Core Values"
            subtitle="At Bridge Immigration, our operational directives are guided by an uncompromised commitment to clarity, compliance, and client success."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {values.map((val, idx) => (
              <Card key={idx} className="p-8 bg-white border border-border flex flex-col items-start" hoverEffect={true}>
                <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center mb-5 border border-primary/10">
                  {val.icon}
                </div>
                <h3 className="font-display font-bold text-primary text-base mb-2">{val.title}</h3>
                <p className="text-xs text-muted font-light leading-relaxed">{val.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Path of Relocation Excellence"
            tagline="Our Milestones"
            subtitle="Trace our journey from a focused corporate consultancy in Berlin into a premier Schengen-wide placement authority."
          />

          <div className="relative border-l border-border max-w-4xl mx-auto mt-12 pl-6 sm:pl-8 flex flex-col gap-10">
            {milestones.map((ms, idx) => (
              <div key={idx} className="relative">
                {/* Timeline dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] w-4 h-4 bg-secondary border-4 border-white rounded-full shadow-sm" />
                
                <span className="text-secondary font-display font-bold text-lg mb-1 block">
                  {ms.year}
                </span>
                <h3 className="font-display font-bold text-primary text-base mb-1">
                  {ms.title}
                </h3>
                <p className="text-xs text-muted font-light leading-relaxed max-w-2xl">
                  {ms.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
