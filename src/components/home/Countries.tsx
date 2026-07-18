import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Clock, Landmark, Euro, Briefcase, Bookmark } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { countries } from "../../data/countries";
import { useApp } from "../../context/AppContext";

export const Countries: React.FC = () => {
  // Take a curated list of popular countries for the Home preview
  const featuredCountryIds = ["germany", "netherlands", "austria", "france"];
  const featuredCountries = countries.filter((c) => featuredCountryIds.includes(c.id));
  const { toggleSaveCountry, isCountrySaved } = useApp();

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-4">
          <SectionTitle
            title="Featured European Relocation Destinations"
            tagline="Schengen Countries"
            subtitle="Explore high-wage, family-friendly Schengen nations offering robust career pathways."
            alignment="left"
            className="mb-0"
          />
          <Link to="/countries" className="mt-4 md:mt-0">
            <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />}>
              View All 27 Countries
            </Button>
          </Link>
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {featuredCountries.map((country, idx) => {
            const isSaved = isCountrySaved(country.id);
            return (
              <Card 
                key={country.id} 
                className="group flex flex-col justify-between"
                hoverEffect={true}
              >
                <div>
                  {/* Country Image */}
                  <div className="relative h-48 overflow-hidden bg-primary/10">
                    <img 
                      src={country.image} 
                      alt={country.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badge Overlay */}
                    <div className="absolute top-4 left-4 flex gap-1">
                      <span className="text-2xl px-2 py-1 bg-white/95 shadow-sm rounded-sm backdrop-blur-sm">
                        {country.flag}
                      </span>
                    </div>

                    {/* Bookmark Icon */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleSaveCountry(country.id);
                      }}
                      className="absolute top-4 right-4 p-2 rounded-full bg-white/95 shadow-sm hover:bg-white hover:text-secondary cursor-pointer focus:outline-none backdrop-blur-sm transition-colors text-primary"
                      aria-label="Save Country"
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? "fill-secondary text-secondary" : ""}`} />
                    </button>

                    <div className="absolute bottom-4 left-4">
                      <Badge variant="secondary" size="sm" className="font-semibold">
                        {country.visaType}
                      </Badge>
                    </div>
                  </div>

                  {/* Content details */}
                  <div className="p-6">
                    <h3 className="text-xl font-display font-bold text-primary group-hover:text-primary-hover mb-2 flex items-center gap-2">
                      {country.name}
                    </h3>
                    <p className="text-xs text-muted font-light mb-4 leading-relaxed line-clamp-2">
                      {country.description}
                    </p>

                    <div className="flex flex-col gap-2.5 pt-4 border-t border-border text-xs text-primary font-medium">
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-secondary shrink-0" />
                        <span>Processing: <strong className="font-semibold">{country.processingTime}</strong></span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Euro className="w-4 h-4 text-secondary shrink-0" />
                        <span>Avg Salary: <strong className="font-semibold text-primary">{country.avgSalary}</strong></span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Briefcase className="w-4 h-4 text-secondary shrink-0" />
                        <span className="truncate">Key Job: <strong className="font-semibold text-primary">{country.popularJobs[0]}</strong></span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link 
                    to={`/countries?search=${country.id}`}
                    className="w-full inline-flex items-center justify-center py-2.5 text-xs font-semibold uppercase tracking-wider text-primary border border-border group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300"
                  >
                    Examine Pathway
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};
