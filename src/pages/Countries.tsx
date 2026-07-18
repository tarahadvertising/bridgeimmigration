import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Clock, 
  Euro, 
  Briefcase, 
  Bookmark, 
  MapPin, 
  Compass, 
  CheckCircle2, 
  Building2, 
  X,
  Sparkles,
  Info
} from "lucide-react";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { countries } from "../data/countries";
import { useApp } from "../context/AppContext";

export const Countries: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { toggleSaveCountry, isCountrySaved, savedCountryIds } = useApp();

  // Search and filter states
  const initialSearch = searchParams.get("search") || "";
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [salaryFilter, setSalaryFilter] = useState("all"); // all, high, medium, low
  const [timeFilter, setTimeFilter] = useState("all"); // all, fast (<= 3 months), medium (3-6 months), slow (> 6 months)
  const [visaFilter, setVisaFilter] = useState("all"); // all, Golden Visa, Work Permit, Blue Card, D Visa
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);

  // Sync search input with URL params
  useEffect(() => {
    const q = searchParams.get("search");
    if (q) {
      setSearchTerm(q);
    }
  }, [searchParams]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setSearchParams(e.target.value ? { search: e.target.value } : {});
  };

  // Filter countries list
  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesSearch = 
        country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.popularJobs.some((j) => j.toLowerCase().includes(searchTerm.toLowerCase()));

      // Helper to parse salary range strings (e.g. "€3,500 - €5,000/mo" -> average approx €4250)
      const parseSalaryValue = (salaryStr: string): number => {
        const numbers = salaryStr.replace(/[€,\s/mo]/g, "").split("-");
        if (numbers.length === 0 || !numbers[0]) return 0;
        const low = parseInt(numbers[0]);
        const high = numbers[1] ? parseInt(numbers[1]) : low;
        return (low + high) / 2;
      };

      const salaryValue = parseSalaryValue(country.avgSalary);
      let matchesSalary = true;
      if (salaryFilter === "high") {
        matchesSalary = salaryValue >= 4500;
      } else if (salaryFilter === "medium") {
        matchesSalary = salaryValue >= 2500 && salaryValue < 4500;
      } else if (salaryFilter === "low") {
        matchesSalary = salaryValue < 2500;
      }

      // Parse time filter (e.g. "6-12 Weeks" -> 1.5 - 3 months, "3-6 Months", "6-8 Months")
      let matchesTime = true;
      const lowerTime = country.processingTime.toLowerCase();
      if (timeFilter === "fast") {
        matchesTime = lowerTime.includes("week") || lowerTime.includes("1-2") || lowerTime.includes("2-3") || lowerTime.includes("3-4") || lowerTime.includes("1-3");
      } else if (timeFilter === "medium") {
        matchesTime = lowerTime.includes("3-6") || lowerTime.includes("4-6");
      } else if (timeFilter === "slow") {
        matchesTime = lowerTime.includes("6-") || lowerTime.includes("8-") || lowerTime.includes("12-") || lowerTime.includes("year");
      }

      // Visa type filter
      let matchesVisa = true;
      if (visaFilter !== "all") {
        matchesVisa = country.visaType.toLowerCase().includes(visaFilter.toLowerCase());
      }

      return matchesSearch && matchesSalary && matchesTime && matchesVisa;
    });
  }, [searchTerm, salaryFilter, timeFilter, visaFilter]);

  // Selected country details for modal
  const selectedCountry = useMemo(() => {
    return countries.find((c) => c.id === selectedCountryId) || null;
  }, [selectedCountryId]);

  return (
    <div className="w-full pt-24 min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Title */}
        <SectionTitle
          title="Schengen Relocation Destinations"
          tagline="Country Explorer"
          subtitle="Explore the individual entry requirements, average salaries, processing speeds, and in-demand skills for all 27 Schengen nations."
          alignment="left"
        />

        {/* Search and Filters Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-border p-6 mt-12 mb-8">
          
          {/* Search Box */}
          <div className="lg:col-span-4 relative">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Search country or skill</span>
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-muted" />
              <input 
                type="text"
                placeholder="e.g. Germany, Nurse, IT Engineer..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2.5 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
              />
              {searchTerm && (
                <button 
                  onClick={() => { setSearchTerm(""); setVisaFilter("all"); setSalaryFilter("all"); setTimeFilter("all"); setSearchParams({}); }} 
                  className="absolute right-3 top-3 text-muted hover:text-primary"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Salary Bracket */}
          <div className="lg:col-span-3">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Average Salary Filter</span>
            <select
              value={salaryFilter}
              onChange={(e) => setSalaryFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
            >
              <option value="all">Show All Salaries</option>
              <option value="high">High Wage ( &gt;= €4,500/mo )</option>
              <option value="medium">Mid Wage ( €2,500 - €4,500/mo )</option>
              <option value="low">Sub €2,500/mo</option>
            </select>
          </div>

          {/* Processing Speeds */}
          <div className="lg:col-span-3">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Processing Speeds</span>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
            >
              <option value="all">Show All processing times</option>
              <option value="fast">Fast Path ( &lt;= 3 months )</option>
              <option value="medium">Medium Path ( 3-6 months )</option>
              <option value="slow">In-Depth Review ( &gt; 6 months )</option>
            </select>
          </div>

          {/* Visa Type Category */}
          <div className="lg:col-span-2">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Visa Mechanism</span>
            <select
              value={visaFilter}
              onChange={(e) => setVisaFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
            >
              <option value="all">All Mechanisms</option>
              <option value="work">Work Permits</option>
              <option value="blue">EU Blue Card</option>
              <option value="golden">Golden Visas</option>
              <option value="residence">Residency Paths</option>
            </select>
          </div>

        </div>

        {/* Bookmark quick count */}
        <div className="flex items-center gap-2 text-xs text-muted font-light mb-8">
          <Info className="w-4 h-4 text-secondary shrink-0" />
          <span>Showing {filteredCountries.length} available pathways. You have bookmarked <strong className="font-semibold text-primary">{savedCountryIds.length}</strong> country profiles.</span>
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredCountries.map((country) => {
            const isSaved = isCountrySaved(country.id);
            return (
              <Card 
                key={country.id} 
                className="group flex flex-col justify-between border border-border bg-white"
                hoverEffect={true}
              >
                <div>
                  {/* Image banner */}
                  <div className="relative h-44 overflow-hidden bg-primary/10">
                    <img 
                      src={country.image} 
                      alt={country.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Flag Overlay */}
                    <span className="absolute top-4 left-4 text-2xl px-2 py-1 bg-white/95 rounded-sm shadow-sm backdrop-blur-sm">
                      {country.flag}
                    </span>

                    {/* Bookmark */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleSaveCountry(country.id);
                      }}
                      className="absolute top-4 right-4 p-2 rounded-full bg-white/95 shadow-sm hover:bg-white hover:text-secondary cursor-pointer focus:outline-none backdrop-blur-sm transition-all text-primary"
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-secondary text-secondary" : ""}`} />
                    </button>

                    {/* Visa Type Overlay */}
                    <div className="absolute bottom-4 left-4">
                      <Badge variant="secondary" size="sm">
                        {country.visaType}
                      </Badge>
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="p-6">
                    <h3 className="text-lg font-display font-bold text-primary group-hover:text-primary-hover mb-2 leading-tight">
                      {country.name}
                    </h3>
                    <p className="text-xs text-muted font-light mb-4 line-clamp-2 leading-relaxed">
                      {country.description}
                    </p>

                    <div className="flex flex-col gap-2 pt-4 border-t border-border text-xs text-primary font-medium">
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-secondary shrink-0" />
                        <span>Processing: <strong className="font-semibold">{country.processingTime}</strong></span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Euro className="w-4 h-4 text-secondary shrink-0" />
                        <span>Avg Salary: <strong className="font-semibold">{country.avgSalary}</strong></span>
                      </div>
                    </div>

                    {/* Skills highlights */}
                    <div className="mt-4 pt-3 flex flex-wrap gap-1 border-t border-border/50">
                      {country.popularJobs.slice(0, 2).map((skill, sIdx) => (
                        <span key={sIdx} className="text-[10px] px-2 py-0.5 bg-surface text-primary border border-border">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    fullWidth={true}
                    onClick={() => setSelectedCountryId(country.id)}
                  >
                    Examine Requirements
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Empty Search State */}
        {filteredCountries.length === 0 && (
          <div className="text-center py-20 bg-white border border-border mt-12">
            <Compass className="w-12 h-12 text-secondary mx-auto mb-4 animate-bounce" />
            <h3 className="text-lg font-display font-bold text-primary mb-2">No Countries Found</h3>
            <p className="text-xs text-muted max-w-sm mx-auto mb-6">
              We couldn't locate any Schengen countries matching your search term. Try resetting your search or picking generic filters.
            </p>
            <Button 
              variant="primary" 
              onClick={() => {
                setSearchTerm("");
                setSalaryFilter("all");
                setTimeFilter("all");
                setVisaFilter("all");
                setSearchParams({});
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}

      </div>

      {/* Fly-out Detail Modal */}
      <AnimatePresence>
        {selectedCountryId && selectedCountry && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-primary/40 backdrop-blur-sm flex justify-end">
            {/* Modal backdrop closer */}
            <div 
              className="absolute inset-0" 
              onClick={() => setSelectedCountryId(null)} 
            />

            {/* Sidebar content container */}
            <motion.div
              initial={{ x: "100%", opacity: 0.9 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.9 }}
              transition={{ type: "tween", duration: 0.4 }}
              className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              {/* Close Button & Title */}
              <div>
                <div className="p-6 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{selectedCountry.flag}</span>
                    <div>
                      <h2 className="text-xl font-display font-bold text-primary leading-tight">
                        {selectedCountry.name}
                      </h2>
                      <p className="text-[10px] text-muted font-medium uppercase tracking-wider mt-0.5">
                        Relocation Passport Analysis
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedCountryId(null)}
                    className="p-1.5 rounded-sm bg-surface border border-border hover:bg-primary hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Country Image Header */}
                <div className="h-56 relative bg-primary/10">
                  <img 
                    src={selectedCountry.image} 
                    alt={selectedCountry.name} 
                    className="w-full h-full object-cover grayscale contrast-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" size="sm" className="font-semibold shadow-md">
                      {selectedCountry.visaType}
                    </Badge>
                  </div>
                </div>

                {/* Details Breakdown */}
                <div className="p-8">
                  <h3 className="text-sm font-display font-bold text-primary uppercase tracking-wider mb-3">
                    Relocation Dossier
                  </h3>
                  <p className="text-xs text-muted leading-relaxed mb-6 font-light">
                    {selectedCountry.description}
                  </p>

                  {/* Core Statistics Card */}
                  <div className="grid grid-cols-2 gap-4 p-4 border border-border bg-surface rounded-sm mb-6">
                    <div>
                      <span className="text-[10px] text-muted uppercase tracking-wider block">Avg Base Wage</span>
                      <span className="text-base font-display font-bold text-primary">{selectedCountry.avgSalary}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted uppercase tracking-wider block">Processing index</span>
                      <span className="text-base font-display font-bold text-primary">{selectedCountry.processingTime}</span>
                    </div>
                  </div>

                  {/* In demand jobs */}
                  <div className="mb-6">
                    <h4 className="text-xs font-display font-bold text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-secondary" />
                      In-Demand Careers
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCountry.popularJobs.map((job, idx) => (
                        <span key={idx} className="text-xs px-3 py-1 bg-white border border-border font-medium text-primary shadow-sm rounded-sm">
                          {job}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Program Perks / Requirements list */}
                  <div>
                    <h4 className="text-xs font-display font-bold text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-secondary" />
                      Eligible Direct Pathways
                    </h4>
                    <ul className="flex flex-col gap-2.5 text-xs text-muted font-light">
                      <li className="flex gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>Schengen Single Permit for employment sponsorship.</span>
                      </li>
                      <li className="flex gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>Full health insurance and administrative registrations covered.</span>
                      </li>
                      <li className="flex gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>Eligible for long-term Permanent Residency paths in 5 years.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Booking CTA Footer */}
              <div className="p-6 border-t border-border bg-surface flex items-center gap-4">
                <Button 
                  variant="outline" 
                  fullWidth={true}
                  onClick={() => {
                    toggleSaveCountry(selectedCountry.id);
                  }}
                  className="bg-white"
                >
                  {isCountrySaved(selectedCountry.id) ? "Bookmarked ✓" : "Bookmark Profile"}
                </Button>
                <Button 
                  variant="primary" 
                  fullWidth={true}
                  onClick={() => {
                    setSelectedCountryId(null);
                    window.location.href = `/contact?consultation=true&country=${selectedCountry.name}`;
                  }}
                >
                  Request Pathway
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
