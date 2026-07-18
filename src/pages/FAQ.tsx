import React, { useState, useMemo, useEffect } from "react";
import { HelpCircle, Search, ChevronDown, ChevronUp, Clock, AlertTriangle } from "lucide-react";
import { SectionTitle } from "../components/ui/SectionTitle";
import { Card } from "../components/ui/Card";
import { faq } from "../data/faq";

export const FAQ: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<"all" | "general" | "processing" | "eligibility" | "placement">("all");
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(["faq-1"]));

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "general", label: "General & Licensing" },
    { id: "processing", label: "Processing & Timelines" },
    { id: "eligibility", label: "Eligibility & Requirements" },
    { id: "placement", label: "Job Placements" }
  ];

  // Filter FAQs
  const filteredFaq = useMemo(() => {
    return faq.filter((item) => {
      const matchesSearch = 
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const toggleAccordion = (id: string) => {
    const newOpenIds = new Set(openIds);
    if (newOpenIds.has(id)) {
      newOpenIds.delete(id);
    } else {
      newOpenIds.add(id);
    }
    setOpenIds(newOpenIds);
  };

  return (
    <div className="w-full pt-24 min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Page Header */}
        <SectionTitle
          title="Frequently Answered Inquiries"
          tagline="FAQ Directory"
          subtitle="Explore precise solutions regarding official Schengen work permits, fees, housing registration parameters, and placement processing indices."
          alignment="left"
        />

        {/* Search & Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-border p-6 mt-12 mb-8">
          
          {/* Live Search */}
          <div className="lg:col-span-6 relative">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Search the knowledge base</span>
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-muted" />
              <input 
                type="text"
                placeholder="e.g. Single permit, Processing fees, Spouses working..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
              />
            </div>
          </div>

          {/* Categories Tab Select (mobile) */}
          <div className="lg:col-span-6 lg:hidden">
            <span className="text-[10px] uppercase font-semibold text-muted tracking-wider block mb-2">Select Category</span>
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value as any)}
              className="w-full px-3 py-3 text-xs border border-border bg-surface text-primary focus:outline-none focus:border-secondary transition-all"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Categories Tabs (desktop) */}
          <div className="hidden lg:col-span-6 lg:flex flex-wrap gap-2 items-end">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-3 py-2 text-[10px] font-semibold uppercase tracking-wider border rounded-sm transition-all cursor-pointer ${
                  activeCategory === cat.id 
                    ? "bg-primary text-white border-primary" 
                    : "bg-surface text-primary border-border hover:bg-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Grid Accordion */}
        <div className="grid grid-cols-1 gap-4 max-w-4xl">
          {filteredFaq.map((item) => {
            const isOpen = openIds.has(item.id);
            return (
              <Card 
                key={item.id}
                className="bg-white border border-border/80 flex flex-col cursor-pointer"
                hoverEffect={false}
                onClick={() => toggleAccordion(item.id)}
              >
                <div className="p-6">
                  {/* Header Title */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 text-primary">
                      <HelpCircle className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <h3 className="font-display font-semibold text-base text-primary leading-tight">
                        {item.question}
                      </h3>
                    </div>
                    <div className="shrink-0 p-1 bg-surface border border-border rounded-sm text-primary">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Body Content */}
                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-border text-xs text-muted leading-relaxed font-light">
                      {item.answer}
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Empty Search results */}
        {filteredFaq.length === 0 && (
          <div className="text-center py-20 bg-white border border-border max-w-4xl mt-6">
            <AlertTriangle className="w-12 h-12 text-secondary mx-auto mb-4 animate-pulse" />
            <h3 className="text-lg font-display font-bold text-primary mb-2">No Matching FAQs</h3>
            <p className="text-xs text-muted max-w-sm mx-auto mb-6">
              We couldn't locate any questions matching "{searchTerm}". Try broadening your terms or checking different tabs.
            </p>
            <button 
              onClick={() => { setSearchTerm(""); setActiveCategory("all"); }}
              className="text-xs font-semibold text-secondary underline hover:text-primary transition-colors cursor-pointer"
            >
              Clear Search filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
