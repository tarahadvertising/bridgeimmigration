import React from "react";
import { Link } from "react-router-dom";
import { 
  Briefcase, 
  ShieldCheck, 
  Building2, 
  GraduationCap, 
  Users2, 
  Award, 
  ArrowRight,
  FileCheck2,
  CheckCircle2
} from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

export const Services: React.FC = () => {
  // Mapping service preview icons
  const iconMap: { [key: string]: React.ReactNode } = {
    Briefcase: <Briefcase className="w-6 h-6 text-primary" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-primary" />,
    Building2: <Building2 className="w-6 h-6 text-primary" />,
    GraduationCap: <GraduationCap className="w-6 h-6 text-primary" />,
    Users2: <Users2 className="w-6 h-6 text-primary" />,
    Award: <Award className="w-6 h-6 text-primary" />
  };

  const featuredServices = [
    {
      id: "work-permit",
      name: "Schengen Work Permit",
      description: "Direct sponsorship and job-matching across Poland, Croatia, Germany, the Netherlands, and more.",
      icon: "Briefcase",
      perks: ["Licensed sponsor employers", "6-12 week processing times", "National Visa D handling"]
    },
    {
      id: "residence-permit",
      name: "Residence Permits",
      description: "Sovereign support transitioning temporary permits into multi-year residencies and permanent paths.",
      icon: "ShieldCheck",
      perks: ["Lease contract guidance", "Biometric bookings support", "Annual renewal audit compliance"]
    },
    {
      id: "business-immigration",
      name: "Business Immigration",
      description: "Incorporate companies, invest, and obtain investor visas in safe, high-growth European economies.",
      icon: "Building2",
      perks: ["Business plan writing", "Company registry registry", "EU bank account facilitation"]
    },
    {
      id: "student-visa",
      name: "Student Visa Assistance",
      description: "Fast-track admissions and visa compilation for prestigious accredited European colleges.",
      icon: "GraduationCap",
      perks: ["Blocked bank account guide", "Part-time work permissions", "Post-grad permit conversion"]
    },
    {
      id: "family-reunification",
      name: "Family Reunification",
      description: "Secure aligned legal entries and working permissions for spouses and children under reunification code.",
      icon: "Users2",
      perks: ["Marriage apostille legalizations", "Consular joint scheduling", "Immediate working rights"]
    },
    {
      id: "job-placement",
      name: "Job Placement Assistance",
      description: "Recruitment bridging to fully vetted European employers with pre-approved visa quotas.",
      icon: "Award",
      perks: ["Europass CV adjustments", "Guaranteed interview bookings", "Sponsorship contract audits"]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16">
          <SectionTitle
            title="Sovereign Immigration Programs with High Success"
            tagline="Our Services"
            subtitle="Bridge Immigration provides strategic representation for every stage of your European relocation."
            alignment="left"
            className="mb-0"
          />
          <Link to="/services" className="mt-4 md:mt-0">
            <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />}>
              Examine All 12 Services
            </Button>
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredServices.map((service, i) => (
            <Card 
              key={service.id}
              className="p-8 flex flex-col justify-between border border-border bg-white"
              hoverEffect={true}
            >
              <div>
                {/* Header Icon */}
                <div className="w-12 h-12 bg-secondary flex items-center justify-center mb-6">
                  {iconMap[service.icon]}
                </div>

                <h3 className="text-xl font-display font-bold text-primary mb-3">
                  {service.name}
                </h3>
                
                <p className="text-xs text-muted font-light leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Bullets */}
                <ul className="flex flex-col gap-2 mb-6">
                  {service.perks.map((perk, pIdx) => (
                    <li key={pIdx} className="flex items-center gap-2.5 text-xs text-primary font-medium">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border mt-2">
                <Link 
                  to="/services" 
                  className="inline-flex items-center gap-1 text-xs uppercase font-bold tracking-wider text-primary hover:text-secondary transition-colors group"
                >
                  <span>Read Requirements</span>
                  <ArrowRight className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
