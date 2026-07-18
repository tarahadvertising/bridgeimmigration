import React from "react";
import { 
  Globe2, 
  Wallet, 
  HeartPulse, 
  GraduationCap, 
  ShieldAlert, 
  TrendingUp, 
  FileCheck2, 
  Sparkles 
} from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { Card } from "../ui/Card";

export const Benefits: React.FC = () => {
  const benefitsList = [
    {
      title: "EU Border Mobility",
      description: "Travel freely across 29 Schengen countries for tourism, networking, and business meetings without passport checks.",
      icon: <Globe2 className="w-5 h-5 text-secondary" />
    },
    {
      title: "High Salaries & Stability",
      description: "Sovereign European nations offer competitive, protected minimum wages and high-standard social safety margins.",
      icon: <Wallet className="w-5 h-5 text-secondary" />
    },
    {
      title: "First-Class Healthcare",
      description: "Gain full entry into leading national healthcare systems, featuring heavily subsidized medical treatments.",
      icon: <HeartPulse className="w-5 h-5 text-secondary" />
    },
    {
      title: "Prestigious Education",
      description: "Free or highly subsidized enrollment in world-famous, centuries-old accredited European colleges and universities.",
      icon: <GraduationCap className="w-5 h-5 text-secondary" />
    },
    {
      title: "Ultra-Safe Environments",
      description: "Live in cities with extremely low crime rates, pristine public spaces, and exemplary public order.",
      icon: <ShieldAlert className="w-5 h-5 text-secondary" />
    },
    {
      title: "Rapid Career Growth",
      description: "Access massive industrial centers, tech corridors, and global conglomerates hungry for skilled personnel.",
      icon: <TrendingUp className="w-5 h-5 text-secondary" />
    },
    {
      title: "PR & Citizenship Pathways",
      description: "Obtaining a Schengen residence permit paves the direct, legitimate path to EU Permanent Residency (PR) and Passport.",
      icon: <FileCheck2 className="w-5 h-5 text-secondary" />
    },
    {
      title: "Unparalleled Quality of Life",
      description: "Enjoy protected annual leave (20-30 days), excellent work-life balance, clean environments, and fresh cultural histories.",
      icon: <Sparkles className="w-5 h-5 text-secondary" />
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          title="Exceptional Advantages of Schengen Relocation"
          tagline="The European Advantage"
          subtitle="Relocating to Europe represents a lasting investment in your career, family security, and global mobility."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {benefitsList.map((benefit, i) => (
            <Card 
              key={i}
              className="p-6 flex flex-col items-start border border-border bg-white"
              hoverEffect={true}
            >
              <div className="w-10 h-10 rounded-sm bg-primary/5 flex items-center justify-center mb-5 border border-primary/10">
                {benefit.icon}
              </div>
              <h3 className="font-display font-bold text-primary text-base mb-2">
                {benefit.title}
              </h3>
              <p className="text-xs text-muted font-light leading-relaxed">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};
